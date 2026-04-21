"use client";

import { SessionProvider } from "next-auth/react";
import { type ReactNode } from "react";

// ============================================
// Provider pour l'authentification NextAuth
// ============================================

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  return (
    <SessionProvider
      refetchInterval={5 * 60} // Rafraîchir la session toutes les 5 minutes
      refetchOnWindowFocus={true}
    >
      {children}
    </SessionProvider>
  );
}
