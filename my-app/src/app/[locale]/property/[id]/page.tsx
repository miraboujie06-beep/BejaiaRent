"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useTranslations, useLocale } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Star,
  Users,
  Bed,
  Bath,
  Car,
  Wifi,
  Wind,
  ChefHat,
  Waves,
  Calendar,
  Heart,
  Share,
  Flag,
  Check,
  ChevronLeft,
  ChevronRight,
  X,
  MessageCircle,
  Shield,
  Award,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn, formatPrice, calculateNights } from "@/lib/utils";
import { useBookingStore } from "@/stores";

// ============================================
// Page détail d'un bien
// ============================================

// Données de démo
const propertyData = {
  id: "1",
  type: "APARTMENT",
  title: "Appartement vue mer à Tichy",
  titleAr: "شقة بإطلالة بحرية في تيشي",
  description:
    "Magnifique appartement avec vue panoramique sur la mer Méditerranée. Entièrement équipé et rénové récemment, il offre tout le confort nécessaire pour un séjour inoubliable à Béjaïa.\n\nL'appartement dispose de deux chambres spacieuses, d'un salon lumineux avec balcon vue mer, d'une cuisine moderne entièrement équipée et d'une salle de bain contemporaine.\n\nSitué à seulement 5 minutes à pied de la plage de Tichy, vous pourrez profiter de la mer et du soleil tout en étant proche des commerces et restaurants.",
  descriptionAr:
    "شقة رائعة بإطلالة بانورامية على البحر الأبيض المتوسط. مجهزة بالكامل ومجددة حديثاً، توفر كل الراحة اللازمة لإقامة لا تُنسى في بجاية.\n\nالشقة بها غرفتان واسعتان، وصالون مشرق بشرفة مطلة على البحر، ومطبخ عصري مجهز بالكامل، وحمة عصرية.\n\nتقع على بعد 5 دقائق فقط سيراً على الأقدام من شاطئ تيشي، حيث يمكنك الاستمتاع بالبحر والشمس مع القرب من المحلات والمطاعم.",
  location: "Résidence Les Pins, Tichy, Béjaïa",
  latitude: 36.6667,
  longitude: 5.1667,
  pricePerNight: 4500,
  cleaningFee: 1500,
  serviceFee: 675,
  maxGuests: 4,
  bedrooms: 2,
  beds: 3,
  bathrooms: 1,
  instantBooking: true,
  rating: 4.9,
  reviewCount: 28,
  host: {
    id: "host1",
    name: "Karim Benali",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200",
    joinedDate: "2023-01-15",
    isSuperHost: true,
    responseRate: 98,
    responseTime: "moins d'une heure",
  },
  photos: [
    "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200",
    "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200",
    "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200",
    "https://images.unsplash.com/photo-1554995207-c18c203602cb?w=1200",
    "https://images.unsplash.com/photo-1484154218962-a1c002085d2f?w=1200",
  ],
  amenities: [
    { name: "Wi-Fi", nameAr: "واي فاي", icon: Wifi },
    { name: "Climatisation", nameAr: "تكييف", icon: Wind },
    { name: "Cuisine équipée", nameAr: "مطبخ مجهز", icon: ChefHat },
    { name: "Parking gratuit", nameAr: "موقف مجاني", icon: Car },
    { name: "Balcon", nameAr: "شرفة", icon: "Square" },
    { name: "TV", nameAr: "تلفزيون", icon: "Tv" },
    { name: "Sèche-cheveux", nameAr: "مجفف شعر", icon: "Wind" },
    { name: "Produits de toilette", nameAr: "منتجات استحمام", icon: "Droplets" },
  ],
  houseRules: [
    "Check-in à partir de 14h00",
    "Check-out avant 11h00",
    "Non-fumeur",
    "Pas de fêtes ni d'événements",
    "Animaux non admis",
  ],
  houseRulesAr: [
    "تسجيل الوصول من الساعة 14:00",
    "تسجيل المغادرة قبل الساعة 11:00",
    "ممنوع التدخين",
    "ممنوع إقامة الحفلات أو الفعاليات",
    "الحيوانات الأليفة غير مسموح بها",
  ],
  reviews: [
    {
      id: "r1",
      user: { name: "Amine K.", image: null },
      rating: 5,
      date: "2024-01-15",
      comment:
        "Séjour parfait ! L'appartement est exactement comme sur les photos, très propre et bien équipé. La vue sur la mer est magnifique. Karim est un hôte très accueillant et disponible.",
      commentAr:
        "إقامة مثالية! الشقة مطابقة تماماً للصور، نظيفة جداً ومجهزة جيداً. الإطلالة على البحر رائعة. كريم مضيف مرحب ومتاح.",
    },
    {
      id: "r2",
      user: { name: "Sarah B.", image: null },
      rating: 5,
      date: "2024-01-10",
      comment:
        "Excellent emplacement, à 2 minutes de la plage. L'appartement est moderne, confortable et très bien entretenu. Je recommande vivement !",
      commentAr:
        "موقع ممتاز، على بعد دقيقتين من الشاطئ. الشقة عصرية ومريحة ومحافظ عليها جيداً. أنصح بشدة!",
    },
    {
      id: "r3",
      user: { name: "Mohamed L.", image: null },
      rating: 4,
      date: "2024-01-05",
      comment:
        "Très bon séjour. L'appartement correspond à la description. Seul petit bémol : le Wi-Fi un peu lent parfois.",
      commentAr:
        "إقامة جيدة جداً. الشقة تتوافق مع الوصف. عيب واحد صغير: الواي فاي بطيء أحياناً.",
    },
  ],
  unavailableDates: [
    "2024-04-20",
    "2024-04-21",
    "2024-04-22",
    "2024-05-01",
    "2024-05-02",
  ],
};

export default function PropertyDetailPage() {
  const t = useTranslations();
  const locale = useLocale();
  const isRTL = locale === "ar";
  const params = useParams();
  const bookingStore = useBookingStore();

  const [selectedImage, setSelectedImage] = useState(0);
  const [showGallery, setShowGallery] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [checkIn, setCheckIn] = useState<Date | null>(null);
  const [checkOut, setCheckOut] = useState<Date | null>(null);
  const [guests, setGuests] = useState(2);
  const [showAllAmenities, setShowAllAmenities] = useState(false);
  const [showAllReviews, setShowAllReviews] = useState(false);

  const property = propertyData;

  // Calcul du prix total
  const nights = checkIn && checkOut ? calculateNights(checkIn, checkOut) : 0;
  const subtotal = nights * property.pricePerNight;
  const total = subtotal + property.cleaningFee + property.serviceFee;

  const handleBooking = () => {
    if (!checkIn || !checkOut) return;
    
    bookingStore.setProperty(property.id, property.pricePerNight);
    bookingStore.setDates(checkIn, checkOut);
    bookingStore.setGuests(guests, { adults: guests, children: 0, infants: 0 });
    bookingStore.calculateTotals();
    
    // Rediriger vers la page de réservation
    window.location.href = `/booking/${property.id}`;
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Header sticky */}
      <div className="sticky top-16 z-30 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 overflow-x-auto scrollbar-hide">
              <a
                href="#photos"
                className="text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white whitespace-nowrap"
              >
                {isRTL ? "الصور" : "Photos"}
              </a>
              <a
                href="#amenities"
                className="text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white whitespace-nowrap"
              >
                {isRTL ? "المرافق" : "Équipements"}
              </a>
              <a
                href="#reviews"
                className="text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white whitespace-nowrap"
              >
                {isRTL ? "التقييمات" : "Avis"}
              </a>
              <a
                href="#location"
                className="text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white whitespace-nowrap"
              >
                {isRTL ? "الموقع" : "Localisation"}
              </a>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsFavorite(!isFavorite)}
                className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                <Heart
                  className={cn(
                    "w-5 h-5",
                    isFavorite ? "fill-red-500 text-red-500" : "text-gray-600"
                  )}
                />
              </button>
              <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800">
                <Share className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Titre et infos */}
        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-3">
            {isRTL ? property.titleAr : property.title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-sm">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              <span className="font-medium">{property.rating}</span>
              <span className="text-gray-500">
                · {property.reviewCount} {isRTL ? "تقييم" : "avis"}
              </span>
            </div>
            <span className="text-gray-300">·</span>
            <div className="flex items-center gap-1 text-gray-600 dark:text-gray-400">
              <Award className="w-4 h-4" />
              {isRTL ? "مضيف مميز" : "Superhôte"}
            </div>
            <span className="text-gray-300">·</span>
            <div className="flex items-center gap-1 text-gray-600 dark:text-gray-400">
              <MapPin className="w-4 h-4" />
              {property.location}
            </div>
          </div>
        </div>

        {/* Galerie photos */}
        <div id="photos" className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 rounded-2xl overflow-hidden">
            <div
              className="relative aspect-[4/3] md:aspect-auto cursor-pointer group"
              onClick={() => setShowGallery(true)}
            >
              <img
                src={property.photos[0]}
                alt={property.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
              />
            </div>
            <div className="hidden md:grid grid-cols-2 gap-2">
              {property.photos.slice(1, 5).map((photo, index) => (
                <div
                  key={index}
                  className="relative aspect-square cursor-pointer group overflow-hidden"
                  onClick={() => {
                    setSelectedImage(index + 1);
                    setShowGallery(true);
                  }}
                >
                  <img
                    src={photo}
                    alt={`${property.title} ${index + 2}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                  {index === 3 && property.photos.length > 5 && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <span className="text-white font-medium">
                        +{property.photos.length - 5} {isRTL ? "صور" : "photos"}
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
          <button
            onClick={() => setShowGallery(true)}
            className="mt-2 text-sm text-bejaia-600 dark:text-bejaia-400 font-medium hover:underline"
          >
            {isRTL ? "عرض جميع الصور" : "Voir toutes les photos"}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Colonne gauche - Détails */}
          <div className="lg:col-span-2 space-y-8">
            {/* Infos hébergement */}
            <div className="border-b border-gray-200 dark:border-gray-800 pb-8">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                {isRTL
                  ? `${property.type === "APARTMENT" ? "شقة" : "فيلا"} بها ${property.bedrooms} غرف، ${property.beds} أسرّة، ${property.bathrooms} حمام`
                  : `${property.type === "APARTMENT" ? "Appartement" : "Villa"} entier · ${property.bedrooms} chambres · ${property.beds} lits · ${property.bathrooms} salle de bain`}
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                {isRTL
                  ? `يستوعب ما يصل إلى ${property.maxGuests} ضيوف`
                  : `Jusqu'à ${property.maxGuests} voyageurs`}
              </p>
            </div>

            {/* Hôte */}
            <div className="border-b border-gray-200 dark:border-gray-800 pb-8">
              <div className="flex items-start gap-4">
                <img
                  src={property.host.image}
                  alt={property.host.name}
                  className="w-14 h-14 rounded-full object-cover"
                />
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    {isRTL ? "المنزل بأكمله" : "Logement entier"}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    {isRTL
                      ? `مضيفه ${property.host.name}`
                      : `Hébergé par ${property.host.name}`}
                  </p>
                  {property.host.isSuperHost && (
                    <div className="flex items-center gap-1 text-bejaia-600 dark:text-bejaia-400 text-sm mt-1">
                      <Award className="w-4 h-4" />
                      {isRTL ? "مضيف مميز" : "Superhôte"}
                    </div>
                  )}
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400">
                <span>
                  {isRTL ? "معدل الرد: " : "Taux de réponse: "}
                  {property.host.responseRate}%
                </span>
                <span>
                  {isRTL ? "وقت الرد: " : "Délai de réponse: "}
                  {isRTL ? "في غضون ساعة" : property.host.responseTime}
                </span>
              </div>
            </div>

            {/* Avantages */}
            <div className="border-b border-gray-200 dark:border-gray-800 pb-8 space-y-4">
              <div className="flex items-start gap-4">
                <Award className="w-6 h-6 text-gray-700 dark:text-gray-300 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    {isRTL ? "تجربة استثنائية" : "Expérience exceptionnelle"}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    {isRTL
                      ? "هذا المضيف معروف بتجاربه الفريدة والمميزة"
                      : "Cet hôte est reconnu pour ses expériences uniques et mémorables"}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-gray-700 dark:text-gray-300 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    {isRTL ? "موقع ممتاز" : "Emplacement idéal"n                    }
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    {isRTL
                      ? "تم تقييم الموقع بنسبة 100% من الضيوف"
                      : "L'emplacement a été noté 100% par les voyageurs"}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Calendar className="w-6 h-6 text-gray-700 dark:text-gray-300 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    {property.instantBooking
                      ? isRTL
                        ? "حجز فوري"
                        : "Réservation instantanée"
                      : isRTL
                      ? "طلب حجز"
                      : "Demande de réservation"}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    {property.instantBooking
                      ? isRTL
                        ? "احجز الآن دون انتظار موافقة المضيف"
                        : "Réservez maintenant sans attendre l'approbation de l'hôte"
                      : isRTL
                      ? "سيرد المضيف في غضون 24 ساعة"
                      : "L'hôte répondra dans les 24 heures"}
                  </p>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="border-b border-gray-200 dark:border-gray-800 pb-8">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                {isRTL ? "عن هذا المكان" : "À propos de ce logement"}
              </h2>
              <p className="text-gray-700 dark:text-gray-300 whitespace-pre-line">
                {isRTL ? property.descriptionAr : property.description}
              </p>
            </div>

            {/* Équipements */}
            <div id="amenities" className="border-b border-gray-200 dark:border-gray-800 pb-8">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                {isRTL ? "ما يقدمه هذا المكان" : "Ce que propose ce logement"}
              </h2>
              <div className="grid grid-cols-2 gap-4">
                {(showAllAmenities
                  ? property.amenities
                  : property.amenities.slice(0, 6)
                ).map((amenity, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <Wifi className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                    <span className="text-gray-700 dark:text-gray-300">
                      {isRTL ? amenity.nameAr : amenity.name}
                    </span>
                  </div>
                ))}
              </div>
              {property.amenities.length > 6 && (
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={() => setShowAllAmenities(!showAllAmenities)}
                >
                  {showAllAmenities
                    ? isRTL ? "عرض أقل" : "Afficher moins"
                    : isRTL
                    ? `عرض جميع ${property.amenities.length} مرافق`
                    : `Afficher les ${property.amenities.length} équipements`}
                </Button>
              )}
            </div>

            {/* Règles */}
            <div className="border-b border-gray-200 dark:border-gray-800 pb-8">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                {isRTL ? "قواعد المنزل" : "Règles de la maison"}
              </h2>
              <ul className="space-y-2">
                {(isRTL ? property.houseRulesAr : property.houseRules).map(
                  (rule, index) => (
                    <li
                      key={index}
                      className="flex items-center gap-2 text-gray-700 dark:text-gray-300"
                    >
                      <Check className="w-4 h-4 text-bejaia-600" />
                      {rule}
                    </li>
                  )
                )}
              </ul>
            </div>

            {/* Avis */}
            <div id="reviews">
              <div className="flex items-center gap-4 mb-6">
                <Star className="w-8 h-8 text-yellow-500 fill-yellow-500" />
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
                  {property.rating} · {property.reviewCount}{" "}
                  {isRTL ? "تقييم" : "avis"}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {(showAllReviews
                  ? property.reviews
                  : property.reviews.slice(0, 4)
                ).map((review) => (
                  <div key={review.id} className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-bejaia-100 dark:bg-bejaia-900/30 flex items-center justify-center text-bejaia-600 dark:text-bejaia-400 font-medium">
                        {review.user.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {review.user.name}
                        </p>
                        <p className="text-sm text-gray-500">{review.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 text-yellow-500 fill-yellow-500"
                        />
                      ))}
                    </div>
                    <p className="text-gray-700 dark:text-gray-300">
                      {isRTL ? review.commentAr : review.comment}
                    </p>
                  </div>
                ))}
              </div>

              {property.reviews.length > 4 && (
                <Button
                  variant="outline"
                  className="mt-6"
                  onClick={() => setShowAllReviews(!showAllReviews)}
                >
                  {showAllReviews
                    ? isRTL ? "عرض أقل" : "Afficher moins"
                    : isRTL
                    ? `عرض جميع ${property.reviewCount} تقييم`
                    : `Afficher les ${property.reviewCount} avis`}
                </Button>
              )}
            </div>
          </div>

          {/* Colonne droite - Réservation */}
          <div className="lg:col-span-1">
            <div className="sticky top-32">
              <Card className="p-6">
                {/* Prix */}
                <div className="flex items-baseline gap-2 mb-6">
                  <span className="text-2xl font-bold text-gray-900 dark:text-white">
                    {formatPrice(property.pricePerNight)}
                  </span>
                  <span className="text-gray-500">
                    / {isRTL ? "ليلة" : "nuit"}
                  </span>
                </div>

                {/* Formulaire */}
                <div className="space-y-4 mb-6">
                  <div className="grid grid-cols-2 border border-gray-300 dark:border-gray-600 rounded-t-xl overflow-hidden">
                    <div className="p-3 border-r border-gray-300 dark:border-gray-600">
                      <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 uppercase">
                        {isRTL ? "تسجيل الوصول" : "ARRIVÉE"}
                      </label>
                      <input
                        type="date"
                        className="w-full text-sm bg-transparent focus:outline-none"
                        onChange={(e) => setCheckIn(new Date(e.target.value))}
                      />
                    </div>
                    <div className="p-3">
                      <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 uppercase">
                        {isRTL ? "تسجيل المغادرة" : "DÉPART"}
                      </label>
                      <input
                        type="date"
                        className="w-full text-sm bg-transparent focus:outline-none"
                        onChange={(e) => setCheckOut(new Date(e.target.value))}
                      />
                    </div>
                  </div>
                  <div className="border border-t-0 border-gray-300 dark:border-gray-600 rounded-b-xl p-3">
                    <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 uppercase">
                      {isRTL ? "الضيوف" : "VOYAGEURS"}
                    </label>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="w-full text-sm bg-transparent focus:outline-none"
                    >
                      {[...Array(property.maxGuests)].map((_, i) => (
                        <option key={i + 1} value={i + 1}>
                          {i + 1} {isRTL ? "ضيف" : "voyageur"}
                          {i > 0 && (isRTL ? "ين" : "s")}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Bouton réserver */}
                <Button
                  variant="premium"
                  size="lg"
                  className="w-full mb-4"
                  disabled={!checkIn || !checkOut}
                  onClick={handleBooking}
                >
                  {property.instantBooking
                    ? isRTL
                      ? "احجز الآن"
                      : "Réserver"
                    : isRTL
                    ? "طلب حجز"
                    : "Demander à réserver"}
                </Button>

                <p className="text-center text-sm text-gray-500 mb-6">
                  {isRTL ? "لن يتم محاسبتك بعد" : "Vous ne serez pas débité pour le moment"}
                </p>

                {/* Détails prix */}
                {nights > 0 && (
                  <div className="space-y-3 text-sm border-t border-gray-200 dark:border-gray-700 pt-4">
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400 underline">
                        {formatPrice(property.pricePerNight)} x {nights}{" "}
                        {isRTL ? "ليالي" : "nuits"}
                      </span>
                      <span>{formatPrice(subtotal)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400 underline">
                        {isRTL ? "رسوم التنظيف" : "Frais de ménage"}
                      </span>
                      <span>{formatPrice(property.cleaningFee)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400 underline">
                        {isRTL ? "رسوم الخدمة" : "Frais de service"}
                      </span>
                      <span>{formatPrice(property.serviceFee)}</span>
                    </div>
                    <div className="flex justify-between pt-3 border-t border-gray-200 dark:border-gray-700 font-semibold text-lg">
                      <span>{isRTL ? "المجموع" : "Total"}</span>
                      <span>{formatPrice(total)}</span>
                    </div>
                  </div>
                )}
              </Card>

              {/* Signaler */}
              <button className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 mt-4 mx-auto">
                <Flag className="w-4 h-4" />
                {isRTL ? "الإبلاغ عن هذا المنشور" : "Signaler cette annonce"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Galerie plein écran */}
      <AnimatePresence>
        {showGallery && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black"
          >
            <button
              onClick={() => setShowGallery(false)}
              className="absolute top-4 right-4 z-10 p-2 bg-black/50 rounded-full text-white"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="h-full flex items-center justify-center">
              <img
                src={property.photos[selectedImage]}
                alt={property.title}
                className="max-h-full max-w-full object-contain"
              />
            </div>
            <button
              onClick={() =>
                setSelectedImage((prev) =>
                  prev > 0 ? prev - 1 : property.photos.length - 1
                )
              }
              className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-black/50 rounded-full text-white"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={() =>
                setSelectedImage((prev) =>
                  prev < property.photos.length - 1 ? prev + 1 : 0
                )
              }
              className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-black/50 rounded-full text-white"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {property.photos.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={cn(
                    "w-2 h-2 rounded-full",
                    selectedImage === index ? "bg-white" : "bg-white/50"
                  )}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
