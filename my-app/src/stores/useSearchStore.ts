import { create } from "zustand";
import { persist } from "zustand/middleware";

// ============================================
// Store de recherche - Zustand
// ============================================

interface SearchState {
  // Filtres
  type: "ALL" | "APARTMENT" | "CAR" | "HOUSE" | "VILLA" | "STUDIO";
  location: string;
  checkIn: Date | null;
  checkOut: Date | null;
  guests: number;
  minPrice: number | null;
  maxPrice: number | null;
  amenities: string[];
  instantBooking: boolean;
  
  // Actions
  setType: (type: SearchState["type"]) => void;
  setLocation: (location: string) => void;
  setDates: (checkIn: Date | null, checkOut: Date | null) => void;
  setGuests: (guests: number) => void;
  setPriceRange: (min: number | null, max: number | null) => void;
  toggleAmenity: (amenityId: string) => void;
  setInstantBooking: (value: boolean) => void;
  resetFilters: () => void;
}

export const useSearchStore = create<SearchState>()(
  persist(
    (set) => ({
      // État initial
      type: "ALL",
      location: "",
      checkIn: null,
      checkOut: null,
      guests: 2,
      minPrice: null,
      maxPrice: null,
      amenities: [],
      instantBooking: false,
      
      // Actions
      setType: (type) => set({ type }),
      
      setLocation: (location) => set({ location }),
      
      setDates: (checkIn, checkOut) => set({ checkIn, checkOut }),
      
      setGuests: (guests) => set({ guests }),
      
      setPriceRange: (minPrice, maxPrice) => set({ minPrice, maxPrice }),
      
      toggleAmenity: (amenityId) =>
        set((state) => ({
          amenities: state.amenities.includes(amenityId)
            ? state.amenities.filter((id) => id !== amenityId)
            : [...state.amenities, amenityId],
        })),
      
      setInstantBooking: (instantBooking) => set({ instantBooking }),
      
      resetFilters: () =>
        set({
          type: "ALL",
          location: "",
          checkIn: null,
          checkOut: null,
          guests: 2,
          minPrice: null,
          maxPrice: null,
          amenities: [],
          instantBooking: false,
        }),
    }),
    {
      name: "bejaia-rent-search",
      partialize: (state) => ({
        type: state.type,
        location: state.location,
        guests: state.guests,
      }),
    }
  )
);
