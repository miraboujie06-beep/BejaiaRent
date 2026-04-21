"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useTranslations, useLocale } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  Users,
  CreditCard,
  Check,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Star,
  Shield,
  Upload,
  MessageCircle,
  Phone,
  Wallet,
  Banknote,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn, formatPrice } from "@/lib/utils";

// ============================================
// Page de réservation - Flow en 4 étapes
// ============================================

const steps = [
  { id: 1, label: "Dates", labelAr: "التواريخ", icon: Calendar },
  { id: 2, label: "Voyageurs", labelAr: "المسافرون", icon: Users },
  { id: 3, label: "Options", labelAr: "الخيارات", icon: Shield },
  { id: 4, label: "Paiement", labelAr: "الدفع", icon: CreditCard },
];

const paymentMethods = [
  {
    id: "CCP",
    label: "CCP / BaridiMob",
    labelAr: "CCP / BaridiMob",
    description: "Virement CCP ou paiement via BaridiMob",
    descriptionAr: "تحويل CCP أو دفع عبر BaridiMob",
    icon: Banknote,
  },
  {
    id: "WHATSAPP",
    label: "WhatsApp",
    labelAr: "واتساب",
    description: "Paiement et confirmation via WhatsApp",
    descriptionAr: "الدفع والتأكيد عبر واتساب",
    icon: MessageCircle,
  },
  {
    id: "CASH",
    label: "Paiement à l'arrivée",
    labelAr: "الدفع عند الوصول",
    description: "Payez directement sur place",
    descriptionAr: "ادفع مباشرة في المكان",
    icon: Wallet,
  },
];

// Données de démo
const propertyData = {
  id: "1",
  title: "Appartement vue mer à Tichy",
  titleAr: "شقة بإطلالة بحرية في تيشي",
  location: "Tichy, Béjaïa",
  image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400",
  pricePerNight: 4500,
  cleaningFee: 1500,
  serviceFee: 675,
  host: { name: "Karim", nameAr: "كريم" },
};

export default function BookingPage() {
  const t = useTranslations();
  const locale = useLocale();
  const isRTL = locale === "ar";
  const router = useRouter();
  const params = useParams();
  
  const currentStep = Number(params.step?.[0]) || 1;
  
  const [checkIn, setCheckIn] = useState("2024-05-15");
  const [checkOut, setCheckOut] = useState("2024-05-18");
  const [guests, setGuests] = useState({ adults: 2, children: 0, infants: 0 });
  const [paymentMethod, setPaymentMethod] = useState("CCP");
  const [receiptFile, setReceiptFile] = useState<File | null>(null);
  const [isConfirmed, setIsConfirmed] = useState(false);

  const nights = 3; // Calculé à partir des dates
  const subtotal = nights * propertyData.pricePerNight;
  const total = subtotal + propertyData.cleaningFee + propertyData.serviceFee;

  const goToStep = (step: number) => {
    if (step >= 1 && step <= 4) {
      router.push(`/booking/${step}`);
    }
  };

  const handleConfirm = () => {
    setIsConfirmed(true);
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold">
              {isRTL ? "اختر تواريخ إقامتك" : "Choisissez vos dates"}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  {isRTL ? "تاريخ الوصول" : "Date d'arrivée"}
                </label>
                <input
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full p-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  {isRTL ? "تاريخ المغادرة" : "Date de départ"}
                </label>
                <input
                  type="date"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full p-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800"
                />
              </div>
            </div>
            <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-xl">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {isRTL
                  ? `إقامة لمدة ${nights} ليالي`
                  : `Séjour de ${nights} nuits`}
              </p>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold">
              {isRTL ? "Qui voyage ?" : "Qui voyage ?"}
            </h2>
            <div className="space-y-4">
              {[
                {
                  key: "adults",
                  label: isRTL ? "بالغون" : "Adultes",
                  sublabel: isRTL ? "13 سنة فما فوق" : "13 ans et plus",
                  min: 1,
                },
                {
                  key: "children",
                  label: isRTL ? "أطفال" : "Enfants",
                  sublabel: isRTL ? "من 2 إلى 12 سنة" : "De 2 à 12 ans",
                  min: 0,
                },
                {
                  key: "infants",
                  label: isRTL ? "رضع" : "Bébés",
                  sublabel: isRTL ? "أقل من 2 سنة" : "Moins de 2 ans",
                  min: 0,
                },
              ].map((item) => (
                <div
                  key={item.key}
                  className="flex items-center justify-between py-4 border-b border-gray-200 dark:border-gray-700"
                >
                  <div>
                    <p className="font-medium">{item.label}</p>
                    <p className="text-sm text-gray-500">{item.sublabel}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() =>
                        setGuests((prev) => ({
                          ...prev,
                          [item.key]: Math.max(
                            item.min,
                            prev[item.key as keyof typeof guests] - 1
                          ),
                        }))
                      }
                      className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:border-gray-400"
                      disabled={guests[item.key as keyof typeof guests] <= item.min}
                    >
                      -
                    </button>
                    <span className="w-8 text-center">
                      {guests[item.key as keyof typeof guests]}
                    </span>
                    <button
                      onClick={() =>
                        setGuests((prev) => ({
                          ...prev,
                          [item.key]: prev[item.key as keyof typeof guests] + 1,
                        }))
                      }
                      className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:border-gray-400"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold">
              {isRTL ? "Options supplémentaires" : "Options supplémentaires"}
            </h2>
            <div className="space-y-4">
              <label className="flex items-start gap-3 p-4 border border-gray-200 dark:border-gray-700 rounded-xl cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800">
                <input type="checkbox" className="mt-1 w-4 h-4" />
                <div className="flex-1">
                  <p className="font-medium">
                    {isRTL ? "تأمين إلغاء" : "Assurance annulation"}
                  </p>
                  <p className="text-sm text-gray-500">
                    {isRTL
                      ? "استرداد كامل المبلغ في حال الإلغاء"
                      : "Remboursement complet en cas d'annulation"}
                  </p>
                  <p className="text-bejaia-600 font-medium mt-1">+500 DA</p>
                </div>
              </label>
              <label className="flex items-start gap-3 p-4 border border-gray-200 dark:border-gray-700 rounded-xl cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800">
                <input type="checkbox" className="mt-1 w-4 h-4" defaultChecked />
                <div className="flex-1">
                  <p className="font-medium">
                    {isRTL ? "تنظيف إضافي" : "Ménage supplémentaire"}
                  </p>
                  <p className="text-sm text-gray-500">
                    {isRTL
                      ? "تنظيف منتصف الإقامة"
                      : "Ménage en milieu de séjour"}
                  </p>
                  <p className="text-bejaia-600 font-medium mt-1">Inclus</p>
                </div>
              </label>
            </div>
          </div>
        );

      case 4:
        if (isConfirmed) {
          return (
            <div className="text-center py-8">
              <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check className="w-10 h-10 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                {isRTL ? "تم تأكيد حجزك!" : "Réservation confirmée !"}
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                {isRTL
                  ? "تم إرسال تأكيد إلى بريدك الإلكتروني"
                  : "Une confirmation a été envoyée à votre email"}
              </p>
              <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-xl mb-6 text-left">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                  {isRTL ? "رقم الحجز:" : "Numéro de réservation:"}
                </p>
                <p className="font-mono font-medium">BR-2024-001234</p>
              </div>
              <div className="flex gap-4 justify-center">
                <Link href="/bookings">
                  <Button variant="premium">
                    {isRTL ? "عرض حجوزاتي" : "Voir mes réservations"}
                  </Button>
                </Link>
                <Link href="/">
                  <Button variant="outline">
                    {isRTL ? "العودة للرئيسية" : "Retour à l'accueil"}
                  </Button>
                </Link>
              </div>
            </div>
          );
        }

        return (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold">
              {isRTL ? "اختر طريقة الدفع" : "Choisissez votre mode de paiement"}
            </h2>
            <div className="space-y-3">
              {paymentMethods.map((method) => (
                <label
                  key={method.id}
                  className={cn(
                    "flex items-start gap-4 p-4 border-2 rounded-xl cursor-pointer transition-colors",
                    paymentMethod === method.id
                      ? "border-bejaia-500 bg-bejaia-50 dark:bg-bejaia-900/20"
                      : "border-gray-200 dark:border-gray-700 hover:border-gray-300"
                  )}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={method.id}
                    checked={paymentMethod === method.id}
                    onChange={() => setPaymentMethod(method.id)}
                    className="mt-1"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <method.icon className="w-5 h-5" />
                      <span className="font-medium">
                        {isRTL ? method.labelAr : method.label}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500 mt-1">
                      {isRTL ? method.descriptionAr : method.description}
                    </p>
                  </div>
                </label>
              ))}
            </div>

            {/* Instructions selon la méthode */}
            {paymentMethod === "CCP" && (
              <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 p-4 rounded-xl">
                <h4 className="font-medium mb-2">
                  {isRTL ? "تعليمات الدفع CCP" : "Instructions de paiement CCP"}
                </h4>
                <ol className="text-sm text-gray-700 dark:text-gray-300 space-y-2 list-decimal list-inside">
                  <li>
                    {isRTL
                      ? "قم بتحويل المبلغ إلى الحساب: 00123456789012345678"
                      : "Effectuez un virement au compte: 00123456789012345678"}
                  </li>
                  <li>
                    {isRTL
                      ? "باسم: BEJAIA RENT SARL"
                      : "Au nom de: BEJAIA RENT SARL"}
                  </li>
                  <li>
                    {isRTL
                      ? "أضف كمرجع: رقم الحجز الخاص بك"
                      : "Ajoutez comme référence: votre numéro de réservation"}
                  </li>
                  <li>
                    {isRTL
                      ? "ارفع صورة من الإيصال أدناه"
                      : "Téléchargez une photo du reçu ci-dessous"}
                  </li>
                </ol>
                <div className="mt-4">
                  <label className="flex items-center justify-center gap-2 w-full p-4 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800">
                    <Upload className="w-5 h-5 text-gray-400" />
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {receiptFile
                        ? receiptFile.name
                        : isRTL
                        ? "تحميل الإيصال"
                        : "Télécharger le reçu"}
                    </span>
                    <input
                      type="file"
                      accept="image/*,.pdf"
                      className="hidden"
                      onChange={(e) => setReceiptFile(e.target.files?.[0] || null)}
                    />
                  </label>
                </div>
              </div>
            )}

            {paymentMethod === "WHATSAPP" && (
              <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 p-4 rounded-xl">
                <h4 className="font-medium mb-2">
                  {isRTL ? "الدفع عبر واتساب" : "Paiement via WhatsApp"}
                </h4>
                <p className="text-sm text-gray-700 dark:text-gray-300 mb-4">
                  {isRTL
                    ? "انقر على الزر أدناه لفتح واتساب وإرسال إثبات الدفع"
                    : "Cliquez sur le bouton ci-dessous pour ouvrir WhatsApp et envoyer votre preuve de paiement"}
                </p>
                <a
                  href={`https://wa.me/2135546658999?text=${encodeURIComponent(
                    `Bonjour, je souhaite payer ma réservation pour un montant de ${total} DZ. Voici ma preuve de paiement:`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full p-3 bg-green-500 text-white rounded-xl hover:bg-green-600"
                >
                  <MessageCircle className="w-5 h-5" />
                  {isRTL ? "فتح واتساب" : "Ouvrir WhatsApp"}
                </a>
              </div>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header avec étapes */}
        {!isConfirmed && (
          <div className="mb-8">
            <div className="flex items-center justify-center">
              {steps.map((step, index) => (
                <div key={step.id} className="flex items-center">
                  <div
                    className={cn(
                      "flex flex-col items-center",
                      currentStep >= step.id
                        ? "text-bejaia-600"
                        : "text-gray-400"
                    )}
                  >
                    <div
                      className={cn(
                        "w-10 h-10 rounded-full flex items-center justify-center mb-2",
                        currentStep > step.id
                          ? "bg-bejaia-500 text-white"
                          : currentStep === step.id
                          ? "bg-bejaia-100 dark:bg-bejaia-900/30 text-bejaia-600 border-2 border-bejaia-500"
                          : "bg-gray-200 dark:bg-gray-700 text-gray-500"
                      )}
                    >
                      {currentStep > step.id ? (
                        <Check className="w-5 h-5" />
                      ) : (
                        <step.icon className="w-5 h-5" />
                      )}
                    </div>
                    <span className="text-xs hidden sm:block">
                      {isRTL ? step.labelAr : step.label}
                    </span>
                  </div>
                  {index < steps.length - 1 && (
                    <div
                      className={cn(
                        "w-12 sm:w-20 h-0.5 mx-2",
                        currentStep > step.id
                          ? "bg-bejaia-500"
                          : "bg-gray-200 dark:bg-gray-700"
                      )}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contenu principal */}
          <div className="lg:col-span-2">
            <Card className="p-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  {renderStepContent()}
                </motion.div>
              </AnimatePresence>

              {/* Boutons navigation */}
              {!isConfirmed && (
                <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
                  <Button
                    variant="outline"
                    onClick={() => goToStep(currentStep - 1)}
                    disabled={currentStep === 1}
                  >
                    <ChevronLeft className="w-4 h-4 mr-2" />
                    {isRTL ? "السابق" : "Précédent"}
                  </Button>
                  {currentStep < 4 ? (
                    <Button variant="premium" onClick={() => goToStep(currentStep + 1)}>
                      {isRTL ? "التالي" : "Suivant"}
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  ) : (
                    <Button variant="premium" onClick={handleConfirm}>
                      {isRTL ? "تأكيد الحجز" : "Confirmer la réservation"}
                      <Check className="w-4 h-4 ml-2" />
                    </Button>
                  )}
                </div>
              )}
            </Card>
          </div>

          {/* Récapitulatif */}
          {!isConfirmed && (
            <div className="lg:col-span-1">
              <Card className="p-6 sticky top-24">
                <div className="flex gap-4 mb-4">
                  <img
                    src={propertyData.image}
                    alt={propertyData.title}
                    className="w-20 h-20 rounded-lg object-cover"
                  />
                  <div>
                    <p className="text-sm text-gray-500">{propertyData.location}</p>
                    <h3 className="font-medium line-clamp-2">
                      {isRTL ? propertyData.titleAr : propertyData.title}
                    </h3>
                    <div className="flex items-center gap-1 text-sm">
                      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                      <span>4.9</span>
                    </div>
                  </div>
                </div>

                <div className="border-t border-gray-200 dark:border-gray-700 pt-4 space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">
                      {formatPrice(propertyData.pricePerNight)} x {nights}{" "}
                      {isRTL ? "ليالي" : "nuits"}
                    </span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">
                      {isRTL ? "رسوم التنظيف" : "Frais de ménage"}
                    </span>
                    <span>{formatPrice(propertyData.cleaningFee)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">
                      {isRTL ? "رسوم الخدمة" : "Frais de service"}
                    </span>
                    <span>{formatPrice(propertyData.serviceFee)}</span>
                  </div>
                  <div className="flex justify-between pt-3 border-t border-gray-200 dark:border-gray-700 font-semibold text-lg">
                    <span>{isRTL ? "المجموع" : "Total"}</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                </div>

                <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg text-sm text-gray-600 dark:text-gray-400">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>
                      {checkIn} → {checkOut}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <Users className="w-4 h-4" />
                    <span>
                      {guests.adults + guests.children}{" "}
                      {isRTL ? "ضيوف" : "voyageurs"}
                    </span>
                  </div>
                </div>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
