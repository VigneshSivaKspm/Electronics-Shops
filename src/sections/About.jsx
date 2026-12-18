import { Target, Compass } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

export default function About() {
  return (
    <section id="about" className="leo-section bg-[#F8F9FC]">
      <div className="leo-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6" data-aos="fade-right">
            <SectionHeading
              eyebrow="About LEO Electronics"
              title="Making Technology Easier to Discover."
            />

            <div className="space-y-4 text-sm sm:text-[15.5px] text-[#687386] leading-relaxed">
              <p>
                LEO Electronics represents a modern electronics showroom concept built around useful product information, practical technology discovery and contemporary customer experiences.
              </p>
              <p>
                From smartphones and computing devices to home appliances and connected living solutions, our demonstration portfolio illustrates how different electronic products can support everyday requirements.
              </p>
              <p>
                Our approach combines thoughtful product presentation, accessible technical information and an organised technology showroom experience.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-5 rounded-xl bg-white border border-[#DCE2EC] space-y-2">
                <div className="inline-flex items-center gap-2 text-[#2855F6]">
                  <Target className="w-4 h-4" aria-hidden="true" />
                  <span className="font-mono-tech text-xs uppercase tracking-wider font-semibold">
                    Mission
                  </span>
                </div>
                <p className="text-sm text-[#171C27] leading-relaxed">
                  To demonstrate a technology retail experience that makes electronic products easier to understand and explore.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-white border border-[#DCE2EC] space-y-2">
                <div className="inline-flex items-center gap-2 text-[#2855F6]">
                  <Compass className="w-4 h-4" aria-hidden="true" />
                  <span className="font-mono-tech text-xs uppercase tracking-wider font-semibold">
                    Vision
                  </span>
                </div>
                <p className="text-sm text-[#171C27] leading-relaxed">
                  To represent a modern electronics destination connecting customers with useful, innovative and practical technology concepts.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4" data-aos="fade-left">
            <div className="rounded-2xl overflow-hidden border border-[#DCE2EC] bg-white p-3 shadow-xs">
              <div className="aspect-[16/10] rounded-xl overflow-hidden bg-[#EDF1F7]">
                <img
                  src="/images/showroom-interior.webp"
                  alt="Contemporary electronics showroom demonstration display environment (illustrative)"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="pt-3 px-2 flex flex-wrap items-center justify-between gap-2 text-xs text-[#687386]">
                <span className="font-medium text-[#171C27]">
                  Contemporary Demonstration Showroom &amp; Product Workspace
                </span>
                <span className="font-mono-tech text-[11px]">
                  Illustrative Visual
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
