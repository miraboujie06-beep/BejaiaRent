import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

// ============================================
// API Routes - Payments
// GET /api/payments - Liste des paiements (admin)
// POST /api/payments/upload - Upload preuve de paiement
// ============================================

// GET - Liste des paiements (admin uniquement)
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    // Vérifier que l'utilisateur est admin
    if (session.user.role !== "ADMIN" && session.user.role !== "SUPER_ADMIN") {
      return NextResponse.json(
        { success: false, error: "Forbidden" },
        { status: 403 }
      );
    }

    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");
    const method = searchParams.get("method");

    const where: any = {};

    if (status) {
      where.status = status;
    }

    if (method) {
      where.method = method;
    }

    const payments = await prisma.payment.findMany({
      where,
      include: {
        booking: {
          include: {
            property: {
              select: {
                title: true,
                titleAr: true,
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

    return NextResponse.json({
      success: true,
      data: payments,
    });
  } catch (error) {
    console.error("Error fetching payments:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch payments" },
      { status: 500 }
    );
  }
}

// POST - Upload preuve de paiement (CCP/WhatsApp)
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    const formData = await request.formData();
    const bookingId = formData.get("bookingId") as string;
    const file = formData.get("file") as File;
    const ccpTransactionNum = formData.get("ccpTransactionNum") as string;

    if (!bookingId || !file) {
      return NextResponse.json(
        { success: false, error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Vérifier que la réservation existe et appartient à l'utilisateur
    const booking = await prisma.booking.findFirst({
      where: {
        id: bookingId,
        userId: session.user.id,
      },
    });

    if (!booking) {
      return NextResponse.json(
        { success: false, error: "Booking not found" },
        { status: 404 }
      );
    }

    // Upload du fichier (simulation - à remplacer par Cloudinary/S3)
    // const uploadResult = await uploadToCloudinary(file);
    const fileUrl = `https://example.com/uploads/${file.name}`;

    // Mettre à jour le paiement
    const payment = await prisma.payment.updateMany({
      where: { bookingId },
      data: {
        ccpReceiptUrl: fileUrl,
        ccpTransactionNum: ccpTransactionNum || null,
        status: "PENDING",
      },
    });

    // Créer une notification pour l'admin
    await prisma.notification.create({
      data: {
        userId: session.user.id,
        type: "PAYMENT_RECEIVED",
        title: "Preuve de paiement reçue",
        titleAr: "تم استلام إثبات الدفع",
        message: `Une preuve de paiement a été uploadée pour la réservation ${bookingId}.`,
        messageAr: `تم رفع إثبات دفع للحجز ${bookingId}.`,
        data: { bookingId, paymentId: payment },
      },
    });

    return NextResponse.json({
      success: true,
      message: "Payment proof uploaded successfully",
      data: { fileUrl },
    });
  } catch (error) {
    console.error("Error uploading payment proof:", error);
    return NextResponse.json(
      { success: false, error: "Failed to upload payment proof" },
      { status: 500 }
    );
  }
}
