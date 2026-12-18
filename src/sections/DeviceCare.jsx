import { CheckCircle2 } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const CARE_PRACTICES = [
  "Follow the manufacturer's operating and installation instructions.",
  'Use appropriate compatible chargers and accessories.',
  'Keep ventilation areas clear where required.',
  'Avoid unauthorised electrical modifications.',
  'Follow product-specific cleaning instructions.',
  'Use appropriate authorised recycling or e-waste disposal services when available.',
];

export default function DeviceCare() {
  return (
    <section id="care" className="leo-section bg-[#F8F9FC]">
      <div className="leo-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6" data-aos="fade-right">
            <div className="rounded-2xl overflow-hidden border border-[#DCE2EC] bg-white p-2.5 shadow-xs">
              <div className="aspect-[16/10] rounded-xl overflow-hidden bg-[#EDF1F7]">
                <img
                  src="/images/care-workspace.webp"
                  alt="Organised electronics workspace demonstrating clean accessory storage and ventilation space"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="px-2 pt-2.5 pb-1 text-xs text-[#687386]">
                Clean cable organisation and unobstructed airflow help maintain everyday electronics safely.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6" data-aos="fade-left">
            <SectionHeading
              eyebrow="Responsible Electronics Care"
              title="Use Technology Thoughtfully."
              description="Practical habits help keep everyday smartphones, computers and household appliances safe, tidy and dependable over time."
            />

            <ul className="space-y-3">
              {CARE_PRACTICES.map((practice) => (
                <li
                  key={practice}
                  className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-[#DCE2EC] text-sm text-[#171C27]"
                >
                  <CheckCircle2
                    className="w-4.5 h-4.5 text-[#2855F6] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{practice}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
