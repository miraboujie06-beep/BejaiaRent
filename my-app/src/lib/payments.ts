import { PaymentMethod } from "@prisma/client";

// ============================================
// Configuration des paiements - BejaiaRent.dz
// ============================================

// Configuration CCP
export const CCP_CONFIG = {
  accountNumber: process.env.CCP_ACCOUNT_NUMBER || "00123456789012345678",
  accountName: process.env.CCP_ACCOUNT_NAME || "BEJAIA RENT SARL",
};

// Configuration WhatsApp
export const WHATSAPP_CONFIG = {
  businessPhone: process.env.WHATSAPP_BUSINESS_PHONE || "2135546658999",
};

// Configuration SATIM (placeholder)
export const SATIM_CONFIG = {
  merchantId: process.env.SATIM_MERCHANT_ID,
  apiKey: process.env.SATIM_API_KEY,
  apiSecret: process.env.SATIM_API_SECRET,
  baseUrl: process.env.SATIM_BASE_URL || "https://test.satim.dz/payment/rest",
  webhookSecret: process.env.SATIM_WEBHOOK_SECRET,
};

// Générer le lien WhatsApp pour paiement
export function generateWhatsAppPaymentLink(
  amount: number,
  bookingId: string
): string {
  const message = encodeURIComponent(
    `Bonjour, je souhaite payer ma réservation ${bookingId} d'un montant de ${amount} DZ. Voici ma preuve de paiement:`
  );
  return `https://wa.me/${WHATSAPP_CONFIG.businessPhone}?text=${message}`;
}

// Instructions de paiement CCP
export function getCCPInstructions(amount: number, bookingId: string): {
  title: string;
  titleAr: string;
  steps: string[];
  stepsAr: string[];
} {
  return {
    title: "Paiement par CCP / BaridiMob",
    titleAr: "الدفع عبر CCP / BaridiMob",
    steps: [
      `Effectuez un virement de ${amount.toLocaleString("fr-DZ")} DA au compte CCP: ${CCP_CONFIG.accountNumber}`,
      `Au nom de: ${CCP_CONFIG.accountName}`,
      `Ajoutez comme référence: ${bookingId}`,
      "Via BaridiMob: Transfert > Nouveau bénéficiaire",
      "Gardez le reçu ou faites une capture d'écran",
      "Téléchargez la preuve ci-dessous",
    ],
    stepsAr: [
      `قم بتحويل مبلغ ${amount.toLocaleString("fr-DZ")} دينار إلى الحساب CCP: ${CCP_CONFIG.accountNumber}`,
      `باسم: ${CCP_CONFIG.accountName}`,
      `أضف كمرجع: ${bookingId}`,
      "عبر BaridiMob: تحويل > مستفيد جديد",
      "احتفظ بالإيصال أو خذ لقطة شاشة",
      "ارفع إثبات الدفع أدناه",
    ],
  };
}

// Calculer les frais selon la méthode de paiement
export function calculatePaymentFees(
  amount: number,
  method: PaymentMethod
): { fee: number; total: number } {
  switch (method) {
    case "CREDIT_CARD":
      // Frais SATIM ~2.5%
      const cardFee = Math.round(amount * 0.025);
      return { fee: cardFee, total: amount + cardFee };
    
    case "CCP":
    case "WHATSAPP":
    case "CASH_ON_ARRIVAL":
      // Pas de frais supplémentaires
      return { fee: 0, total: amount };
    
    default:
      return { fee: 0, total: amount };
  }
}

// Statuts de paiement traduits
export const paymentStatusLabels: Record<
  string,
  { fr: string; ar: string; color: string }
> = {
  PENDING: {
    fr: "En attente",
    ar: "في الانتظار",
    color: "yellow",
  },
  PROCESSING: {
    fr: "En cours",
    ar: "قيد المعالجة",
    color: "blue",
  },
  COMPLETED: {
    fr: "Payé",
    ar: "تم الدفع",
    color: "green",
  },
  FAILED: {
    fr: "Échoué",
    ar: "فشل",
    color: "red",
  },
  REFUNDED: {
    fr: "Remboursé",
    ar: "تم الاسترداد",
    color: "gray",
  },
  CANCELLED: {
    fr: "Annulé",
    ar: "ملغى",
    color: "red",
  },
};

// Méthodes de paiement disponibles
export const availablePaymentMethods = [
  {
    id: "CCP",
    label: "CCP / BaridiMob",
    labelAr: "CCP / BaridiMob",
    description: "Virement CCP ou paiement via BaridiMob",
    descriptionAr: "تحويل CCP أو دفع عبر BaridiMob",
    icon: "Banknote",
    processingTime: "2-24h",
    fee: 0,
  },
  {
    id: "WHATSAPP",
    label: "WhatsApp",
    labelAr: "واتساب",
    description: "Paiement et confirmation via WhatsApp",
    descriptionAr: "الدفع والتأكيد عبر واتساب",
    icon: "MessageCircle",
    processingTime: "Variable",
    fee: 0,
  },
  {
    id: "CASH_ON_ARRIVAL",
    label: "Paiement à l'arrivée",
    labelAr: "الدفع عند الوصول",
    description: "Payez directement sur place",
    descriptionAr: "ادفع مباشرة في المكان",
    icon: "Wallet",
    processingTime: "Immédiat",
    fee: 0,
  },
  {
    id: "CREDIT_CARD",
    label: "Carte bancaire (CIB/Edahabia)",
    labelAr: "بطاقة بنكية (CIB/Edahabia)",
    description: "Paiement sécurisé par carte",
    descriptionAr: "دفع آمن بالبطاقة",
    icon: "CreditCard",
    processingTime: "Immédiat",
    fee: 2.5,
  },
];

// Webhook handlers pour SATIM
export async function handleSATIMWebhook(payload: unknown): Promise<{
  success: boolean;
  message: string;
}> {
  // TODO: Implémenter la logique de vérification webhook SATIM
  console.log("SATIM Webhook received:", payload);
  
  return {
    success: true,
    message: "Webhook processed",
  };
}
