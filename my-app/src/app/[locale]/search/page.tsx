"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useTranslations, useLocale } from "next-intl";
import { motion } from "framer-motion";
import {
  Search,
  MapPin,
  Calendar,
  Users,
  SlidersHorizontal,
  Grid3X3,
  List,
  Star,
  Heart,
  Filter,
  X,
  ChevronDown,
  Car,
  Building2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn, formatPrice } from "@/lib/utils";
import { useSearchStore } from "@/stores";

// ============================================
// Page de recherche / Liste des biens
// ============================================

// Données de démo
const mockProperties = [
  {
    id: "1",
    type: "APARTMENT",
    title: "Appartement vue mer à Tichy",
    titleAr: "شقة بإطلالة بحرية في تيشي",
    location: "Tichy, Béjaïa",
    pricePerNight: 4500,
    rating: 4.9,
    reviews: 28,
    maxGuests: 4,
    bedrooms: 2,
    beds: 3,
    bathrooms: 1,
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800",
    instantBooking: true,
    amenities: ["Wi-Fi", "Climatisation", "Parking"],
  },
  {
    id: "2",
    type: "CAR",
    title: "Dacia Logan 2023",
    titleAr: "داسيا لوجان 2023",
    location: "Béjaïa Centre",
    pricePerNight: 3500,
    rating: 4.8,
    reviews: 15,
    maxGuests: 5,
    carTransmission: "MANUAL",
    carFuelType: "DIESEL",
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800",
    instantBooking: true,
    amenities: ["Climatisation", "GPS"],
  },
  {
    id: "3",
    type: "APARTMENT",
    title: "Studio moderne en centre-ville",
    titleAr: "استوديو حديث في وسط المدينة",
    location: "Béjaïa Centre",
    pricePerNight: 2800,
    rating: 4.7,
    reviews: 42,
    maxGuests: 2,
    bedrooms: 1,
    beds: 1,
    bathrooms: 1,
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800",
    instantBooking: false,
    amenities: ["Wi-Fi", "Cuisine"],
  },
  {
    id: "4",
    type: "CAR",
    title: "Hyundai Tucson SUV",
    titleAr: "هيونداي توسان دفع رباعي",
    location: "Aéroport Béjaïa",
    pricePerNight: 7500,
    rating: 4.9,
    reviews: 12,
    maxGuests: 7,
    carTransmission: "AUTOMATIC",
    carFuelType: "GASOLINE",
    image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800",
    instantBooking: true,
    amenities: ["Climatisation", "GPS", "Bluetooth"],
  },
  {
    id: "5",
    type: "VILLA",
    title: "Villa avec piscine à Sidi-Aïch",
    titleAr: "فيلا مع مسبح في سيدي عيش",
    location: "Sidi-Aïch, Béjaïa",
    pricePerNight: 12000,
    rating: 5.0,
    reviews: 8,
    maxGuests: 10,
    bedrooms: 4,
    beds: 6,
    bathrooms: 3,
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800",
    instantBooking: true,
    amenities: ["Piscine", "Wi-Fi", "Parking", "Climatisation"],
  },
  {
    id: "6",
    type: "APARTMENT",
    title: "Appartement familial à Soummam",
    titleAr: "شقة عائلية في سومام",
    location: "Soummam, Béjaïa",
    pricePerNight: 3800,
    rating: 4.6,
    reviews: 19,
    maxGuests: 6,
    bedrooms: 3,
    beds: 4,
    bathrooms: 2,
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800",
    instantBooking: false,
    amenities: ["Wi-Fi", "Climatisation", "Cuisine"],
  },
];

const priceRanges = [
  { min: 0, max: 3000, label: "0 - 3,000 DA" },
  { min: 3000, max: 5000, label: "3,000 - 5,000 DA" },
  { min: 5000, max: 8000, label: "5,000 - 8,000 DA" },
  { min: 8000, max: 15000, label: "8,000 - 15,000 DA" },
  { min: 15000, max: null, label: "15,000 DA+" },
];

const amenitiesList = [
  { id: "wifi", label: "Wi-Fi", labelAr: "واي فاي", icon: "Wifi" },
  { id: "ac", label: "Climatisation", labelAr: "تكييف", icon: "Wind" },
  { id: "parking", label: "Parking", labelAr: "موقف سيارات", icon: "Car" },
  { id: "pool", label: "Piscine", labelAr: "مسبح", icon: "Waves" },
  { id: "kitchen", label: "Cuisine", labelAr: "مطبخ", icon: "ChefHat" },
  { id: "tv", label: "TV", labelAr: "تلفزيون", icon: "Tv" },
];

export default function SearchPage() {
  const t = useTranslations();
  const locale = useLocale();
  const isRTL = locale === "ar";
  const searchParams = useSearchParams();
  
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [filteredProperties, setFilteredProperties] = useState(mockProperties);
  const [favorites, setFavorites] = useState<string[]>([]);
  
  // Filtres
  const [selectedType, setSelectedType] = useState<string>("ALL");
  const [selectedPriceRange, setSelectedPriceRange] = useState<string | null>(null);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [instantBookingOnly, setInstantBookingOnly] = useState(false);
  const [sortBy, setSortBy] = useState("recommended");

  // Appliquer les filtres
  useEffect(() => {
    let filtered = [...mockProperties];
    
    // Filtre par type
    if (selectedType !== "ALL") {
      filtered = filtered.filter((p) => p.type === selectedType);
    }
    
    // Filtre par prix
    if (selectedPriceRange) {
      const [min, max] = selectedPriceRange.split("-").map(Number);
      filtered = filtered.filter((p) => {
        if (max) return p.pricePerNight >= min && p.pricePerNight <= max;
        return p.pricePerNight >= min;
      });
    }
    
    // Filtre par équipements
    if (selectedAmenities.length > 0) {
      filtered = filtered.filter((p) =>
        selectedAmenities.every((a) =>
          p.amenities.some((pa) => pa.toLowerCase().includes(a.toLowerCase()))
        )
      );
    }
    
    // Filtre réservation instantanée
    if (instantBookingOnly) {
      filtered = filtered.filter((p) => p.instantBooking);
    }
    
    // Tri
    if (sortBy === "price-low") {
      filtered.sort((a, b) => a.pricePerNight - b.pricePerNight);
    } else if (sortBy === "price-high") {
      filtered.sort((a, b) => b.pricePerNight - a.pricePerNight);
    } else if (sortBy === "rating") {
      filtered.sort((a, b) => b.rating - a.rating);
    }
    
    setFilteredProperties(filtered);
  }, [selectedType, selectedPriceRange, selectedAmenities, instantBookingOnly, sortBy]);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  const toggleAmenity = (id: string) => {
    setSelectedAmenities((prev) =>
      prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Header de recherche */}
      <div className="sticky top-16 z-30 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Barre de recherche */}
            <div className="flex-1 flex gap-2">
              <div className="flex-1 relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder={isRTL ? "أين في بجاية؟" : "Où à Béjaïa ?"}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white"
                />
              </div>
              <div className="hidden sm:flex gap-2">
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder={isRTL ? "التواريخ" : "Dates"}
                    className="w-32 pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800"
                  />
                </div>
                <div className="relative">
                  <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder={isRTL ? "الضيوف" : "Voyageurs"}
                    className="w-32 pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800"
                  />
                </div>
              </div>
              <Button variant="premium" className="px-6">
                <Search className="w-5 h-5" />
              </Button>
            </div>

            {/* Bouton filtres mobile */}
            <Button
              variant="outline"
              className="lg:hidden"
              onClick={() => setShowFilters(!showFilters)}
            >
              <Filter className="w-5 h-5 mr-2" />
              {isRTL ? "الفلاتر" : "Filtres"}
            </Button>
          </div>

          {/* Filtres rapides */}
          <div className="flex items-center gap-2 mt-4 overflow-x-auto pb-2 scrollbar-hide">
            {[
              { id: "ALL", label: isRTL ? "الكل" : "Tout", icon: null },
              { id: "APARTMENT", label: isRTL ? "الشقق" : "Appartements", icon: Building2 },
              { id: "CAR", label: isRTL ? "السيارات" : "Voitures", icon: Car },
              { id: "VILLA", label: isRTL ? "الفلل" : "Villas", icon: Building2 },
            ].map((type) => (
              <button
                key={type.id}
                onClick={() => setSelectedType(type.id)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors",
                  selectedType === type.id
                    ? "bg-bejaia-500 text-white"
                    : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                )}
              >
                {type.icon && <type.icon className="w-4 h-4" />}
                {type.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex gap-6">
          {/* Sidebar Filtres */}
          <aside
            className={cn(
              "lg:w-64 flex-shrink-0",
              showFilters
                ? "fixed inset-0 z-40 bg-white dark:bg-gray-900 p-4 lg:relative lg:p-0 lg:bg-transparent"
                : "hidden lg:block"
            )}
          >
            {showFilters && (
              <div className="flex items-center justify-between mb-4 lg:hidden">
                <h2 className="text-lg font-semibold">
                  {isRTL ? "الفلاتر" : "Filtres"}
                </h2>
                <button onClick={() => setShowFilters(false)}>
                  <X className="w-6 h-6" />
                </button>
              </div>
            )}

            <div className="space-y-6">
              {/* Prix */}
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
                  {isRTL ? "نطاق السعر" : "Fourchette de prix"}
                </h3>
                <div className="space-y-2">
                  {priceRanges.map((range) => (
                    <label
                      key={range.label}
                      className="flex items-center gap-2 cursor-pointer"
                    >
                      <input
                        type="radio"
                        name="price"
                        checked={selectedPriceRange === `${range.min}-${range.max}`}
                        onChange={() =>
                          setSelectedPriceRange(`${range.min}-${range.max}`)
                        }
                        className="w-4 h-4 text-bejaia-600"
                      />
                      <span className="text-sm text-gray-700 dark:text-gray-300">
                        {range.label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Équipements */}
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
                  {isRTL ? "المرافق" : "Équipements"}
                </h3>
                <div className="space-y-2">
                  {amenitiesList.map((amenity) => (
                    <label
                      key={amenity.id}
                      className="flex items-center gap-2 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={selectedAmenities.includes(amenity.id)}
                        onChange={() => toggleAmenity(amenity.id)}
                        className="w-4 h-4 text-bejaia-600 rounded"
                      />
                      <span className="text-sm text-gray-700 dark:text-gray-300">
                        {isRTL ? amenity.labelAr : amenity.label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Réservation instantanée */}
              <div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={instantBookingOnly}
                    onChange={(e) => setInstantBookingOnly(e.target.checked)}
                    className="w-4 h-4 text-bejaia-600 rounded"
                  />
                  <span className="text-sm text-gray-700 dark:text-gray-300">
                    {isRTL ? "حجز فوري" : "Réservation instantanée"}
                  </span>
                </label>
              </div>

              {/* Réinitialiser */}
              <Button
                variant="outline"
                className="w-full"
                onClick={() => {
                  setSelectedType("ALL");
                  setSelectedPriceRange(null);
                  setSelectedAmenities([]);
                  setInstantBookingOnly(false);
                }}
              >
                {isRTL ? "إعادة تعيين" : "Réinitialiser"}
              </Button>
            </div>
          </aside>

          {/* Résultats */}
          <main className="flex-1">
            {/* Header résultats */}
            <div className="flex items-center justify-between mb-4">
              <p className="text-gray-600 dark:text-gray-400">
                {filteredProperties.length} {isRTL ? "نتيجة" : "résultats"}
              </p>
              <div className="flex items-center gap-4">
                {/* Tri */}
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="appearance-none bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-2 pr-8 text-sm"
                  >
                    <option value="recommended">
                      {isRTL ? "موصى به" : "Recommandé"}
                    </option>
                    <option value="price-low">
                      {isRTL ? "السعر: من الأقل إلى الأعلى" : "Prix: croissant"}
                    </option>
                    <option value="price-high">
                      {isRTL ? "السعر: من الأعلى إلى الأقل" : "Prix: décroissant"}
                    </option>
                    <option value="rating">
                      {isRTL ? "التقييم" : "Note"}
                    </option>
                  </select>
                  <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                </div>

                {/* Vue */}
                <div className="hidden sm:flex bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={cn(
                      "p-2 rounded-md transition-colors",
                      viewMode === "grid"
                        ? "bg-white dark:bg-gray-700 shadow-sm"
                        : "text-gray-500"
                    )}
                  >
                    <Grid3X3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    className={cn(
                      "p-2 rounded-md transition-colors",
                      viewMode === "list"
                        ? "bg-white dark:bg-gray-700 shadow-sm"
                        : "text-gray-500"
                    )}
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Grille de résultats */}
            <div
              className={cn(
                "grid gap-4",
                viewMode === "grid"
                  ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                  : "grid-cols-1"
              )}
            >
              {filteredProperties.map((property, index) => (
                <motion.div
                  key={property.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link href={`/property/${property.id}`}>
                    <Card
                      className={cn(
                        "overflow-hidden group cursor-pointer hover:shadow-xl transition-all",
                        viewMode === "list" && "flex"
                      )}
                    >
                      {/* Image */}
                      <div
                        className={cn(
                          "relative overflow-hidden",
                          viewMode === "grid" ? "aspect-[4/3]" : "w-48 sm:w-64"
                        )}
                      >
                        <img
                          src={property.image}
                          alt={isRTL ? property.titleAr : property.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute top-3 left-3">
                          <span
                            className={cn(
                              "px-3 py-1 rounded-full text-xs font-medium",
                              property.type === "APARTMENT"
                                ? "bg-bejaia-500 text-white"
                                : property.type === "CAR"
                                ? "bg-mediterranean-500 text-white"
                                : "bg-kabyle-500 text-white"
                            )}
                          >
                            {property.type === "APARTMENT"
                              ? isRTL
                                ? "شقة"
                                : "Appartement"
                              : property.type === "CAR"
                              ? isRTL
                                ? "سيارة"
                                : "Voiture"
                              : isRTL
                              ? "فيلا"
                              : "Villa"}
                          </span>
                        </div>
                        {property.instantBooking && (
                          <div className="absolute top-3 right-3">
                            <span className="px-3 py-1 rounded-full text-xs font-medium bg-white/90 dark:bg-gray-900/90">
                              ⚡ {isRTL ? "فوري" : "Instant"}
                            </span>
                          </div>
                        )}
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            toggleFavorite(property.id);
                          }}
                          className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-white/90 dark:bg-gray-900/90 flex items-center justify-center hover:scale-110 transition-transform"
                        >
                          <Heart
                            className={cn(
                              "w-4 h-4",
                              favorites.includes(property.id)
                                ? "fill-red-500 text-red-500"
                                : "text-gray-600"
                            )}
                          />
                        </button>
                      </div>

                      {/* Content */}
                      <div className={cn("p-4", viewMode === "list" && "flex-1")}>
                        <div className="flex items-center gap-1 text-gray-500 dark:text-gray-400 text-sm mb-2">
                          <MapPin className="w-4 h-4" />
                          {property.location}
                        </div>
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-2 line-clamp-1">
                          {isRTL ? property.titleAr : property.title}
                        </h3>
                        
                        {/* Détails */}
                        <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400 mb-3">
                          {property.bedrooms && (
                            <span>{property.bedrooms} {isRTL ? "غرف" : "chambres"}</span>
                          )}
                          {property.carTransmission && (
                            <span>
                              {property.carTransmission === "AUTOMATIC"
                                ? isRTL
                                  ? "أوتوماتيك"
                                  : "Auto"
                                : isRTL
                                ? "يدوي"
                                : "Manuel"}
                            </span>
                          )}
                          <span>{property.maxGuests} {isRTL ? "ضيوف" : "voyageurs"}</span>
                        </div>

                        {/* Note et prix */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                            <span className="font-medium">{property.rating}</span>
                            <span className="text-gray-500 text-sm">
                              ({property.reviews})
                            </span>
                          </div>
                          <div className="text-right">
                            <span className="text-lg font-bold text-bejaia-600 dark:text-bejaia-400">
                              {formatPrice(property.pricePerNight)}
                            </span>
                            <span className="text-gray-500 text-sm">
                              {" "}
                              / {isRTL ? "ليلة" : "nuit"}
                            </span>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Empty state */}
            {filteredProperties.length === 0 && (
              <div className="text-center py-12">
                <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {isRTL ? "لا توجد نتائج" : "Aucun résultat"}
                </h3>
                <p className="text-gray-500">
                  {isRTL
                    ? "جرب تعديل فلاتر البحث"
                    : "Essayez de modifier vos filtres de recherche"}
                </p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
