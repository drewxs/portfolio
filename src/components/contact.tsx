"use client";

import { faEnvelope, faLocationDot } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import useWeb3Forms from "@web3forms/react";
import Link from "next/link";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";

import { Input } from "./input";
import { Section } from "./section";
import { Socials } from "./socials";

const data = {
  heading: `Let's talk`,
  message: `Fill in the form to send me a message. Alternatively, reach out to me at my email address.`,
  email: `drew@drewxs.dev`,
  location: `Calgary, AB, Canada`,
  success: `Thanks for reaching out!\nI will respond as soon as I get a chance!`,
};

type Form = {
  name: string;
  email: string;
  message: string;
};

export const Contact = () => {
  const [sent, setSent] = useState(false);
  const {
    register,
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<Form>({ defaultValues: { name: "", email: "", message: "" } });
  const values = useWatch({ control });

  const { submit } = useWeb3Forms({
    access_key: "3ad8712e-b5d5-4e68-a4d4-a99b1b429c98",
    settings: { from_name: "drewxs.dev" },
    onSuccess: () => setSent(true),
    onError: console.error,
  });

  return (
    <Section title="Contact">
      <div className="flex max-sm:flex-col">
        <div className="mb-16 flex w-full basis-1/2 flex-col gap-17.5 pr-10 whitespace-pre-wrap max-sm:gap-5">
          <div>
            <h2 className="mb-4 text-2xl/normal font-medium">{data.heading}</h2>
            <p className="mb-4 max-w-[40ch]">{data.message}</p>
          </div>
          <div>
            <div className="mb-5 flex items-center">
              <Link
                className="hover:text-primary focus:text-primary flex transition-colors"
                href={`mailto:${data.email}`}
              >
                <FontAwesomeIcon className="my-auto h-[1em] w-[1em]" icon={faEnvelope} />
              </Link>
              <p className="ml-4 max-w-[100ch]">{data.email}</p>
            </div>
            <div className="mb-5 flex items-center">
              <FontAwesomeIcon className="my-auto h-[1em] w-[1em]" icon={faLocationDot} />
              <p className="ml-4 max-w-[100ch]">{data.location}</p>
            </div>
          </div>
          <div>
            <Socials className="mt-4" />
          </div>
        </div>
        {!sent && (
          <form
            id="contact-form"
            className="bg-primary/5 flex w-full basis-1/2 flex-col rounded-[1.25rem] px-12.5 py-13.75 whitespace-pre-wrap max-sm:bg-transparent max-sm:p-0"
            onSubmit={handleSubmit(submit)}
          >
            <Input type="text" label="Name" value={values.name} {...register("name", { required: true })} required />
            <Input
              type="email"
              label="Email"
              value={values.email}
              {...register("email", { required: true })}
              required
            />
            <Input
              type="text"
              label="Message"
              value={values.message}
              {...register("message", { required: true })}
              required
              multiline
            />
            <button
              type="submit"
              className="border-ink bg-ink/90 enabled:hover:bg-ink rounded-lg border-[0.125rem] px-4 py-2 text-white transition-colors duration-200 enabled:cursor-pointer disabled:text-white/50"
              disabled={isSubmitting}
            >
              Send
            </button>
          </form>
        )}
        {sent && <div className="w-full basis-1/2 pr-10 whitespace-pre-wrap">{data.success}</div>}
      </div>
    </Section>
  );
};
