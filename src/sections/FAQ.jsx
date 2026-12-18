import SectionHeading from '../components/SectionHeading';
import FAQAccordion from '../components/FAQAccordion';
import { FAQS } from '../data/faqs';

export default function FAQ() {
  return (
    <section id="faq" className="leo-section bg-[#F8F9FC]">
      <div className="leo-container max-w-4xl space-y-10">
        <SectionHeading
          align="center"
          eyebrow="Frequently Asked Questions"
          title="Clear Answers About the LEO Electronics Showcase."
          description="Understand what this frontend demonstration showroom covers, how comparison works and how product concepts are presented."
        />

        <div data-aos="fade-up">
          <FAQAccordion items={FAQS} />
        </div>
      </div>
    </section>
  );
}
