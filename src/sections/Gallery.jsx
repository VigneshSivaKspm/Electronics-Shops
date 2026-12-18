import { useState } from 'react';
import { Expand } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import GalleryLightbox from '../components/GalleryLightbox';

const GALLERY_ITEMS = [
  {
    id: 'gal-smartphone',
    title: 'Flagship Smartphone Composition',
    category: 'Smartphones',
    caption: 'Compact everyday handheld ergonomics and bright OLED display concept.',
    image: '/images/prod-pulse-x1.webp',
    alt: 'Modern smartphone product composition',
    span: 'md:col-span-4 md:row-span-2',
  },
  {
    id: 'gal-laptop',
    title: 'Contemporary Slim Laptop',
    category: 'Computing',
    caption: 'Anodized dark-graphite chassis crafted for portable productivity.',
    image: '/images/hero-laptop.webp',
    alt: 'Contemporary slim laptop in low-key studio lighting',
    span: 'md:col-span-4',
  },
  {
    id: 'gal-tv',
    title: 'Modern Smart Television',
    category: 'Home Display',
    caption: 'Flush-mounted 4K television integrated into a calm living room wall.',
    image: '/images/prod-vision-55.webp',
    alt: 'Modern wall-mounted smart television in living space',
    span: 'md:col-span-4',
  },
  {
    id: 'gal-headphones',
    title: 'Wireless Over-Ear Headphones',
    category: 'Audio',
    caption: 'Balanced studio-inspired cushions with wireless listening comfort.',
    image: '/images/prod-sonic-aura.webp',
    alt: 'Wireless over-ear headphones studio view',
    span: 'md:col-span-4',
  },
  {
    id: 'gal-smartwatch',
    title: 'Minimalist Smartwatch',
    category: 'Wearables',
    caption: 'Circular timepiece styling with glanceable daily utility.',
    image: '/images/prod-motion-one.webp',
    alt: 'Minimalist round smartwatch wearable',
    span: 'md:col-span-4',
  },
  {
    id: 'gal-fridge',
    title: 'Modern Kitchen Refrigeration',
    category: 'Appliances',
    caption: 'Integrated stainless refrigeration in a contemporary culinary space.',
    image: '/images/prod-chillspace-340.webp',
    alt: 'Contemporary kitchen with integrated refrigerator',
    span: 'md:col-span-4',
  },
  {
    id: 'gal-washer',
    title: 'Front-Load Washing Machine',
    category: 'Laundry',
    caption: 'Quiet laundry utility setup with clear front-loading drum access.',
    image: '/images/prod-purewash-8.webp',
    alt: 'Front-load washing machine in organised laundry room',
    span: 'md:col-span-4',
  },
  {
    id: 'gal-kitchen',
    title: 'Modern Kitchen Appliances',
    category: 'Kitchen Prep',
    caption: 'Built-in ovens, cooktops and practical daily kitchen tools.',
    image: '/images/cat-kitchen-appliances.webp',
    alt: 'Modern kitchen countertop and built-in cooking appliances',
    span: 'md:col-span-4',
  },
  {
    id: 'gal-cinema',
    title: 'Home Entertainment Setup',
    category: 'Home Cinema',
    caption: 'Dedicated multi-speaker acoustic layout for immersive cinema nights.',
    image: '/images/ent-cinema.webp',
    alt: 'Dedicated dark home cinema room setup',
    span: 'md:col-span-6',
  },
  {
    id: 'gal-gaming',
    title: 'Gaming Workstation',
    category: 'Gaming',
    caption: 'Wide gaming display, mechanical keyboard, mouse and controllers.',
    image: '/images/work-gaming.webp',
    alt: 'Desktop gaming workstation with monitor and peripherals',
    span: 'md:col-span-6',
  },
  {
    id: 'gal-smarthome',
    title: 'Smart Home Environment',
    category: 'Smart Living',
    caption: 'Warm architectural lighting and connected living room devices.',
    image: '/images/room-living.webp',
    alt: 'Connected smart home living room environment',
    span: 'md:col-span-6',
  },
  {
    id: 'gal-showroom',
    title: 'Contemporary Electronics Showroom',
    category: 'Showroom',
    caption: 'Illustrative showroom display tables and consultation environment.',
    image: '/images/showroom-interior.webp',
    alt: 'Contemporary electronics retail showroom display',
    span: 'md:col-span-6',
  },
];

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section
      id="gallery"
      className="leo-section bg-[#EDF1F7] border-y border-[#DCE2EC]"
    >
      <div className="leo-container space-y-10">
        <SectionHeading
          eyebrow="Electronics Gallery"
          title="Discover Technology from Every Angle."
          description="Select any visual tile below to inspect the demonstration photography in an accessible full-screen lightbox."
        />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 auto-rows-[220px]">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              data-aos="fade-up"
              data-aos-delay={(idx % 4) * 60}
              className={`group relative rounded-2xl overflow-hidden border border-[#DCE2EC] bg-[#0D1118] text-left cursor-pointer leo-focus ${item.span}`}
            >
              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                className="w-full h-full object-cover leo-img-zoom"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#0D1118]/90 via-[#0D1118]/20 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute top-3 right-3 p-2 rounded-lg bg-[#0D1118]/70 border border-white/15 text-white opacity-80 group-hover:opacity-100 group-hover:bg-[#2855F6] transition-all">
                <Expand className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="absolute bottom-3.5 left-4 right-4">
                <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#C9F36B]">
                  {item.category}
                </span>
                <p className="font-heading font-bold text-sm sm:text-base text-white">
                  {item.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      <GalleryLightbox
        items={GALLERY_ITEMS}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={setActiveIndex}
      />
    </section>
  );
}
