import { contact, experience, hero, meta, socials } from "@/data";
import { Repo } from "@/types";

export type File = { type: "file"; content: string; url?: string };
export type Dir = { type: "dir"; children: Record<string, Entry> };
export type Entry = File | Dir;

const file = (lines: (string | null | undefined)[], url?: string): File => ({
  type: "file",
  content: lines.filter((line) => line != null).join("\n"),
  url,
});

const dir = (entries: [string, Entry][]): Dir => ({ type: "dir", children: Object.fromEntries(entries) });

export const createFs = (repos: Repo[]) =>
  dir([
    ["about.txt", file([`${hero.line1} ${hero.line2}`, "", meta.title, meta.description])],
    [
      "code",
      dir(
        repos.map(({ name, description, language, html_url }) => [
          name,
          file([name, description, language, html_url], html_url),
        ]),
      ),
    ],
    [
      "timeline",
      dir(
        experience.map(({ year, title, company, url, description }) => [
          `${year.toLowerCase()}.txt`,
          file([`${title}, ${company} (${year})`, url, "", description], url),
        ]),
      ),
    ],
    ["contact.txt", file([contact.email, contact.location], `mailto:${contact.email}`)],
    ["socials", dir(socials.map(({ label, href }) => [label.toLowerCase(), file([href], href)]))],
  ]);

export const resolve = (root: Dir, cwd: string[], path: string) => {
  const parts = /^(\/|~(\/|$))/.test(path) ? [] : [...cwd];
  for (const part of path.replace(/^~/, "").split("/")) {
    if (part === "..") parts.pop();
    else if (part && part !== ".") parts.push(part);
  }

  const entry = parts.reduce<Entry | undefined>(
    (parent, name) =>
      parent?.type === "dir" && Object.hasOwn(parent.children, name) ? parent.children[name] : undefined,
    root,
  );
  return entry && { entry, parts };
};

export const list = ({ children }: Dir) =>
  Object.entries(children).map(([name, { type }]) => (type === "dir" ? `${name}/` : name));

export const formatPath = (parts: string[]) => `/${parts.join("/")}`;
