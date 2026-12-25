import { Container } from "./container";
import { Socials } from "./socials";

export const Footer = () => {
  return (
    <section className="flex w-full items-center justify-center py-8">
      <Container>
        <div className="bg-primary h-[0.0625rem]" />
        <div className="mt-6 flex w-full items-center justify-between max-xs:flex-col max-xs:items-start">
          <p className="max-w-[100ch] max-xs:mb-4">&copy; Andrew Xavier Shah. All Rights Reserved.</p>
          <Socials />
        </div>
      </Container>
    </section>
  );
};
