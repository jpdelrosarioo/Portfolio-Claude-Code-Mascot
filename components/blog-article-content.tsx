import { Fragment } from "react";

/** Renders a paragraph with **highlighted** spans styled cleanly. */
export function renderHighlightedParagraph(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong
          key={idx}
          className="rounded-sm bg-ink/8 px-1 py-0.5 font-semibold text-ink"
        >
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <Fragment key={idx}>{part}</Fragment>;
  });
}
