import { AlertCircle } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const ACCESSORY_GROUPS = [
  'Charging accessories',
  'Power banks',
  'Smartphone cases',
  'Device stands',
  'Laptop bags',
  'Cables and adapters',
  'Keyboards and mice',
  'Audio accessories',
  'Monitor accessories',
];

export default function Accessories() {
  return (
    <section id="accessories" className="leo-section bg-[#F8F9FC]">
      <div className="leo-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6" data-aos="fade-right">
            <SectionHeading
              eyebrow="Smartphone & Device Accessories"
              title="Complete Your Technology Experience."
              description="Practical accessories designed to support everyday charging, ergonomic posture, desk connectivity and portable protection."
            />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {ACCESSORY_GROUPS.map((item) => (
                <div
                  key={item}
                  className="px-3.5 py-3 rounded-xl bg-white border border-[#DCE2EC] text-xs sm:text-[13px] font-semibold text-[#171C27] flex items-center gap-2"
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-[#2855F6] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="flex items-start gap-3 p-4 rounded-xl bg-[#E3EAFC]/60 border border-[#DCE2EC] text-xs sm:text-sm text-[#171C27]">
              <AlertCircle
                className="w-4 h-4 text-[#2855F6] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p>
                Accessory suitability depends on device compatibility, electrical specifications (voltage, wattage and connector standards) and manufacturer requirements. Always check official device documentation before connecting chargers or adapters.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4" data-aos="fade-left">
            <div className="col-span-2 rounded-2xl overflow-hidden border border-[#DCE2EC] bg-white aspect-[16/9]">
              <img
                src="/images/cat-accessories.webp"
                alt="Organised computer keyboard, mouse, and workspace accessories"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden border border-[#DCE2EC] bg-white aspect-[4/3]">
              <img
                src="/images/acc-gaming-gear.webp"
                alt="Wireless controller and desktop accessory hardware"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden border border-[#DCE2EC] bg-white aspect-[4/3]">
              <img
                src="/images/care-workspace.webp"
                alt="Clean desk arrangement with monitor stand, wireless mouse, keyboard and phone charger"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
