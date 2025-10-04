import React from "react";
import { motion } from "framer-motion";
import { Rocket, Code2, ShieldCheck, Zap, Check, Star, Menu, X } from "lucide-react";

// ============= NAVBAR =============
function Navbar() {
  const [open, setOpen] = React.useState(false);
  const navItems = [
    { label: "Özellikler", href: "#features" },
    { label: "Fiyatlar", href: "#pricing" },
    { label: "SSS", href: "#faq" },
  ];
  return (
    <header className="sticky top-0 z-30 w-full backdrop-blur supports-[backdrop-filter]:bg-white/60 bg-white/80 border-b">
      <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2">
          <Rocket className="h-6 w-6" />
          <span className="font-bold">LaunchKit</span>
        </a>
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((n) => (
            <a key={n.href} href={n.href} className="text-sm text-gray-600 hover:text-gray-900">
              {n.label}
            </a>
          ))}
          <a
            href="#cta"
            className="inline-flex items-center rounded-2xl border px-4 py-2 text-sm font-medium shadow-sm hover:shadow transition"
          >
            Demo
          </a>
        </nav>
        <button
          onClick={() => setOpen((o) => !o)}
          className="md:hidden rounded-xl p-2 border"
          aria-label="Menüyü aç/kapat"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t bg-white">
          <div className="mx-auto max-w-7xl px-4 py-3 flex flex-col gap-2">
            {navItems.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="py-2 text-sm"
              >
                {n.label}
              </a>
            ))}
            <a
              href="#cta"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center rounded-xl border px-4 py-2 text-sm font-medium shadow-sm"
            >
              Demo
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

// ============= HERO =============
function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-indigo-50 via-white to-white" />
      <div className="mx-auto max-w-7xl px-4 py-20 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs text-gray-600 bg-white/70">
            <Star className="h-4 w-4" /> Yeni nesil React starter
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
            Şık, hızlı ve <span className="text-indigo-600">deploy</span>’a hazır
          </h1>
          <p className="text-gray-600 text-lg">
            LaunchKit; modern bir landing, ürün tanıtım veya kişisel portföyü
            dakikalar içinde yayına almanı sağlar. Temiz tasarım, güzel animasyon
            ve komponent yapısı.
          </p>
          <div className="flex flex-col sm:flex-row gap-3" id="cta">
            <a
              href="#pricing"
              className="inline-flex items-center justify-center rounded-2xl bg-indigo-600 px-5 py-3 text-white font-medium shadow hover:brightness-95"
            >
              Hemen Başla
            </a>
            <a
              href="#features"
              className="inline-flex items-center justify-center rounded-2xl border px-5 py-3 font-medium"
            >
              Özelliklere Göz At
            </a>
          </div>
          <ul className="text-sm text-gray-500 flex flex-wrap gap-x-4 gap-y-1">
            <li className="flex items-center gap-1"><Check className="h-4 w-4"/> Vite + Tailwind</li>
            <li className="flex items-center gap-1"><Check className="h-4 w-4"/> Framer Motion animasyon</li>
            <li className="flex items-center gap-1"><Check className="h-4 w-4"/> Mobil uyumlu</li>
          </ul>
        </motion.div>
      </div>
    </section>
  );
}

// ============= FOOTER =============
function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto max-w-7xl px-4 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-gray-500">© {new Date().getFullYear()} LaunchKit. Tüm hakları saklıdır.</p>
        <div className="text-sm text-gray-500 flex gap-4">
          <a href="#features" className="hover:text-gray-800">Özellikler</a>
          <a href="#pricing" className="hover:text-gray-800">Fiyatlar</a>
          <a href="#faq" className="hover:text-gray-800">SSS</a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Navbar />
      <Hero />
      <Footer />
    </div>
  );
}
