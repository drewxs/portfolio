import { Octokit } from "@octokit/core";

import { Code } from "@/components/code";
import { Contact } from "@/components/contact";
import { Experience } from "@/components/experience";
import { Hero } from "@/components/hero";

export const revalidate = 3600;

const getRepos = async () => {
  const octokit = new Octokit({ auth: process.env.PERSONAL_ACCESS_TOKEN });
  const res = await octokit.request(`GET /user/repos`, {
    type: "public",
    page: 1,
    per_page: 18,
    sort: "created",
    direction: "desc",
  });
  return res.data;
};

const Home = async () => {
  const repos = await getRepos();

  return (
    <>
      <Hero />
      <Code repos={repos} />
      <Experience />
      <Contact />
    </>
  );
};

export default Home;
