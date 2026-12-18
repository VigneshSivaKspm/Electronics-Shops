export default function SectionHeading({
  eyebrow,
  title,
  description,
  dark = false,
  align = 'left',
  className = '',
}) {
  const alignClasses =
    align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <div className={`flex flex-col max-w-3xl ${alignClasses} ${className}`}>
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.16em] font-medium mb-3 ${
            dark ? 'text-[#C9F36B]' : 'text-[#2855F6]'
          }`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              dark ? 'bg-[#C9F36B]' : 'bg-[#2855F6]'
            }`}
            aria-hidden="true"
          />
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-heading font-bold tracking-tight leading-[1.12] ${
          dark ? 'text-white' : 'text-[#171C27]'
        }`}
        style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.75rem)' }}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base sm:text-[17px] leading-relaxed ${
            dark ? 'text-[#B5BECA]' : 'text-[#687386]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
