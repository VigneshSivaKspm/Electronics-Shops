import { SlidersHorizontal } from 'lucide-react';

export default function ProductCard({ product, onOpenDetails, index = 0 }) {
  return (
    <article
      data-aos="zoom-in"
      data-aos-delay={(index % 5) * 65}
      className="group bg-white rounded-2xl border border-[#DCE2EC] overflow-hidden flex flex-col justify-between transition-all duration-300 hover:border-[#2855F6]/60 hover:shadow-lg"
    >
      <div>
        <div className="relative aspect-[4/3] bg-[#EDF1F7] overflow-hidden">
          <img
            src={product.image}
            alt={product.alt}
            loading="lazy"
            className="w-full h-full object-cover leo-img-zoom"
          />
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#171B24]/90 text-white font-mono-tech text-[11px] tracking-wide">
            {product.category}
          </span>
          <span className="absolute bottom-3 right-3 px-2 py-0.5 rounded bg-white/90 text-[#687386] font-mono-tech text-[10px] uppercase tracking-wider border border-[#DCE2EC]">
            Concept
          </span>
        </div>

        <div className="p-5">
          <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#2855F6] font-medium">
            {product.illustrativeFeature}
          </p>
          <h3 className="mt-1 font-heading text-xl font-bold text-[#171C27]">
            {product.name}
          </h3>
          <p className="mt-2 text-sm text-[#687386] leading-relaxed">
            {product.shortDescription}
          </p>

          <ul className="mt-4 space-y-1.5 border-t border-[#DCE2EC] pt-3.5">
            {product.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-center gap-2 text-xs text-[#171C27] font-mono-tech"
              >
                <span
                  className="w-1.5 h-1.5 rounded-full bg-[#2855F6] shrink-0"
                  aria-hidden="true"
                />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="px-5 pb-5 pt-1">
        <button
          type="button"
          onClick={() => onOpenDetails(product)}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#171B24] hover:bg-[#2855F6] text-white text-xs font-semibold transition-colors cursor-pointer leo-focus"
        >
          <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
          <span>View Specifications</span>
        </button>
      </div>
    </article>
  );
}
