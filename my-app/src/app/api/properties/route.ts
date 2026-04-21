import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

// ============================================
// API Routes - Properties
// GET /api/properties - Liste des biens
// POST /api/properties - Créer un bien (hôte)
// ============================================

// Schéma de validation
const propertySchema = z.object({
  type: z.enum(["APARTMENT", "HOUSE", "VILLA", "STUDIO", "ROOM", "CAR", "VAN", "SUV", "MOTORCYCLE"]),
  title: z.string().min(3).max(100),
  titleAr: z.string().optional(),
  description: z.string().min(10).max(5000),
  descriptionAr: z.string().optional(),
  address: z.string().min(5),
  city: z.string().min(2),
  wilaya: z.string().min(2),
  latitude: z.number(),
  longitude: z.number(),
  pricePerNight: z.number().positive(),
  priceHighSeason: z.number().positive().optional(),
  priceLowSeason: z.number().positive().optional(),
  cleaningFee: z.number().min(0).optional(),
  securityDeposit: z.number().min(0).optional(),
  maxGuests: z.number().positive(),
  bedrooms: z.number().min(0).optional(),
  beds: z.number().min(0).optional(),
  bathrooms: z.number().min(0).optional(),
  // Voiture
  carBrand: z.string().optional(),
  carModel: z.string().optional(),
  carYear: z.number().optional(),
  carTransmission: z.enum(["MANUAL", "AUTOMATIC"]).optional(),
  carFuelType: z.enum(["GASOLINE", "DIESEL", "ELECTRIC", "HYBRID"]).optional(),
  carSeats: z.number().optional(),
  carDoors: z.number().optional(),
  carMileage: z.number().optional(),
  carInsuranceIncluded: z.boolean().optional(),
  houseRules: z.string().optional(),
  checkInTime: z.string().default("14:00"),
  checkOutTime: z.string().default("11:00"),
  minNights: z.number().default(1),
  maxNights: z.number().optional(),
  instantBooking: z.boolean().default(false),
  amenityIds: z.array(z.string()).optional(),
});

// GET - Liste des biens avec filtres
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    
    // Paramètres de filtrage
    const type = searchParams.get("type");
    const city = searchParams.get("city");
    const minPrice = searchParams.get("minPrice");
    const maxPrice = searchParams.get("maxPrice");
    const maxGuests = searchParams.get("maxGuests");
    const instantBooking = searchParams.get("instantBooking");
    const page = parseInt(searchParams.get("page") || "1");
    const perPage = parseInt(searchParams.get("perPage") || "12");
    
    // Construction du where
    const where: any = {
      status: "ACTIVE",
    };
    
    if (type && type !== "ALL") {
      where.type = type;
    }
    
    if (city) {
      where.city = {
        contains: city,
        mode: "insensitive",
      };
    }
    
    if (minPrice || maxPrice) {
      where.pricePerNight = {};
      if (minPrice) where.pricePerNight.gte = parseFloat(minPrice);
      if (maxPrice) where.pricePerNight.lte = parseFloat(maxPrice);
    }
    
    if (maxGuests) {
      where.maxGuests = {
        gte: parseInt(maxGuests),
      };
    }
    
    if (instantBooking === "true") {
      where.instantBooking = true;
    }
    
    // Compter le total
    const total = await prisma.property.count({ where });
    
    // Récupérer les biens
    const properties = await prisma.property.findMany({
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
        photos: {
          orderBy: { order: "asc" },
        },
        amenities: true,
        reviews: {
          select: {
            overallRating: true,
          },
        },
        _count: {
          select: {
            reviews: true,
          },
        },
      },
      skip: (page - 1) * perPage,
      take: perPage,
      orderBy: { createdAt: "desc" },
    });
    
    // Calculer la note moyenne pour chaque bien
    const propertiesWithRating = properties.map((property) => {
      const ratings = property.reviews.map((r) => r.overallRating);
      const averageRating = ratings.length
        ? ratings.reduce((a, b) => a + b, 0) / ratings.length
        : 0;
      
      return {
        ...property,
        averageRating: Math.round(averageRating * 10) / 10,
        reviewCount: property._count.reviews,
        reviews: undefined,
        _count: undefined,
      };
    });
    
    return NextResponse.json({
      success: true,
      data: propertiesWithRating,
      meta: {
        page,
        perPage,
        total,
        totalPages: Math.ceil(total / perPage),
      },
    });
  } catch (error) {
    console.error("Error fetching properties:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch properties" },
      { status: 500 }
    );
  }
}

// POST - Créer un nouveau bien (hôte uniquement)
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }
    
    // Vérifier que l'utilisateur est un hôte vérifié
    if (session.user.role !== "HOST" && session.user.role !== "ADMIN") {
      return NextResponse.json(
        { success: false, error: "Only hosts can create properties" },
        { status: 403 }
      );
    }
    
    const body = await request.json();
    
    // Validation
    const validatedData = propertySchema.parse(body);
    
    // Créer le bien
    const property = await prisma.property.create({
      data: {
        ...validatedData,
        ownerId: session.user.id,
        status: "PENDING", // En attente de modération
        amenities: validatedData.amenityIds
          ? {
              connect: validatedData.amenityIds.map((id) => ({ id })),
            }
          : undefined,
      },
      include: {
        owner: {
          select: {
            id: true,
            name: true,
            image: true,
          },
        },
        photos: true,
        amenities: true,
      },
    });
    
    // Créer une notification pour l'admin
    await prisma.notification.create({
      data: {
        userId: session.user.id,
        type: "BOOKING_CREATED",
        title: "Nouveau bien en attente de modération",
        titleAr: "مكان جديد في انتظار المراجعة",
        message: `Le bien "${property.title}" a été créé et est en attente de modération.`,
        messageAr: `تم إنشاء المكان "${property.title}" وهو في انتظار المراجعة.`,
      },
    });
    
    return NextResponse.json(
      { success: true, data: property },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: "Validation error", details: error.errors },
        { status: 400 }
      );
    }
    
    console.error("Error creating property:", error);
    return NextResponse.json(
      { success: false, error: "Failed to create property" },
      { status: 500 }
    );
  }
}
