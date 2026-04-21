import { PrismaClient } from "@prisma/client";

// ============================================
// Configuration Prisma Client
// ============================================

const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const prisma = globalForPrisma.prisma || new PrismaClient({
  log: process.env.NODE_ENV === "development" ? ["query", "error", "warn"] : ["error"],
});

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

// ============================================
// Helpers pour les requêtes courantes
// ============================================

// Utilisateur
export async function getUserById(id: string) {
  return prisma.user.findUnique({
    where: { id },
    include: {
      properties: true,
      bookings: {
        include: {
          property: true,
        },
      },
    },
  });
}

export async function getUserByEmail(email: string) {
  return prisma.user.findUnique({
    where: { email },
  });
}

// Biens (Properties)
export async function getProperties(filters?: {
  type?: string;
  city?: string;
  status?: string;
  minPrice?: number;
  maxPrice?: number;
  maxGuests?: number;
  instantBooking?: boolean;
}) {
  const where: any = { status: "ACTIVE" };
  
  if (filters?.type && filters.type !== "ALL") {
    where.type = filters.type;
  }
  
  if (filters?.city) {
    where.city = { contains: filters.city, mode: "insensitive" };
  }
  
  if (filters?.minPrice !== undefined) {
    where.pricePerNight = { ...where.pricePerNight, gte: filters.minPrice };
  }
  
  if (filters?.maxPrice !== undefined) {
    where.pricePerNight = { ...where.pricePerNight, lte: filters.maxPrice };
  }
  
  if (filters?.maxGuests) {
    where.maxGuests = { gte: filters.maxGuests };
  }
  
  if (filters?.instantBooking !== undefined) {
    where.instantBooking = filters.instantBooking;
  }
  
  return prisma.property.findMany({
    where,
    include: {
      owner: {
        select: {
          id: true,
          name: true,
          image: true,
          hostStatus: true,
        },
      },
      photos: true,
      amenities: true,
      reviews: {
        select: {
          overallRating: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });
}

export async function getPropertyById(id: string) {
  return prisma.property.findUnique({
    where: { id },
    include: {
      owner: {
        select: {
          id: true,
          name: true,
          image: true,
          hostStatus: true,
          createdAt: true,
        },
      },
      photos: {
        orderBy: { order: "asc" },
      },
      amenities: true,
      availability: {
        where: {
          isAvailable: false,
          date: {
            gte: new Date(),
          },
        },
      },
      reviews: {
        include: {
          user: {
            select: {
              id: true,
              name: true,
              image: true,
            },
          },
        },
        orderBy: { createdAt: "desc" },
      },
      bookings: {
        where: {
          status: { in: ["CONFIRMED", "CHECKED_IN"] },
          checkOut: { gte: new Date() },
        },
        select: {
          checkIn: true,
          checkOut: true,
        },
      },
    },
  });
}

// Réservations
export async function getBookingsByUser(userId: string) {
  return prisma.booking.findMany({
    where: { userId },
    include: {
      property: {
        include: {
          photos: {
            where: { isPrimary: true },
            take: 1,
          },
        },
      },
      payment: true,
      review: true,
    },
    orderBy: { createdAt: "desc" },
  });
}

export async function getBookingsByHost(hostId: string) {
  return prisma.booking.findMany({
    where: {
      property: {
        ownerId: hostId,
      },
    },
    include: {
      property: {
        include: {
          photos: {
            where: { isPrimary: true },
            take: 1,
          },
        },
      },
      user: {
        select: {
          id: true,
          name: true,
          image: true,
          phone: true,
        },
      },
      payment: true,
    },
    orderBy: { createdAt: "desc" },
  });
}

// Paiements
export async function getPendingPayments() {
  return prisma.payment.findMany({
    where: {
      status: "PENDING",
      method: { in: ["CCP", "WHATSAPP"] },
    },
    include: {
      booking: {
        include: {
          property: {
            select: {
              title: true,
            },
          },
          user: {
            select: {
              name: true,
              email: true,
              phone: true,
            },
          },
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });
}

// Notifications
export async function getUnreadNotifications(userId: string) {
  return prisma.notification.findMany({
    where: {
      userId,
      isRead: false,
    },
    orderBy: { createdAt: "desc" },
    take: 10,
  });
}

// Messages
export async function getMessagesByBooking(bookingId: string) {
  return prisma.message.findMany({
    where: { bookingId },
    include: {
      sender: {
        select: {
          id: true,
          name: true,
          image: true,
        },
      },
      attachments: true,
    },
    orderBy: { createdAt: "asc" },
  });
}

// Statistiques hôte
export async function getHostStats(hostId: string) {
  const [
    totalEarnings,
    pendingEarnings,
    totalBookings,
    upcomingBookings,
    propertyCount,
    averageRating,
  ] = await Promise.all([
    // Total des gains
    prisma.booking.aggregate({
      where: {
        property: { ownerId: hostId },
        status: { in: ["CONFIRMED", "CHECKED_OUT", "COMPLETED"] },
      },
      _sum: { hostEarnings: true },
    }),
    
    // Gains en attente
    prisma.booking.aggregate({
      where: {
        property: { ownerId: hostId },
        status: "CONFIRMED",
        checkOut: { gte: new Date() },
      },
      _sum: { hostEarnings: true },
    }),
    
    // Total des réservations
    prisma.booking.count({
      where: {
        property: { ownerId: hostId },
        status: { in: ["CONFIRMED", "CHECKED_OUT", "COMPLETED"] },
      },
    }),
    
    // Réservations à venir
    prisma.booking.count({
      where: {
        property: { ownerId: hostId },
        status: "CONFIRMED",
        checkIn: { gte: new Date() },
      },
    }),
    
    // Nombre de biens
    prisma.property.count({
      where: { ownerId: hostId },
    }),
    
    // Note moyenne
    prisma.review.aggregate({
      where: {
        property: { ownerId: hostId },
      },
      _avg: { overallRating: true },
    }),
  ]);
  
  return {
    totalEarnings: totalEarnings._sum.hostEarnings || 0,
    pendingEarnings: pendingEarnings._sum.hostEarnings || 0,
    totalBookings,
    upcomingBookings,
    propertyCount,
    averageRating: averageRating._avg.overallRating || 0,
  };
}

// Statistiques admin
export async function getAdminStats() {
  const [
    totalUsers,
    totalHosts,
    totalProperties,
    totalBookings,
    totalRevenue,
    pendingVerifications,
    pendingPayments,
  ] = await Promise.all([
    prisma.user.count(),
    prisma.user.count({ where: { role: "HOST" } }),
    prisma.property.count(),
    prisma.booking.count({ where: { status: { not: "CANCELLED" } } }),
    prisma.booking.aggregate({
      where: { status: { in: ["CONFIRMED", "CHECKED_OUT", "COMPLETED"] } },
      _sum: { totalAmount: true },
    }),
    prisma.user.count({ where: { hostStatus: "PENDING" } }),
    prisma.payment.count({ where: { status: "PENDING" } }),
  ]);
  
  return {
    totalUsers,
    totalHosts,
    totalProperties,
    totalBookings,
    totalRevenue: totalRevenue._sum.totalAmount || 0,
    pendingVerifications,
    pendingPayments,
  };
}
