"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { useTranslations, useLocale } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Home,
  Building2,
  Car,
  User,
  Calendar,
  MessageSquare,
  Bell,
  Heart,
  LogOut,
  Settings,
  LayoutDashboard,
  Shield,
  Moon,
  Sun,
  Globe,
} from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// ============================================
// Composant Navbar principal
// ============================================

export function Navbar() {
  const { data: session } = useSession();
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

  const isActive = (path: string) => {
    return pathname.includes(path);
  };

  const toggleLocale = () => {
    const newLocale = locale === "fr" ? "ar" : "fr";
    const newPath = pathname.replace(`/${locale}`, `/${newLocale}`);
    window.location.href = newPath;
  };

  const navLinks = [
    { href: "/", label: t("home"), icon: Home },
    { href: "/apartments", label: t("apartments"), icon: Building2 },
    { href: "/cars", label: t("cars"), icon: Car },
  ];

  const userMenuItems = [
    { href: "/profile", label: t("profile"), icon: User },
    { href: "/bookings", label: t("bookings"), icon: Calendar },
    { href: "/messages", label: t("messages"), icon: MessageSquare },
    { href: "/notifications", label: t("notifications"), icon: Bell },
  ];

  const hostMenuItems = [
    { href: "/host/dashboard", label: t("dashboard"), icon: LayoutDashboard },
  ];

  const adminMenuItems = [
    { href: "/admin/dashboard", label: t("admin"), icon: Shield },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-100 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-bejaia-500 to-mediterranean-600 flex items-center justify-center">
              <span className="text-white font-bold text-lg">B</span>
            </div>
            <div className="hidden sm:block">
              <span className="font-bold text-xl text-gray-900 dark:text-white">
                BejaiaRent
              </span>
              <span className="text-bejaia-500">.dz</span>
            </div>
          </Link>

          {/* Navigation Desktop */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative px-4 py-2 text-sm font-medium rounded-lg transition-colors",
                  isActive(link.href)
                    ? "text-bejaia-600 dark:text-bejaia-400"
                    : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800"
                )}
              >
                {link.label}
                {isActive(link.href) && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-bejaia-500"
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="hidden sm:flex"
            >
              {theme === "dark" ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </Button>

            {/* Language Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleLocale}
              className="hidden sm:flex"
            >
              <Globe className="h-5 w-5" />
              <span className="ml-1 text-xs font-medium">{locale.toUpperCase()}</span>
            </Button>

            {session ? (
              // Menu utilisateur connecté
              <div className="relative">
                <Button
                  variant="ghost"
                  className="flex items-center gap-2"
                  onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-bejaia-500 to-mediterranean-600 flex items-center justify-center text-white font-medium">
                    {session.user.name?.charAt(0).toUpperCase() || "U"}
                  </div>
                  <span className="hidden sm:inline text-sm font-medium">
                    {session.user.name?.split(" ")[0]}
                  </span>
                </Button>

                {/* Dropdown Menu */}
                <AnimatePresence>
                  {isProfileMenuOpen && (
                    <>
                      <div
                        className="fixed inset-0 z-40"
                        onClick={() => setIsProfileMenuOpen(false)}
                      />
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute right-0 top-full mt-2 w-56 rounded-xl bg-white dark:bg-gray-900 shadow-xl border border-gray-100 dark:border-gray-800 z-50 py-2"
                      >
                        {/* User Info */}
                        <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-800">
                          <p className="font-medium text-gray-900 dark:text-white">
                            {session.user.name}
                          </p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            {session.user.email}
                          </p>
                        </div>

                        {/* Menu Items */}
                        <div className="py-2">
                          {userMenuItems.map((item) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                              onClick={() => setIsProfileMenuOpen(false)}
                            >
                              <item.icon className="h-4 w-4" />
                              {item.label}
                            </Link>
                          ))}
                        </div>

                        {/* Host Section */}
                        {(session.user.role === "HOST" ||
                          session.user.role === "ADMIN") && (
                          <div className="border-t border-gray-100 dark:border-gray-800 py-2">
                            <p className="px-4 py-1 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">
                              Hôte
                            </p>
                            {hostMenuItems.map((item) => (
                              <Link
                                key={item.href}
                                href={item.href}
                                className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                                onClick={() => setIsProfileMenuOpen(false)}
                              >
                                <item.icon className="h-4 w-4" />
                                {item.label}
                              </Link>
                            ))}
                          </div>
                        )}

                        {/* Admin Section */}
                        {session.user.role === "ADMIN" && (
                          <div className="border-t border-gray-100 dark:border-gray-800 py-2">
                            <p className="px-4 py-1 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">
                              Admin
                            </p>
                            {adminMenuItems.map((item) => (
                              <Link
                                key={item.href}
                                href={item.href}
                                className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                                onClick={() => setIsProfileMenuOpen(false)}
                              >
                                <item.icon className="h-4 w-4" />
                                {item.label}
                              </Link>
                            ))}
                          </div>
                        )}

                        {/* Logout */}
                        <div className="border-t border-gray-100 dark:border-gray-800 pt-2">
                          <button
                            onClick={() => signOut()}
                            className="flex w-full items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                          >
                            <LogOut className="h-4 w-4" />
                            {t("logout")}
                          </button>
                        </div>
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              // Boutons pour visiteurs
              <div className="flex items-center gap-2">
                <Link href="/auth/login" className="hidden sm:block">
                  <Button variant="ghost" size="sm">
                    {t("login")}
                  </Button>
                </Link>
                <Link href="/auth/register">
                  <Button size="sm" variant="premium">
                    {t("register")}
                  </Button>
                </Link>
              </div>
            )}

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900"
          >
            <div className="container mx-auto px-4 py-4 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium",
                    isActive(link.href)
                      ? "bg-bejaia-50 dark:bg-bejaia-900/20 text-bejaia-600 dark:text-bejaia-400"
                      : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
                  )}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <link.icon className="h-5 w-5" />
                  {link.label}
                </Link>
              ))}

              {session && (
                <>
                  <div className="border-t border-gray-100 dark:border-gray-800 pt-4">
                    {userMenuItems.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        <item.icon className="h-5 w-5" />
                        {item.label}
                      </Link>
                    ))}
                  </div>
                  <button
                    onClick={() => signOut()}
                    className="flex w-full items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                  >
                    <LogOut className="h-5 w-5" />
                    {t("logout")}
                  </button>
                </>
              )}

              {/* Mobile Theme & Language */}
              <div className="flex items-center gap-4 px-4 pt-4 border-t border-gray-100 dark:border-gray-800">
                <button
                  onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                  className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400"
                >
                  {theme === "dark" ? (
                    <>
                      <Sun className="h-5 w-5" /> Mode clair
                    </>
                  ) : (
                    <>
                      <Moon className="h-5 w-5" /> Mode sombre
                    </>
                  )}
                </button>
                <button
                  onClick={toggleLocale}
                  className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400"
                >
                  <Globe className="h-5 w-5" />
                  {locale === "fr" ? "العربية" : "Français"}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
