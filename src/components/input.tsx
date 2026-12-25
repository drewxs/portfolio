type Props = {
  name: string;
  label: string;
  type?: string;
  autoComplete?: string;
  multiline?: boolean;
};

export const Input = ({ name, label, type = "text", autoComplete, multiline }: Props) => {
  // The blank placeholder drives the `floating` variant via :placeholder-shown.
  const field = { id: name, name, placeholder: " ", required: true };

  return (
    <div className="field relative mb-10 inline-flex w-full">
      <label
        className="pointer-events-none absolute top-0 left-0 origin-top-left transition-[translate,scale] floating:-translate-y-3/4 floating:scale-75 floating:duration-200"
        htmlFor={name}
      >
        {label}
        <span className="relative -top-[0.4em] -left-[0.4em]" aria-hidden>
          {" *"}
        </span>
      </label>
      <div className="relative inline-flex w-full flex-col before:absolute before:inset-x-0 before:bottom-0 before:border-b-[0.125rem] before:border-foreground/10 after:absolute after:inset-x-0 after:bottom-0 after:scale-0 after:border-b-[0.125rem] after:border-primary after:transition-[scale] after:duration-200 floating:after:scale-100">
        {multiline ? (
          <textarea className="max-h-96 min-h-32 resize-y p-[2px] outline-none" {...field} />
        ) : (
          <input className="px-[2px] py-px outline-none" type={type} autoComplete={autoComplete} {...field} />
        )}
      </div>
    </div>
  );
};
