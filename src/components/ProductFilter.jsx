export default function ProductFilter({ options, active, onChange }) {
  return (
    <div
      role="tablist"
      aria-label="Filter items by category"
      className="flex flex-wrap gap-2"
    >
      {options.map((option) => {
        const isActive = active === option.id;
        return (
          <button
            key={option.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(option.id)}
            className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all cursor-pointer leo-focus ${
              isActive
                ? 'bg-[#2855F6] text-white shadow-xs'
                : 'bg-white text-[#171C27] border border-[#DCE2EC] hover:border-[#2855F6]/60 hover:bg-[#EDF1F7]'
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
