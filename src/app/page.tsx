import { Code } from "@/components/code";
import { Contact } from "@/components/contact";
import { Experience } from "@/components/experience";
import { Hero } from "@/components/hero";
import { getRepos } from "@/utils/get-repos";

export const revalidate = 3600;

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
