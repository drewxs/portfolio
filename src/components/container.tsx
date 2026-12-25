import clsx from "clsx";
import { ComponentProps } from "react";

export const Container = ({ className, ...props }: ComponentProps<"div">) => {
  return <div className={clsx("relative w-360 max-w-[90%]", className)} {...props} />;
};
