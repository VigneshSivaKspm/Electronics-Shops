import SectionHeading from '../components/SectionHeading';
import ComparisonTable from '../components/ComparisonTable';

export default function ProductComparison() {
  return (
    <section id="comparison" className="leo-section bg-[#F8F9FC]">
      <div className="leo-container space-y-10">
        <SectionHeading
          eyebrow="Interactive Comparison"
          title="Compare Technology with Confidence."
          description="Select a product category below to compare illustrative demonstration specifications side by side across fictional LEO Electronics concepts."
        />
        <div data-aos="fade-in">
          <ComparisonTable />
        </div>
      </div>
    </section>
  );
}
