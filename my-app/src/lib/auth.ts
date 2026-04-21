import { NextAuthOptions } from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { prisma } from "./prisma";

// ============================================
// Configuration NextAuth.js pour BejaiaRent.dz
// ============================================

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma) as any,
  
  // Providers d'authentification
  providers: [
    // Google OAuth
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      profile(profile) {
        return {
          id: profile.sub,
          name: profile.name,
          email: profile.email,
          image: profile.picture,
          firstName: profile.given_name,
          lastName: profile.family_name,
          role: "CLIENT",
          hostStatus: "NONE",
          preferredLanguage: "fr",
          city: "Béjaïa",
          wilaya: "Béjaïa",
        };
      },
    }),
    
    // Authentification par email/mot de passe
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Mot de passe", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Email et mot de passe requis");
        }

        // Rechercher l'utilisateur
        const user = await prisma.user.findUnique({
          where: { email: credentials.email },
        });

        if (!user || !user.password) {
          throw new Error("Email ou mot de passe incorrect");
        }

        // Vérifier le mot de passe
        const isPasswordValid = await bcrypt.compare(
          credentials.password,
          user.password
        );

        if (!isPasswordValid) {
          throw new Error("Email ou mot de passe incorrect");
        }

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          image: user.image,
          role: user.role,
          hostStatus: user.hostStatus,
          preferredLanguage: user.preferredLanguage,
        };
      },
    }),
  ],
  
  // Pages personnalisées
  pages: {
    signIn: "/auth/login",
    signUp: "/auth/register",
    error: "/auth/error",
    verifyRequest: "/auth/verify-request",
    newUser: "/auth/welcome",
  },
  
  // Callbacks
  callbacks: {
    // JWT callback - ajoute les données au token
    async jwt({ token, user, account, profile }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
        token.hostStatus = user.hostStatus;
        token.preferredLanguage = user.preferredLanguage;
      }
      return token;
    },
    
    // Session callback - expose les données à la session
    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as string;
        session.user.hostStatus = token.hostStatus as string;
        session.user.preferredLanguage = token.preferredLanguage as string;
      }
      return session;
    },
    
    // Redirection après connexion
    async redirect({ url, baseUrl }) {
      // Permet les redirections relatives
      if (url.startsWith("/")) return `${baseUrl}${url}`;
      // Permet les redirections vers le même site
      if (new URL(url).origin === baseUrl) return url;
      // Redirection par défaut
      return baseUrl;
    },
  },
  
  // Configuration des sessions
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 jours
    updateAge: 24 * 60 * 60, // 24 heures
  },
  
  // Cookies
  cookies: {
    sessionToken: {
      name: `next-auth.session-token`,
      options: {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        secure: process.env.NODE_ENV === "production",
      },
    },
  },
  
  // Événements
  events: {
    async signIn({ user, account, profile, isNewUser }) {
      if (isNewUser) {
        // Envoyer email de bienvenue
        console.log("Nouvel utilisateur inscrit:", user.email);
      }
      
      // Mettre à jour la date de dernière connexion
      await prisma.user.update({
        where: { id: user.id },
        data: { lastLoginAt: new Date() },
      });
    },
    
    async createUser({ user }) {
      // Créer une notification de bienvenue
      await prisma.notification.create({
        data: {
          userId: user.id,
          type: "ACCOUNT_VERIFIED",
          title: "Bienvenue sur BejaiaRent.dz !",
          titleAr: "مرحباً بك في BejaiaRent.dz!",
          message: "Votre compte a été créé avec succès. Commencez à explorer les biens disponibles à Béjaïa.",
          messageAr: "تم إنشاء حسابك بنجاح. ابدأ في استكشاف الأماكن المتاحة في بجاية.",
        },
      });
    },
  },
  
  // Debug en développement
  debug: process.env.NODE_ENV === "development",
};

// Types étendus pour NextAuth
declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      email?: string | null;
      name?: string | null;
      image?: string | null;
      role: string;
      hostStatus: string;
      preferredLanguage: string;
    };
  }

  interface User {
    role: string;
    hostStatus: string;
    preferredLanguage: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id?: string;
    role?: string;
    hostStatus?: string;
    preferredLanguage?: string;
  }
}
