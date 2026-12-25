import { hero } from "@/data";

import { Container } from "./container";
import { Typewriter } from "./typewriter";

export const Hero = () => {
  const speed = 30;
  const delay = 200;
  const hold = 1000;
  const line2Delay = delay * 2 + hero.line1.length * speed + hold;
  const promptDelay = line2Delay + delay + hero.line2.length * speed;

  return (
    <section className="flex min-h-screen w-full items-center justify-center py-8 pl-2">
      <Container className="flex items-center">
        <h1 className="mb-4 text-5xl/normal font-medium">
          <span className="sr-only">{`${hero.line1} ${hero.line2}`}</span>
          <span aria-hidden>
            <Typewriter text={hero.line1} speed={speed} delay={delay} hold={hold} />
            <br />
            <Typewriter text={hero.line2} speed={speed} delay={line2Delay} />
            <br />
            <Typewriter text={"\u200b"} speed={speed} delay={promptDelay} linger />
          </span>
        </h1>
      </Container>
    </section>
  );
};
