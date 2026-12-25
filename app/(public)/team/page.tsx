import TeamHero from "@/app/(public)/team/components/TeamHero";
import { teamSections } from "./data";
import TeamSection from "./components/TeamSection";

export default function TeamPage() {
  return (
    <div>
      <TeamHero />
      {teamSections.map((section, idx) => (
        <TeamSection
          key={idx}
          idx={idx}
          sectionId={section.sectionId}
          ariaLabel={section.ariaLabel}
          title={section.title}
          heading={section.heading}
          description={section.description}
          members={section.members}
        />
      ))}
    </div>
  );
}