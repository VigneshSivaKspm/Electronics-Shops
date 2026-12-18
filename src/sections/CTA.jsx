import { ArrowRight, Store } from 'lucide-react';

export default function CTA() {
  return (
    <section className="relative bg-[#171B24] text-white overflow-hidden leo-tech-grid-dark py-16 sm:py-24 border-y border-white/10">
      <div
        className="pointer-events-none absolute -top-24 left-1/3 w-[520px] h-[520px] rounded-full opacity-25 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(40,85,246,0.6) 0%, rgba(23,27,36,0) 70%)',
        }}
        aria-hidden="true"
      />

      <div className="leo-container relative">
        <div
          data-aos="fade-up"
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-[#0D1118]/90 rounded-3xl border border-white/10 p-6 sm:p-10 lg:p-12 shadow-2xl"
        >
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#C9F36B]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C9F36B]" aria-hidden="true" />
              Smarter Technology. Better Everyday Living.
            </span>

            <h2
              className="font-heading font-bold tracking-tight leading-[1.08] text-white"
              style={{ fontSize: 'clamp(2rem, 3.8vw, 3.25rem)' }}
            >
              Your Next Upgrade Starts Here.
            </h2>

            <p className="text-sm sm:text-base text-[#B5BECA] max-w-lg leading-relaxed">
              Discover electronics, smart appliances and connected technology concepts designed around the way you work, relax and live.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#featured"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#2855F6] hover:bg-[#1E44D4] text-white text-sm font-semibold transition-colors leo-focus-dark"
              >
                <span>Explore Devices</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#showroom"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#171B24] hover:bg-white/10 border border-white/15 text-white text-sm font-semibold transition-colors leo-focus-dark"
              >
                <Store className="w-4 h-4 text-[#C9F36B]" aria-hidden="true" />
                <span>Visit Our Showroom</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-3.5">
            <div className="col-span-2 rounded-2xl overflow-hidden border border-white/10 bg-[#171B24] aspect-[16/9]">
              <img
                src="/images/hero-laptop.webp"
                alt="Slim aluminum laptop in dark graphite ambient lighting"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-xl overflow-hidden border border-white/10 bg-[#171B24] aspect-[16/10]">
              <img
                src="/images/prod-pulse-x1.webp"
                alt="Modern flagship smartphone display"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-xl overflow-hidden border border-white/10 bg-[#171B24] aspect-[16/10]">
              <img
                src="/images/prod-motion-one.webp"
                alt="Connected smartwatch wearable concept"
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
