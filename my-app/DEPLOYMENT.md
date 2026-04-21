# 🚀 Guide de Déploiement - BejaiaRent.dz

Ce guide explique comment déployer BejaiaRent.dz en production.

## 📋 Table des Matières

1. [Prérequis](#prérequis)
2. [Configuration de la Base de Données](#configuration-de-la-base-de-données)
3. [Configuration des Services Externes](#configuration-des-services-externes)
4. [Déploiement sur Vercel](#déploiement-sur-vercel)
5. [Configuration Post-Déploiement](#configuration-post-déploiement)
6. [Vérification du Déploiement](#vérification-du-déploiement)
7. [Troubleshooting](#troubleshooting)

---

## Prérequis

Avant de commencer, assurez-vous d'avoir :

- Un compte [GitHub](https://github.com)
- Un compte [Vercel](https://vercel.com)
- Un compte [Supabase](https://supabase.com) ou [Neon](https://neon.tech) (PostgreSQL)
- Un compte [Cloudinary](https://cloudinary.com) (images)
- Un compte [Google Cloud](https://cloud.google.com) (OAuth)

---

## Configuration de la Base de Données

### Option 1: Supabase (Recommandé)

1. **Créer un projet**
   - Allez sur [supabase.com](https://supabase.com)
   - Cliquez sur "New Project"
   - Nommez-le `bejaia-rent`
   - Choisissez la région `West Europe` (Frankfurt)

2. **Récupérer les credentials**
   - Allez dans Settings > Database
   - Copiez la "Connection string" (URI)
   - Elle ressemble à :
     ```
     postgresql://postgres:[YOUR-PASSWORD]@db.eemlkkpxwfymafgrqiwu.supabase.co:5432/postgres
     ```

3. **Configurer la connexion**
   - Dans votre fichier `.env` :
# Connect to Supabase via connection pooling
DATABASE_URL="postgresql://postgres.eemlkkpxwfymafgrqiwu:[YOUR-PASSWORD]@aws-1-us-east-1.pooler.supabase.com:6543/postgres?pgbouncer=true"

# Direct connection to the database. Used for migrations
DIRECT_URL="postgresql://postgres.eemlkkpxwfymafgrqiwu:[YOUR-PASSWORD]@aws-1-us-east-1.pooler.supabase.com:5432/postgres"

### Option 2: Neon

1. **Créer un projet**
   - Allez sur [neon.tech](https://neon.tech)
   - Créez un nouveau projet
   - Nommez-le `bejaia-rent`

2. **Récupérer la connexion**
   - Allez dans Dashboard > Connection Details
   - Copiez la chaîne de connexion
postgresql://neondb_owner:npg_EfK0Yb5dwDOW@ep-noisy-queen-alduafsn-pooler.c-3.eu-central-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require
---

## Configuration des Services Externes

### 1. Google OAuth

1. Allez sur [Google Cloud Console](https://console.cloud.google.com)
2. Créez un nouveau projet
3. Activez l'API "Google+ API"
4. Allez dans "Credentials" > "Create Credentials" > "OAuth 2.0 Client ID"
5. Configurez l'écran de consentement OAuth
6. Ajoutez les URLs autorisées :
   - Origines JavaScript autorisées :
     - `http://localhost:3000` (développement)
     - `https://votre-app.vercel.app` (production)
   - URIs de redirection autorisés :
     - `http://localhost:3000/api/auth/callback/google`
     - `https://votre-app.vercel.app/api/auth/callback/google`
7. Copiez le Client ID et Client Secret
704338749395-4qgmoj1s71sotcajkeicp50890aos25k.apps.googleusercontent.com

### 2. Cloudinary (Images)

1. Créez un compte sur [cloudinary.com](https://cloudinary.com)
2. Allez dans Dashboard
3. Copiez :
   - Cloud Name dyhupwvzm
   - API Key 693279693953613
   - API Secret gbuQdjFD_M8flob2q1o_ans1cQU

### 3. Twilio (SMS - Optionnel)

1. Créez un compte sur [twilio.com](https://twilio.com)
2. Obtenez un numéro de téléphone
3. Copiez : 9NSZ6VZT5A44QBMZ82L5SZSV
   - Account SID ACfea45d87ef3f5f94e17da3c05cd57544
   - Auth Token 44e9ac577f017e9d2bf0af0889340df2
   - Numéro de téléphone 

---

## Déploiement sur Vercel

### Étape 1: Préparer le Code

1. **Pousser sur GitHub**
   ```bash
echo "# BejaiaRent" >> README.md

git init
git add README.md
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/miraboujie06-beep/BejaiaRent.git
git push -u origin main
   ```

### Étape 2: Déployer sur Vercel

1. **Connecter à Vercel**
   - Allez sur [vercel.com](https://vercel.com)
   - Connectez votre compte GitHub
   - Cliquez sur "Add New Project"
   - Importez le repository `bejaia-rent`

2. **Configurer le projet**
   - Framework Preset: `Next.js`
   - Build Command: `npm run build`
   - Output Directory: `.next`
   - Root Directory: `./` (ou `my-app` si dans un sous-dossier)

3. **Ajouter les variables d'environnement**
   
   Cliquez sur "Environment Variables" et ajoutez :

   ```
   DATABASE_URL=postgresql://...
   NEXTAUTH_URL=https://votre-app.vercel.app
   NEXTAUTH_SECRET=hdjz83jdjskd9sjd83jdkslQKDLQJDLKQJDLKQJDLK
   GOOGLE_CLIENT_ID=votre-client-id.apps.googleusercontent.com
   GOOGLE_CLIENT_SECRET=votre-client-secret
   CLOUDINARY_CLOUD_NAME=votre-cloud
   CLOUDINARY_API_KEY=votre-api-key
   CLOUDINARY_API_SECRET=votre-api-secret
   ```

4. **Déployer**
   - Cliquez sur "Deploy"
   - Attendez la fin du build (2-3 minutes)

### Étape 3: Configurer le Domaine (Optionnel)

1. Dans Vercel Dashboard, allez dans Settings > Domains
2. Ajoutez votre domaine personnalisé (ex: `bejiarent.dz`)
3. Suivez les instructions DNS

---

## Configuration Post-Déploiement

### 1. Initialiser la Base de Données

```bash
# Installer Vercel CLI
npm i -g vercel

# Se connecter
vercel login

# Lier le projet
vercel link

# Exécuter les migrations
vercel env pull .env.production.local
npx prisma migrate deploy
npx prisma db seed
```

### 2. Configurer les Webhooks

#### Webhook NextAuth
- URL: `https://votre-app.vercel.app/api/auth/session`
- Méthode: GET

#### Webhook WhatsApp (si utilisé)
- URL: `https://votre-app.vercel.app/api/webhooks/whatsapp`
- Méthode: POST

#### Webhook SATIM (quand prêt)
- URL: `https://votre-app.vercel.app/api/payments/webhook/satim`
- Méthode: POST

### 3. Configurer l'Email

Pour l'envoi d'emails (notifications, confirmations), configurez :

**Option 1: Gmail SMTP**
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=votre-email@gmail.com
SMTP_PASSWORD=votre-mot-de-passe-app
```

**Option 2: SendGrid**
```env
SENDGRID_API_KEY=SG.xxx
```

---

## Vérification du Déploiement

### Checklist de Vérification

- [ ] Page d'accueil accessible
- [ ] Connexion Google fonctionne
- [ ] Création de compte email fonctionne
- [ ] Upload d'images fonctionne
- [ ] Création de bien (hôte) fonctionne
- [ ] Réservation fonctionne
- [ ] Paiement CCP fonctionne
- [ ] Responsive mobile OK
- [ ] Dark mode fonctionne
- [ ] Traduction AR fonctionne

### Tests à Effectuer

1. **Inscription**
   - Créer un compte avec email
   - Vérifier l'email de confirmation

2. **Connexion**
   - Se connecter avec Google
   - Se connecter avec email/mot de passe

3. **Hôte**
   - Devenir hôte
   - Ajouter un bien
   - Vérifier la modération

4. **Réservation**
   - Rechercher un bien
   - Faire une réservation
   - Tester le paiement CCP

---

## Troubleshooting

### Erreur: "Database connection failed"

**Solution:**
- Vérifiez que `DATABASE_URL` est correcte
- Assurez-vous que l'IP de Vercel est autorisée (Supabase > Settings > Database > Network)
- Pour Supabase, utilisez le Connection Pooler :
  ```
  postgresql://postgres.xxx:[PASSWORD]@aws-0-eu-central-1.pooler.supabase.com:6543/postgres
  ```

### Erreur: "NEXTAUTH_URL missing"

**Solution:**
- Ajoutez `NEXTAUTH_URL` avec l'URL de production
- Ex: `https://bejiarent.vercel.app`

### Erreur: "Prisma Client not found"

**Solution:**
- Ajoutez un script postinstall dans `package.json` :
  ```json
  "scripts": {
    "postinstall": "prisma generate"
  }
  ```

### Erreur: "Images not loading"

**Solution:**
- Vérifiez les credentials Cloudinary
- Ajoutez le domaine Cloudinary à `next.config.js` :
  ```js
  images: {
    domains: ['res.cloudinary.com']
  }
  ```

### Erreur: "Build failed"

**Solution:**
- Vérifiez les logs de build sur Vercel
- Assurez-vous que `tsconfig.json` est correct
- Vérifiez qu'il n'y a pas d'erreurs TypeScript

---

## 📞 Support

En cas de problème :

1. Consultez les logs Vercel (Dashboard > Deployments > Logs)
2. Vérifiez les logs de la base de données (Supabase/Neon)
3. Ouvrez une issue sur GitHub

---

## 🎉 Félicitations !

Votre marketplace BejaiaRent.dz est maintenant en ligne ! 🚀

N'oubliez pas de :
- [ ] Tester toutes les fonctionnalités
- [ ] Configurer Google Analytics
- [ ] Ajouter votre domaine personnalisé
- [ ] Configurer les emails de transaction
- [ ] Tester les paiements avec de vrais comptes
