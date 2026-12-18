import { useEffect } from 'react';
import { X, Mail, ArrowRight } from 'lucide-react';
import { BRAND } from '../config/brand';

export default function MobileMenu({ isOpen, onClose, onSelectCategory }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
    >
      <div
        className="fixed inset-0 bg-[#0D1118]/70 backdrop-blur-xs"
        onClick={onClose}
      />
      <div className="fixed inset-y-0 right-0 w-full max-w-sm bg-[#F8F9FC] border-l border-[#DCE2EC] shadow-2xl flex flex-col overflow-y-auto">
        <div className="flex items-center justify-between px-5 py-4 bg-white border-b border-[#DCE2EC]">
          <a
            href="#home"
            onClick={onClose}
            className="flex items-center gap-2.5 leo-focus rounded-md"
          >
            <img
              src={BRAND.logoUrl}
              alt={`${BRAND.name} official logo`}
              className="h-9 w-auto object-contain"
            />
            <span className="font-heading font-bold text-lg text-[#171C27]">
              {BRAND.name}
            </span>
          </a>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="p-2 rounded-lg border border-[#DCE2EC] text-[#171C27] hover:bg-[#EDF1F7] leo-focus cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-6 flex-1">
          <nav aria-label="Mobile primary navigation" className="space-y-1">
            <p className="font-mono-tech text-[11px] uppercase tracking-widest text-[#687386] px-2 pb-1">
              Showroom Navigation
            </p>
            {BRAND.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={onClose}
                className="flex items-center justify-between px-3 py-2.5 rounded-lg text-[15px] font-medium text-[#171C27] hover:bg-[#E3EAFC]/60 hover:text-[#2855F6] transition-colors leo-focus"
              >
                <span>{link.label}</span>
                <ArrowRight className="w-4 h-4 text-[#687386]" />
              </a>
            ))}
          </nav>

          <div className="border-t border-[#DCE2EC] pt-5">
            <p className="font-mono-tech text-[11px] uppercase tracking-widest text-[#687386] px-2 pb-2">
              Product Categories
            </p>
            <div className="grid grid-cols-2 gap-2">
              {BRAND.categoryNav.map((cat) => (
                <a
                  key={cat.label}
                  href={cat.href}
                  onClick={() => {
                    onSelectCategory?.(cat.categoryId);
                    onClose();
                  }}
                  className="px-3 py-2 rounded-lg bg-white border border-[#DCE2EC] text-xs font-medium text-[#171C27] hover:border-[#2855F6] hover:text-[#2855F6] transition-colors leo-focus"
                >
                  {cat.label}
                </a>
              ))}
            </div>
          </div>

          <div className="pt-2">
            <a
              href="#featured"
              onClick={onClose}
              className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-lg bg-[#2855F6] text-white font-semibold text-sm hover:bg-[#1E44D4] transition-colors leo-focus"
            >
              <span>Explore Products</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="px-5 py-4 bg-[#171B24] text-[#B5BECA] text-xs space-y-1">
          <p className="font-medium text-white">
            {BRAND.utilityInfo.leftLabel}
          </p>
          <p className="flex items-center gap-1.5">
            <Mail className="w-3.5 h-3.5 text-[#C9F36B]" />
            <span>
              {BRAND.utilityInfo.rightLabel}: {BRAND.utilityInfo.email}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
