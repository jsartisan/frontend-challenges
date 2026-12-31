import { RangeSetBuilder } from "@codemirror/state";
import { Decoration, DecorationSet, EditorView, ViewPlugin, ViewUpdate } from "@codemirror/view";

// Indexes of the lines in `next` that are not in a longest common subsequence with `previous`.
export function diffLines(previous: string[], next: string[]) {
  const same = (a: string, b: string) => a.trimEnd() === b.trimEnd();
  const lcs = Array.from({ length: previous.length + 1 }, () => new Array<number>(next.length + 1).fill(0));

  for (let i = previous.length - 1; i >= 0; i--) {
    for (let j = next.length - 1; j >= 0; j--) {
      lcs[i][j] = same(previous[i], next[j]) ? lcs[i + 1][j + 1] + 1 : Math.max(lcs[i + 1][j], lcs[i][j + 1]);
    }
  }

  const changed: number[] = [];
  let i = 0;
  let j = 0;

  while (j < next.length) {
    if (i < previous.length && same(previous[i], next[j])) {
      i++;
      j++;
    } else if (i < previous.length && lcs[i + 1][j] >= lcs[i][j + 1]) {
      i++;
    } else {
      if (next[j].trim()) changed.push(j);
      j++;
    }
  }

  return changed;
}

const changedLine = Decoration.line({ class: "bg-primary/15" });

// Highlights the lines of the editor's code that differ from `previous`, and keeps doing so while the reader edits.
export function highlightChangedLines(previous: string) {
  const previousLines = previous.split("\n");

  const build = (view: EditorView) => {
    const builder = new RangeSetBuilder<Decoration>();
    const { doc } = view.state;

    for (const index of diffLines(previousLines, doc.toString().split("\n"))) {
      const line = doc.line(index + 1);
      builder.add(line.from, line.from, changedLine);
    }

    return builder.finish();
  };

  return ViewPlugin.fromClass(
    class {
      decorations: DecorationSet;

      constructor(view: EditorView) {
        this.decorations = build(view);
      }

      update(update: ViewUpdate) {
        if (update.docChanged) this.decorations = build(update.view);
      }
    },
    { decorations: (plugin) => plugin.decorations },
  );
}
