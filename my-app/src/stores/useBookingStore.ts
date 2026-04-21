import { create } from "zustand";
import { persist } from "zustand/middleware";
import { PaymentMethod } from "@prisma/client";

// ============================================
// Store de réservation - Zustand
// ============================================

interface BookingState {
  // Étape actuelle
  step: 1 | 2 | 3 | 4;
  
  // Données de la réservation
  propertyId: string | null;
  checkIn: Date | null;
  checkOut: Date | null;
  nights: number;
  guests: number;
  guestDetails: {
    adults: number;
    children: number;
    infants: number;
  };
  
  // Prix
  pricePerNight: number;
  subtotal: number;
  cleaningFee: number;
  serviceFee: number;
  totalAmount: number;
  
  // Paiement
  paymentMethod: PaymentMethod | null;
  
  // Actions
  setStep: (step: 1 | 2 | 3 | 4) => void;
  setProperty: (propertyId: string, pricePerNight: number) => void;
  setDates: (checkIn: Date, checkOut: Date) => void;
  setGuests: (guests: number, details: BookingState["guestDetails"]) => void;
  setPaymentMethod: (method: PaymentMethod) => void;
  calculateTotals: () => void;
  resetBooking: () => void;
}

export const useBookingStore = create<BookingState>()(
  persist(
    (set, get) => ({
      // État initial
      step: 1,
      propertyId: null,
      checkIn: null,
      checkOut: null,
      nights: 0,
      guests: 2,
      guestDetails: {
        adults: 2,
        children: 0,
        infants: 0,
      },
      pricePerNight: 0,
      subtotal: 0,
      cleaningFee: 0,
      serviceFee: 0,
      totalAmount: 0,
      paymentMethod: null,
      
      // Actions
      setStep: (step) => set({ step }),
      
      setProperty: (propertyId, pricePerNight) =>
        set({ propertyId, pricePerNight }),
      
      setDates: (checkIn, checkOut) => {
        const nights = Math.ceil(
          (checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24)
        );
        set({ checkIn, checkOut, nights });
        get().calculateTotals();
      },
      
      setGuests: (guests, details) => set({ guests, guestDetails: details }),
      
      setPaymentMethod: (paymentMethod) => set({ paymentMethod }),
      
      calculateTotals: () => {
        const { pricePerNight, nights } = get();
        const subtotal = pricePerNight * nights;
        const cleaningFee = 1500; // À récupérer du bien
        const serviceFee = subtotal * 0.15; // Commission 15%
        const totalAmount = subtotal + cleaningFee + serviceFee;
        
        set({
          subtotal,
          cleaningFee,
          serviceFee,
          totalAmount,
        });
      },
      
      resetBooking: () =>
        set({
          step: 1,
          propertyId: null,
          checkIn: null,
          checkOut: null,
          nights: 0,
          guests: 2,
          guestDetails: {
            adults: 2,
            children: 0,
            infants: 0,
          },
          pricePerNight: 0,
          subtotal: 0,
          cleaningFee: 0,
          serviceFee: 0,
          totalAmount: 0,
          paymentMethod: null,
        }),
    }),
    {
      name: "bejaia-rent-booking",
    }
  )
);
