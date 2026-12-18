import { ArrowRight, Sparkles, MonitorSmartphone, Home } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative bg-[#0D1118] text-white overflow-hidden leo-tech-grid-dark"
    >
      {/* Subtle radial electric-cobalt & graphite ambient glow */}
      <div
        className="pointer-events-none absolute -top-32 right-0 w-[640px] h-[640px] rounded-full opacity-25 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(40,85,246,0.55) 0%, rgba(13,17,24,0) 70%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-1/4 w-[420px] h-[420px] rounded-full opacity-15 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(201,243,107,0.35) 0%, rgba(13,17,24,0) 70%)',
        }}
        aria-hidden="true"
      />

      <div className="leo-container relative py-12 sm:py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Headline & CTA Column (always first on mobile) */}
          <div className="lg:col-span-6 space-y-6">
            <div className="leo-hero-stagger-1 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#171B24] border border-white/15">
              <span className="w-2 h-2 rounded-full bg-[#C9F36B]" aria-hidden="true" />
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.15em] text-[#C9F36B]">
                Technology, Seamlessly Connected
              </span>
            </div>

            <h1
              className="leo-hero-stagger-1 font-heading font-bold tracking-tight leading-[1.06] text-white"
              style={{ fontSize: 'clamp(2.2rem, 4.6vw, 4rem)' }}
            >
              Discover What&apos;s Next{' '}
              <span className="text-[#E3EAFC]">in Everyday Technology.</span>
            </h1>

            <p className="leo-hero-stagger-2 text-base sm:text-lg text-[#B5BECA] max-w-xl leading-relaxed">
              Explore innovative electronics, intelligent appliances and connected devices designed to make your home, work and entertainment experiences better.
            </p>

            <div className="leo-hero-stagger-3 flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#featured"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#2855F6] hover:bg-[#1E44D4] text-white text-sm font-semibold transition-all shadow-lg shadow-[#2855F6]/25 leo-focus-dark"
              >
                <span>Explore Our Products</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#smart-living"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#171B24] hover:bg-white/10 border border-white/15 text-white text-sm font-semibold transition-colors leo-focus-dark"
              >
                <Home className="w-4 h-4 text-[#C9F36B]" aria-hidden="true" />
                <span>Discover Smart Living</span>
              </a>
            </div>

            {/* Technical Showroom Highlights */}
            <div className="leo-hero-stagger-3 pt-4 grid grid-cols-3 gap-4 border-t border-white/10 max-w-lg">
              <div>
                <p className="font-mono-tech text-xs text-[#C9F36B]">01 / DEVICES</p>
                <p className="mt-1 text-xs sm:text-sm text-[#DCE2EC] font-medium">
                  Smartphones &amp; Computing
                </p>
              </div>
              <div>
                <p className="font-mono-tech text-xs text-[#C9F36B]">02 / LIVING</p>
                <p className="mt-1 text-xs sm:text-sm text-[#DCE2EC] font-medium">
                  TVs, Audio &amp; Appliances
                </p>
              </div>
              <div>
                <p className="font-mono-tech text-xs text-[#C9F36B]">03 / DEMO</p>
                <p className="mt-1 text-xs sm:text-sm text-[#DCE2EC] font-medium">
                  Interactive Comparison
                </p>
              </div>
            </div>
          </div>

          {/* Balanced Multi-Device Stage + Supporting Smart Home Panel */}
          <div className="lg:col-span-6 space-y-4 leo-hero-image-reveal">
            <div className="relative rounded-2xl bg-[#171B24] border border-white/10 p-4 sm:p-5 shadow-2xl">
              <div className="flex items-center justify-between mb-3">
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-wider text-[#B5BECA]">
                  <MonitorSmartphone className="w-3.5 h-3.5 text-[#C9F36B]" aria-hidden="true" />
                  <span>Connected Hardware Stage</span>
                </span>
                <span className="font-mono-tech text-[10.5px] text-[#8C96A8]">
                  LEO Showcase • Illustrative
                </span>
              </div>

              {/* Balanced 3D-inspired Multi-Device Composition */}
              <div className="grid grid-cols-12 gap-3">
                {/* Primary Laptop & Workstation Focal */}
                <div className="col-span-12 sm:col-span-7 relative rounded-xl overflow-hidden bg-[#0D1118] border border-white/10 aspect-[16/11]">
                  <img
                    src="/images/hero-laptop.webp"
                    alt="Slim laptop in a minimalist dark graphite studio composition"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D1118]/85 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                    <span className="text-xs font-heading font-semibold text-white">
                      Slim Computing &amp; Display
                    </span>
                    <span className="font-mono-tech text-[10px] px-2 py-0.5 rounded bg-[#2855F6] text-white">
                      Laptop
                    </span>
                  </div>
                </div>

                {/* Smartphone & Audio Pair */}
                <div className="col-span-12 sm:col-span-5 grid grid-cols-2 sm:grid-cols-1 gap-3">
                  <div className="relative rounded-xl overflow-hidden bg-[#0D1118] border border-white/10 aspect-[4/3] sm:aspect-auto sm:h-full">
                    <img
                      src="/images/prod-pulse-x1.webp"
                      alt="Modern smartphone on minimalist surface"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0D1118]/80 via-transparent to-transparent" />
                    <span className="absolute bottom-2 left-2.5 text-[11px] font-heading font-semibold text-white">
                      Smartphone
                    </span>
                  </div>

                  <div className="relative rounded-xl overflow-hidden bg-[#0D1118] border border-white/10 aspect-[4/3] sm:aspect-auto sm:h-full">
                    <img
                      src="/images/prod-sonic-aura.webp"
                      alt="Wireless over-ear headphones in studio lighting"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0D1118]/80 via-transparent to-transparent" />
                    <span className="absolute bottom-2 left-2.5 text-[11px] font-heading font-semibold text-white">
                      Wireless Audio
                    </span>
                  </div>
                </div>

                {/* Bottom Strip: Smartwatch + Compact Speaker */}
                <div className="col-span-6 relative rounded-xl overflow-hidden bg-[#0D1118] border border-white/10 h-28 sm:h-32">
                  <img
                    src="/images/prod-motion-one.webp"
                    alt="Minimalist circular smartwatch wearable"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D1118]/80 via-transparent to-transparent" />
                  <span className="absolute bottom-2 left-2.5 text-[11px] font-heading font-semibold text-white">
                    Smartwatch Concept
                  </span>
                </div>

                <div className="col-span-6 relative rounded-xl overflow-hidden bg-[#0D1118] border border-white/10 h-28 sm:h-32">
                  <img
                    src="/images/hero-speaker.webp"
                    alt="Compact wireless smart speaker on modern surface"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D1118]/80 via-transparent to-transparent" />
                  <span className="absolute bottom-2 left-2.5 text-[11px] font-heading font-semibold text-white">
                    Compact Wireless Speaker
                  </span>
                </div>
              </div>
            </div>

            {/* Smaller Supporting Visual Panel: Home Entertainment / Smart Living */}
            <div className="rounded-2xl bg-[#171B24] border border-white/10 p-3.5 sm:p-4 flex items-center gap-4">
              <div className="w-28 sm:w-36 h-20 rounded-xl overflow-hidden shrink-0 border border-white/10">
                <img
                  src="/images/room-living.webp"
                  alt="Modern home entertainment and smart living environment"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <div className="inline-flex items-center gap-1.5 font-mono-tech text-[10.5px] uppercase tracking-wider text-[#C9F36B]">
                  <Sparkles className="w-3 h-3" aria-hidden="true" />
                  <span>Smart Home Environment</span>
                </div>
                <p className="mt-1 font-heading font-semibold text-sm sm:text-base text-white truncate">
                  Connected Living Room &amp; Appliances
                </p>
                <p className="mt-0.5 text-xs text-[#9BA5B7] line-clamp-2">
                  Explore how televisions, soundbars, climate control and kitchen appliances fit modern spaces.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
