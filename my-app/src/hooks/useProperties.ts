import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import type { Property, Booking, ApiResponse } from "@/types";

// ============================================
// Hooks React Query pour les propriétés
// ============================================

const API_URL = "/api";

// Récupérer toutes les propriétés
export function useProperties(filters?: {
  type?: string;
  city?: string;
  minPrice?: number;
  maxPrice?: number;
  maxGuests?: number;
  instantBooking?: boolean;
  page?: number;
  perPage?: number;
}) {
  return useQuery({
    queryKey: ["properties", filters],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (filters?.type) params.append("type", filters.type);
      if (filters?.city) params.append("city", filters.city);
      if (filters?.minPrice) params.append("minPrice", filters.minPrice.toString());
      if (filters?.maxPrice) params.append("maxPrice", filters.maxPrice.toString());
      if (filters?.maxGuests) params.append("maxGuests", filters.maxGuests.toString());
      if (filters?.instantBooking) params.append("instantBooking", "true");
      if (filters?.page) params.append("page", filters.page.toString());
      if (filters?.perPage) params.append("perPage", filters.perPage.toString());

      const { data } = await axios.get<ApiResponse<Property[]>>(
        `${API_URL}/properties?${params.toString()}`
      );
      return data;
    },
  });
}

// Récupérer une propriété par ID
export function useProperty(id: string) {
  return useQuery({
    queryKey: ["property", id],
    queryFn: async () => {
      const { data } = await axios.get<ApiResponse<Property>>(
        `${API_URL}/properties/${id}`
      );
      return data;
    },
    enabled: !!id,
  });
}

// Créer une propriété (hôte)
export function useCreateProperty() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (propertyData: Partial<Property>) => {
      const { data } = await axios.post<ApiResponse<Property>>(
        `${API_URL}/properties`,
        propertyData
      );
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["properties"] });
    },
  });
}

// Mettre à jour une propriété
export function useUpdateProperty() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      data: propertyData,
    }: {
      id: string;
      data: Partial<Property>;
    }) => {
      const { data } = await axios.put<ApiResponse<Property>>(
        `${API_URL}/properties/${id}`,
        propertyData
      );
      return data;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["properties"] });
      queryClient.invalidateQueries({ queryKey: ["property", variables.id] });
    },
  });
}

// Supprimer une propriété
export function useDeleteProperty() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const { data } = await axios.delete<ApiResponse<void>>(
        `${API_URL}/properties/${id}`
      );
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["properties"] });
    },
  });
}

// ============================================
// Hooks pour les réservations
// ============================================

// Récupérer les réservations de l'utilisateur
export function useBookings(params?: { status?: string; asHost?: boolean }) {
  return useQuery({
    queryKey: ["bookings", params],
    queryFn: async () => {
      const queryParams = new URLSearchParams();
      if (params?.status) queryParams.append("status", params.status);
      if (params?.asHost) queryParams.append("asHost", "true");

      const { data } = await axios.get<ApiResponse<Booking[]>>(
        `${API_URL}/bookings?${queryParams.toString()}`
      );
      return data;
    },
  });
}

// Créer une réservation
export function useCreateBooking() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (bookingData: {
      propertyId: string;
      checkIn: string;
      checkOut: string;
      guests: number;
      guestDetails: { adults: number; children: number; infants: number };
      paymentMethod: string;
    }) => {
      const { data } = await axios.post<ApiResponse<Booking>>(
        `${API_URL}/bookings`,
        bookingData
      );
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bookings"] });
    },
  });
}

// ============================================
// Hooks pour les paiements
// ============================================

// Upload preuve de paiement
export function useUploadPaymentProof() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      bookingId,
      file,
      ccpTransactionNum,
    }: {
      bookingId: string;
      file: File;
      ccpTransactionNum?: string;
    }) => {
      const formData = new FormData();
      formData.append("bookingId", bookingId);
      formData.append("file", file);
      if (ccpTransactionNum) formData.append("ccpTransactionNum", ccpTransactionNum);

      const { data } = await axios.post<ApiResponse<{ fileUrl: string }>>(
        `${API_URL}/payments`,
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bookings"] });
    },
  });
}
