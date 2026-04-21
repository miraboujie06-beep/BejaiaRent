// ============================================
// Types TypeScript pour BejaiaRent.dz
// ============================================

import { 
  UserRole, 
  HostStatus, 
  PropertyType, 
  PropertyStatus,
  BookingStatus,
  PaymentMethod,
  PaymentStatus,
  Transmission,
  FuelType,
  AmenityCategory,
  NotificationType,
  DisputeType,
  DisputeStatus
} from "@prisma/client";

// ============================================
// TYPES UTILISATEUR
// ============================================

export interface User {
  id: string;
  email: string;
  emailVerified?: Date | null;
  phone?: string | null;
  phoneVerified: boolean;
  name?: string | null;
  firstName?: string | null;
  lastName?: string | null;
  image?: string | null;
  role: UserRole;
  hostStatus: HostStatus;
  hostVerifiedAt?: Date | null;
  address?: string | null;
  city: string;
  wilaya: string;
  preferredLanguage: string;
  preferredCurrency: string;
  twoFactorEnabled: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserWithRelations extends User {
  properties?: Property[];
  bookings?: Booking[];
  reviews?: Review[];
  notifications?: Notification[];
}

// ============================================
// TYPES BIEN (PROPERTY)
// ============================================

export interface Property {
  id: string;
  type: PropertyType;
  ownerId: string;
  owner?: User;
  title: string;
  titleAr?: string | null;
  description: string;
  descriptionAr?: string | null;
  address: string;
  city: string;
  wilaya: string;
  postalCode?: string | null;
  latitude: number;
  longitude: number;
  photos: PropertyPhoto[];
  pricePerNight: number;
  priceHighSeason?: number | null;
  priceLowSeason?: number | null;
  cleaningFee?: number | null;
  securityDeposit?: number | null;
  maxGuests: number;
  bedrooms?: number | null;
  beds?: number | null;
  bathrooms?: number | null;
  // Voiture
  carBrand?: string | null;
  carModel?: string | null;
  carYear?: number | null;
  carTransmission?: Transmission | null;
  carFuelType?: FuelType | null;
  carSeats?: number | null;
  carDoors?: number | null;
  carMileage?: number | null;
  carInsuranceIncluded?: boolean | null;
  // Équipements
  amenities: Amenity[];
  houseRules?: string | null;
  checkInTime: string;
  checkOutTime: string;
  minNights: number;
  maxNights?: number | null;
  instantBooking: boolean;
  status: PropertyStatus;
  viewCount: number;
  bookingCount: number;
  totalRevenue: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface PropertyPhoto {
  id: string;
  propertyId: string;
  url: string;
  caption?: string | null;
  isPrimary: boolean;
  order: number;
}

export interface Amenity {
  id: string;
  name: string;
  nameAr?: string | null;
  icon?: string | null;
  category: AmenityCategory;
}

export interface Availability {
  id: string;
  propertyId: string;
  date: Date;
  isAvailable: boolean;
  price?: number | null;
  note?: string | null;
}

// ============================================
// TYPES RÉSERVATION
// ============================================

export interface Booking {
  id: string;
  propertyId: string;
  property?: Property;
  userId: string;
  user?: User;
  checkIn: Date;
  checkOut: Date;
  nights: number;
  guests: number;
  guestDetails?: {
    adults: number;
    children: number;
    infants: number;
  } | null;
  pricePerNight: number;
  subtotal: number;
  cleaningFee: number;
  securityDeposit: number;
  serviceFee: number;
  totalAmount: number;
  platformCommission: number;
  hostEarnings: number;
  status: BookingStatus;
  bookingType: "INSTANT" | "REQUEST";
  hostResponse?: "ACCEPTED" | "DECLINED" | null;
  hostRespondedAt?: Date | null;
  hostResponseNote?: string | null;
  contractUrl?: string | null;
  contractSignedAt?: Date | null;
  createdAt: Date;
  updatedAt: Date;
  cancelledAt?: Date | null;
  cancellationReason?: string | null;
}

// ============================================
// TYPES PAIEMENT
// ============================================

export interface Payment {
  id: string;
  bookingId: string;
  booking?: Booking;
  method: PaymentMethod;
  status: PaymentStatus;
  amount: number;
  currency: string;
  transactionId?: string | null;
  gatewayResponse?: unknown | null;
  // CCP
  ccpAccountNumber?: string | null;
  ccpReceiptUrl?: string | null;
  ccpTransactionNum?: string | null;
  // WhatsApp
  whatsappProofUrl?: string | null;
  whatsappMessageId?: string | null;
  // Validation
  validatedBy?: string | null;
  validatedAt?: Date | null;
  validationNotes?: string | null;
  // Remboursement
  refundedAt?: Date | null;
  refundAmount?: number | null;
  refundReason?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

// ============================================
// TYPES AVIS
// ============================================

export interface Review {
  id: string;
  bookingId: string;
  booking?: Booking;
  userId: string;
  user?: User;
  propertyId: string;
  property?: Property;
  overallRating: number;
  cleanliness?: number | null;
  communication?: number | null;
  checkIn?: number | null;
  accuracy?: number | null;
  location?: number | null;
  value?: number | null;
  carCondition?: number | null;
  carCleanliness?: number | null;
  comment: string;
  commentAr?: string | null;
  hostResponse?: string | null;
  hostRespondedAt?: Date | null;
  isVisible: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// ============================================
// TYPES MESSAGERIE
// ============================================

export interface Message {
  id: string;
  bookingId?: string | null;
  booking?: Booking | null;
  senderId: string;
  sender?: User;
  receiverId: string;
  receiver?: User;
  content: string;
  contentAr?: string | null;
  attachments: MessageAttachment[];
  isRead: boolean;
  readAt?: Date | null;
  createdAt: Date;
}

export interface MessageAttachment {
  id: string;
  messageId: string;
  url: string;
  type: string;
  name: string;
  size: number;
}

// ============================================
// TYPES NOTIFICATIONS
// ============================================

export interface Notification {
  id: string;
  userId: string;
  user?: User;
  type: NotificationType;
  title: string;
  titleAr?: string | null;
  message: string;
  messageAr?: string | null;
  data?: unknown | null;
  actionUrl?: string | null;
  emailSent: boolean;
  emailSentAt?: Date | null;
  pushSent: boolean;
  pushSentAt?: Date | null;
  whatsappSent: boolean;
  whatsappSentAt?: Date | null;
  smsSent: boolean;
  smsSentAt?: Date | null;
  isRead: boolean;
  readAt?: Date | null;
  createdAt: Date;
}

// ============================================
// TYPES LITIGES
// ============================================

export interface Dispute {
  id: string;
  bookingId: string;
  booking?: Booking;
  createdById: string;
  createdBy?: User;
  assignedToId?: string | null;
  assignedTo?: User | null;
  type: DisputeType;
  reason: string;
  status: DisputeStatus;
  resolution?: string | null;
  resolutionAmount?: number | null;
  resolvedAt?: Date | null;
  evidenceUrls: string[];
  createdAt: Date;
  updatedAt: Date;
}

// ============================================
// TYPES RECHERCHE
// ============================================

export interface SearchFilters {
  type?: PropertyType | "ALL";
  city?: string;
  checkIn?: Date;
  checkOut?: Date;
  guests?: number;
  minPrice?: number;
  maxPrice?: number;
  bedrooms?: number;
  amenities?: string[];
  instantBooking?: boolean;
  carTransmission?: Transmission;
  carFuelType?: FuelType;
}

export interface SearchResult {
  properties: Property[];
  total: number;
  page: number;
  perPage: number;
  totalPages: number;
}

// ============================================
// TYPES DASHBOARD
// ============================================

export interface DashboardStats {
  totalRevenue: number;
  totalBookings: number;
  totalProperties: number;
  occupancyRate: number;
  averageRating: number;
  pendingPayments: number;
  pendingVerifications: number;
}

export interface HostStats {
  totalEarnings: number;
  pendingEarnings: number;
  totalBookings: number;
  upcomingBookings: number;
  averageRating: number;
  propertyCount: number;
}

// ============================================
// TYPES API RESPONSE
// ============================================

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  meta?: {
    page?: number;
    perPage?: number;
    total?: number;
    totalPages?: number;
  };
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    perPage: number;
    total: number;
    totalPages: number;
  };
}

// ============================================
// TYPES FORMULAIRES
// ============================================

export interface PropertyFormData {
  type: PropertyType;
  title: string;
  titleAr?: string;
  description: string;
  descriptionAr?: string;
  address: string;
  city: string;
  wilaya: string;
  latitude: number;
  longitude: number;
  pricePerNight: number;
  maxGuests: number;
  bedrooms?: number;
  beds?: number;
  bathrooms?: number;
  // Voiture
  carBrand?: string;
  carModel?: string;
  carYear?: number;
  carTransmission?: Transmission;
  carFuelType?: FuelType;
  carSeats?: number;
  // Options
  instantBooking: boolean;
  houseRules?: string;
  amenities: string[];
}

export interface BookingFormData {
  propertyId: string;
  checkIn: Date;
  checkOut: Date;
  guests: number;
  guestDetails: {
    adults: number;
    children: number;
    infants: number;
  };
  paymentMethod: PaymentMethod;
}

export interface PaymentFormData {
  bookingId: string;
  method: PaymentMethod;
  // CCP
  ccpAccountNumber?: string;
  ccpReceipt?: File;
  ccpTransactionNum?: string;
  // WhatsApp
  whatsappProof?: File;
}

// ============================================
// TYPES AUTHENTIFICATION
// ============================================

export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone?: string;
}

export interface AuthResponse {
  user: User;
  token: string;
  expiresAt: Date;
}

// ============================================
// TYPES CARTE
// ============================================

export interface MapMarker {
  id: string;
  lat: number;
  lng: number;
  title: string;
  price: number;
  image?: string;
  type: PropertyType;
}

// ============================================
// TYPES WHATSAPP
// ============================================

export interface WhatsAppMessage {
  to: string;
  body: string;
  mediaUrl?: string;
}

export interface WhatsAppWebhookPayload {
  messageId: string;
  from: string;
  body: string;
  timestamp: number;
  mediaUrl?: string;
  mediaType?: string;
}
