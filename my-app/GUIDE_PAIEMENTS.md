# 💳 Guide d'Intégration des Paiements - BejaiaRent.dz

Ce guide explique comment connecter les vrais systèmes de paiement pour le marché algérien.

---

## Table des Matières

1. [SATIM (Carte CIB/Edahabia)](#satim-carte-cibedahabia)
2. [Sadeem (Alternative)](#sadeem-alternative)
3. [CCP / BaridiMob (Manuel)](#ccp-baridimob-manuel)
4. [WhatsApp Business API](#whatsapp-business-api)
5. [Paiement à l'Arrivée](#paiement-à-larrivée)

---

## SATIM (Carte CIB/Edahabia)

### 🔗 Contact SATIM

- **Site web:** [satim.dz](https://satim.dz)
- **Email:** contact@satim.dz
- **Téléphone:** +213 23 XX XX XX

### 📋 Processus d'Intégration

#### Étape 1: Créer un Compte Marchand

1. Contactez SATIM pour ouvrir un compte marchand
2. Fournissez :
   - Registre de commerce
   - Identifiant fiscal
   - RIB bancaire
   - Pièce d'identité du gérant
   - Contrat de location ou titre de propriété

#### Étape 2: Obtenir les Credentials

SATIM vous fournira :
- `MERCHANT_ID` : Votre identifiant marchand
- `API_KEY` : Clé API
- `API_SECRET` : Secret API
- `TERMINAL_ID` : Identifiant du terminal

#### Étape 3: Configurer l'Environnement

```env
# Test
SATIM_BASE_URL="https://test.satim.dz/payment/rest"
SATIM_MERCHANT_ID="votre-merchant-id-test"
SATIM_API_KEY="votre-api-key-test"
SATIM_API_SECRET="votre-api-secret-test"
SATIM_WEBHOOK_SECRET="votre-webhook-secret"

# Production
SATIM_BASE_URL="https://satim.dz/payment/rest"
SATIM_MERCHANT_ID="votre-merchant-id-prod"
SATIM_API_KEY="votre-api-key-prod"
SATIM_API_SECRET="votre-api-secret-prod"
```

#### Étape 4: Implémenter l'API

Le code placeholder est déjà dans `/src/lib/payments/satim.ts` :

```typescript
// À remplacer avec l'implémentation réelle SATIM

interface SatimPaymentRequest {
  amount: number;
  currency: string;
  orderId: string;
  description: string;
  returnUrl: string;
  failUrl: string;
  customerEmail: string;
  customerPhone: string;
}

export async function createSatimPayment(
  data: SatimPaymentRequest
): Promise<{ paymentUrl: string; transactionId: string }> {
  // Implémentation SATIM ici
  const response = await fetch(`${process.env.SATIM_BASE_URL}/register.do`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${process.env.SATIM_API_KEY}`,
    },
    body: JSON.stringify({
      userName: process.env.SATIM_MERCHANT_ID,
      password: process.env.SATIM_API_SECRET,
      orderNumber: data.orderId,
      amount: data.amount * 100, // En centimes
      currency: "012", // DZD
      returnUrl: data.returnUrl,
      failUrl: data.failUrl,
      description: data.description,
      language: "fr",
      pageView: "DESKTOP",
      clientId: data.customerEmail,
    }),
  });

  const result = await response.json();
  
  if (result.errorCode) {
    throw new Error(`SATIM Error: ${result.errorMessage}`);
  }

  return {
    paymentUrl: result.formUrl,
    transactionId: result.orderId,
  };
}
```

#### Étape 5: Configurer le Webhook

Créez l'endpoint de webhook dans `/src/app/api/payments/webhook/satim/route.ts` :

```typescript
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import crypto from "crypto";

export async function POST(request: NextRequest) {
  try {
    const body = await request.text();
    const signature = request.headers.get("x-satim-signature");

    // Vérifier la signature
    const expectedSignature = crypto
      .createHmac("sha256", process.env.SATIM_WEBHOOK_SECRET!)
      .update(body)
      .digest("hex");

    if (signature !== expectedSignature) {
      return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
    }

    const data = JSON.parse(body);

    // Traiter la notification
    if (data.status === "DEPOSITED") {
      // Paiement réussi
      await prisma.payment.updateMany({
        where: { transactionId: data.orderId },
        data: {
          status: "COMPLETED",
          gatewayResponse: data,
        },
      });

      // Confirmer la réservation
      const payment = await prisma.payment.findFirst({
        where: { transactionId: data.orderId },
        include: { booking: true },
      });

      if (payment) {
        await prisma.booking.update({
          where: { id: payment.bookingId },
          data: { status: "CONFIRMED" },
        });

        // Envoyer confirmation
        await sendBookingConfirmation(payment.bookingId);
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("SATIM webhook error:", error);
    return NextResponse.json({ error: "Webhook failed" }, { status: 500 });
  }
}
```

---

## Sadeem (Alternative)

### 🔗 Contact Sadeem

- **Site web:** [sadeem.dz](https://sadeem.dz)
- **Email:** contact@sadeem.dz

### 📋 Processus d'Intégration

Similaire à SATIM, avec une API REST moderne :

```typescript
// /src/lib/payments/sadeem.ts

export async function createSadeemPayment(data: PaymentRequest) {
  const response = await fetch(`${process.env.SADEEM_BASE_URL}/payments`, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${process.env.SADEEM_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      amount: data.amount,
      currency: "DZD",
      order_id: data.orderId,
      customer: {
        email: data.customerEmail,
        phone: data.customerPhone,
      },
      callback_url: `${process.env.APP_URL}/api/payments/webhook/sadeem`,
      return_url: data.returnUrl,
    }),
  });

  return response.json();
}
```

---

## CCP / BaridiMob (Manuel)

### 📋 Processus Actuel (Déjà Implémenté)

1. **Le client choisit CCP** lors du paiement
2. **Il voit les instructions** :
   - Numéro de compte CCP de la plateforme
   - Montant à payer
   - Référence de la réservation
3. **Il effectue le virement** via :
   - Bureau de poste
   - BaridiMob (application mobile)
   - GAB (Guichet Automatique de la Poste)
4. **Il upload la preuve** (photo du reçu ou capture d'écran BaridiMob)
5. **L'admin valide** dans le dashboard

### 🔧 Configuration

```env
CCP_ACCOUNT_NUMBER="00123456789012345678"
CCP_ACCOUNT_NAME="BEJAIA RENT SARL"
```

### 📱 Instructions pour le Client

Affichez ces instructions sur la page de paiement :

```
📮 Paiement par CCP / BaridiMob

1. Effectuez un virement de [MONTANT] DA au compte :
   Compte CCP : 00123456789012345678
   Nom : BEJAIA RENT SARL
   Référence : [BOOKING_ID]

2. Via BaridiMob :
   - Ouvrez l'app BaridiMob
   - Transfert > Nouveau bénéficiaire
   - Saisissez le numéro CCP
   - Montant : [MONTANT] DA
   - Validez avec votre code PIN

3. Gardez le reçu ou faites une capture d'écran

4. Téléchargez la preuve ci-dessous

⏱️ Validation sous 2h ouvrables
```

---

## WhatsApp Business API

### 🔗 Options Disponibles

#### Option 1: WhatsApp Business API Officiel (Meta)
- **Coût:** ~0.005€ par message
- **Nécessite:** Compte Meta Business vérifié
- **Délai:** 2-4 semaines pour approbation

#### Option 2: WhatsApp Business App (Gratuit)
- **Limite:** 1 téléphone, pas d'API
- **Solution:** Utiliser wa.me links (déjà implémenté)

### 📱 Implémentation Actuelle (wa.me)

Déjà fonctionnel dans le code :

```typescript
// /src/lib/payments/whatsapp.ts

export function generateWhatsAppPaymentLink(
  phoneNumber: string,
  bookingId: string,
  amount: number
): string {
  const message = encodeURIComponent(
    `Bonjour, je souhaite payer ma réservation ${bookingId} d'un montant de ${amount} DZ. Voici ma preuve de paiement :`
  );
  
  return `https://wa.me/${phoneNumber}?text=${message}`;
}
```

### 🔧 Pour l'API Officielle (Optionnel)

Si vous voulez l'API complète :

1. **Créer un compte Meta Business**
   - [business.facebook.com](https://business.facebook.com)

2. **Vérifier l'entreprise**
   - Documents légaux requis
   - Délai: 2-4 semaines

3. **Obtenir un numéro WhatsApp Business**
   - Via un fournisseur (Twilio, 360dialog, etc.)

4. **Implémenter l'API**

```typescript
// /src/lib/whatsapp/api.ts

const WHATSAPP_API_URL = "https://graph.facebook.com/v18.0";

export async function sendWhatsAppMessage(
  to: string,
  message: string
): Promise<void> {
  const response = await fetch(
    `${WHATSAPP_API_URL}/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`,
    {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.WHATSAPP_API_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        recipient_type: "individual",
        to,
        type: "text",
        text: { body: message },
      }),
    }
  );

  if (!response.ok) {
    throw new Error("Failed to send WhatsApp message");
  }
}

// Envoyer une notification de paiement
export async function sendPaymentNotification(
  phoneNumber: string,
  bookingId: string,
  amount: number
): Promise<void> {
  const message = `
🎉 *Confirmation de réservation*

Votre réservation *#${bookingId}* a été confirmée !

💰 Montant: ${amount} DZ
📅 Date: ${new Date().toLocaleDateString("fr-FR")}

Merci d'avoir choisi BejaiaRent.dz !
  `.trim();

  await sendWhatsAppMessage(phoneNumber, message);
}
```

---

## Paiement à l'Arrivée

### 📋 Configuration

Les hôtes peuvent activer cette option dans leurs paramètres :

```typescript
// Dans le dashboard hôte
interface HostPaymentSettings {
  acceptCashOnArrival: boolean;
  cashOnArrivalDeposit: number; // Caution requise
  cashOnArrivalConditions: string;
}
```

### 🔒 Sécurité

- Caution obligatoire (par défaut: 30% du montant)
- Contrat signé électroniquement
- Pièce d'identité du client enregistrée
- Numéro de téléphone vérifié

---

## 📊 Comparaison des Méthodes

| Méthode | Commission | Délai | Facilité | Sécurité |
|---------|-----------|-------|----------|----------|
| SATIM | 2-3% | Instantané | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| Sadeem | 2-3% | Instantané | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| CCP | 0% | 2-24h | ⭐⭐ | ⭐⭐⭐ |
| WhatsApp | 0% | Variable | ⭐⭐ | ⭐⭐ |
| Espèces | 0% | À l'arrivée | ⭐⭐⭐⭐ | ⭐⭐ |

---

## 🎯 Recommandations

### Pour le Lancement

1. **CCP / BaridiMob** (Manuel) - Gratuit, tous les Algériens l'utilisent
2. **WhatsApp** (wa.me) - Gratuit, très utilisé en Algérie
3. **Paiement à l'arrivée** - Option pour les hôtes confiants

### Pour la Croissance

1. **SATIM** - Carte CIB/Edahabia, indispensable
2. **API WhatsApp** - Pour automatiser les notifications

---

## 📞 Contacts Utiles

| Service | Contact | Délai |
|---------|---------|-------|
| SATIM | contact@satim.dz | 1-2 semaines |
| Sadeem | contact@sadeem.dz | 1-2 semaines |
| Algérie Poste | 1548 | Immédiat |
| BaridiMob | support@poste.dz | 24-48h |

---

## ❓ FAQ

**Q: Combien de temps pour intégrer SATIM ?**
R: 1-2 semaines pour le compte marchand, 2-3 jours pour l'intégration technique.

**Q: Quel est le coût de SATIM ?**
R: Environ 2-3% par transaction + frais fixes selon le volume.

**Q: Puis-je utiliser plusieurs passerelles ?**
R: Oui, le code supporte plusieurs méthodes de paiement simultanément.

**Q: Les paiements sont-ils sécurisés ?**
R: Oui, tous les paiements utilisent le HTTPS et les tokens sont chiffrés.

---

## 🚀 Prochaines Étapes

1. Contactez SATIM pour ouvrir un compte marchand
2. Testez le flux CCP avec des vrais utilisateurs
3. Configurez un numéro WhatsApp Business
4. Intégrez l'API SATIM quand elle est prête
