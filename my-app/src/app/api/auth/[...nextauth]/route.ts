import NextAuth from "next-auth";
import { authOptions } from "@/lib/auth";

// ============================================
// Route API NextAuth
// ============================================

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
