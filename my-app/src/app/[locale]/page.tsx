"use client";

import { useState } from "react";
import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";
import { motion } from "framer-motion";
import {
  Search,
  MapPin,
  Calendar,
  Users,
  Building2,
  Car,
  Star,
  Shield,
  Clock,
  CreditCard,
  ChevronRight,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn, formatPrice } from "@/lib/utils";

// ============================================
// Page d'accueil - BejaiaRent.dz
// ============================================

// Données de démonstration pour les biens en vedette
const featuredProperties = [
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
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800",
    instantBooking: true,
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
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800",
    instantBooking: true,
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
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800",
    instantBooking: false,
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
    image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800",
    instantBooking: true,
  },
];

// Catégories
const categories = [
  { id: "apartments", label: "Appartements", labelAr: "الشقق", icon: Building2, count: 156 },
  { id: "cars", label: "Voitures", labelAr: "السيارات", icon: Car, count: 89 },
  { id: "villas", label: "Villas", labelAr: "الفلل", icon: Building2, count: 23 },
  { id: "studios", label: "Studios", labelAr: "الاستوديوهات", icon: Building2, count: 67 },
];

// Avantages
const benefits = [
  {
    icon: Shield,
    title: "Paiement sécurisé",
    titleAr: "دفع آمن",
    description: "CCP, BaridiMob, WhatsApp ou carte bancaire",
    descriptionAr: "CCP، BaridiMob، WhatsApp أو بطاقة بنكية",
  },
  {
    icon: Clock,
    title: "Réservation instantanée",
    titleAr: "حجز فوري",
    description: "Réservez en 2 clics, confirmation immédiate",
    descriptionAr: "احجز بنقرتين، تأكيد فوري",
  },
  {
    icon: CreditCard,
    title: "Paiement local",
    titleAr: "دفع محلي",
    description: "Payez en Dinars algériens, pas de conversion",
    descriptionAr: "ادفع بالدينار الجزائري، لا تحويل",
  },
  {
    icon: Star,
    title: "Hôtes vérifiés",
    titleAr: "مضيفون موثوقون",
    description: "Tous nos hôtes sont vérifiés et évalués",
    descriptionAr: "جميع مضيفينا موثوقون ومتقيّمون",
  },
];

export default function HomePage() {
  const t = useTranslations();
  const locale = useLocale();
  const isRTL = locale === "ar";
  const [activeTab, setActiveTab] = useState<"all" | "apartments" | "cars">("all");
  const [searchType, setSearchType] = useState<"apartment" | "car">("apartment");

  const filteredProperties = featuredProperties.filter(
    (property) =>
      activeTab === "all" ||
      (activeTab === "apartments" && property.type === "APARTMENT") ||
      (activeTab === "cars" && property.type === "CAR")
  );

  return (
    <div className="min-h-screen">
      {/* ============================================
          HERO SECTION
          ============================================ */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1564507592333-c60657eea523?w=1920')`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-sm font-medium">
                {isRTL ? "أكثر من 300 بقعة متاحة" : "Plus de 300 biens disponibles"}
              </span>
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
            >
              {isRTL ? (
                <>
                  استأجر <span className="text-bejaia-400">شقة أو سيارة</span>
                  <br />
                  في بجاية
                </>
              ) : (
                <>
                  Louez <span className="text-bejaia-400">appartement</span> ou{" "}
                  <span className="text-bejaia-400">voiture</span>
                  <br />à Béjaïa
                </>
              )}
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg sm:text-xl text-white/80 mb-10 max-w-2xl mx-auto"
            >
              {isRTL
                ? "بنقرتين - دفع محلي سهل: CCP، BaridiMob، WhatsApp أو بطاقة"
                : "En 2 clics – Paiement local facile : CCP, BaridiMob, WhatsApp ou carte"}
            </motion.p>

            {/* Search Box */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl p-4 sm:p-6 max-w-3xl mx-auto"
            >
              {/* Tabs */}
              <div className="flex gap-2 mb-4">
                <button
                  onClick={() => setSearchType("apartment")}
                  className={cn(
                    "flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-medium transition-all",
                    searchType === "apartment"
                      ? "bg-bejaia-500 text-white"
                      : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700"
                  )}
                >
                  <Building2 className="w-4 h-4" />
                  {isRTL ? "شقة" : "Appartement"}
                </button>
                <button
                  onClick={() => setSearchType("car")}
                  className={cn(
                    "flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-medium transition-all",
                    searchType === "car"
                      ? "bg-mediterranean-500 text-white"
                      : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700"
                  )}
                >
                  <Car className="w-4 h-4" />
                  {isRTL ? "سيارة" : "Voiture"}
                </button>
              </div>

              {/* Search Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder={isRTL ? "أين في بجاية؟" : "Où à Béjaïa ?"}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-bejaia-500/50"
                  />
                </div>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder={isRTL ? "التواريخ" : "Dates"}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-bejaia-500/50"
                  />
                </div>
                <div className="relative">
                  <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder={isRTL ? "المسافرون" : "Voyageurs"}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-bejaia-500/50"
                  />
                </div>
              </div>

              {/* Search Button */}
              <Button
                size="lg"
                className={cn(
                  "w-full mt-4 py-6 text-lg font-semibold",
                  searchType === "apartment" ? "variant-premium" : "variant-mediterranean"
                )}
                variant="premium"
              >
                <Search className="w-5 h-5 mr-2" />
                {isRTL ? "بحث" : "Rechercher"}
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap justify-center gap-8 mt-12"
            >
              <div className="text-center">
                <p className="text-3xl sm:text-4xl font-bold text-white">300+</p>
                <p className="text-white/70 text-sm">
                  {isRTL ? "بقعة متاحة" : "Biens disponibles"}
                </p>
              </div>
              <div className="text-center">
                <p className="text-3xl sm:text-4xl font-bold text-white">150+</p>
                <p className="text-white/70 text-sm">
                  {isRTL ? "مضيف موثوق" : "Hôtes vérifiés"}
                </p>
              </div>
              <div className="text-center">
                <p className="text-3xl sm:text-4xl font-bold text-white">5000+</p>
                <p className="text-white/70 text-sm">
                  {isRTL ? "حجز ناجح" : "Réservations"}
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 rounded-full border-2 border-white/30 flex justify-center pt-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 rounded-full bg-white"
            />
          </div>
        </motion.div>
      </section>

      {/* ============================================
          CATEGORIES SECTION
          ============================================ */}
      <section className="py-16 bg-gray-50 dark:bg-gray-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              {isRTL ? "استكشف حسب الفئة" : "Explorer par catégorie"}
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              {isRTL
                ? "اختر نوع الإقامة الذي يناسب احتياجاتك"
                : "Choisissez le type de logement qui correspond à vos besoins"}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link href={`/${category.id}`}>
                  <Card className="p-6 text-center hover:shadow-xl transition-all cursor-pointer group">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-bejaia-100 dark:bg-bejaia-900/30 flex items-center justify-center group-hover:bg-bejaia-500 transition-colors">
                      <category.icon className="w-8 h-8 text-bejaia-600 dark:text-bejaia-400 group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                      {isRTL ? category.labelAr : category.label}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {category.count} {isRTL ? "متاح" : "disponibles"}
                    </p>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================
          FEATURED PROPERTIES SECTION
          ============================================ */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                {isRTL ? "في الاختبار" : "En vedette"}
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                {isRTL ? "أفضل الأماكن المختارة لك" : "Les meilleurs biens sélectionnés pour vous"}
              </p>
            </div>

            {/* Filter Tabs */}
            <div className="flex gap-2 p-1 bg-gray-100 dark:bg-gray-800 rounded-xl">
              {[
                { id: "all", label: isRTL ? "الكل" : "Tout" },
                { id: "apartments", label: isRTL ? "الشقق" : "Appartements" },
                { id: "cars", label: isRTL ? "السيارات" : "Voitures" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as typeof activeTab)}
                  className={cn(
                    "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                    activeTab === tab.id
                      ? "bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm"
                      : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Properties Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProperties.map((property, index) => (
              <motion.div
                key={property.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link href={`/property/${property.id}`}>
                  <Card className="overflow-hidden group cursor-pointer">
                    {/* Image */}
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img
                        src={property.image}
                        alt={isRTL ? property.titleAr : property.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3">
                        <span
                          className={cn(
                            "px-3 py-1 rounded-full text-xs font-medium",
                            property.type === "APARTMENT"
                              ? "bg-bejaia-500 text-white"
                              : "bg-mediterranean-500 text-white"
                          )}
                        >
                          {property.type === "APARTMENT"
                            ? isRTL
                              ? "شقة"
                              : "Appartement"
                            : isRTL
                            ? "سيارة"
                            : "Voiture"}
                        </span>
                      </div>
                      {property.instantBooking && (
                        <div className="absolute top-3 right-3">
                          <span className="px-3 py-1 rounded-full text-xs font-medium bg-white/90 dark:bg-gray-900/90 text-gray-900 dark:text-white">
                            ⚡ {isRTL ? "فوري" : "Instant"}
                          </span>
                        </div>
                      )}
                      <div className="absolute bottom-3 right-3 flex items-center gap-1 px-2 py-1 rounded-lg bg-white/90 dark:bg-gray-900/90">
                        <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                        <span className="text-sm font-medium">{property.rating}</span>
                        <span className="text-xs text-gray-500">({property.reviews})</span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-4">
                      <div className="flex items-center gap-1 text-gray-500 dark:text-gray-400 text-sm mb-2">
                        <MapPin className="w-4 h-4" />
                        {property.location}
                      </div>
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-2 line-clamp-1">
                        {isRTL ? property.titleAr : property.title}
                      </h3>
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-lg font-bold text-bejaia-600 dark:text-bejaia-400">
                            {formatPrice(property.pricePerNight)}
                          </span>
                          <span className="text-gray-500 dark:text-gray-400 text-sm">
                            {" "}
                            / {isRTL ? "ليلة" : "nuit"}
                          </span>
                        </div>
                        <div className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400">
                          <Users className="w-4 h-4" />
                          {property.maxGuests}
                        </div>
                      </div>
                    </div>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* View All Button */}
          <div className="text-center mt-10">
            <Link href="/search">
              <Button variant="outline" size="lg" className="gap-2">
                {isRTL ? "عرض الكل" : "Voir tout"}
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ============================================
          BENEFITS SECTION
          ============================================ */}
      <section className="py-16 bg-gradient-to-br from-bejaia-50 to-mediterranean-50 dark:from-bejaia-950/30 dark:to-mediterranean-950/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              {isRTL ? "لماذا تختار BejaiaRent؟" : "Pourquoi choisir BejaiaRent ?"}
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              {isRTL
                ? "نحن نجعل تأجير العقارات في بجاية سهلاً وآمناً"
                : "Nous rendons la location à Béjaïa facile et sécurisée"}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-white dark:bg-gray-800 shadow-lg flex items-center justify-center">
                  <benefit.icon className="w-8 h-8 text-bejaia-600 dark:text-bejaia-400" />
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                  {isRTL ? benefit.titleAr : benefit.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {isRTL ? benefit.descriptionAr : benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================
          CTA SECTION - BECOME HOST
          ============================================ */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl overflow-hidden">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1920')`,
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-bejaia-900/90 to-mediterranean-900/80" />

            <div className="relative z-10 py-16 px-8 sm:px-16 text-center sm:text-left">
              <div className="max-w-xl">
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                  {isRTL
                    ? "هل لديك شقة أو سيارة؟ اكسب المال معنا!"
                    : "Vous avez un appartement ou une voiture ? Gagnez de l'argent avec nous !"}
                </h2>
                <p className="text-white/80 mb-8">
                  {isRTL
                    ? "انضم إلى أكثر من 150 مضيفاً واكسب ما يصل إلى 85٪ من كل حجز. نحن نتعامل مع الباقي."
                    : "Rejoignez plus de 150 hôtes et gagnez jusqu'à 85% sur chaque réservation. On s'occupe du reste."}
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/become-host">
                    <Button size="lg" variant="white" className="gap-2">
                      {isRTL ? "كن مضيفاً" : "Devenir hôte"}
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                  <Link href="/host/how-it-works">
                    <Button
                      size="lg"
                      variant="outline"
                      className="border-white text-white hover:bg-white/10 gap-2"
                    >
                      {isRTL ? "اعرف المزيد" : "En savoir plus"}
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          HOW IT WORKS SECTION
          ============================================ */}
      <section className="py-16 bg-gray-50 dark:bg-gray-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              {isRTL ? "كيف يعمل؟" : "Comment ça marche ?"}
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              {isRTL
                ? "3 خطوات بسيطة لحجز إقامتك في بجاية"
                : "3 étapes simples pour réserver votre séjour à Béjaïa"}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: isRTL ? "ابحث" : "Recherchez",
                titleAr: "ابحث",
                description: isRTL
                  ? "ابحث عن الشقة أو السيارة المثالية في بجاية"
                  : "Trouvez l'appartement ou la voiture parfaite à Béjaïa",
                descriptionAr: "ابحث عن الشقة أو السيارة المثالية في بجاية",
                icon: Search,
              },
              {
                step: "02",
                title: isRTL ? "احجز" : "Réservez",
                titleAr: "احجز",
                description: isRTL
                  ? "احجز بسهولة مع دفع محلي آمن"
                  : "Réservez facilement avec paiement local sécurisé",
                descriptionAr: "احجز بسهولة مع دفع محلي آمن",
                icon: Calendar,
              },
              {
                step: "03",
                title: isRTL ? "استمتع" : "Profitez",
                titleAr: "استمتع",
                description: isRTL
                  ? "استمتع بإقامتك في بجاية الجميلة"
                  : "Profitez de votre séjour dans la magnifique Béjaïa",
                descriptionAr: "استمتع بإقامتك في بجاية الجميلة",
                icon: Star,
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-bejaia-500 to-mediterranean-600 flex items-center justify-center text-white text-2xl font-bold shadow-lg shadow-bejaia-500/30">
                    <item.icon className="w-8 h-8" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-kabyle-500 text-white text-sm font-bold flex items-center justify-center">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                    {isRTL ? item.titleAr : item.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {isRTL ? item.descriptionAr : item.description}
                  </p>
                </div>
                {index < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ChevronRight className="w-8 h-8 text-gray-300 dark:text-gray-700" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================
          TESTIMONIALS SECTION
          ============================================ */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              {isRTL ? "ماذا يقول عملاؤنا" : "Ce que disent nos clients"}
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              {isRTL
                ? "انضم إلى آلاف العملاء الراضين"
                : "Rejoignez des milliers de clients satisfaits"}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: "Amine K.",
                location: "Alger",
                avatar: "AK",
                rating: 5,
                text: "Service excellent ! J'ai loué une voiture pour le weekend à Béjaïa, tout s'est passé parfaitement. Le paiement par CCP était très pratique.",
                textAr: "خدمة ممتازة! استأجرت سيارة لعطلة نهاية الأسبوع في بجاية، كل شيء سار على ما يرام. الدفع عبر CCP كان مريحاً جداً.",
              },
              {
                name: "Sarah B.",
                location: "Oran",
                avatar: "SB",
                rating: 5,
                text: "Appartement magnifique avec vue sur la mer à Tichy. L'hôte était très accueillant. Je recommande vivement !",
                textAr: "شقة رائعة بإطلالة بحرية في تيشي. المضيف كان متعاوناً للغاية. أنصح بشدة!",
              },
              {
                name: "Karim M.",
                location: "Constantine",
                avatar: "KM",
                rating: 5,
                text: "Plateforme très pratique pour les Algériens. Le paiement local est un vrai plus. J'utiliserai à nouveau pour mon prochain voyage.",
                textAr: "منصة مريحة جداً للجزائريين. الدفع المحلي إضافة حقيقية. سأستخدمها مرة أخرى لرحلتي القادمة.",
              },
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-6 h-full">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 text-yellow-500 fill-yellow-500"
                      />
                    ))}
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 mb-6">
                    "{isRTL ? testimonial.textAr : testimonial.text}"
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-bejaia-500 to-mediterranean-600 flex items-center justify-center text-white font-medium">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {testimonial.name}
                      </p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {testimonial.location}
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================
          NEWSLETTER SECTION
          ============================================ */}
      <section className="py-16 bg-bejaia-600 dark:bg-bejaia-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              {isRTL ? "ابقَ على اطلاع" : "Restez informé"}
            </h2>
            <p className="text-white/80 mb-8">
              {isRTL
                ? "اشترك في نشرتنا الإخبارية واحصل على عروض حصرية"
                : "Inscrivez-vous à notre newsletter et recevez des offres exclusives"}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder={isRTL ? "بريدك الإلكتروني" : "Votre email"}
                className="flex-1 px-6 py-4 rounded-xl text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-white/50"
              />
              <Button size="lg" variant="white" className="px-8">
                {isRTL ? "اشترك" : "S'inscrire"}
              </Button>
            </div>
            <p className="text-white/60 text-sm mt-4">
              {isRTL
                ? "باشتراكك، فإنك توافق على سياسة الخصوصية الخاصة بنا"
                : "En vous inscrivant, vous acceptez notre politique de confidentialité"}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
