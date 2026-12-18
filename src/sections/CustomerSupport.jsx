import {
  FileSearch,
  Cable,
  BookMarked,
  Wrench,
  ShieldCheck,
  Sparkles,
  Building2,
  Info,
  ArrowRight,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const SUPPORT_TOPICS = [
  {
    icon: FileSearch,
    title: 'Product specification enquiries',
    detail: 'Understanding display dimensions, capacities and connectivity outlines before selecting hardware.',
  },
  {
    icon: Cable,
    title: 'Product compatibility information',
    detail: 'Checking cable standards, mounting clearances and voltage requirements across accessories.',
  },
  {
    icon: BookMarked,
    title: 'Manufacturer documentation',
    detail: 'Referencing official user manuals, quick-start leaflets and safety booklets supplied with devices.',
  },
  {
    icon: Wrench,
    title: 'Installation coordination concepts',
    detail: 'Conceptual overview of site readiness such as wall mounting, plumbing and dedicated power sockets.',
  },
  {
    icon: ShieldCheck,
    title: 'Warranty information guidance',
    detail: 'Understanding how to retain invoices and review brand-specific warranty terms.',
  },
  {
    icon: Sparkles,
    title: 'Basic product care information',
    detail: 'Routine cleaning, ventilation clearance and safe handling practices for longevity.',
  },
  {
    icon: Building2,
    title: 'Service centre guidance',
    detail: 'Locating official manufacturer support channels when physical inspection is needed.',
  },
];

export default function CustomerSupport() {
  return (
    <section
      id="support"
      className="leo-section bg-[#EDF1F7] border-y border-[#DCE2EC]"
    >
      <div className="leo-container space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="After-Sales Overview"
            title="Support Beyond Product Discovery."
            description="An overview of common electronics support concepts to keep in mind from initial setup through everyday ownership."
          />
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#171B24] hover:bg-[#2855F6] text-white text-xs sm:text-sm font-semibold transition-colors shrink-0 leo-focus"
          >
            <span>Explore Product Support Information</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
          data-aos="fade-up"
        >
          {SUPPORT_TOPICS.map((topic) => {
            const Icon = topic.icon;
            return (
              <div
                key={topic.title}
                className="p-5 rounded-2xl bg-white border border-[#DCE2EC] space-y-2.5"
              >
                <div className="w-9 h-9 rounded-lg bg-[#E3EAFC] text-[#2855F6] flex items-center justify-center">
                  <Icon className="w-4.5 h-4.5" aria-hidden="true" />
                </div>
                <h3 className="font-heading font-bold text-sm sm:text-base text-[#171C27]">
                  {topic.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-[#687386] leading-relaxed">
                  {topic.detail}
                </p>
              </div>
            );
          })}
        </div>

        <div className="flex items-start gap-3 p-4 sm:p-5 rounded-xl bg-white border border-[#DCE2EC] text-xs sm:text-sm text-[#171C27]">
          <Info className="w-4.5 h-4.5 text-[#2855F6] shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            <strong>Important Clarification:</strong> Actual installation availability, warranty terms, service coverage and after-sales support depend entirely on the real retailer, specific product and manufacturer. LEO Electronics does not claim authorised service centre status, free installation, guaranteed repair timelines or verified manufacturer partnerships.
          </p>
        </div>
      </div>
    </section>
  );
}
