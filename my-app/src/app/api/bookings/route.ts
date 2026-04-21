import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

// ============================================
// API Routes - Bookings
// GET /api/bookings - Liste des réservations
// POST /api/bookings - Créer une réservation
// ============================================

const bookingSchema = z.object({
  propertyId: z.string(),
  checkIn: z.string().datetime(),
  checkOut: z.string().datetime(),
  guests: z.number().min(1),
  guestDetails: z.object({
    adults: z.number(),
    children: z.number(),
    infants: z.number(),
  }),
  paymentMethod: z.enum(["CREDIT_CARD", "CCP", "WHATSAPP", "CASH_ON_ARRIVAL"]),
});

// GET - Liste des réservations
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");
    const asHost = searchParams.get("asHost") === "true";

    const where: any = {};

    if (asHost && (session.user.role === "HOST" || session.user.role === "ADMIN")) {
      // Réservations des biens de l'hôte
      where.property = {
        ownerId: session.user.id,
      };
    } else {
      // Réservations du client
      where.userId = session.user.id;
    }

    if (status) {
      where.status = status;
    }

    const bookings = await prisma.booking.findMany({
      where,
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
            email: true,
            phone: true,
            image: true,
          },
        },
        payment: true,
        review: true,
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({
      success: true,
      data: bookings,
    });
  } catch (error) {
    console.error("Error fetching bookings:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch bookings" },
      { status: 500 }
    );
  }
}

// POST - Créer une réservation
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await request.json();
    
    // Validation
    const validatedData = bookingSchema.parse(body);

    // Vérifier que le bien existe
    const property = await prisma.property.findUnique({
      where: { id: validatedData.propertyId },
    });

    if (!property) {
      return NextResponse.json(
        { success: false, error: "Property not found" },
        { status: 404 }
      );
    }

    // Vérifier les disponibilités
    const checkIn = new Date(validatedData.checkIn);
    const checkOut = new Date(validatedData.checkOut);
    const nights = Math.ceil(
      (checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24)
    );

    if (nights < 1) {
      return NextResponse.json(
        { success: false, error: "Invalid dates" },
        { status: 400 }
      );
    }

    // Vérifier que les dates ne sont pas déjà réservées
    const existingBooking = await prisma.booking.findFirst({
      where: {
        propertyId: validatedData.propertyId,
        status: { in: ["CONFIRMED", "PENDING"] },
        OR: [
          {
            checkIn: { lte: checkOut },
            checkOut: { gte: checkIn },
          },
        ],
      },
    });

    if (existingBooking) {
      return NextResponse.json(
        { success: false, error: "Dates not available" },
        { status: 400 }
      );
    }

    // Calculer les prix
    const subtotal = property.pricePerNight * nights;
    const platformCommission = subtotal * 0.15; // 15% commission
    const hostEarnings = subtotal * 0.85;
    const totalAmount = subtotal + (property.cleaningFee || 0) + platformCommission;

    // Créer la réservation
    const booking = await prisma.booking.create({
      data: {
        propertyId: validatedData.propertyId,
        userId: session.user.id,
        checkIn,
        checkOut,
        nights,
        guests: validatedData.guests,
        guestDetails: validatedData.guestDetails,
        pricePerNight: property.pricePerNight,
        subtotal,
        cleaningFee: property.cleaningFee || 0,
        securityDeposit: property.securityDeposit || 0,
        serviceFee: platformCommission,
        totalAmount,
        platformCommission,
        hostEarnings,
        status: property.instantBooking ? "CONFIRMED" : "PENDING",
        bookingType: property.instantBooking ? "INSTANT" : "REQUEST",
      },
      include: {
        property: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true,
          },
        },
      },
    });

    // Créer le paiement
    await prisma.payment.create({
      data: {
        bookingId: booking.id,
        method: validatedData.paymentMethod,
        status: validatedData.paymentMethod === "CASH_ON_ARRIVAL" ? "PENDING" : "PENDING",
        amount: totalAmount,
        currency: "DZD",
      },
    });

    // Créer des notifications
    await prisma.notification.create({
      data: {
        userId: session.user.id,
        type: "BOOKING_CREATED",
        title: property.instantBooking ? "Réservation confirmée" : "Demande de réservation envoyée",
        titleAr: property.instantBooking ? "تم تأكيد الحجز" : "تم إرسال طلب الحجز",
        message: `Votre réservation pour ${property.title} a été ${property.instantBooking ? "confirmée" : "envoyée"}.`,
        messageAr: `تم ${property.instantBooking ? "تأكيد" : "إرسال"} حجزك لـ ${property.titleAr || property.title}.`,
        data: { bookingId: booking.id },
      },
    });

    // Notifier l'hôte
    await prisma.notification.create({
      data: {
        userId: property.ownerId,
        type: "BOOKING_CREATED",
        title: "Nouvelle réservation",
        titleAr: "حجز جديد",
        message: `Nouvelle réservation pour ${property.title}.`,
        messageAr: `حجز جديد لـ ${property.titleAr || property.title}.`,
        data: { bookingId: booking.id },
      },
    });

    return NextResponse.json(
      { success: true, data: booking },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: "Validation error", details: error.errors },
        { status: 400 }
      );
    }

    console.error("Error creating booking:", error);
    return NextResponse.json(
      { success: false, error: "Failed to create booking" },
      { status: 500 }
    );
  }
}
