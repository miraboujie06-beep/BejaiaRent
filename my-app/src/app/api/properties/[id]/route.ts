import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

// ============================================
// API Routes - Property Detail
// GET /api/properties/[id] - Détails d'un bien
// PUT /api/properties/[id] - Modifier un bien
// DELETE /api/properties/[id] - Supprimer un bien
// ============================================

// GET - Détails d'un bien
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    
    const property = await prisma.property.findUnique({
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
        _count: {
          select: {
            reviews: true,
          },
        },
      },
    });
    
    if (!property) {
      return NextResponse.json(
        { success: false, error: "Property not found" },
        { status: 404 }
      );
    }
    
    // Incrémenter le compteur de vues
    await prisma.property.update({
      where: { id },
      data: { viewCount: { increment: 1 } },
    });
    
    // Calculer la note moyenne
    const ratings = property.reviews.map((r) => r.overallRating);
    const averageRating = ratings.length
      ? ratings.reduce((a, b) => a + b, 0) / ratings.length
      : 0;
    
    // Calculer les statistiques de notes
    const ratingCounts = [5, 4, 3, 2, 1].map((star) => ({
      star,
      count: ratings.filter((r) => r === star).length,
    }));
    
    return NextResponse.json({
      success: true,
      data: {
        ...property,
        averageRating: Math.round(averageRating * 10) / 10,
        reviewCount: property._count.reviews,
        ratingDistribution: ratingCounts,
        _count: undefined,
      },
    });
  } catch (error) {
    console.error("Error fetching property:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch property" },
      { status: 500 }
    );
  }
}

// PUT - Modifier un bien (propriétaire ou admin uniquement)
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }
    
    const { id } = params;
    const existingProperty = await prisma.property.findUnique({
      where: { id },
      select: { ownerId: true },
    });
    
    if (!existingProperty) {
      return NextResponse.json(
        { success: false, error: "Property not found" },
        { status: 404 }
      );
    }
    
    // Vérifier les permissions
    const isOwner = existingProperty.ownerId === session.user.id;
    const isAdmin = session.user.role === "ADMIN" || session.user.role === "SUPER_ADMIN";
    
    if (!isOwner && !isAdmin) {
      return NextResponse.json(
        { success: false, error: "Forbidden" },
        { status: 403 }
      );
    }
    
    const body = await request.json();
    
    // Mettre à jour le bien
    const updatedProperty = await prisma.property.update({
      where: { id },
      data: {
        ...body,
        // Si modifié par le propriétaire, remettre en attente de modération
        status: isOwner && !isAdmin ? "PENDING" : undefined,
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
    
    return NextResponse.json({
      success: true,
      data: updatedProperty,
    });
  } catch (error) {
    console.error("Error updating property:", error);
    return NextResponse.json(
      { success: false, error: "Failed to update property" },
      { status: 500 }
    );
  }
}

// DELETE - Supprimer un bien (propriétaire ou admin uniquement)
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }
    
    const { id } = params;
    const existingProperty = await prisma.property.findUnique({
      where: { id },
      select: { ownerId: true },
    });
    
    if (!existingProperty) {
      return NextResponse.json(
        { success: false, error: "Property not found" },
        { status: 404 }
      );
    }
    
    // Vérifier les permissions
    const isOwner = existingProperty.ownerId === session.user.id;
    const isAdmin = session.user.role === "ADMIN" || session.user.role === "SUPER_ADMIN";
    
    if (!isOwner && !isAdmin) {
      return NextResponse.json(
        { success: false, error: "Forbidden" },
        { status: 403 }
      );
    }
    
    // Supprimer le bien (les relations seront supprimées en cascade)
    await prisma.property.delete({
      where: { id },
    });
    
    return NextResponse.json({
      success: true,
      message: "Property deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting property:", error);
    return NextResponse.json(
      { success: false, error: "Failed to delete property" },
      { status: 500 }
    );
  }
}
