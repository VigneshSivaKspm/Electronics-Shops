import { useState } from 'react';
import { Info } from 'lucide-react';
import { COMPARISON_CATEGORIES } from '../data/comparisons';

export default function ComparisonTable() {
  const [selectedCategoryId, setSelectedCategoryId] = useState(
    COMPARISON_CATEGORIES[0].id
  );
  const [mobilePairIndex, setMobilePairIndex] = useState(0);

  const currentCategory =
    COMPARISON_CATEGORIES.find((c) => c.id === selectedCategoryId) ||
    COMPARISON_CATEGORIES[0];

  const handleCategoryChange = (id) => {
    setSelectedCategoryId(id);
    setMobilePairIndex(0);
  };

  return (
    <div className="space-y-6">
      {/* Category Selector */}
      <div
        role="tablist"
        aria-label="Comparison product categories"
        className="flex flex-wrap gap-2"
      >
        {COMPARISON_CATEGORIES.map((cat) => {
          const active = cat.id === currentCategory.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => handleCategoryChange(cat.id)}
              className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer leo-focus ${
                active
                  ? 'bg-[#2855F6] text-white shadow-sm'
                  : 'bg-white text-[#171C27] border border-[#DCE2EC] hover:border-[#2855F6]/60'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Mobile Comparison Switcher (visible < md) */}
      <div className="md:hidden flex items-center justify-between gap-2 bg-[#EDF1F7] p-2 rounded-xl border border-[#DCE2EC]">
        <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#687386] px-2">
          Focus Model:
        </span>
        <div className="flex gap-1.5">
          {currentCategory.products.map((prod, idx) => (
            <button
              key={prod.id}
              type="button"
              onClick={() => setMobilePairIndex(idx)}
              className={`px-2.5 py-1.5 rounded-md text-xs font-semibold cursor-pointer ${
                mobilePairIndex === idx
                  ? 'bg-[#171B24] text-white'
                  : 'bg-white text-[#171C27] border border-[#DCE2EC]'
              }`}
            >
              {prod.name}
            </button>
          ))}
        </div>
      </div>

      {/* Desktop Side-by-Side Comparison Grid */}
      <div className="hidden md:block bg-white rounded-2xl border border-[#DCE2EC] overflow-hidden shadow-xs">
        <div className="grid grid-cols-4 border-b border-[#DCE2EC]">
          <div className="p-6 bg-[#EDF1F7]/70 flex flex-col justify-end">
            <span className="font-mono-tech text-xs uppercase tracking-wider text-[#2855F6] font-semibold">
              Specification
            </span>
            <p className="mt-1 text-xs text-[#687386]">
              Illustrative side-by-side comparison across fictional concepts.
            </p>
          </div>
          {currentCategory.products.map((product, idx) => (
            <div
              key={product.id}
              className={`p-5 border-l border-[#DCE2EC] flex flex-col gap-3 ${
                idx === 1 ? 'bg-[#E3EAFC]/25' : 'bg-white'
              }`}
            >
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#EDF1F7] border border-[#DCE2EC]">
                <img
                  src={product.image}
                  alt={`${product.name} fictional demonstration product`}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="font-heading text-lg font-bold text-[#171C27]">
                  {product.name}
                </h3>
                <p className="text-xs text-[#687386]">{product.subtitle}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="divide-y divide-[#DCE2EC]">
          {currentCategory.specRows.map((specName) => (
            <div key={specName} className="grid grid-cols-4">
              <div className="px-6 py-4 bg-[#F8F9FC] text-sm font-semibold text-[#171C27]">
                {specName}
              </div>
              {currentCategory.products.map((product, idx) => (
                <div
                  key={`${product.id}-${specName}`}
                  className={`px-5 py-4 border-l border-[#DCE2EC] font-mono-tech text-sm ${
                    idx === 1
                      ? 'bg-[#E3EAFC]/20 text-[#2855F6] font-semibold'
                      : 'text-[#171C27]'
                  }`}
                >
                  {product.specs[specName]}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Mobile Focused Card View */}
      <div className="md:hidden bg-white rounded-2xl border border-[#DCE2EC] overflow-hidden">
        {(() => {
          const activeProd = currentCategory.products[mobilePairIndex];
          return (
            <div>
              <div className="p-4 border-b border-[#DCE2EC] flex items-center gap-4">
                <img
                  src={activeProd.image}
                  alt={`${activeProd.name} fictional demonstration product`}
                  className="w-24 h-20 object-cover rounded-lg border border-[#DCE2EC] shrink-0"
                />
                <div>
                  <h3 className="font-heading text-lg font-bold text-[#171C27]">
                    {activeProd.name}
                  </h3>
                  <p className="text-xs text-[#687386]">{activeProd.subtitle}</p>
                </div>
              </div>
              <dl className="divide-y divide-[#DCE2EC]">
                {currentCategory.specRows.map((specName) => (
                  <div
                    key={specName}
                    className="flex items-center justify-between gap-4 px-4 py-3 text-xs"
                  >
                    <dt className="font-semibold text-[#687386]">{specName}</dt>
                    <dd className="font-mono-tech font-medium text-[#171C27] text-right">
                      {activeProd.specs[specName]}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          );
        })()}
      </div>

      <div className="flex items-start gap-2.5 text-xs text-[#687386] bg-white border border-[#DCE2EC] rounded-xl px-4 py-3">
        <Info className="w-4 h-4 text-[#2855F6] shrink-0 mt-0.5" aria-hidden="true" />
        <p>
          All comparison rows display fictional demonstration specifications. No actual performance benchmarks or verified battery endurance figures are claimed.
        </p>
      </div>
    </div>
  );
}
