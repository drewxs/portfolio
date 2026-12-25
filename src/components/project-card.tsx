import Link from "next/link";

import { Project } from "@/types";

import { Img } from "./image";

export const ProjectCard = ({ project }: { project: Project }) => {
  const { _id, title, url, img } = project;

  return (
    <Link
      className="group relative w-full overflow-hidden pb-[40%] text-white sm:not-first:w-[calc((100%-30px)/2)] sm:not-first:pb-[25%]"
      href={url}
      target="_blank"
    >
      <Img className="object-cover transition-[scale] md:group-hover:scale-102" src={img} alt={title} fill />
      <div className="absolute inset-0 z-2 bg-black opacity-50 transition-opacity md:group-hover:opacity-0" />
      <div className="absolute inset-0 z-3 flex flex-col items-start justify-between px-7.5 py-5">
        <h2 className="mb-4 border-b border-white/50 text-2xl/normal font-medium">{title}</h2>
        <p>{_id}</p>
      </div>
    </Link>
  );
};
