// Prettier and its parsers are large, so they load on the first format instead of with the page.
type Plugin = { default: unknown };

const babel = () => import("prettier/plugins/babel");
const estree = () => import("prettier/plugins/estree");

const EXT_MAP: Record<string, { parser: string; plugins: (() => Promise<Plugin>)[] }> = {
  js: { parser: "babel", plugins: [babel, estree] },
  jsx: { parser: "babel", plugins: [babel, estree] },
  ts: { parser: "babel-ts", plugins: [babel, () => import("prettier/plugins/typescript"), estree] },
  tsx: { parser: "babel-ts", plugins: [babel, () => import("prettier/plugins/typescript"), estree] },
  html: { parser: "html", plugins: [() => import("prettier/plugins/html"), estree] },
  css: { parser: "css", plugins: [() => import("prettier/plugins/postcss"), estree] },
  json: { parser: "json", plugins: [babel, estree] },
  md: { parser: "markdown", plugins: [() => import("prettier/plugins/markdown"), estree] },
};

export function usePrettify() {
  const prettify = async (file: string, code: string, options: { tabSize?: number }) => {
    const { tabSize = 2 } = options;
    const ext = file.split(".").pop() ?? "";

    const config = EXT_MAP[ext] ?? EXT_MAP.js;

    try {
      const [prettier, ...plugins] = await Promise.all([
        import("prettier/standalone"),
        ...config.plugins.map((load) => load()),
      ]);

      return await prettier.format(code, {
        parser: config.parser,
        plugins: plugins.map((plugin) => plugin.default) as any[],
        tabWidth: tabSize,
      });
    } catch (err) {
      console.error("Prettier failed:", err);
      return code; // fallback so editor doesn't crash
    }
  };

  return prettify;
}
