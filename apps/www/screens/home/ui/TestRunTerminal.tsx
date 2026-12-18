const results = [
  { pass: true, name: "merges nested objects" },
  { pass: true, name: "arrays are replaced" },
  { pass: true, name: "does not mutate inputs" },
  { pass: false, name: "handles circular refs" },
];

export function TestRunTerminal() {
  return (
    <div
      aria-hidden="true"
      className="border-border bg-card rounded-md border px-5 py-4 font-mono text-sm leading-[1.8] md:text-[15px]"
    >
      <div className="text-muted-foreground">$ fc test deep-merge</div>
      {results.map((result) => (
        <div key={result.name}>
          <span className={result.pass ? "text-primary" : "text-syntax-js"}>{result.pass ? "✓" : "○"}</span>{" "}
          {result.name}
        </div>
      ))}
      <div className="text-muted-foreground">3 passed · 1 todo · 41ms</div>
    </div>
  );
}
