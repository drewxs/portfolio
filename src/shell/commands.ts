import { Dir, Entry, File, formatPath, list, resolve } from "./fs";

export type Context = { root: Dir; cwd: string[]; history: string[] };

export type Effect =
  | { type: "clear" }
  | { type: "exit" }
  | { type: "mail" }
  | { type: "open"; url: string }
  | { type: "theme"; theme?: string };

export type Result = { output?: string; cwd?: string[]; effect?: Effect };

type Command = {
  usage?: string;
  description: string;
  run: (args: string[], ctx: Context) => string | Result;
};

class ShellError extends Error {}

const find = ({ root, cwd }: Context, path: string) => {
  const found = resolve(root, cwd, path);
  if (!found) throw new ShellError(`${path}: No such file or directory`);
  return found;
};

const findDir = (ctx: Context, path: string) => {
  const { entry, parts } = find(ctx, path);
  if (entry.type !== "dir") throw new ShellError(`${path}: Not a directory`);
  return { entry, parts };
};

const findFile = (ctx: Context, path: string) => {
  const { entry } = find(ctx, path);
  if (entry.type !== "file") throw new ShellError(`${path}: Is a directory`);
  return entry;
};

const walk = (entry: Entry, parts: string[]): { file: File; path: string }[] =>
  entry.type === "file"
    ? [{ file: entry, path: formatPath(parts) }]
    : Object.entries(entry.children).flatMap(([name, child]) => walk(child, [...parts, name]));

const tree = (dir: Dir, indent = ""): string[] =>
  Object.values(dir.children).flatMap((child, i, { length }) => {
    const isLast = i === length - 1;
    const line = `${indent}${isLast ? "└── " : "├── "}${list(dir)[i]}`;
    return child.type === "dir" ? [line, ...tree(child, `${indent}${isLast ? "    " : "│   "}`)] : [line];
  });

const usage = (name: string) => ["usage:", name, commands[name].usage].filter(Boolean).join(" ");

const commands: Record<string, Command> = {
  help: {
    usage: "[command]",
    description: "Show this message",
    run: ([name]) => {
      if (name) {
        if (!Object.hasOwn(commands, name)) throw new ShellError(`${name}: Unknown command`);
        return `${commands[name].description}\n${usage(name)}`;
      }
      return [
        ...Object.entries(commands).map(([name, { description }]) => name.padEnd(9) + description),
        "",
        "Use 'help <command>' for its arguments.",
        "Tab completes, Up/Down browse history, Ctrl+L clears, Ctrl+C cancels.",
      ].join("\n");
    },
  },
  ls: {
    usage: "[dir]",
    description: "List a directory",
    run: (args, ctx) => {
      const path = args.find((arg) => !arg.startsWith("-")) ?? ".";
      const { entry } = find(ctx, path);
      return entry.type === "dir" ? list(entry).join("  ") : path;
    },
  },
  cd: {
    usage: "[dir]",
    description: "Change directory",
    run: ([path = "~"], ctx) => ({ cwd: findDir(ctx, path).parts }),
  },
  pwd: {
    description: "Print the current directory",
    run: (_, { cwd }) => formatPath(cwd),
  },
  cat: {
    usage: "<file>",
    description: "Print a file",
    run: (args, ctx) => {
      if (!args.length) return usage("cat");
      return args.map((path) => findFile(ctx, path).content).join("\n\n");
    },
  },
  tree: {
    usage: "[dir]",
    description: "Show a directory tree",
    run: ([path = "."], ctx) => [path, ...tree(findDir(ctx, path).entry)].join("\n"),
  },
  grep: {
    usage: "<text> [path]",
    description: "Search file contents",
    run: ([text, path = "."], ctx) => {
      if (!text) return usage("grep");
      const { entry, parts } = find(ctx, path);
      const matches = walk(entry, parts).flatMap(({ file, path }) =>
        file.content
          .split("\n")
          .filter((line) => line.toLowerCase().includes(text.toLowerCase()))
          .map((line) => `${path}: ${line}`),
      );
      if (!matches.length) throw new ShellError(`${text}: No matches`);
      return matches.join("\n");
    },
  },
  open: {
    usage: "<file>",
    description: "Open a file's link",
    run: ([path], ctx) => {
      if (!path) return usage("open");
      const { url } = findFile(ctx, path);
      if (!url) throw new ShellError(`${path}: No link to open`);
      return { output: `Opening ${url.replace("mailto:", "")}`, effect: { type: "open", url } };
    },
  },
  mail: {
    description: "Send me a message",
    run: () => ({ output: "Ctrl+C to cancel.", effect: { type: "mail" } }),
  },
  theme: {
    usage: "[dark|light]",
    description: "Change the theme",
    run: ([theme]) => {
      if (theme && theme !== "dark" && theme !== "light") throw new ShellError(`${theme}: Unknown theme`);
      return { effect: { type: "theme", theme } };
    },
  },
  history: {
    description: "Show previous commands",
    run: (_, { history }) => history.map((line, i) => `${String(i + 1).padStart(4)}  ${line}`).join("\n"),
  },
  echo: {
    usage: "[text]",
    description: "Print text",
    run: (args) => args.join(" "),
  },
  whoami: {
    description: "Print the current user",
    run: () => "guest",
  },
  date: {
    description: "Print the date",
    run: () => new Date().toString(),
  },
  clear: {
    description: "Clear the screen",
    run: () => ({ effect: { type: "clear" } }),
  },
  exit: {
    description: "Go back to the main site",
    run: () => ({ effect: { type: "exit" } }),
  },
};

const tokenize = (input: string) =>
  [...input.matchAll(/"([^"]*)"|'([^']*)'|(\S+)/g)].map(([, double, single, bare]) => double ?? single ?? bare);

export const run = (input: string, ctx: Context): Result => {
  const [name, ...args] = tokenize(input);
  if (!name) return {};
  if (!Object.hasOwn(commands, name)) return { output: `${name}: command not found, try 'help'` };

  try {
    const result = commands[name].run(args, ctx);
    return typeof result === "string" ? { output: result } : result;
  } catch (error) {
    if (error instanceof ShellError) return { output: `${name}: ${error.message}` };
    throw error;
  }
};

export const complete = (input: string, { root, cwd }: Context) => {
  const token = input.match(/\S*$/)![0];
  const before = input.slice(0, input.length - token.length);
  const parent = token.slice(0, token.lastIndexOf("/") + 1);

  let candidates: string[] = [];
  if (!before.trim()) {
    candidates = Object.keys(commands).map((name) => `${name} `);
  } else {
    const dir = resolve(root, cwd, parent)?.entry;
    if (dir?.type === "dir") candidates = list(dir).map((name) => parent + (name.endsWith("/") ? name : `${name} `));
  }

  const matches = candidates.filter((candidate) => candidate.startsWith(token));
  if (!matches.length) return { input, matches };

  const prefix = matches.reduce((a, b) => {
    let i = 0;
    while (i < a.length && a[i] === b[i]) i++;
    return a.slice(0, i);
  });
  return { input: before + prefix, matches: matches.map((match) => match.slice(parent.length).trim()) };
};
