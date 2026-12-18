import { Tv, Speaker, Headphones, Monitor, ArrowRight } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const ENTERTAINMENT_HIGHLIGHTS = [
  {
    icon: Tv,
    title: 'Large-screen smart televisions',
    detail: 'High-resolution display options across varied room sizes.',
  },
  {
    icon: Speaker,
    title: 'Soundbar & wireless speaker concepts',
    detail: 'Multi-device audio possibilities for clear living-room acoustics.',
  },
  {
    icon: Headphones,
    title: 'Personal wireless headphones',
    detail: 'Wireless connectivity concepts for private late-night listening.',
  },
  {
    icon: Monitor,
    title: 'Gaming displays',
    detail: 'Flexible entertainment configurations for consoles and PCs.',
  },
];

export default function Entertainment() {
  return (
    <section
      id="entertainment"
      className="leo-section bg-[#0D1118] text-white leo-tech-grid-dark relative overflow-hidden"
    >
      <div className="leo-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6" data-aos="fade-right">
            <SectionHeading
              dark
              eyebrow="Entertainment & Audio"
              title="See More. Hear More. Experience More."
              description="Explore modern entertainment technology designed to enhance movie nights, music listening, gaming and everyday media experiences."
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {ENTERTAINMENT_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="p-4 rounded-xl bg-[#171B24] border border-white/10 space-y-2"
                  >
                    <Icon
                      className="w-5 h-5 text-[#C9F36B]"
                      aria-hidden="true"
                    />
                    <h3 className="font-heading font-semibold text-sm text-white">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#9BA5B7] leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="#featured"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#2855F6] hover:bg-[#1E44D4] text-white text-sm font-semibold transition-colors leo-focus-dark"
              >
                <span>Explore Entertainment Technology</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <span className="font-mono-tech text-[11px] text-[#8C96A8]">
                Illustrative capabilities • No third-party certification claims
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4" data-aos="fade-left">
            <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-[#171B24] aspect-[16/10] shadow-2xl">
              <img
                src="/images/ent-cinema.webp"
                alt="Dark living room home cinema setup with large screen and acoustic seating"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D1118]/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-mono-tech text-[10.5px] uppercase tracking-wider text-[#C9F36B]">
                    Home Cinema Configuration
                  </span>
                  <p className="font-heading font-bold text-base text-white">
                    Large-Screen Display + Multi-Speaker Acoustic Staging
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl overflow-hidden border border-white/10 bg-[#171B24] aspect-[16/10]">
                <img
                  src="/images/prod-vision-55.webp"
                  alt="Modern living room smart television display"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-xl overflow-hidden border border-white/10 bg-[#171B24] aspect-[16/10]">
                <img
                  src="/images/ent-soundbar.webp"
                  alt="Modern home audio soundbar and speaker arrangement"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
