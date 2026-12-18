import { ArrowRight, Info } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const SHOWROOM_ZONES = [
  {
    title: 'Modern Smartphone Display Counters',
    caption: 'Compare screen ergonomics and form factors up close.',
    image: '/images/prod-pulse-x1.webp',
    alt: 'Illustrative smartphone counter display concept',
    span: 'md:col-span-6',
  },
  {
    title: 'Premium Laptop Showcase',
    caption: 'Explore portable 13-inch to 16-inch workstations.',
    image: '/images/prod-novabook-pro.webp',
    alt: 'Illustrative slim laptop showcase station',
    span: 'md:col-span-6',
  },
  {
    title: 'Television Display Wall',
    caption: 'Experience large-screen 4K living room sizing.',
    image: '/images/prod-vision-55.webp',
    alt: 'Illustrative living room television display wall',
    span: 'md:col-span-4',
  },
  {
    title: 'Home Appliance Section',
    caption: 'Refrigerators, washing machines and kitchen appliances.',
    image: '/images/showroom-appliances.webp',
    alt: 'Illustrative modern home appliances kitchen and laundry display',
    span: 'md:col-span-4',
  },
  {
    title: 'Audio Demonstration Area',
    caption: 'Soundbars, wireless headphones and home speakers.',
    image: '/images/ent-soundbar.webp',
    alt: 'Illustrative home audio soundbar and speaker display',
    span: 'md:col-span-4',
  },
  {
    title: 'Smartwatch Display',
    caption: 'Minimalist everyday wearable concepts.',
    image: '/images/prod-motion-one.webp',
    alt: 'Illustrative smartwatch display plinth',
    span: 'md:col-span-3',
  },
  {
    title: 'Gaming Equipment Section',
    caption: 'Monitors, controllers and mechanical input stations.',
    image: '/images/work-gaming.webp',
    alt: 'Illustrative gaming station with monitor and controllers',
    span: 'md:col-span-6',
  },
  {
    title: 'Computer Accessories Wall',
    caption: 'Keyboards, mice, stands and power solutions.',
    image: '/images/cat-accessories.webp',
    alt: 'Illustrative computer accessories arrangement',
    span: 'md:col-span-3',
  },
  {
    title: 'Professional Customer Consultation Area',
    caption: 'Quiet workspace for comparing specifications calmly.',
    image: '/images/showroom-consult.webp',
    alt: 'Illustrative retail consultation counter inside modern space',
    span: 'md:col-span-6',
  },
  {
    title: 'Contemporary Showroom Interior',
    caption: 'Architectural daylight layout connecting every category.',
    image: '/images/showroom-interior.webp',
    alt: 'Illustrative contemporary retail interior architecture',
    span: 'md:col-span-6',
  },
];

export default function Showroom() {
  return (
    <section
      id="showroom"
      className="leo-section bg-[#EDF1F7] border-y border-[#DCE2EC]"
    >
      <div className="leo-container space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Electronics Showroom Experience"
            title="Experience Technology Up Close."
            description="Discover how a modern electronics showroom can help customers explore product features, understand specifications and compare different technology options."
          />
          <a
            href="#gallery"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#2855F6] hover:bg-[#1E44D4] text-white text-xs sm:text-sm font-semibold transition-colors shrink-0 leo-focus"
          >
            <span>Explore Our Showroom Experience</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {SHOWROOM_ZONES.map((zone, idx) => (
            <figure
              key={zone.title}
              data-aos="fade-up"
              data-aos-delay={(idx % 4) * 60}
              className={`group relative rounded-2xl overflow-hidden border border-[#DCE2EC] bg-[#0D1118] min-h-[220px] ${zone.span}`}
            >
              <img
                src={zone.image}
                alt={zone.alt}
                loading="lazy"
                className="w-full h-full object-cover leo-img-zoom opacity-90"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#0D1118]/90 via-[#0D1118]/25 to-transparent"
                aria-hidden="true"
              />
              <figcaption className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
                <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#C9F36B]">
                  Zone {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-0.5 font-heading font-bold text-sm sm:text-base text-white">
                  {zone.title}
                </h3>
                <p className="mt-0.5 text-xs text-[#DCE2EC]/90">{zone.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="flex items-start gap-2.5 p-4 rounded-xl bg-white border border-[#DCE2EC] text-xs sm:text-sm text-[#687386]">
          <Info className="w-4 h-4 text-[#2855F6] shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            All showroom zone photographs displayed above are illustrative demonstration visuals and do not depict an actual verified physical LEO Electronics retail location.
          </p>
        </div>
      </div>
    </section>
  );
}
