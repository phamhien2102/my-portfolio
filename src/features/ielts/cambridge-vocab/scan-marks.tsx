import type { ReactNode } from "react";

/**
 * Keep every chunk in its own <span> so StudyTools' paintHighlights → normalize()
 * cannot merge adjacent text nodes React still owns. Toggle underlines via class
 * only — swapping <u> in/out after normalize() throws removeChild.
 */
export function renderScanArticle(text: string, show: boolean): ReactNode[] {
  return text.split(/(\[\[.+?\]\])/g).map((part, index) => {
    if (!part) return null;
    const match = /^\[\[(.+?)\]\]$/.exec(part);
    if (match) {
      return (
        <span key={index} className={show ? "cv-ul" : undefined}>
          {match[1]}
        </span>
      );
    }
    return <span key={index}>{part}</span>;
  });
}
