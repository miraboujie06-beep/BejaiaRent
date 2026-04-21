"use client";

import { useState } from "react";
import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Home,
  Calendar,
  DollarSign,
  MessageSquare,
  Star,
  Settings,
  Plus,
  TrendingUp,
  Users,
  Eye,
  CheckCircle,
  Clock,
  AlertCircle,
  ChevronRight,
  BarChart3,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn, formatPrice } from "@/lib/utils";

// ============================================
// Dashboard Hôte
// ============================================

const stats = [
  { label: "Revenus totaux", labelAr: "إجمالي الإيرادات", value: 125000, icon: DollarSign, trend: "+12%" },
  { label: "Réservations", labelAr: "الحجوزات", value: 48, icon: Calendar, trend: "+5" },
  { label: "Taux d'occupation", labelAr: "معدل الإشغال", value: "78%", icon: BarChart3, trend: "+8%" },
  { label: "Note moyenne", labelAr: "متوسط التقييم", value: 4.8, icon: Star, trend: "+0.2" },
];

const recentBookings = [
  {
    id: "B001",
    property: "Appartement vue mer",
    guest: "Amine K.",
    dates: "15-18 Mai 2024",
    amount: 13500,
    status: "confirmed",
  },
  {
    id: "B002",
    property: "Studio centre-ville",
    guest: "Sarah B.",
    dates: "20-22 Mai 2024",
    amount: 5600,
    status: "pending",
  },
  {
    id: "B003",
    property: "Villa Sidi-Aïch",
    guest: "Mohamed L.",
    dates: "1-5 Juin 2024",
    amount: 48000,
    status: "confirmed",
  },
];

const myProperties = [
  {
    id: "1",
    title: "Appartement vue mer à Tichy",
    titleAr: "شقة بإطلالة بحرية في تيشي",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400",
    price: 4500,
    status: "active",
    bookings: 12,
    views: 245,
    rating: 4.9,
  },
  {
    id: "2",
    title: "Dacia Logan 2023",
    titleAr: "داسيا لوجان 2023",
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400",
    price: 3500,
    status: "active",
    bookings: 8,
    views: 156,
    rating: 4.7,
  },
  {
    id: "3",
    title: "Studio moderne centre-ville",
    titleAr: "استوديو حديث في وسط المدينة",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400",
    price: 2800,
    status: "pending",
    bookings: 0,
    views: 89,
    rating: 0,
  },
];

const menuItems = [
  { id: "dashboard", label: "Tableau de bord", labelAr: "لوحة التحكم", icon: LayoutDashboard },
  { id: "properties", label: "Mes biens", labelAr: "أماكني", icon: Home },
  { id: "bookings", label: "Réservations", labelAr: "الحجوزات", icon: Calendar },
  { id: "earnings", label: "Revenus", labelAr: "الأرباح", icon: DollarSign },
  { id: "messages", label: "Messages", labelAr: "الرسائل", icon: MessageSquare },
  { id: "reviews", label: "Avis", labelAr: "التقييمات", icon: Star },
  { id: "settings", label: "Paramètres", labelAr: "الإعدادات", icon: Settings },
];

export default function HostDashboardPage() {
  const t = useTranslations();
  const locale = useLocale();
  const isRTL = locale === "ar";
  const [activeTab, setActiveTab] = useState("dashboard");

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 min-h-screen fixed hidden lg:block">
          <div className="p-6">
            <Link href="/" className="flex items-center gap-2 mb-8">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-bejaia-500 to-mediterranean-600 flex items-center justify-center">
                <span className="text-white font-bold">B</span>
              </div>
              <span className="font-bold text-lg">
                BejaiaRent<span className="text-bejaia-500">.dz</span>
              </span>
            </Link>

            <nav className="space-y-1">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors",
                    activeTab === item.id
                      ? "bg-bejaia-50 dark:bg-bejaia-900/20 text-bejaia-600 dark:text-bejaia-400"
                      : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800"
                  )}
                >
                  <item.icon className="w-5 h-5" />
                  {isRTL ? item.labelAr : item.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-gray-200 dark:border-gray-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-bejaia-500 to-mediterranean-600 flex items-center justify-center text-white font-medium">
                K
              </div>
              <div>
                <p className="font-medium text-sm">Karim Benali</p>
                <p className="text-xs text-gray-500">Hôte vérifié</p>
              </div>
            </div>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 lg:ml-64 p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                {isRTL ? "لوحة تحكم المضيف" : "Tableau de bord hôte"}
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                {isRTL
                  ? "مرحباً بعودتك، إليك ملخص نشاطك"
                  : "Bon retour, voici un résumé de votre activité"}
              </p>
            </div>
            <Link href="/host/properties/new">
              <Button variant="premium" className="gap-2">
                <Plus className="w-4 h-4" />
                {isRTL ? "إضافة مكان" : "Ajouter un bien"}
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                        {isRTL ? stat.labelAr : stat.label}
                      </p>
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">
                        {typeof stat.value === "number" && stat.label.includes("Revenus")
                          ? formatPrice(stat.value)
                          : stat.value}
                      </p>
                    </div>
                    <div className="w-10 h-10 rounded-lg bg-bejaia-100 dark:bg-bejaia-900/30 flex items-center justify-center">
                      <stat.icon className="w-5 h-5 text-bejaia-600 dark:text-bejaia-400" />
                    </div>
                  </div>
                  <div className="flex items-center gap-1 mt-3">
                    <TrendingUp className="w-4 h-4 text-green-500" />
                    <span className="text-sm text-green-500">{stat.trend}</span>
                    <span className="text-sm text-gray-500">
                      {isRTL ? "هذا الشهر" : "ce mois"}
                    </span>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Réservations récentes */}
            <div className="lg:col-span-2">
              <Card className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-semibold">
                    {isRTL ? "الحجوزات الأخيرة" : "Réservations récentes"}
                  </h2>
                  <Link
                    href="/host/bookings"
                    className="text-sm text-bejaia-600 hover:underline flex items-center gap-1"
                  >
                    {isRTL ? "عرض الكل" : "Voir tout"}
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>

                <div className="space-y-4">
                  {recentBookings.map((booking) => (
                    <div
                      key={booking.id}
                      className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-xl"
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className={cn(
                            "w-10 h-10 rounded-full flex items-center justify-center",
                            booking.status === "confirmed"
                              ? "bg-green-100 dark:bg-green-900/30 text-green-600"
                              : "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600"
                          )}
                        >
                          {booking.status === "confirmed" ? (
                            <CheckCircle className="w-5 h-5" />
                          ) : (
                            <Clock className="w-5 h-5" />
                          )}
                        </div>
                        <div>
                          <p className="font-medium">{booking.property}</p>
                          <p className="text-sm text-gray-500">
                            {booking.guest} · {booking.dates}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">{formatPrice(booking.amount)}</p>
                        <span
                          className={cn(
                            "text-xs px-2 py-1 rounded-full",
                            booking.status === "confirmed"
                              ? "bg-green-100 dark:bg-green-900/30 text-green-600"
                              : "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600"
                          )}
                        >
                          {booking.status === "confirmed"
                            ? isRTL
                              ? "مؤكد"
                              : "Confirmé"
                            : isRTL
                            ? "في الانتظار"
                            : "En attente"}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Performance */}
            <div>
              <Card className="p-6">
                <h2 className="text-lg font-semibold mb-6">
                  {isRTL ? "أداء هذا الشهر" : "Performance ce mois"}
                </h2>
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {isRTL ? "معدل الرد" : "Taux de réponse"}
                      </span>
                      <span className="font-medium">98%</span>
                    </div>
                    <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div className="h-full w-[98%] bg-bejaia-500 rounded-full" />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {isRTL ? "سرعة الرد" : "Délai de réponse"}
                      </span>
                      <span className="font-medium">
                        {isRTL ? "أقل من ساعة" : "&lt; 1h"}
                      </span>
                    </div>
                    <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div className="h-full w-[95%] bg-mediterranean-500 rounded-full" />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {isRTL ? "رضا الضيوف" : "Satisfaction"}
                      </span>
                      <span className="font-medium">4.8/5</span>
                    </div>
                    <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div className="h-full w-[96%] bg-kabyle-500 rounded-full" />
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          {/* Mes biens */}
          <div className="mt-8">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold">
                  {isRTL ? "أماكني" : "Mes biens"}
                </h2>
                <Link
                  href="/host/properties"
                  className="text-sm text-bejaia-600 hover:underline flex items-center gap-1"
                >
                  {isRTL ? "عرض الكل" : "Voir tout"}
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {myProperties.map((property) => (
                  <div
                    key={property.id}
                    className="border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden"
                  >
                    <div className="relative aspect-video">
                      <img
                        src={property.image}
                        alt={isRTL ? property.titleAr : property.title}
                        className="w-full h-full object-cover"
                      />
                      <div
                        className={cn(
                          "absolute top-2 right-2 px-2 py-1 rounded-full text-xs font-medium",
                          property.status === "active"
                            ? "bg-green-500 text-white"
                            : "bg-yellow-500 text-white"
                        )}
                      >
                        {property.status === "active"
                          ? isRTL
                            ? "نشط"
                            : "Actif"
                          : isRTL
                          ? "في الانتظار"
                          : "En attente"}
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-medium mb-2 line-clamp-1">
                        {isRTL ? property.titleAr : property.title}
                      </h3>
                      <p className="text-bejaia-600 font-semibold mb-3">
                        {formatPrice(property.price)}
                        <span className="text-gray-500 text-sm font-normal">
                          {" "}
                          / {isRTL ? "ليلة" : "nuit"}
                        </span>
                      </p>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {property.bookings}
                        </span>
                        <span className="flex items-center gap-1">
                          <Eye className="w-4 h-4" />
                          {property.views}
                        </span>
                        {property.rating > 0 && (
                          <span className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-yellow-500" />
                            {property.rating}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}
