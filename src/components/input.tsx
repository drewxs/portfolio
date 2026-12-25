"use client";

import clsx from "clsx";
import { HTMLProps, useState } from "react";

type Props = HTMLProps<HTMLInputElement> &
  HTMLProps<HTMLTextAreaElement> & {
    type: string;
    multiline?: boolean;
  };

export const Input = ({ type, label, required, multiline, ...props }: Props) => {
  const [focused, setFocused] = useState(false);

  const handleFocus = () => setFocused(true);
  const handleBlur = () => {
    if (!props.value) setFocused(false);
  };

  return (
    <div className={clsx("group relative mb-10 inline-flex w-full", { focused })}>
      <label
        className="pointer-events-none absolute top-0 left-0 origin-top-left transition-[translate,scale] group-[.focused]:-translate-y-3/4 group-[.focused]:scale-75 group-[.focused]:duration-200"
        htmlFor={props.name}
      >
        {label}
        <span className="relative -top-[0.4em] -left-[0.4em]">{required && " *"}</span>
      </label>
      <div className="before:border-foreground/10 after:border-primary relative inline-flex w-full flex-col before:absolute before:inset-x-0 before:bottom-0 before:border-b-[0.125rem] after:absolute after:inset-x-0 after:bottom-0 after:scale-0 after:border-b-[0.125rem] after:transition-[scale] after:duration-200 group-[.focused]:after:scale-100">
        {!multiline ? (
          <input
            id={props.name}
            className="px-[2px] py-px outline-none"
            type={type}
            {...props}
            onChange={(e) => {
              props.onChange?.(e);
              if (!focused) setFocused(!!e.target.value);
            }}
            onFocus={handleFocus}
            onBlur={handleBlur}
          />
        ) : (
          <textarea
            id={props.name}
            className="max-h-96 min-h-32 resize-y p-[2px] outline-none"
            {...props}
            onChange={(e) => {
              props.onChange?.(e);
              if (!focused) setFocused(!!e.target.value);
            }}
            onFocus={handleFocus}
            onBlur={handleBlur}
          />
        )}
      </div>
    </div>
  );
};
