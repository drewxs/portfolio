import { contact } from "@/data";

import { ContactForm } from "./contact-form";
import { Icon } from "./icon";
import { Section } from "./section";
import { Socials } from "./socials";

export const Contact = () => {
  return (
    <Section title="Contact">
      <div className="flex max-sm:flex-col">
        <div className="mb-16 flex w-full basis-1/2 flex-col gap-17.5 pr-10 max-sm:gap-5">
          <div>
            <h3 className="mb-4 text-2xl/normal font-medium">{contact.heading}</h3>
            <p className="mb-4 max-w-[40ch]">{contact.message}</p>
          </div>
          <div>
            <a
              className="mb-5 flex max-w-max items-center gap-4 transition-colors hover:text-primary focus:text-primary"
              href={`mailto:${contact.email}`}
            >
              <Icon className="size-[1em]" name="envelope" />
              {contact.email}
            </a>
            <p className="mb-5 flex items-center gap-4">
              <Icon className="size-[1em]" name="location" />
              {contact.location}
            </p>
          </div>
          <Socials className="mt-4" />
        </div>
        <ContactForm />
      </div>
    </Section>
  );
};
