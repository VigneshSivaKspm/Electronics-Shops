import { useEffect, useRef } from 'react';
import { X, ArrowRight, Info, CheckCircle2 } from 'lucide-react';
import { BRAND } from '../config/brand';

export default function ProductDetailModal({ product, onClose }) {
  const closeBtnRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!product) return;
    previousFocusRef.current = document.activeElement;
    document.body.style.overflow = 'hidden';

    const focusTimer = setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 10);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
      if (previousFocusRef.current instanceof HTMLElement) {
        previousFocusRef.current.focus();
      }
    };
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
    >
      <div
        className="fixed inset-0 bg-[#0D1118]/75 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl border border-[#DCE2EC] shadow-2xl leo-modal-panel">
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 sm:px-7 py-4 bg-white/95 backdrop-blur-md border-b border-[#DCE2EC]">
          <div>
            <span className="font-mono-tech text-[11px] uppercase tracking-widest text-[#2855F6]">
              {product.category} • Fictional Demo Concept
            </span>
            <h3
              id="product-modal-title"
              className="font-heading text-xl sm:text-2xl font-bold text-[#171C27]"
            >
              {product.name}
            </h3>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close specifications modal"
            className="p-2 rounded-lg border border-[#DCE2EC] text-[#171C27] hover:bg-[#EDF1F7] leo-focus cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-7 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-6 space-y-4">
              <div className="aspect-[4/3] rounded-xl overflow-hidden border border-[#DCE2EC] bg-[#EDF1F7]">
                <img
                  src={product.image}
                  alt={product.alt}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-4 rounded-xl bg-[#EDF1F7] border border-[#DCE2EC]">
                <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#687386] mb-2">
                  Illustrative Colour Options
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((color) => (
                    <span
                      key={color}
                      className="px-3 py-1 rounded-md bg-white border border-[#DCE2EC] text-xs font-medium text-[#171C27]"
                    >
                      {color}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="md:col-span-6 space-y-5">
              <div>
                <p className="text-sm sm:text-[15px] text-[#171C27] leading-relaxed">
                  {product.shortDescription}
                </p>
              </div>

              <div>
                <h4 className="font-mono-tech text-xs uppercase tracking-wider text-[#687386] mb-2.5">
                  Example Technical Specifications (Illustrative)
                </h4>
                <dl className="divide-y divide-[#DCE2EC] border border-[#DCE2EC] rounded-xl overflow-hidden">
                  {product.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="grid grid-cols-5 gap-2 px-4 py-2.5 text-xs sm:text-[13px] bg-white odd:bg-[#F8F9FC]"
                    >
                      <dt className="col-span-2 font-medium text-[#687386]">
                        {spec.label}
                      </dt>
                      <dd className="col-span-3 font-mono-tech text-[#171C27] font-medium">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div>
                <h4 className="font-mono-tech text-xs uppercase tracking-wider text-[#687386] mb-2">
                  Suggested Usage Scenarios
                </h4>
                <ul className="space-y-2">
                  {product.scenarios.map((scenario) => (
                    <li
                      key={scenario}
                      className="flex items-start gap-2 text-sm text-[#171C27]"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[#2855F6] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{scenario}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#E3EAFC]/60 border border-[#DCE2EC] text-xs text-[#171C27]">
            <Info className="w-4 h-4 text-[#2855F6] shrink-0 mt-0.5" aria-hidden="true" />
            <p>{BRAND.notices.demoSpecs}</p>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-2 border-t border-[#DCE2EC]">
            <a
              href="#comparison"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#DCE2EC] bg-white hover:bg-[#EDF1F7] text-xs sm:text-sm font-semibold text-[#171C27] transition-colors leo-focus"
            >
              <span>Compare Models</span>
            </a>
            <a
              href="#contact"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#2855F6] hover:bg-[#1E44D4] text-white text-xs sm:text-sm font-semibold transition-colors leo-focus"
            >
              <span>Demo Enquiry Interface</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
