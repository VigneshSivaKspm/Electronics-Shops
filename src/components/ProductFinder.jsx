import { useState } from 'react';
import { Sparkles, ArrowRight, Info } from 'lucide-react';
import { DEVICE_FINDER_OPTIONS } from '../data/deviceFinder';

export default function ProductFinder() {
  const [selectedId, setSelectedId] = useState(DEVICE_FINDER_OPTIONS[2].id);

  const selected =
    DEVICE_FINDER_OPTIONS.find((opt) => opt.id === selectedId) ||
    DEVICE_FINDER_OPTIONS[0];

  return (
    <div className="bg-white rounded-2xl border border-[#DCE2EC] p-5 sm:p-8 shadow-xs">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-4">
          <p className="font-mono-tech text-xs uppercase tracking-widest text-[#2855F6] font-medium">
            Step 1 — Select Primary Requirement
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
            {DEVICE_FINDER_OPTIONS.map((option) => {
              const active = option.id === selected.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setSelectedId(option.id)}
                  aria-pressed={active}
                  className={`flex items-center justify-between px-4 py-3.5 rounded-xl border text-left transition-all cursor-pointer leo-focus ${
                    active
                      ? 'bg-[#171B24] border-[#171B24] text-white shadow-sm'
                      : 'bg-[#F8F9FC] border-[#DCE2EC] text-[#171C27] hover:border-[#2855F6]/60'
                  }`}
                >
                  <span className="font-heading font-semibold text-sm sm:text-[15px]">
                    {option.label}
                  </span>
                  <ArrowRight
                    className={`w-4 h-4 transition-transform ${
                      active ? 'text-[#C9F36B] translate-x-0.5' : 'text-[#687386]'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col justify-between bg-[#EDF1F7]/70 rounded-xl border border-[#DCE2EC] p-5 sm:p-7">
          <div className="space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-wider text-[#2855F6] mb-2">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Illustrative Recommendation</span>
              </div>
              <h3 className="font-heading text-2xl font-bold text-[#171C27]">
                {selected.label}
              </h3>
              <p className="mt-2 text-sm sm:text-[15px] text-[#687386]">
                {selected.summary}
              </p>
            </div>

            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#687386] mb-2.5">
                Suggested Product Categories
              </p>
              <div className="flex flex-wrap gap-2">
                {selected.categories.map((cat) => (
                  <span
                    key={cat}
                    className="px-3 py-1.5 rounded-lg bg-white border border-[#DCE2EC] text-xs font-semibold text-[#171C27]"
                  >
                    {cat}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#687386] mb-2.5">
                Fictional Example Devices
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {selected.exampleDevices.map((dev) => (
                  <div
                    key={dev.name}
                    className="p-3.5 rounded-xl bg-white border border-[#DCE2EC]"
                  >
                    <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#2855F6]">
                      {dev.tag}
                    </span>
                    <h4 className="mt-1 font-heading font-bold text-sm text-[#171C27]">
                      {dev.name}
                    </h4>
                    <p className="mt-1 text-xs text-[#687386] leading-relaxed">
                      {dev.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[#DCE2EC] flex items-start gap-2 text-xs text-[#687386]">
            <Info className="w-4 h-4 text-[#2855F6] shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              Recommendations shown here are static, illustrative examples and do not constitute personalised professional product-buying advice.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
