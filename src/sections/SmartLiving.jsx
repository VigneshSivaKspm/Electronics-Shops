import SectionHeading from '../components/SectionHeading';
import SmartRoomSelector from '../components/SmartRoomSelector';

export default function SmartLiving() {
  return (
    <section
      id="smart-living"
      className="leo-section bg-[#EDF1F7] border-y border-[#DCE2EC]"
    >
      <div className="leo-container space-y-10">
        <SectionHeading
          eyebrow="Smart Living Experience"
          title="A More Connected Way to Live."
          description="Switch between residential zones to explore how entertainment systems, kitchen appliances, climate comfort and workspace electronics fit naturally into modern rooms."
        />
        <SmartRoomSelector />
      </div>
    </section>
  );
}
