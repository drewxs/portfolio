import { Endpoints } from "@octokit/types";

import { RepoCard } from "./repo-card";
import { Section } from "./section";

type ReposType = Endpoints["GET /user/repos"]["response"]["data"];

export const Code = ({ repos }: { repos: ReposType }) => {
  return (
    <Section title="Code">
      <div className="relative z-2 grid grid-cols-3 gap-[30px] max-md:grid-cols-2 max-sm:grid-cols-1">
        {repos?.map((repo) => (
          <RepoCard repo={repo} key={repo.id} />
        ))}
      </div>
    </Section>
  );
};
