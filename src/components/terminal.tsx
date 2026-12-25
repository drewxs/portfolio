"use client";

import { useTheme } from "next-themes";
import { useRouter } from "next/navigation";
import { KeyboardEvent, SubmitEvent, useEffect, useRef, useState } from "react";

import { contact } from "@/data/contact";
import { Effect, complete, run } from "@/shell/commands";
import { Dir, formatPath } from "@/shell/fs";
import { sendMessage } from "@/utils/send-message";

type Line = { prompt?: string; input?: string; output?: string };

const questions = ["Name: ", "Email: ", "Message: ", "Send? [y/N] "];

const Output = ({ text }: { text: string }) =>
  text.split(/(https?:\/\/\S+|\S+@\S+\.\S+)/).map((part, i) =>
    i % 2 ? (
      <a
        className="underline underline-offset-4 hover:opacity-50"
        href={part.startsWith("http") ? part : `mailto:${part}`}
        target="_blank"
        key={i}
      >
        {part}
      </a>
    ) : (
      part
    ),
  );

export const Terminal = ({ root, greeting }: { root: Dir; greeting: string }) => {
  const [lines, setLines] = useState<Line[]>([{ output: greeting }]);
  const [input, setInput] = useState("");
  const [cwd, setCwd] = useState<string[]>([]);
  const [history, setHistory] = useState<string[]>([]);
  const [cursor, setCursor] = useState(0);
  const [answers, setAnswers] = useState<string[] | null>(null);
  const [sending, setSending] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const router = useRouter();
  const screenRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const prompt = answers ? questions[answers.length] : `guest@drewxs:${formatPath(cwd)}$ `;

  useEffect(() => {
    screenRef.current?.scrollTo(0, screenRef.current.scrollHeight);
  }, [lines, prompt]);

  const print = (line: Line) => setLines((prev) => [...prev, line]);

  const apply = (effect: Effect) => {
    switch (effect.type) {
      case "clear":
        return setLines([]);
      case "exit":
        return router.push("/");
      case "mail":
        return setAnswers([]);
      case "open":
        return window.open(effect.url, effect.url.startsWith("mailto:") ? "_self" : "_blank", "noopener");
      case "theme":
        return setTheme(effect.theme ?? (resolvedTheme === "dark" ? "light" : "dark"));
    }
  };

  const execute = () => {
    const nextHistory = input.trim() ? [...history, input.trim()] : history;
    const { output, cwd: nextCwd, effect } = run(input, { root, cwd, history: nextHistory });
    setHistory(nextHistory);
    setCursor(nextHistory.length);
    print({ prompt, input, output });
    if (nextCwd) setCwd(nextCwd);
    if (effect) apply(effect);
  };

  const answer = async (answers: string[]) => {
    const value = input.trim();
    const step = answers.length;

    if (step < 3) {
      const isValid = step === 1 ? /^\S+@\S+\.\S+$/.test(value) : value;
      print({
        prompt,
        input,
        output: isValid ? undefined : `Please enter a valid ${["name", "email", "message"][step]}.`,
      });
      if (isValid) setAnswers([...answers, value]);
      return;
    }

    setAnswers(null);
    if (!/^y(es)?$/i.test(value)) return print({ prompt, input, output: "Cancelled." });

    print({ prompt, input, output: "Sending..." });
    setSending(true);
    const [name, email, message] = answers;
    try {
      await sendMessage({ name, email, message });
      print({ output: contact.success });
    } catch (error) {
      console.error(error);
      print({ output: contact.error });
    }
    setSending(false);
  };

  const handleSubmit = (e: SubmitEvent) => {
    e.preventDefault();
    if (sending) return;
    setInput("");
    if (answers) answer(answers);
    else execute();
  };

  const browse = (offset: number) => {
    const next = Math.min(Math.max(cursor + offset, 0), history.length);
    setCursor(next);
    setInput(history[next] ?? "");
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    const { selectionStart, selectionEnd } = e.currentTarget;

    if (e.ctrlKey && e.key === "l") {
      e.preventDefault();
      setLines([]);
    } else if (e.ctrlKey && e.key === "c" && selectionStart === selectionEnd && !window.getSelection()?.toString()) {
      e.preventDefault();
      if (sending) return;
      print({ prompt, input: `${input}^C` });
      setInput("");
      setAnswers(null);
      setCursor(history.length);
    } else if (answers) {
      return;
    } else if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault();
      browse(e.key === "ArrowUp" ? -1 : 1);
    } else if (e.key === "Tab" && !e.shiftKey && input) {
      // An empty prompt lets Tab through so keyboard users are never trapped.
      e.preventDefault();
      const completion = complete(input, { root, cwd, history });
      setInput(completion.input);
      if (completion.input === input && completion.matches.length > 1) {
        print({ prompt, input, output: completion.matches.join("  ") });
      }
    }
  };

  const handleClick = () => {
    if (!window.getSelection()?.toString()) inputRef.current?.focus({ preventScroll: true });
  };

  return (
    <div
      className="h-full overflow-y-auto rounded-[0.625rem] bg-primary/5 px-7.5 py-5 wrap-anywhere whitespace-pre-wrap max-sm:px-4 dark:bg-steel/18"
      ref={screenRef}
      onClick={handleClick}
    >
      <div role="log">
        {lines.map(({ prompt, input, output }, i) => (
          <div key={i}>
            {prompt && (
              <p>
                <span className="opacity-50">{prompt}</span>
                {input}
              </p>
            )}
            {output && (
              <p className="mb-2">
                <Output text={output} />
              </p>
            )}
          </div>
        ))}
      </div>
      <form className="flex" onSubmit={handleSubmit}>
        <label className="shrink-0 opacity-50" htmlFor="shell-input">
          {!sending && prompt}
        </label>
        <input
          id="shell-input"
          className="min-w-0 grow outline-none"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          autoCapitalize="none"
          autoComplete="off"
          autoCorrect="off"
          enterKeyHint="go"
          spellCheck={false}
          autoFocus
          ref={inputRef}
        />
      </form>
    </div>
  );
};
