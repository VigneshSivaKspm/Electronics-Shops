import { useState } from 'react';
import { Menu, Mail, ArrowRight } from 'lucide-react';
import { BRAND } from '../config/brand';
import CategoryNavigation from './CategoryNavigation';
import MobileMenu from './MobileMenu';

export default function Header({ onSelectCategory }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Compact Graphite-Black Utility Bar */}
      <div className="bg-[#171B24] text-[#C8D0DC] border-b border-white/10">
        <div className="leo-container flex flex-wrap items-center justify-between gap-2 py-1.5 text-[11px] sm:text-xs">
          <span className="font-medium tracking-wide text-white/90">
            {BRAND.utilityInfo.leftLabel}
          </span>
          <div className="flex items-center gap-3 sm:gap-4">
            <span className="hidden sm:inline text-[#9BA5B7]">
              {BRAND.utilityInfo.rightLabel}
            </span>
            <a
              href={`mailto:${BRAND.utilityInfo.email}`}
              className="inline-flex items-center gap-1.5 text-[#C9F36B] hover:underline leo-focus-dark rounded"
            >
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="font-mono-tech">{BRAND.utilityInfo.email}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Light Navigation Bar */}
      <div className="bg-[#F8F9FC]/95 backdrop-blur-md border-b border-[#DCE2EC]">
        <div className="leo-container flex items-center justify-between h-16 gap-4">
          <a
            href="#home"
            className="flex items-center gap-2.5 shrink-0 leo-focus rounded-md"
          >
            <img
              src={BRAND.logoUrl}
              alt={`${BRAND.name} official logo`}
              className="h-9 sm:h-10 w-auto object-contain"
              onError={(e) => {
                if (e.currentTarget.src !== BRAND.officialLogoFallback) {
                  e.currentTarget.src = BRAND.officialLogoFallback;
                }
              }}
            />
            <div className="leading-tight">
              <span className="font-heading font-bold text-lg sm:text-xl text-[#171C27] tracking-tight block">
                {BRAND.name}
              </span>
              <span className="hidden xl:block text-[10px] font-mono-tech uppercase tracking-wider text-[#687386]">
                Technology Showroom
              </span>
            </div>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1 xl:gap-2"
          >
            {BRAND.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-2.5 xl:px-3 py-1.5 rounded-md text-[13.5px] font-medium text-[#171C27] hover:text-[#2855F6] hover:bg-[#E3EAFC]/60 transition-colors leo-focus whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href="#featured"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#2855F6] hover:bg-[#1E44D4] text-white text-xs sm:text-[13px] font-semibold transition-colors shadow-xs leo-focus"
            >
              <span>Explore Products</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center p-2 rounded-lg border border-[#DCE2EC] bg-white text-[#171C27] hover:bg-[#EDF1F7] leo-focus cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Compact Secondary Product Category Navigation */}
      <CategoryNavigation onSelectCategory={onSelectCategory} />

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        onSelectCategory={onSelectCategory}
      />
    </header>
  );
}
