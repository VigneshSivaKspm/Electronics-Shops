import { useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function GalleryLightbox({
  items,
  activeIndex,
  onClose,
  onNavigate,
}) {
  const closeBtnRef = useRef(null);
  const previousFocusRef = useRef(null);

  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const item = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return;
    previousFocusRef.current = document.activeElement;
    document.body.style.overflow = 'hidden';

    const timer = setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 10);

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft')
        onNavigate((activeIndex - 1 + items.length) % items.length);
    };

    document.addEventListener('keydown', handleKey);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
      if (previousFocusRef.current instanceof HTMLElement) {
        previousFocusRef.current.focus();
      }
    };
  }, [isOpen, activeIndex, items.length, onClose, onNavigate]);

  if (!isOpen || !item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Gallery preview: ${item.title}`}
    >
      <div
        className="fixed inset-0 bg-[#0D1118]/88 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-4xl bg-[#171B24] rounded-2xl border border-white/15 overflow-hidden shadow-2xl leo-modal-panel">
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
          <div>
            <span className="font-mono-tech text-[11px] uppercase tracking-widest text-[#C9F36B]">
              {item.category} • {activeIndex + 1} / {items.length}
            </span>
            <h3 className="font-heading text-base sm:text-lg font-bold text-white">
              {item.title}
            </h3>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close gallery lightbox"
            className="p-2 rounded-lg border border-white/15 text-white hover:bg-white/10 leo-focus-dark cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="relative bg-[#0D1118] aspect-[16/10] max-h-[65vh] flex items-center justify-center">
          <img
            src={item.image}
            alt={item.alt}
            className="w-full h-full object-contain"
          />

          <button
            type="button"
            onClick={() =>
              onNavigate((activeIndex - 1 + items.length) % items.length)
            }
            aria-label="Previous gallery image"
            className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-[#0D1118]/80 border border-white/20 text-white hover:bg-[#2855F6] transition-colors leo-focus-dark cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate((activeIndex + 1) % items.length)}
            aria-label="Next gallery image"
            className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-[#0D1118]/80 border border-white/20 text-white hover:bg-[#2855F6] transition-colors leo-focus-dark cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="px-5 py-3.5 text-xs sm:text-sm text-[#B5BECA] flex flex-wrap items-center justify-between gap-2">
          <p>{item.caption}</p>
          <span className="font-mono-tech text-[11px] text-[#8C96A8]">
            Illustrative Showcase Visual
          </span>
        </div>
      </div>
    </div>
  );
}
