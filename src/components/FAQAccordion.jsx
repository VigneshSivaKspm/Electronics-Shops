import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FAQAccordion({ items }) {
  const [openId, setOpenId] = useState(items[0]?.id ?? null);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="divide-y divide-[#DCE2EC] bg-white rounded-2xl border border-[#DCE2EC] overflow-hidden">
      {items.map((item, idx) => {
        const isOpen = openId === item.id;
        const panelId = `faq-panel-${item.id}`;
        const buttonId = `faq-btn-${item.id}`;

        return (
          <div key={item.id} className="transition-colors">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(item.id)}
                className="w-full flex items-center justify-between gap-4 px-5 sm:px-7 py-5 text-left hover:bg-[#F8F9FC] transition-colors leo-focus cursor-pointer"
              >
                <div className="flex items-baseline gap-3.5">
                  <span className="font-mono-tech text-xs text-[#2855F6] font-semibold shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="font-heading font-semibold text-base sm:text-lg text-[#171C27]">
                    {item.question}
                  </span>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-[#687386] shrink-0 transition-transform duration-300 ${
                    isOpen ? 'rotate-180 text-[#2855F6]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              data-open={isOpen}
              className="leo-accordion-content"
            >
              <div className="leo-accordion-inner">
                <p className="px-5 sm:px-7 pb-5 pl-12 sm:pl-14 text-sm sm:text-[15px] text-[#687386] leading-relaxed">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
