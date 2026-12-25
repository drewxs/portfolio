import { faChevronRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Endpoints } from "@octokit/types";
import Link from "next/link";

type RepoType = Endpoints["GET /user/repos"]["response"]["data"][0];

export const RepoCard = ({ repo }: { repo: RepoType }) => {
  return (
    <div className="bg-primary/5 max-sm:shadow-primary/20 dark:bg-steel/18 md:hover:shadow-primary/20 rounded-[0.625rem] px-[2.2rem] pt-[1.8rem] pb-8 transition-[translate,box-shadow,background-color] max-md:p-8 max-sm:shadow-[0_0_1rem] md:hover:-translate-y-[4%] md:hover:shadow-[0.125rem_0.625rem_1.25rem_0.125rem]">
      <h2 className="mb-2 text-2xl/normal font-medium">{repo.name}</h2>
      <p className="mb-4 line-clamp-2 max-w-[100ch] opacity-70">{repo.description}</p>
      <p className="mb-[0.6rem] max-w-[100ch] text-[0.8rem] italic opacity-60">{repo.language}</p>
      <Link
        className="group hover:text-primary focus:text-primary flex max-w-max overflow-hidden transition-colors"
        href={repo.html_url}
        target="_blank"
      >
        View Repository
        <FontAwesomeIcon
          icon={faChevronRight}
          className="my-auto ml-[0.5em] h-[1em] w-0 opacity-0 transition-[opacity,width] md:group-hover:w-[1em] md:group-hover:opacity-100"
        />
        <FontAwesomeIcon
          icon={faChevronRight}
          className="my-auto h-[1em] transition-[margin] md:group-hover:-ml-[0.4em]"
        />
      </Link>
    </div>
  );
};
