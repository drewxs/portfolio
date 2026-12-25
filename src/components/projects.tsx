import { projects } from "@/data";

import { ProjectCard } from "./project-card";
import { Section } from "./section";

export const Projects = () => {
  return (
    <Section title="Projects" titleClassName="mb-16">
      <div className="flex flex-wrap justify-between gap-[30px]">
        {projects?.map((project) => (
          <ProjectCard project={project} key={project._id} />
        ))}
      </div>
    </Section>
  );
};
