import { useState } from 'react';
import { ChevronDown, BookOpen } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { BUYING_GUIDES } from '../data/buyingGuides';

export default function BuyingGuides() {
  const [openGuideId, setOpenGuideId] = useState(BUYING_GUIDES[0].id);

  return (
    <section id="guides" className="leo-section bg-[#F8F9FC]">
      <div className="leo-container space-y-10">
        <SectionHeading
          eyebrow="Technology Education"
          title="Understand the Technology Behind Your Devices."
          description="Concise educational buying considerations to help you evaluate specifications thoughtfully across smartphones, laptops, televisions, refrigerators and washing machines."
        />

        <div className="space-y-3" data-aos="fade-up">
          {BUYING_GUIDES.map((guide) => {
            const isOpen = openGuideId === guide.id;
            const panelId = `${guide.id}-panel`;
            const btnId = `${guide.id}-btn`;

            return (
              <div
                key={guide.id}
                className="bg-white rounded-2xl border border-[#DCE2EC] overflow-hidden"
              >
                <h3>
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() =>
                      setOpenGuideId((prev) =>
                        prev === guide.id ? null : guide.id
                      )
                    }
                    className="w-full flex items-center justify-between gap-4 px-5 sm:px-7 py-5 text-left hover:bg-[#EDF1F7]/50 transition-colors cursor-pointer leo-focus"
                  >
                    <div className="flex items-start sm:items-center gap-3.5">
                      <div className="w-9 h-9 rounded-lg bg-[#E3EAFC] text-[#2855F6] flex items-center justify-center shrink-0">
                        <BookOpen className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <div>
                        <span className="font-heading font-bold text-base sm:text-lg text-[#171C27] block">
                          {guide.title}
                        </span>
                        <span className="text-xs sm:text-sm text-[#687386]">
                          {guide.subtitle}
                        </span>
                      </div>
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
                  aria-labelledby={btnId}
                  data-open={isOpen}
                  className="leo-accordion-content"
                >
                  <div className="leo-accordion-inner">
                    <div className="px-5 sm:px-7 pb-6 pt-1 border-t border-[#DCE2EC]/70">
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 pt-4">
                        {guide.points.map((pt) => (
                          <div
                            key={pt.label}
                            className="p-4 rounded-xl bg-[#F8F9FC] border border-[#DCE2EC]"
                          >
                            <h4 className="font-heading font-semibold text-sm text-[#171C27] flex items-center gap-2">
                              <span
                                className="w-1.5 h-1.5 rounded-full bg-[#2855F6]"
                                aria-hidden="true"
                              />
                              <span>{pt.label}</span>
                            </h4>
                            <p className="mt-1.5 text-xs sm:text-[13px] text-[#687386] leading-relaxed">
                              {pt.detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
