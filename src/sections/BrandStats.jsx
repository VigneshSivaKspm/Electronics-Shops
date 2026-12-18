import { Info } from 'lucide-react';

const STATS = [
  { label: 'Electronics Categories', value: '12+' },
  { label: 'Product Concepts', value: '250+' },
  { label: 'Lifestyle Technology Solutions', value: '20+' },
  { label: 'Illustrative Industry Experience', value: '10+ Years' },
];

export default function BrandStats() {
  return (
    <section
      aria-label="Sample business capabilities"
      className="bg-[#171B24] text-white border-y border-white/10 py-14 sm:py-16"
    >
      <div className="leo-container space-y-6">
        <div
          data-aos="fade-up"
          className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10 rounded-2xl border border-white/10 bg-[#0D1118]/70 overflow-hidden"
        >
          {STATS.map((stat) => (
            <div key={stat.label} className="p-6 sm:p-8 text-center sm:text-left">
              <p
                className="font-heading font-bold text-[#C9F36B] tracking-tight leading-none"
                style={{ fontSize: 'clamp(2rem, 3.8vw, 3.1rem)' }}
              >
                {stat.value}
              </p>
              <p className="mt-2.5 text-xs sm:text-sm text-[#DCE2EC] font-medium">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-center gap-2 text-xs text-[#9BA5B7]">
          <Info className="w-3.5 h-3.5 text-[#C9F36B] shrink-0" aria-hidden="true" />
          <p className="text-center">
            All figures are fictional demonstration metrics and do not represent verified business performance.
          </p>
        </div>
      </div>
    </section>
  );
}
