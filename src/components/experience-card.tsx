import clsx from "clsx";

import { Experience } from "@/types";

export const ExperienceCard = ({ experience }: { experience: Experience }) => {
  const { year, title, description, company, url } = experience;

  return (
    <div
      className={clsx(
        "relative w-full max-w-217.5 rounded-[0.625rem] border-2 border-transparent bg-primary/5 px-7.5 py-5 shadow-[0_0.25rem_1rem_0.5rem] shadow-foreground/10 transition-[border-color] md:hover:border-primary/20 dark:bg-steel/18 dark:shadow-ink/5",
        "not-last:mb-24",
        "not-last:before:absolute not-last:before:inset-x-0 not-last:before:top-full not-last:before:mx-auto not-last:before:h-[calc(6rem+2px)] not-last:before:w-1 not-last:before:bg-steel",
        "not-last:after:absolute not-last:after:inset-x-0 not-last:after:top-[calc(100%-0.5rem+2px)] not-last:after:mx-auto not-last:after:size-4 not-last:after:animate-halo not-last:after:rounded-full not-last:after:bg-foreground",
      )}
    >
      <p className="absolute -top-12 -left-[2.6rem] text-[2rem] font-bold opacity-10 max-sm:left-0">{year}</p>
      <h3 className="text-[1.75rem] font-medium">{title}</h3>
      <a
        className="mb-3 inline-flex opacity-50 transition-colors hover:text-primary focus:text-primary"
        href={url}
        target="_blank"
      >
        {company}
      </a>
      <p className="mb-2 max-w-[100ch] whitespace-pre-wrap opacity-70">{description}</p>
    </div>
  );
};
