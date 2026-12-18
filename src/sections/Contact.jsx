import { MapPin, Phone, Mail, Clock, Building, Info } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import DemoEnquiry from '../components/DemoEnquiry';
import { BRAND } from '../config/brand';

export default function Contact() {
  return (
    <section
      id="contact"
      className="leo-section bg-[#EDF1F7] border-t border-[#DCE2EC]"
    >
      <div className="leo-container space-y-10">
        <SectionHeading
          eyebrow="Contact & Demonstration Enquiry"
          title="Let's Find the Right Technology for You."
          description="Explore our demonstration showroom contact details and static product enquiry layout below."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Demonstration Contact Info & Static Location Placeholder */}
          <div className="lg:col-span-5 space-y-5" data-aos="fade-right">
            <div className="bg-white rounded-2xl border border-[#DCE2EC] p-6 space-y-5 shadow-xs">
              <div>
                <span className="font-mono-tech text-[11px] uppercase tracking-widest text-[#2855F6] font-semibold">
                  Demonstration Contact Information
                </span>
                <h3 className="mt-1 font-heading text-xl font-bold text-[#171C27]">
                  {BRAND.contact.businessName}
                </h3>
              </div>

              <dl className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4.5 h-4.5 text-[#2855F6] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold text-[#687386]">Location</dt>
                    <dd className="text-[#171C27] font-medium">{BRAND.contact.location}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4.5 h-4.5 text-[#2855F6] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold text-[#687386]">Phone</dt>
                    <dd className="font-mono-tech text-[#171C27] font-medium">{BRAND.contact.phone}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4.5 h-4.5 text-[#2855F6] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold text-[#687386]">Email</dt>
                    <dd className="font-mono-tech text-[#171C27] font-medium">{BRAND.contact.email}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4.5 h-4.5 text-[#2855F6] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold text-[#687386]">Business Hours</dt>
                    <dd className="text-[#171C27] font-medium">{BRAND.contact.hours}</dd>
                  </div>
                </div>
              </dl>

              <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#EDF1F7] border border-[#DCE2EC] text-xs text-[#687386]">
                <Info className="w-4 h-4 text-[#2855F6] shrink-0 mt-0.5" aria-hidden="true" />
                <p>{BRAND.contact.placeholderNotice}</p>
              </div>
            </div>

            {/* Static Showroom Location Placeholder (No Live Map API) */}
            <div className="bg-[#171B24] text-white rounded-2xl border border-white/10 p-6 space-y-3 leo-tech-grid-dark">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-wider text-[#C9F36B]">
                  <Building className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Static Showroom Location Placeholder</span>
                </span>
                <span className="font-mono-tech text-[10px] text-[#8C96A8]">No Map API</span>
              </div>
              <p className="font-heading font-bold text-base">
                {BRAND.contact.location}
              </p>
              <p className="text-xs text-[#B5BECA] leading-relaxed">
                This static card represents a fictional electronics showroom destination for presentation layout purposes. No real geolocation or mapping APIs are connected.
              </p>
            </div>
          </div>

          {/* Right: Non-Submitting Demo Enquiry Interface */}
          <div className="lg:col-span-7" data-aos="fade-left">
            <DemoEnquiry />
          </div>
        </div>
      </div>
    </section>
  );
}
