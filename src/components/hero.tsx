import { Container } from "./container";
import { Typewriter } from "./typewriter";

const data = {
  line1: `Hi there,`,
  line2: `welcome to my site :)`,
};

export const Hero = () => {
  const speed = 30;
  const delay = 200;
  const hold = 1000;
  const line2Delay = delay * 2 + data.line1.length * speed + hold;
  const promptDelay = line2Delay + delay + data.line2.length * speed;

  return (
    <section className="flex min-h-screen w-full items-center justify-center py-8 pl-2">
      <Container className="flex items-center">
        <h1 className="mb-4 text-5xl/normal font-medium">
          <span className="sr-only">{`${data.line1} ${data.line2}`}</span>
          <span aria-hidden>
            <Typewriter text={data.line1} speed={speed} delay={delay} hold={hold} />
            <br />
            <Typewriter text={data.line2} speed={speed} delay={line2Delay} />
            <br />
            <Typewriter text={"\u200b"} speed={speed} delay={promptDelay} linger />
          </span>
        </h1>
      </Container>
    </section>
  );
};
