"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { useTranslations, useLocale } from "next-intl";
import { motion } from "framer-motion";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Loader2,
  Chrome,
  Phone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

// ============================================
// Page de connexion
// ============================================

export default function LoginPage() {
  const t = useTranslations();
  const locale = useLocale();
  const isRTL = locale === "ar";
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
        callbackUrl,
      });

      if (result?.error) {
        setError(
          isRTL
            ? "البريد الإلكتروني أو كلمة المرور غير صحيحة"
            : "Email ou mot de passe incorrect"
        );
      } else {
        router.push(callbackUrl);
        router.refresh();
      }
    } catch (error) {
      setError(
        isRTL ? "حدث خطأ. يرجى المحاولة مرة أخرى." : "Une erreur s'est produite."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = () => {
    signIn("google", { callbackUrl });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950 py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <Link href="/" className="inline-flex items-center gap-2">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-bejaia-500 to-mediterranean-600 flex items-center justify-center">
              <span className="text-white font-bold text-xl">B</span>
            </div>
            <div>
              <span className="font-bold text-2xl text-gray-900 dark:text-white">
                BejaiaRent
              </span>
              <span className="text-bejaia-500">.dz</span>
            </div>
          </Link>
        </motion.div>

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="p-8">
            <div className="text-center mb-8">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                {isRTL ? "تسجيل الدخول" : "Connexion"}
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                {isRTL
                  ? "أدخل بيانات الاعتماد الخاصة بك للوصول إلى حسابك"
                  : "Entrez vos identifiants pour accéder à votre compte"}
              </p>
            </div>

            {/* Error Message */}
            {error && (
              <div className="mb-6 p-4 rounded-xl bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-sm text-center">
                {error}
              </div>
            )}

            {/* Social Login */}
            <div className="space-y-3 mb-6">
              <Button
                type="button"
                variant="outline"
                className="w-full gap-2"
                onClick={handleGoogleSignIn}
              >
                <Chrome className="w-5 h-5" />
                {isRTL ? "المتابعة مع Google" : "Continuer avec Google"}
              </Button>
              <Button type="button" variant="outline" className="w-full gap-2">
                <Phone className="w-5 h-5" />
                {isRTL ? "المتابعة مع الهاتف" : "Continuer avec le téléphone"}
              </Button>
            </div>

            <div className="relative mb-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200 dark:border-gray-700" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white dark:bg-gray-900 text-gray-500 dark:text-gray-400">
                  {isRTL ? "أو" : "ou"}
                </span>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {isRTL ? "البريد الإلكتروني" : "Email"}
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={isRTL ? "votre@email.com" : "votre@email.com"}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-bejaia-500/50 focus:border-bejaia-500"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {isRTL ? "كلمة المرور" : "Mot de passe"}
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-12 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-bejaia-500/50 focus:border-bejaia-500"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-gray-300 text-bejaia-600 focus:ring-bejaia-500"
                  />
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {isRTL ? "تذكرني" : "Se souvenir de moi"}
                  </span>
                </label>
                <Link
                  href="/auth/forgot-password"
                  className="text-sm text-bejaia-600 dark:text-bejaia-400 hover:underline"
                >
                  {isRTL ? "نسيت كلمة المرور؟" : "Mot de passe oublié ?"}
                </Link>
              </div>

              <Button
                type="submit"
                variant="premium"
                size="lg"
                className="w-full"
                isLoading={isLoading}
              >
                {isLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    {isRTL ? "تسجيل الدخول" : "Se connecter"}
                    <ArrowRight className={cn("w-5 h-5", isRTL ? "mr-2" : "ml-2")} />
                  </>
                )}
              </Button>
            </form>

            {/* Register Link */}
            <div className="mt-6 text-center">
              <p className="text-gray-600 dark:text-gray-400">
                {isRTL ? "ليس لديك حساب؟" : "Pas encore de compte ?"}{" "}
                <Link
                  href="/auth/register"
                  className="text-bejaia-600 dark:text-bejaia-400 font-medium hover:underline"
                >
                  {isRTL ? "إنشاء حساب" : "S'inscrire"}
                </Link>
              </p>
            </div>
          </Card>
        </motion.div>

        {/* Back to Home */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-8 text-center"
        >
          <Link
            href="/"
            className="text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
          >
            {isRTL ? "العودة إلى الصفحة الرئيسية" : "Retour à l'accueil"}
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
