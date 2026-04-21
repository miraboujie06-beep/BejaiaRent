# BejaiaRent.dz 🏠🚗

**Marketplace de location d'appartements et de voitures à Béjaïa, Algérie**

[![Next.js](https://img.shields.io/badge/Next.js-14-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-cyan)](https://tailwindcss.com/)
[![Prisma](https://img.shields.io/badge/Prisma-5.0-2D3748)](https://prisma.io/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15-336791)](https://postgresql.org/)

## 🌟 Fonctionnalités

### Pour les Clients
- 🔍 Recherche avancée d'appartements et voitures à Béjaïa
- 📅 Calendrier de disponibilité en temps réel
- ⚡ Réservation instantanée ou demande de validation
- 💳 Paiements multi-méthodes : CCP, BaridiMob, WhatsApp, Carte bancaire
- 🗺️ Carte interactive des biens
- 💬 Messagerie interne avec les hôtes
- ⭐ Système d'avis et notation
- 📱 Application PWA installable

### Pour les Hôtes
- 🏠 Dashboard hôte complet
- 📸 Gestion des photos et descriptions
- 📊 Statistiques de revenus
- 💰 Commission de 85% sur chaque réservation
- ✅ Vérification d'identité

### Pour les Admins
- 📈 Dashboard administrateur
- 👥 Gestion des utilisateurs
- 🏘️ Modération des annonces
- 💳 Validation des paiements manuels
- 📧 Notifications multi-canaux

## 🛠️ Stack Technique

| Couche | Technologie |
|--------|-------------|
| **Frontend** | Next.js 14 (App Router), TypeScript, Tailwind CSS |
| **UI** | shadcn/ui, Framer Motion, Lucide Icons |
| **Backend** | Next.js API Routes, Prisma ORM |
| **Base de données** | PostgreSQL (Supabase/Neon) |
| **Auth** | NextAuth.js (Google, Email, Téléphone) |
| **i18n** | next-intl (Français + Arabe RTL) |
| **Paiement** | Placeholders SATIM/Sadeem, CCP, WhatsApp |
| **Hébergement** | Vercel (Frontend), Railway/Render (DB) |

## 🚀 Démarrage Rapide

### Prérequis
- Node.js 18+
- PostgreSQL (local ou cloud)
- Compte Google Cloud (pour OAuth)
- Compte Cloudinary (pour les images)

### Installation

```bash
# 1. Cloner le projet
git clone https://github.com/votre-repo/bejaia-rent.git
cd bejaia-rent

# 2. Installer les dépendances
npm install

# 3. Configurer les variables d'environnement
cp .env.example .env
# Éditer .env avec vos credentials

# 4. Initialiser la base de données
npx prisma generate
npx prisma migrate dev --name init
npx prisma db seed

# 5. Lancer le serveur de développement
npm run dev
```

L'application sera disponible sur `http://localhost:3000`

## 📁 Structure du Projet

```
my-app/
├── prisma/
│   ├── schema.prisma      # Schéma de la base de données
│   └── seed.ts            # Données de test
├── src/
│   ├── app/
│   │   ├── [locale]/      # Routes localisées (fr/ar)
│   │   │   ├── page.tsx   # Page d'accueil
│   │   │   ├── auth/      # Authentification
│   │   │   ├── property/  # Pages des biens
│   │   │   ├── booking/   # Réservations
│   │   │   ├── host/      # Dashboard hôte
│   │   │   └── admin/     # Dashboard admin
│   │   ├── api/           # API Routes
│   │   │   ├── auth/      # NextAuth
│   │   │   ├── properties/# API biens
│   │   │   ├── bookings/  # API réservations
│   │   │   └── payments/  # API paiements
│   │   ├── layout.tsx     # Layout principal
│   │   └── globals.css    # Styles globaux
│   ├── components/
│   │   ├── ui/            # Composants shadcn/ui
│   │   ├── layout/        # Navbar, Footer
│   │   ├── forms/         # Formulaires
│   │   ├── property/      # Cartes de biens
│   │   ├── booking/       # Flow de réservation
│   │   └── payment/       # Méthodes de paiement
│   ├── hooks/             # Custom hooks
│   ├── lib/
│   │   ├── auth.ts        # Config NextAuth
│   │   ├── prisma.ts      # Client Prisma
│   │   └── utils.ts       # Utilitaires
│   ├── stores/            # Zustand stores
│   ├── types/             # Types TypeScript
│   └── i18n/              # Traductions
│       ├── config.ts
│       └── messages/
│           ├── fr.json
│           └── ar.json
├── public/
│   ├── images/
│   └── manifest.json      # PWA manifest
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.js
```

## 🔐 Configuration des Variables d'Environnement

```env
# Base de données
DATABASE_URL="postgresql://user:password@host:5432/bejaia_rent"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="votre-secret-super-securise"

# Google OAuth
GOOGLE_CLIENT_ID="votre-client-id"
GOOGLE_CLIENT_SECRET="votre-client-secret"

# Cloudinary (images)
CLOUDINARY_CLOUD_NAME="votre-cloud"
CLOUDINARY_API_KEY="votre-api-key"
CLOUDINARY_API_SECRET="votre-api-secret"

# Twilio (SMS)
TWILIO_ACCOUNT_SID="ACxxx"
TWILIO_AUTH_TOKEN="xxx"
TWILIO_PHONE_NUMBER="+213xxxx"

# Email (SMTP)
SMTP_HOST="smtp.gmail.com"
SMTP_USER="contact@bejiarent.dz"
SMTP_PASSWORD="votre-mot-de-passe"

# WhatsApp Business
WHATSAPP_BUSINESS_PHONE="2135546658999"

# SATIM (placeholder)
SATIM_MERCHANT_ID="xxx"
SATIM_API_KEY="xxx"
```

## 💳 Intégration des Paiements

### 1. CCP / BaridiMob (Manuel)
- Le client effectue un virement CCP
- Il upload la preuve (photo/PDF)
- L'admin valide manuellement dans le dashboard

### 2. WhatsApp Pay
- Bouton qui ouvre wa.me/2135546658999
- Message pré-rempli avec les détails
- Le client envoie la preuve
- L'admin valide dans la section "Preuves WhatsApp"

### 3. Carte Bancaire (SATIM/Sadeem)
- Intégration placeholder prête
- À connecter avec l'API réelle de SATIM
- Webhook pour les notifications

### 4. Paiement à l'Arrivée
- Option disponible pour les hôtes qui l'acceptent
- Caution requise

## 🌍 Internationalisation

Le site supporte :
- **Français** (LTR) - Locale par défaut
- **Arabe** (RTL) - Traduction complète

Les traductions sont dans `src/i18n/messages/`

## 📱 PWA (Progressive Web App)

L'application est installable sur mobile :
- Manifest configuré
- Service Worker (next-pwa)
- Icônes et splash screens

## 🧪 Tests

```bash
# Lancer les tests
npm test

# Tests E2E avec Playwright
npm run test:e2e
```

## 📦 Déploiement

### Vercel (Recommandé)

```bash
# Installer Vercel CLI
npm i -g vercel

# Déployer
vercel --prod
```

### Configuration Vercel
1. Connecter le repo GitHub
2. Ajouter les variables d'environnement
3. Configurer la build command : `npm run build`
4. Déployer !

### Base de données (Production)

**Option 1: Supabase**
- Créer un projet sur supabase.com
- Copier l'URL de connexion
- Définir `DATABASE_URL`

**Option 2: Railway**
- Créer une base PostgreSQL
- Copier les credentials
- Définir `DATABASE_URL`

## 🔧 Scripts Disponibles

```bash
npm run dev          # Développement
npm run build        # Production build
npm run start        # Démarrer en production
npm run lint         # ESLint
npm run db:generate  # Générer Prisma client
npm run db:migrate   # Exécuter migrations
npm run db:studio    # Ouvrir Prisma Studio
npm run db:seed      # Remplir avec données de test
```

## 📋 Guide de Contribution

1. Fork le projet
2. Créer une branche (`git checkout -b feature/AmazingFeature`)
3. Commit les changements (`git commit -m 'Add AmazingFeature'`)
4. Push sur la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 👥 Équipe

- **Développement** - [Votre Nom]
- **Design** - [Designer]
- **Marketing** - [Marketer]

## 📞 Support

- Email: contact@bejiarent.dz
- Téléphone: +213 5 54 66 58 99
- WhatsApp: +213 5 54 66 58 99

---

**Fait avec ❤️ à Béjaïa, Algérie 🇩🇿**
