import {
  Layers,
  FileText,
  Compass,
  Scale,
  Home,
  Store,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const ADVANTAGES = [
  {
    icon: Layers,
    title: 'Extensive Product Categories',
    description:
      'Explore a broad demonstration portfolio of electronics and household appliances.',
  },
  {
    icon: FileText,
    title: 'Clear Product Information',
    description:
      'Review organised specifications and understandable product descriptions.',
  },
  {
    icon: Compass,
    title: 'Lifestyle-Based Discovery',
    description:
      'Discover technology based on home, work, entertainment and everyday requirements.',
  },
  {
    icon: Scale,
    title: 'Convenient Product Comparison',
    description:
      'Compare illustrative device characteristics in one structured interface.',
  },
  {
    icon: Home,
    title: 'Connected Living Concepts',
    description:
      'Explore how different electronic products may complement modern environments.',
  },
  {
    icon: Store,
    title: 'Showroom-Focused Experience',
    description:
      'Discover technology through a professional, approachable product presentation.',
  },
];

export default function WhyChooseUs() {
  return (
    <section
      id="why-leo"
      className="leo-section bg-[#EDF1F7] border-y border-[#DCE2EC]"
    >
      <div className="leo-container space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-6" data-aos="fade-right">
            <SectionHeading
              eyebrow="Why Choose LEO Electronics"
              title="Technology Discovery, Made More Practical."
              description="Our demonstration showroom concept prioritises clarity, structured comparison and practical lifestyle context over cluttered promotional noise."
            />

            <div className="rounded-2xl overflow-hidden border border-[#DCE2EC] bg-white p-2.5 shadow-xs">
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#0D1118]">
                <img
                  src="/images/showroom-audio-wearables.webp"
                  alt="Organised electronics showroom display area (illustrative)"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="px-2 pt-2.5 pb-1 text-xs text-[#687386]">
                Illustrative retail presentation environment — structured for calm device exploration.
              </p>
            </div>
          </div>

          <div
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4"
            data-aos="fade-left"
          >
            {ADVANTAGES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-5 sm:p-6 rounded-2xl bg-white border border-[#DCE2EC] hover:border-[#2855F6]/50 transition-colors flex flex-col justify-between gap-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-[#E3EAFC] text-[#2855F6] flex items-center justify-center">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono-tech text-xs text-[#687386]">
                      0{idx + 1}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-base sm:text-lg text-[#171C27]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#687386] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
