import SectionHeading from '../components/SectionHeading';

const APPLIANCE_GROUPS = [
  {
    id: 'refrigeration',
    title: 'Refrigeration',
    eyebrow: 'Kitchen Cooling Concepts',
    image: '/images/prod-chillspace-340.webp',
    alt: 'Modern double-door refrigerator integrated into a styled residential kitchen',
    description:
      'Explore modern refrigerator designs integrated cleanly into contemporary kitchens, structured around organised household food storage.',
    features: [
      'Adjustable storage concepts',
      'Different capacity options',
      'Organised food storage',
      'Temperature-control concepts',
    ],
  },
  {
    id: 'laundry',
    title: 'Laundry',
    eyebrow: 'Utility Room Solutions',
    image: '/images/prod-purewash-8.webp',
    alt: 'Front-load washing machine in a clean contemporary home laundry space',
    description:
      'Discover washing machine concepts crafted for calm utility spaces, intuitive cycle dials and everyday household laundry routines.',
    features: [
      'Various capacity options',
      'Front-load and top-load concepts',
      'Different wash-program concepts',
      'Convenient household routines',
    ],
  },
  {
    id: 'cooling',
    title: 'Cooling',
    eyebrow: 'Residential Air Comfort',
    image: '/images/prod-airflow-18.webp',
    alt: 'Comfortable residential living space designed for quiet room cooling',
    description:
      'Consider split air conditioning concepts sized around bedroom dimensions, living area layouts and comfortable ambient temperature control.',
    features: [
      'Different cooling capacity concepts',
      'Temperature adjustment',
      'Room-specific requirements',
      'User convenience',
    ],
  },
  {
    id: 'kitchen-appliances',
    title: 'Kitchen Appliances',
    eyebrow: 'Countertop Utility',
    image: '/images/cat-kitchen-appliances.webp',
    alt: 'Modern kitchen countertop equipped with practical cooking and beverage appliances',
    description:
      'Explore compact countertop appliances—including air fryers, coffee makers, electric kettles and ovens—built for streamlined daily meal prep.',
    features: [
      'Practical cooking functions',
      'Compact designs',
      'Everyday meal preparation',
      'Appliance variety',
    ],
  },
];

export default function HomeAppliances() {
  return (
    <section id="appliances" className="leo-section bg-[#F8F9FC]">
      <div className="leo-container space-y-12">
        <SectionHeading
          eyebrow="Home Appliance Solutions"
          title="Smarter Appliances. Simpler Everyday Routines."
          description="Thoughtfully presented household appliances across refrigeration, laundry, room cooling and modern kitchen preparation. All capabilities are illustrative; no verified energy ratings or guaranteed performance figures are claimed."
        />

        <div className="space-y-8">
          {APPLIANCE_GROUPS.map((group, index) => {
            const isReversed = index % 2 === 1;
            return (
              <div
                key={group.id}
                data-aos={isReversed ? 'fade-left' : 'fade-right'}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center bg-white rounded-2xl border border-[#DCE2EC] p-4 sm:p-6 shadow-xs"
              >
                <div
                  className={`lg:col-span-6 ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="aspect-[16/10] rounded-xl overflow-hidden bg-[#EDF1F7] border border-[#DCE2EC]">
                    <img
                      src={group.image}
                      alt={group.alt}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div
                  className={`lg:col-span-6 p-2 sm:p-4 space-y-4 ${
                    isReversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <span className="font-mono-tech text-xs uppercase tracking-widest text-[#2855F6] font-medium">
                    {group.eyebrow}
                  </span>
                  <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#171C27]">
                    {group.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#687386] leading-relaxed">
                    {group.description}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                    {group.features.map((feat) => (
                      <div
                        key={feat}
                        className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg bg-[#EDF1F7] border border-[#DCE2EC] text-xs sm:text-[13px] font-medium text-[#171C27]"
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-[#2855F6] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
