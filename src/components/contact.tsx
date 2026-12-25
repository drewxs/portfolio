import { ContactForm } from "./contact-form";
import { Icon } from "./icon";
import { Section } from "./section";
import { Socials } from "./socials";

const data = {
  heading: `Let's talk`,
  message: `Fill in the form to send me a message. Alternatively, reach out to me at my email address.`,
  email: `drew@drewxs.dev`,
  location: `Calgary, AB, Canada`,
};

export const Contact = () => {
  return (
    <Section title="Contact">
      <div className="flex max-sm:flex-col">
        <div className="mb-16 flex w-full basis-1/2 flex-col gap-17.5 pr-10 max-sm:gap-5">
          <div>
            <h3 className="mb-4 text-2xl/normal font-medium">{data.heading}</h3>
            <p className="mb-4 max-w-[40ch]">{data.message}</p>
          </div>
          <div>
            <a
              className="mb-5 flex max-w-max items-center gap-4 transition-colors hover:text-primary focus:text-primary"
              href={`mailto:${data.email}`}
            >
              <Icon className="size-[1em]" name="envelope" />
              {data.email}
            </a>
            <p className="mb-5 flex items-center gap-4">
              <Icon className="size-[1em]" name="location" />
              {data.location}
            </p>
          </div>
          <Socials className="mt-4" />
        </div>
        <ContactForm />
      </div>
    </Section>
  );
};
