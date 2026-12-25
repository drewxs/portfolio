import { CSSProperties } from "react";

type Props = {
  text: string;
  delay: number;
  speed: number;
  hold?: number;
  linger?: boolean;
};

export const Typewriter = ({ text, delay, speed, hold = 0, linger }: Props) => {
  return [...text].map((char, i) => {
    const isLast = i === text.length - 1;
    const style = {
      "--delay": `${delay + (i + 1) * speed}ms`,
      "--hold": `${isLast ? hold : speed}ms`,
      "--fill": isLast && linger ? "forwards" : "none",
    } as CSSProperties;

    return (
      <span className="typed" style={style} key={i}>
        {char}
      </span>
    );
  });
};
