import { experience } from "@/data";

import { ExperienceCard } from "./experience-card";
import { Section } from "./section";

export const Experience = () => {
  return (
    <Section title="Timeline" titleClassName="mb-16">
      <div className="flex flex-col items-center">
        {experience?.map((exp) => (
          <ExperienceCard experience={exp} key={exp._id} />
        ))}
      </div>
    </Section>
  );
};
