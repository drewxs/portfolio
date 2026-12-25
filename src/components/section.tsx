import clsx from "clsx";

import { Wrapper } from "@/types";

import { Container } from "./container";

type Props = Wrapper & {
  title: string;
  titleClassName?: string;
};

export const Section = ({ title, titleClassName = "mb-8", children }: Props) => {
  return (
    <section className="flex w-full items-center justify-center pt-8 pb-25">
      <Container>
        <h2
          className={clsx(
            "text-[10rem] leading-none font-bold opacity-20 text-shadow-[0.125rem_0.125rem_1.25rem] text-shadow-foreground/50 max-sm:text-[calc(8vw+2rem)]",
            titleClassName,
          )}
        >
          {title}
        </h2>
        {children}
      </Container>
    </section>
  );
};
