"use client";

import { SubmitEvent, useState } from "react";

import { Input } from "./input";

const data = {
  success: `Thanks for reaching out!\nI will respond as soon as I get a chance!`,
  error: `Something went wrong, please try again or send me an email instead.`,
};

const sendMessage = async (form: FormData) => {
  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      ...Object.fromEntries(form),
      access_key: "3ad8712e-b5d5-4e68-a4d4-a99b1b429c98",
      from_name: "drewxs.dev",
    }),
  });
  const { success, message } = await res.json();
  if (!success) throw new Error(message);
};

export const ContactForm = () => {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await sendMessage(new FormData(e.currentTarget));
      setStatus("sent");
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className="w-full basis-1/2 pr-10 whitespace-pre-wrap" role="status">
        {data.success}
      </div>
    );
  }

  return (
    <form
      className="flex w-full basis-1/2 flex-col rounded-[1.25rem] bg-primary/5 px-12.5 py-13.75 max-sm:bg-transparent max-sm:p-0"
      onSubmit={handleSubmit}
    >
      <Input name="name" label="Name" autoComplete="name" />
      <Input name="email" label="Email" type="email" autoComplete="email" />
      <Input name="message" label="Message" multiline />
      <button
        type="submit"
        className="rounded-lg border-[0.125rem] border-ink bg-ink/90 px-4 py-2 text-white transition-colors duration-200 enabled:cursor-pointer enabled:hover:bg-ink disabled:text-white/50"
        disabled={status === "sending"}
      >
        Send
      </button>
      {status === "error" && (
        <p className="mt-4" role="alert">
          {data.error}
        </p>
      )}
    </form>
  );
};
