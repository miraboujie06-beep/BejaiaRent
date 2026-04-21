"use client";

import { useState } from "react";
import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Users,
  Home,
  Calendar,
  CreditCard,
  Star,
  AlertTriangle,
  Settings,
  TrendingUp,
  TrendingDown,
  CheckCircle,
  Clock,
  XCircle,
  Eye,
  Download,
  Search,
  Filter,
  MoreHorizontal,
  Shield,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn, formatPrice } from "@/lib/utils";

// ============================================
// Dashboard Admin
// ============================================

const stats = [
  { label: "Utilisateurs", labelAr: "المستخدمون", value: 1245, icon: Users, trend: "+5%", color: "blue" },
  { label: "Biens", labelAr: "الأماكن", value: 342, icon: Home, trend: "+12", color: "green" },
  { label: "Réservations", labelAr: "الحجوزات", value: 89, icon: Calendar, trend: "+8%", color: "purple" },
  { label: "Revenus", labelAr: "الإيرادات", value: 2450000, icon: CreditCard, trend: "+15%", color: "yellow" },
];

const pendingVerifications = [
  { id: "U001", name: "Ahmed Benali", type: "host", date: "2024-04-10", status: "pending" },
  { id: "U002", name: "Fatima Moussaoui", type: "host", date: "2024-04-09", status: "pending" },
  { id: "P001", name: "Appartement Tichy", type: "property", date: "2024-04-10", status: "pending" },
];

const pendingPayments = [
  { id: "PAY001", booking: "B1234", user: "Amine K.", method: "CCP", amount: 13500, date: "2024-04-10" },
  { id: "PAY002", booking: "B1235", user: "Sarah B.", method: "WhatsApp", amount: 5600, date: "2024-04-09" },
  { id: "PAY003", booking: "B1236", user: "Mohamed L.", method: "CCP", amount: 48000, date: "2024-04-08" },
];

const recentActivity = [
  { id: 1, action: "Nouvelle réservation", target: "B1234", user: "Amine K.", time: "2 min" },
  { id: 2, action: "Vérification hôte", target: "U001", user: "Ahmed Benali", time: "15 min" },
  { id: 3, action: "Paiement validé", target: "PAY001", user: "System", time: "1h" },
  { id: 4, action: "Nouvel avis", target: "R0456", user: "Karim B.", time: "2h" },
];

const menuItems = [
  { id: "dashboard", label: "Dashboard", labelAr: "لوحة التحكم", icon: LayoutDashboard },
  { id: "users", label: "Utilisateurs", labelAr: "المستخدمون", icon: Users },
  { id: "properties", label: "Biens", labelAr: "الأماكن", icon: Home },
  { id: "bookings", label: "Réservations", labelAr: "الحجوزات", icon: Calendar },
  { id: "payments", label: "Paiements", labelAr: "المدفوعات", icon: CreditCard },
  { id: "reviews", label: "Avis", labelAr: "التقييمات", icon: Star },
  { id: "disputes", label: "Litiges", labelAr: "النزاعات", icon: AlertTriangle },
  { id: "settings", label: "Paramètres", labelAr: "الإعدادات", icon: Settings },
];

export default function AdminDashboardPage() {
  const t = useTranslations();
  const locale = useLocale();
  const isRTL = locale === "ar";
  const [activeTab, setActiveTab] = useState("dashboard");

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-gray-900 text-white min-h-screen fixed hidden lg:block">
          <div className="p-6">
            <Link href="/" className="flex items-center gap-2 mb-8">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-bejaia-500 to-mediterranean-600 flex items-center justify-center">
                <span className="text-white font-bold">B</span>
              </div>
              <span className="font-bold text-lg">Admin</span>
            </Link>

            <nav className="space-y-1">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors",
                    activeTab === item.id
                      ? "bg-bejaia-600 text-white"
                      : "text-gray-400 hover:bg-gray-800 hover:text-white"
                  )}
                >
                  <item.icon className="w-5 h-5" />
                  {isRTL ? item.labelAr : item.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-gray-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-bejaia-500 flex items-center justify-center text-white font-medium">
                A
              </div>
              <div>
                <p className="font-medium text-sm">Admin</p>
                <p className="text-xs text-gray-500">Super Admin</p>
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
                {isRTL ? "لوحة تحكم المشرف" : "Tableau de bord admin"}
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                {isRTL
                  ? "نظرة عامة على النظام والنشاط"
                  : "Vue d'ensemble du système et de l'activité"}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" className="gap-2">
                <Download className="w-4 h-4" />
                {isRTL ? "تصدير" : "Exporter"}
              </Button>
            </div>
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
                        {stat.label === "Revenus" || stat.labelAr === "الإيرادات"
                          ? formatPrice(stat.value)
                          : stat.value}
                      </p>
                    </div>
                    <div
                      className={cn(
                        "w-10 h-10 rounded-lg flex items-center justify-center",
                        stat.color === "blue" && "bg-blue-100 dark:bg-blue-900/30 text-blue-600",
                        stat.color === "green" && "bg-green-100 dark:bg-green-900/30 text-green-600",
                        stat.color === "purple" && "bg-purple-100 dark:bg-purple-900/30 text-purple-600",
                        stat.color === "yellow" && "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600"
                      )}
                    >
                      <stat.icon className="w-5 h-5" />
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
            {/* Vérifications en attente */}
            <div className="lg:col-span-2">
              <Card className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-semibold">
                    {isRTL ? "التحققات المعلقة" : "Vérifications en attente"}
                  </h2>
                  <span className="px-2 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 rounded-full text-xs font-medium">
                    {pendingVerifications.length} {isRTL ? "في الانتظار" : "en attente"}
                  </span>
                </div>

                <div className="space-y-3">
                  {pendingVerifications.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-xl"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center">
                          <Clock className="w-5 h-5 text-yellow-600" />
                        </div>
                        <div>
                          <p className="font-medium">{item.name}</p>
                          <p className="text-sm text-gray-500">
                            {item.type === "host"
                              ? isRTL
                                ? "تحقق من المضيف"
                                : "Vérification hôte"
                              : isRTL
                              ? "مراجعة المكان"
                              : "Modération bien"}{" "}
                            · {item.date}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button className="p-2 text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg">
                          <CheckCircle className="w-5 h-5" />
                        </button>
                        <button className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg">
                          <XCircle className="w-5 h-5" />
                        </button>
                        <button className="p-2 text-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                          <Eye className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Paiements à valider */}
              <Card className="p-6 mt-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-semibold">
                    {isRTL ? "المدفوعات المعلقة" : "Paiements à valider"}
                  </h2>
                  <span className="px-2 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-600 rounded-full text-xs font-medium">
                    {pendingPayments.length} {isRTL ? "في الانتظار" : "en attente"}
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="text-left text-sm text-gray-500 border-b border-gray-200 dark:border-gray-700">
                        <th className="pb-3">{isRTL ? "المرجع" : "Référence"}</th>
                        <th className="pb-3">{isRTL ? "العميل" : "Client"}</th>
                        <th className="pb-3">{isRTL ? "الطريقة" : "Méthode"}</th>
                        <th className="pb-3">{isRTL ? "المبلغ" : "Montant"}</th>
                        <th className="pb-3">{isRTL ? "التاريخ" : "Date"}</th>
                        <th className="pb-3"></th>
                      </tr>
                    </thead>
                    <tbody>
                      {pendingPayments.map((payment) => (
                        <tr
                          key={payment.id}
                          className="border-b border-gray-100 dark:border-gray-800"
                        >
                          <td className="py-3 font-medium">{payment.id}</td>
                          <td className="py-3">{payment.user}</td>
                          <td className="py-3">
                            <span
                              className={cn(
                                "px-2 py-1 rounded-full text-xs",
                                payment.method === "CCP"
                                  ? "bg-blue-100 text-blue-600"
                                  : "bg-green-100 text-green-600"
                              )}
                            >
                              {payment.method}
                            </span>
                          </td>
                          <td className="py-3 font-medium">
                            {formatPrice(payment.amount)}
                          </td>
                          <td className="py-3 text-gray-500">{payment.date}</td>
                          <td className="py-3">
                            <div className="flex items-center gap-1">
                              <button className="p-1.5 text-green-600 hover:bg-green-50 rounded">
                                <CheckCircle className="w-4 h-4" />
                              </button>
                              <button className="p-1.5 text-red-600 hover:bg-red-50 rounded">
                                <XCircle className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </div>

            {/* Sidebar droite */}
            <div className="space-y-6">
              {/* Activité récente */}
              <Card className="p-6">
                <h2 className="text-lg font-semibold mb-6">
                  {isRTL ? "النشاط الأخير" : "Activité récente"}
                </h2>
                <div className="space-y-4">
                  {recentActivity.map((activity) => (
                    <div key={activity.id} className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-bejaia-500 mt-2" />
                      <div>
                        <p className="text-sm font-medium">{activity.action}</p>
                        <p className="text-xs text-gray-500">
                          {activity.target} · {activity.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Alertes */}
              <Card className="p-6 bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5" />
                  <div>
                    <h3 className="font-medium text-red-900 dark:text-red-400">
                      {isRTL ? "تنبيهات" : "Alertes"}
                    </h3>
                    <p className="text-sm text-red-700 dark:text-red-300 mt-1">
                      {isRTL
                        ? "2 حجوزات تتطلب انتباهك"
                        : "2 réservations nécessitent votre attention"}
                    </p>
                    <Button
                      variant="outline"
                      size="sm"
                      className="mt-3 border-red-300 text-red-700 hover:bg-red-100"
                    >
                      {isRTL ? "عرض" : "Voir"}
                    </Button>
                  </div>
                </div>
              </Card>

              {/* Quick actions */}
              <Card className="p-6">
                <h2 className="text-lg font-semibold mb-4">
                  {isRTL ? "إجراءات سريعة" : "Actions rapides"}
                </h2>
                <div className="space-y-2">
                  <Button variant="outline" className="w-full justify-start gap-2">
                    <Users className="w-4 h-4" />
                    {isRTL ? "إدارة المستخدمين" : "Gérer les utilisateurs"}
                  </Button>
                  <Button variant="outline" className="w-full justify-start gap-2">
                    <Home className="w-4 h-4" />
                    {isRTL ? "مراجعة الأماكن" : "Modérer les biens"}
                  </Button>
                  <Button variant="outline" className="w-full justify-start gap-2">
                    <CreditCard className="w-4 h-4" />
                    {isRTL ? "المدفوعات" : "Paiements"}
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
