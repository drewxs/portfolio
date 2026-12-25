import clsx from "clsx";
import Link from "next/link";

import { Icon, IconName } from "./icon";

type Props = {
  label: string;
  href: string;
  icon: IconName;
  iconClassName?: string;
};

export const IconLink = ({ label, href, icon, iconClassName = "text-primary" }: Props) => {
  const props = {
    className: "group flex transition-opacity hover:opacity-50 dark:hover:opacity-100",
    "aria-label": label,
    href,
    children: (
      <Icon
        className={clsx("h-6 w-[1.25em] transition-[filter] dark:group-hover:brightness-300", iconClassName)}
        name={icon}
      />
    ),
  };

  return href.startsWith("/") ? <Link prefetch={false} {...props} /> : <a target="_blank" {...props} />;
};
