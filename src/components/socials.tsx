import clsx from "clsx";

import { Icon, IconName } from "./icon";

const links: { label: string; href: string; icon: IconName }[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/drewxs", icon: "linkedin" },
  { label: "GitHub", href: "https://github.com/drewxs", icon: "github" },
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
      {links.map(({ label, href, icon }) => (
        <a
          className="group flex transition-opacity hover:opacity-50 dark:hover:opacity-100"
          href={href}
          target="_blank"
          aria-label={label}
          key={href}
        >
          <Icon
            className={clsx("h-6 w-[1.25em] transition-[filter] dark:group-hover:brightness-300", iconClassName)}
            name={icon}
          />
        </a>
      ))}
    </div>
  );
};
