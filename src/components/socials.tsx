import clsx from "clsx";
import Link from "next/link";

import { Icon, IconName } from "./icon";

const links: { href: string; icon: IconName }[] = [
  { href: "https://www.linkedin.com/in/drewxs", icon: "linkedin" },
  { href: "https://github.com/drewxs", icon: "github" },
];

export const Socials = ({
  className,
  iconClassName = "text-primary",
}: {
  className?: string;
  iconClassName?: string;
}) => {
  return (
    <div className={clsx("flex gap-4", className)}>
      {links.map(({ href, icon }) => (
        <Link
          className="group flex transition-opacity hover:opacity-50 dark:hover:opacity-100"
          href={href}
          target="_blank"
          key={href}
        >
          <Icon
            className={clsx("h-6 w-[1.25em] transition-[filter] dark:group-hover:brightness-300", iconClassName)}
            name={icon}
          />
        </Link>
      ))}
    </div>
  );
};
