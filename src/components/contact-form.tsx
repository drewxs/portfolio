"use client";

import { SubmitEvent, useState } from "react";

import { contact } from "@/data/contact";
import { sendMessage } from "@/utils/send-message";

import { Input } from "./input";

export const ContactForm = () => {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await sendMessage(Object.fromEntries(new FormData(e.currentTarget)));
      setStatus("sent");
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className="w-full basis-1/2 pr-10 whitespace-pre-wrap" role="status">
        {contact.success}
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
          {contact.error}
        </p>
      )}
    </form>
  );
};
