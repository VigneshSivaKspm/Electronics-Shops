import { MapPin, Phone, Mail, Clock, Globe, Share2, MessageSquare } from 'lucide-react';
import { BRAND } from '../config/brand';
import DeveloperCredit from './DeveloperCredit';

export default function Footer() {
  return (
    <footer className="bg-[#0D1118] text-[#B5BECA] border-t border-white/10">
      <div className="leo-container pt-14 pb-8">
        <div
          data-aos="fade-in"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10"
        >
          {/* Column 1 — Brand */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="#home"
              className="inline-flex items-center gap-3 leo-focus-dark rounded-md"
            >
              <img
                src={BRAND.logoUrl}
                alt={`${BRAND.name} official logo`}
                className="h-10 w-auto object-contain"
                onError={(e) => {
                  if (e.currentTarget.src !== BRAND.officialLogoFallback) {
                    e.currentTarget.src = BRAND.officialLogoFallback;
                  }
                }}
              />
              <div>
                <span className="font-heading font-bold text-xl text-white block leading-tight">
                  {BRAND.name}
                </span>
                <span className="font-mono-tech text-[11px] text-[#C9F36B]">
                  {BRAND.tagline}
                </span>
              </div>
            </a>

            <p className="text-sm text-[#9BA5B7] leading-relaxed max-w-sm">
              A demonstration electronics destination showcasing modern devices, home appliances and connected living solutions.
            </p>

            {/* Social Media Demonstration Placeholders (non-linking) */}
            <div className="pt-1">
              <p className="font-mono-tech text-[10.5px] uppercase tracking-wider text-[#687386] mb-2.5">
                Social Channel Placeholders (Demo)
              </p>
              <div className="flex items-center gap-2.5">
                <span
                  role="img"
                  aria-label="Website showcase placeholder icon"
                  title="Demonstration social icon placeholder"
                  className="p-2 rounded-lg bg-[#171B24] border border-white/10 text-[#9BA5B7]"
                >
                  <Globe className="w-4 h-4" />
                </span>
                <span
                  role="img"
                  aria-label="Community share placeholder icon"
                  title="Demonstration social icon placeholder"
                  className="p-2 rounded-lg bg-[#171B24] border border-white/10 text-[#9BA5B7]"
                >
                  <Share2 className="w-4 h-4" />
                </span>
                <span
                  role="img"
                  aria-label="Showroom enquiries placeholder icon"
                  title="Demonstration social icon placeholder"
                  className="p-2 rounded-lg bg-[#171B24] border border-white/10 text-[#9BA5B7]"
                >
                  <MessageSquare className="w-4 h-4" />
                </span>
              </div>
            </div>
          </div>

          {/* Column 2 — Product Categories */}
          <div className="lg:col-span-2">
            <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-white mb-4">
              Product Categories
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#categories" className="hover:text-white transition-colors leo-focus-dark rounded">
                  Smartphones
                </a>
              </li>
              <li>
                <a href="#categories" className="hover:text-white transition-colors leo-focus-dark rounded">
                  Laptops and Computers
                </a>
              </li>
              <li>
                <a href="#categories" className="hover:text-white transition-colors leo-focus-dark rounded">
                  Smart TVs
                </a>
              </li>
              <li>
                <a href="#entertainment" className="hover:text-white transition-colors leo-focus-dark rounded">
                  Audio
                </a>
              </li>
              <li>
                <a href="#appliances" className="hover:text-white transition-colors leo-focus-dark rounded">
                  Home Appliances
                </a>
              </li>
              <li>
                <a href="#smart-living" className="hover:text-white transition-colors leo-focus-dark rounded">
                  Smart Home Devices
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3 — Explore */}
          <div className="lg:col-span-3">
            <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-white mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#featured" className="hover:text-white transition-colors leo-focus-dark rounded">
                  Featured Products
                </a>
              </li>
              <li>
                <a href="#comparison" className="hover:text-white transition-colors leo-focus-dark rounded">
                  Product Comparison
                </a>
              </li>
              <li>
                <a href="#smart-living" className="hover:text-white transition-colors leo-focus-dark rounded">
                  Smart Living
                </a>
              </li>
              <li>
                <a href="#productivity" className="hover:text-white transition-colors leo-focus-dark rounded">
                  Gaming
                </a>
              </li>
              <li>
                <a href="#finder" className="hover:text-white transition-colors leo-focus-dark rounded">
                  Product Finder
                </a>
              </li>
              <li>
                <a href="#showroom" className="hover:text-white transition-colors leo-focus-dark rounded">
                  Showroom Experience
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4 — Customer Information & Demo Contact */}
          <div className="lg:col-span-3 space-y-5">
            <div>
              <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-white mb-4">
                Customer Information
              </h3>
              <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm">
                <li>
                  <a href="#about" className="hover:text-white transition-colors leo-focus-dark rounded">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#guides" className="hover:text-white transition-colors leo-focus-dark rounded">
                    Product Guides
                  </a>
                </li>
                <li>
                  <a href="#care" className="hover:text-white transition-colors leo-focus-dark rounded">
                    Device Care
                  </a>
                </li>
                <li>
                  <a href="#support" className="hover:text-white transition-colors leo-focus-dark rounded">
                    Support Information
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-white transition-colors leo-focus-dark rounded">
                    FAQs
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-white transition-colors leo-focus-dark rounded">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-[#171B24] border border-white/10 space-y-2 text-xs">
              <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#C9F36B]">
                Showroom Demo Placeholders
              </p>
              <p className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#2855F6] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{BRAND.contact.location}</span>
              </p>
              <p className="flex items-center gap-2 font-mono-tech">
                <Phone className="w-3.5 h-3.5 text-[#2855F6] shrink-0" aria-hidden="true" />
                <span>{BRAND.contact.phone}</span>
              </p>
              <p className="flex items-center gap-2 font-mono-tech">
                <Mail className="w-3.5 h-3.5 text-[#2855F6] shrink-0" aria-hidden="true" />
                <span>{BRAND.contact.email}</span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[#2855F6] shrink-0" aria-hidden="true" />
                <span>{BRAND.contact.hours}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Legal & Fictional Business Notice */}
        <div className="pt-8 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#8C96A8]">
            <p>Copyright © 2026 LEO Electronics</p>
            <div className="flex flex-wrap items-center gap-4">
              <span>Privacy Policy — Demo</span>
              <span aria-hidden="true">•</span>
              <span>Terms and Conditions — Demo</span>
            </div>
          </div>

          <p className="text-xs text-[#8C96A8] leading-relaxed bg-[#171B24]/70 border border-white/10 rounded-xl px-4 py-3">
            {BRAND.notices.demoPortfolio}
          </p>
        </div>

        {/* Mandatory Developer Attribution — Exact Text & Link */}
        <DeveloperCredit />
      </div>
    </footer>
  );
}
