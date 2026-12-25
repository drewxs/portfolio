import { faGithubSquare, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import clsx from "clsx";
import Link from "next/link";

const links = [
  { href: "https://www.linkedin.com/in/drewxs", icon: faLinkedin },
  { href: "https://github.com/drewxs", icon: faGithubSquare },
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
          <FontAwesomeIcon
            className={clsx("my-auto h-6 transition-[filter] dark:group-hover:brightness-300", iconClassName)}
            icon={icon}
          />
        </Link>
      ))}
    </div>
  );
};
