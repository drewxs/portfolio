import clsx from "clsx";

import { socials } from "@/data";

import { IconLink } from "./icon-link";

export const Socials = ({ className, iconClassName }: { className?: string; iconClassName?: string }) => {
  return (
    <div className={clsx("flex gap-4", className)}>
      {socials.map((social) => (
        <IconLink {...social} iconClassName={iconClassName} key={social.href} />
      ))}
    </div>
  );
};
