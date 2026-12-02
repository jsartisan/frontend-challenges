const results = [
  { pass: true, name: "merges nested objects" },
  { pass: true, name: "replaces arrays instead of merging them" },
  { pass: true, name: "does not mutate its inputs" },
  { pass: false, name: "handles circular references" },
];

export function TestRunTerminal() {
  return (
    <div
      aria-hidden="true"
      className="border-border bg-card overflow-hidden rounded-lg border font-mono text-[13px] leading-relaxed shadow-sm"
    >
      <div className="border-border flex items-center gap-2 border-b px-4 py-2.5">
        <span className="bg-border size-2.5 rounded-full" />
        <span className="bg-border size-2.5 rounded-full" />
        <span className="bg-border size-2.5 rounded-full" />
        <span className="text-muted-foreground ms-2 text-xs">deepMerge.test.ts</span>
      </div>
      <pre className="overflow-x-auto px-4 pt-4 text-[13px]">
        <span className="text-syntax-keyword">export function</span> <span className="text-syntax-ts">deepMerge</span>
        (a, b) {"{"}
        {"\n  "}
        <span className="text-syntax-keyword">for</span> (<span className="text-syntax-keyword">const</span> key{" "}
        <span className="text-syntax-keyword">of</span> Object.<span className="text-syntax-ts">keys</span>(b)) {"{"}
        {"\n    "}
        <span className="text-muted-foreground">{"// ..."}</span>
        {"\n  }\n}"}
      </pre>
      <div className="border-border mt-4 border-t px-4 py-3">
        <div className="text-muted-foreground">$ npm test</div>
        {results.map((result) => (
          <div key={result.name} className="flex gap-2">
            <span className={result.pass ? "text-primary" : "text-syntax-js"}>{result.pass ? "✓" : "○"}</span>
            <span className={result.pass ? undefined : "text-muted-foreground"}>{result.name}</span>
          </div>
        ))}
        <div className="text-muted-foreground mt-2">
          <span className="text-primary">3 passed</span> · 1 todo · 41ms
          <span className="bg-primary ms-1 inline-block h-3.5 w-2 translate-y-0.5 animate-pulse motion-reduce:animate-none" />
        </div>
      </div>
    </div>
  );
}
