import { ArrowUpRight } from 'lucide-react';

export default function CategoryCard({
  category,
  isSelected,
  onSelect,
  index = 0,
}) {
  const isDark = category.featuredTone === 'dark';

  return (
    <article
      data-aos="fade-up"
      data-aos-delay={(index % 4) * 70}
      className={`group relative rounded-2xl overflow-hidden border transition-all duration-300 flex flex-col justify-between ${
        category.bentoSpan
      } ${
        isSelected
          ? 'ring-2 ring-[#2855F6] border-[#2855F6] shadow-lg'
          : isDark
          ? 'border-white/10 bg-[#171B24] text-white hover:border-[#2855F6]/60'
          : 'border-[#DCE2EC] bg-white text-[#171C27] hover:border-[#2855F6]/60 hover:shadow-md'
      }`}
    >
      <div className="relative h-52 sm:h-60 overflow-hidden bg-[#0D1118]">
        <img
          src={category.image}
          alt={category.alt}
          loading="lazy"
          className="w-full h-full object-cover leo-img-zoom"
        />
        <div
          className={`absolute inset-0 bg-gradient-to-t ${
            isDark
              ? 'from-[#171B24] via-[#171B24]/30 to-transparent'
              : 'from-[#171C27]/45 via-transparent to-transparent'
          }`}
          aria-hidden="true"
        />
        <span
          className={`absolute top-3.5 left-3.5 px-2.5 py-1 rounded-md font-mono-tech text-[11px] uppercase tracking-wider font-medium ${
            isDark
              ? 'bg-[#0D1118]/85 text-[#C9F36B] border border-white/15'
              : 'bg-white/95 text-[#171C27] border border-[#DCE2EC]'
          }`}
        >
          {category.shortLabel}
        </span>
      </div>

      <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-4">
        <div>
          <h3
            className={`font-heading text-lg sm:text-xl font-bold ${
              isDark ? 'text-white' : 'text-[#171C27]'
            }`}
          >
            {category.name}
          </h3>
          <p
            className={`mt-2 text-sm leading-relaxed ${
              isDark ? 'text-[#B5BECA]' : 'text-[#687386]'
            }`}
          >
            {category.description}
          </p>

          <ul className="mt-4 flex flex-wrap gap-1.5">
            {category.showcaseItems.map((item) => (
              <li
                key={item}
                className={`text-[11.5px] px-2.5 py-1 rounded-md border ${
                  isDark
                    ? 'bg-white/5 border-white/10 text-[#DCE2EC]'
                    : 'bg-[#EDF1F7] border-[#DCE2EC] text-[#171C27]'
                }`}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-2 flex items-center justify-between border-t border-current/10">
          <button
            type="button"
            onClick={() => onSelect(category.id)}
            className={`inline-flex items-center gap-1.5 text-xs font-semibold transition-colors cursor-pointer leo-focus rounded ${
              isDark
                ? 'text-[#C9F36B] hover:text-white'
                : 'text-[#2855F6] hover:text-[#1E44D4]'
            }`}
          >
            <span>{isSelected ? 'Viewing Category' : 'Focus Category'}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
          <span
            className={`font-mono-tech text-[10.5px] uppercase tracking-wider ${
              isDark ? 'text-[#8C96A8]' : 'text-[#687386]'
            }`}
          >
            Demo Concept
          </span>
        </div>
      </div>
    </article>
  );
}
