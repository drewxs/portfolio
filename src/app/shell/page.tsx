import { Metadata } from "next";

import { Container } from "@/components/container";
import { Terminal } from "@/components/terminal";
import { hero, meta } from "@/data";
import { createFs } from "@/shell/fs";
import { getRepos } from "@/utils/get-repos";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: `Shell | ${meta.siteName}`,
  description: `Explore the site from a shell.`,
  alternates: { canonical: `${meta.domain}/shell` },
};

const ShellPage = async () => {
  const repos = await getRepos();

  return (
    <section className="flex h-svh justify-center pt-28 pb-8">
      <Container>
        <h1 className="sr-only">Shell</h1>
        <Terminal root={createFs(repos)} greeting={`${hero.line1} ${hero.line2}\nType 'help' to get started.`} />
      </Container>
    </section>
  );
};

export default ShellPage;
