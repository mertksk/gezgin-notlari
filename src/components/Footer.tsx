import Link from "next/link";
import { Compass, Instagram, Twitter, Mail } from "lucide-react";
import { SITE_CONFIG, UI_TEXT, NAV_ITEMS } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Compass className="w-6 h-6 text-terracotta-light" />
              <span className="font-serif text-lg font-bold text-white">
                {SITE_CONFIG.name}
              </span>
            </div>
            <p className="text-sm text-stone-400 leading-relaxed">
              {SITE_CONFIG.description}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Sayfalar
            </h3>
            <ul className="space-y-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-stone-400 hover:text-terracotta-light transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Takip Et
            </h3>
            <div className="flex gap-3">
              <a
                href="#"
                className="p-2 rounded-full bg-stone-800 text-stone-400 hover:text-terracotta-light hover:bg-stone-700 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="p-2 rounded-full bg-stone-800 text-stone-400 hover:text-terracotta-light hover:bg-stone-700 transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="p-2 rounded-full bg-stone-800 text-stone-400 hover:text-terracotta-light hover:bg-stone-700 transition-colors"
                aria-label="E-posta"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-stone-800 text-center text-sm text-stone-500">
          {UI_TEXT.copyright}. {UI_TEXT.allRights}
        </div>
      </div>
    </footer>
  );
}
