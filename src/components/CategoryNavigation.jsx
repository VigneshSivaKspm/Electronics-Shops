import { useState, useRef, useEffect } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { BRAND } from '../config/brand';
import { PRODUCT_CATEGORIES } from '../data/categories';

export default function CategoryNavigation({ onSelectCategory }) {
  const [openPreviewId, setOpenPreviewId] = useState(null);
  const navRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenPreviewId(null);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setOpenPreviewId(null);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const previewCategory = PRODUCT_CATEGORIES.find((c) => c.id === openPreviewId);

  return (
    <div
      ref={navRef}
      className="hidden lg:block relative bg-[#EDF1F7]/90 border-b border-[#DCE2EC]"
    >
      <div className="leo-container">
        <nav
          aria-label="Product categories"
          className="flex items-center justify-between gap-2 h-10 text-[13px]"
        >
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
            {BRAND.categoryNav.map((item) => {
              const isOpen = openPreviewId === item.categoryId;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() =>
                    setOpenPreviewId(isOpen ? null : item.categoryId)
                  }
                  aria-expanded={isOpen}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md font-medium transition-colors leo-focus whitespace-nowrap cursor-pointer ${
                    isOpen
                      ? 'bg-[#2855F6] text-white'
                      : 'text-[#171C27] hover:text-[#2855F6] hover:bg-white/70'
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              );
            })}
          </div>
          <span className="font-mono-tech text-[11px] text-[#687386] whitespace-nowrap">
            Showroom Portfolio • 12 Categories
          </span>
        </nav>
      </div>

      {/* Compact Local Demonstration Mega Preview */}
      {previewCategory && (
        <div className="absolute left-0 right-0 top-full z-40 bg-white border-b border-[#DCE2EC] shadow-xl">
          <div className="leo-container py-5">
            <div className="grid grid-cols-12 gap-6 items-center">
              <div className="col-span-5">
                <p className="font-mono-tech text-[11px] uppercase tracking-widest text-[#2855F6] mb-1">
                  Category Demonstration
                </p>
                <h3 className="font-heading text-lg font-bold text-[#171C27]">
                  {previewCategory.name}
                </h3>
                <p className="mt-1.5 text-sm text-[#687386]">
                  {previewCategory.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <a
                    href="#categories"
                    onClick={() => {
                      onSelectCategory?.(previewCategory.id);
                      setOpenPreviewId(null);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#2855F6] text-white text-xs font-semibold hover:bg-[#1E44D4] transition-colors leo-focus"
                  >
                    <span>Explore {previewCategory.shortLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setOpenPreviewId(null)}
                    className="px-3 py-2 rounded-md border border-[#DCE2EC] text-xs font-medium text-[#687386] hover:text-[#171C27] transition-colors leo-focus cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
              <div className="col-span-4">
                <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#687386] mb-2">
                  Showcased Concepts
                </p>
                <ul className="space-y-1.5 text-sm text-[#171C27]">
                  {previewCategory.showcaseItems.map((sub) => (
                    <li key={sub} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#2855F6]" />
                      <span>{sub}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="col-span-3">
                <div className="aspect-[4/3] rounded-lg overflow-hidden border border-[#DCE2EC] bg-[#EDF1F7]">
                  <img
                    src={previewCategory.image}
                    alt={previewCategory.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
