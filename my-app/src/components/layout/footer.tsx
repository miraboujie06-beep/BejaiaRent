"use client";

import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";
import {
  MapPin,
  Phone,
  Mail,
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  CreditCard,
  Shield,
  Clock,
  Award,
} from "lucide-react";

// ============================================
// Composant Footer
// ============================================

export function Footer() {
  const t = useTranslations();
  const locale = useLocale();
  const isRTL = locale === "ar";

  const currentYear = new Date().getFullYear();

  const footerLinks = {
    company: [
      { label: "À propos de nous", href: "/about" },
      { label: "Comment ça marche", href: "/how-it-works" },
      { label: "Carrières", href: "/careers" },
      { label: "Presse", href: "/press" },
      { label: "Blog", href: "/blog" },
    ],
    support: [
      { label: "Centre d'aide", href: "/help" },
      { label: "Sécurité", href: "/safety" },
      { label: "Options d'annulation", href: "/cancellation" },
      { label: "Signaler un problème", href: "/report" },
      { label: "Contact", href: "/contact" },
    ],
    hosting: [
      { label: "Devenir hôte", href: "/become-host" },
      { label: "Hébergement responsable", href: "/responsible-hosting" },
      { label: "Ressources hôtes", href: "/host-resources" },
      { label: "Forum communautaire", href: "/community" },
    ],
    legal: [
      { label: "Conditions générales", href: "/terms" },
      { label: "Politique de confidentialité", href: "/privacy" },
      { label: "Cookies", href: "/cookies" },
      { label: "Mentions légales", href: "/legal" },
    ],
  };

  const paymentMethods = [
    { name: "CCP", icon: "🏤" },
    { name: "BaridiMob", icon: "📱" },
    { name: "CIB", icon: "💳" },
    { name: "Edahabia", icon: "💰" },
    { name: "WhatsApp", icon: "💬" },
  ];

  return (
    <footer className="bg-gray-50 dark:bg-gray-950 border-t border-gray-200 dark:border-gray-800">
      {/* Trust Banner */}
      <div className="border-b border-gray-200 dark:border-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-bejaia-100 dark:bg-bejaia-900/30 flex items-center justify-center">
                <Shield className="w-6 h-6 text-bejaia-600 dark:text-bejaia-400" />
              </div>
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">Paiement sécurisé</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">100% protégé</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-mediterranean-100 dark:bg-mediterranean-900/30 flex items-center justify-center">
                <Clock className="w-6 h-6 text-mediterranean-600 dark:text-mediterranean-400" />
              </div>
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">Support 24/7</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Toujours disponible</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-kabyle-100 dark:bg-kabyle-900/30 flex items-center justify-center">
                <Award className="w-6 h-6 text-kabyle-600 dark:text-kabyle-400" />
              </div>
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">Hôtes vérifiés</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Qualité garantie</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">Paiement local</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">CCP, BaridiMob, WhatsApp</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-bejaia-500 to-mediterranean-600 flex items-center justify-center">
                <span className="text-white font-bold text-lg">B</span>
              </div>
              <div>
                <span className="font-bold text-xl text-gray-900 dark:text-white">
                  BejaiaRent
                </span>
                <span className="text-bejaia-500">.dz</span>
              </div>
            </Link>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Louez appartement ou voiture à Béjaïa en 2 clics. Paiement local facile.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                <MapPin className="w-4 h-4" />
                <span>Béjaïa, Algérie</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                <Phone className="w-4 h-4" />
                <span>+213 5 54 66 58 99</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                <Mail className="w-4 h-4" />
                <span>contact@bejiarent.dz</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3 mt-4">
              <a
                href="https://facebook.com/bejiarent"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-bejaia-500 hover:text-white transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com/bejiarent"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-pink-500 hover:text-white transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://twitter.com/bejiarent"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-blue-500 hover:text-white transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Entreprise</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-600 dark:text-gray-400 hover:text-bejaia-600 dark:hover:text-bejaia-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Support</h3>
            <ul className="space-y-2">
              {footerLinks.support.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-600 dark:text-gray-400 hover:text-bejaia-600 dark:hover:text-bejaia-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Hébergement</h3>
            <ul className="space-y-2">
              {footerLinks.hosting.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-600 dark:text-gray-400 hover:text-bejaia-600 dark:hover:text-bejaia-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Légal</h3>
            <ul className="space-y-2">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-600 dark:text-gray-400 hover:text-bejaia-600 dark:hover:text-bejaia-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                Méthodes de paiement acceptées
              </p>
              <div className="flex items-center gap-3">
                {paymentMethods.map((method) => (
                  <div
                    key={method.name}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700"
                    title={method.name}
                  >
                    <span>{method.icon}</span>
                    <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
                      {method.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* App Download */}
            <div className="flex items-center gap-3">
              <a
                href="#"
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-900 dark:bg-white text-white dark:text-gray-900"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.707 10.708L16.293 9.294 13 12.586V3h-2v9.586l-3.293-3.292-1.414 1.414L12 16.414l5.707-5.706zM5 16v4h14v-4h2v4c0 1.103-.897 2-2 2H5c-1.103 0-2-.897-2-2v-4h2z" />
                </svg>
                <div className="text-left">
                  <p className="text-[10px] uppercase">Télécharger sur</p>
                  <p className="text-sm font-semibold">App Store</p>
                </div>
              </a>
              <a
                href="#"
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-900 dark:bg-white text-white dark:text-gray-900"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 010 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.303 2.303-8.633-8.635z" />
                </svg>
                <div className="text-left">
                  <p className="text-[10px] uppercase">Disponible sur</p>
                  <p className="text-sm font-semibold">Google Play</p>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-800">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              © {currentYear} BejaiaRent.dz. Tous droits réservés.
            </p>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-500 dark:text-gray-400">
                Fait avec ❤️ à Béjaïa
              </span>
              <span className="text-gray-300 dark:text-gray-700">|</span>
              <span className="text-sm text-gray-500 dark:text-gray-400">
                🇩🇿 Algérie
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
