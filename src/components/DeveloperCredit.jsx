import { BRAND } from '../config/brand';

export default function DeveloperCredit() {
  return (
    <div className="border-t border-white/10 pt-6 mt-8">
      <p className="text-center text-sm sm:text-[15px] font-semibold tracking-tight whitespace-nowrap text-[#9BA5B7]">
        <span>{BRAND.developer.prefix} </span>
        <a
          href={BRAND.developer.url}
          target="_blank"
          rel="noopener noreferrer"
          className="developer-credit-link font-bold"
        >
          {BRAND.developer.name}
        </a>
      </p>
    </div>
  );
}
