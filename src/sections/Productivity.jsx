import SectionHeading from '../components/SectionHeading';

const WORKSTATIONS = [
  {
    id: 'student',
    title: 'Student Essentials',
    tag: 'Campus & Study',
    image: '/images/work-student.webp',
    alt: 'Student study desk featuring a portable laptop, notebook and everyday accessories',
    items: [
      'Portable laptop concepts',
      'Wireless keyboard',
      'Computer mouse',
      'Headphones',
      'Practical device accessories',
    ],
    note: 'Designed for note-taking, online lectures and everyday academic study.',
  },
  {
    id: 'professional',
    title: 'Professional Workspace',
    tag: 'Office & Remote Work',
    image: '/images/room-workspace.webp',
    alt: 'Professional desk setup with laptop, large external monitor, wireless keyboard and mouse',
    items: [
      'Productivity laptop concepts',
      'Large monitors',
      'Wireless accessories',
      'Desktop audio',
      'Connectivity accessories',
    ],
    note: 'Structured for clear multi-window document workflows and video meetings.',
  },
  {
    id: 'creative',
    title: 'Creative Workspace',
    tag: 'Design & Media',
    image: '/images/work-creative.webp',
    alt: 'Creative studio desk featuring a large monitor, wireless peripherals, headphones and desktop dock',
    items: [
      'High-resolution display concepts',
      'Larger-memory laptop concepts',
      'Storage accessories',
      'Audio accessories',
    ],
    note: 'Illustrative workstation layouts for media editing and visual projects; software compatibility depends on actual hardware.',
  },
  {
    id: 'gaming',
    title: 'Gaming Setup',
    tag: 'Desktop Play',
    image: '/images/work-gaming.webp',
    alt: 'Gaming desk setup with wide monitor, mechanical keyboard, mouse, speakers and game controllers',
    items: [
      'Gaming monitor',
      'Gaming laptop concept',
      'Mechanical keyboard concept',
      'Gaming mouse',
      'Comfortable audio equipment',
    ],
    note: 'Built around desktop immersion and ergonomics without claiming guaranteed frame rates.',
  },
];

export default function Productivity() {
  return (
    <section
      id="productivity"
      className="leo-section bg-[#EDF1F7] border-y border-[#DCE2EC]"
    >
      <div className="leo-container space-y-10">
        <SectionHeading
          eyebrow="Students & Professionals"
          title="Power Your Productivity."
          description="Explore four distinct workstation concepts spanning everyday student study, focused remote offices, creative desks and gaming stations."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {WORKSTATIONS.map((ws, idx) => (
            <article
              key={ws.id}
              data-aos="fade-up"
              data-aos-delay={idx * 80}
              className="group bg-white rounded-2xl border border-[#DCE2EC] overflow-hidden flex flex-col justify-between hover:border-[#2855F6]/60 transition-all shadow-xs"
            >
              <div>
                <div className="relative aspect-[16/10] bg-[#0D1118] overflow-hidden">
                  <img
                    src={ws.image}
                    alt={ws.alt}
                    loading="lazy"
                    className="w-full h-full object-cover leo-img-zoom"
                  />
                  <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-md bg-[#171B24]/90 text-[#C9F36B] font-mono-tech text-[11px] uppercase tracking-wider">
                    {ws.tag}
                  </span>
                </div>

                <div className="p-5 sm:p-6">
                  <h3 className="font-heading text-xl font-bold text-[#171C27]">
                    {ws.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#687386]">
                    {ws.note}
                  </p>

                  <ul className="mt-4 flex flex-wrap gap-2">
                    {ws.items.map((item) => (
                      <li
                        key={item}
                        className="px-2.5 py-1 rounded-md bg-[#EDF1F7] border border-[#DCE2EC] text-xs font-medium text-[#171C27]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
