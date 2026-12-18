import SectionHeading from '../components/SectionHeading';
import ProductFinder from '../components/ProductFinder';

export default function DeviceFinder() {
  return (
    <section
      id="finder"
      className="leo-section bg-[#EDF1F7] border-y border-[#DCE2EC]"
    >
      <div className="leo-container space-y-10">
        <SectionHeading
          eyebrow="Interactive Product Finder"
          title="Find Technology That Fits Your Lifestyle."
          description="Select a primary everyday requirement below to view matching demonstration product categories and fictional device examples."
        />
        <div data-aos="fade-up">
          <ProductFinder />
        </div>
      </div>
    </section>
  );
}
