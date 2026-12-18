import { Quote, Info } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { TESTIMONIALS } from '../data/testimonials';

export default function Testimonials() {
  return (
    <section id="testimonials" className="leo-section bg-[#F8F9FC]">
      <div className="leo-container space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Customer Perspectives"
            title="Technology Experiences That Make Sense."
          />
          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#E3EAFC]/70 border border-[#DCE2EC] text-xs font-medium text-[#171C27] shrink-0">
            <Info className="w-4 h-4 text-[#2855F6]" aria-hidden="true" />
            <span>Illustrative testimonials — fictional demonstration content.</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item, idx) => (
            <blockquote
              key={item.id}
              data-aos="fade-up"
              data-aos-delay={idx * 80}
              className="bg-white rounded-2xl border border-[#DCE2EC] p-6 sm:p-7 flex flex-col justify-between gap-6 shadow-xs"
            >
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-[#E3EAFC] text-[#2855F6] flex items-center justify-center">
                  <Quote className="w-5 h-5" aria-hidden="true" />
                </div>
                <p className="text-sm sm:text-[15.5px] text-[#171C27] leading-relaxed">
                  {item.quote}
                </p>
              </div>

              <footer className="pt-4 border-t border-[#DCE2EC]">
                <cite className="not-italic font-heading font-bold text-sm text-[#171C27] block">
                  {item.persona}
                </cite>
                <span className="font-mono-tech text-[11px] text-[#687386]">
                  {item.focus} • Fictional Persona
                </span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
