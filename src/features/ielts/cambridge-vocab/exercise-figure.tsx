/** Book illustrations beside exercises that have them. */

type FigureProps = {
  src: string;
  alt: string;
  caption?: string;
  /** Wider form / strip scans */
  wide?: boolean;
};

export function ExerciseFigure({ src, alt, caption, wide }: FigureProps) {
  return (
    <figure className={wide ? "cv-figure cv-figure-wide" : "cv-figure"}>
      {/* Book scans — keep unoptimized so crops stay sharp. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} loading="lazy" decoding="async" />
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}

export function RelationshipFigures() {
  // Cache-bust after re-crops so hard-refresh isn't required.
  const v = "3";
  return (
    <div className="cv-figure-stack" role="group" aria-label="Relationship illustrations">
      <ExerciseFigure
        src={`/ielts/cambridge-vocab/unit-1/relationships-family.webp?v=${v}`}
        alt="Parent and child talking"
        caption="A · family"
      />
      <ExerciseFigure
        src={`/ielts/cambridge-vocab/unit-1/relationships-friends.webp?v=${v}`}
        alt="Friends chatting over drinks"
        caption="B · friends"
      />
      <ExerciseFigure
        src={`/ielts/cambridge-vocab/unit-1/relationships-teacher.webp?v=${v}`}
        alt="Teacher speaking with a student"
        caption="C · a teacher"
      />
    </div>
  );
}

const SPEAKING_PANELS = [
  {
    src: "speaking-alike.webp",
    alt: "Two people who look alike talking across a table",
    label: "Resemblance",
    hint: "Who are you most similar to?",
  },
  {
    src: "speaking-gathering.webp",
    alt: "Family or friends gathered around a dinner table",
    label: "Family gathering",
    hint: "Tell me about your family",
  },
] as const;

/** Book speaking prompts for 3.2 / 3.4 — two comic panels side by side. */
export function SpeakingFigures() {
  const v = "4";
  return (
    <div className="cv-speaking" role="group" aria-label="Speaking picture prompts">
      {SPEAKING_PANELS.map((panel) => (
        <figure key={panel.src} className="cv-speaking-panel">
          <div className="cv-speaking-frame">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/ielts/cambridge-vocab/unit-1/${panel.src}?v=${v}`}
              alt={panel.alt}
              loading="lazy"
              decoding="async"
            />
          </div>
          <figcaption>
            <span className="cv-speaking-label">{panel.label}</span>
            <span className="cv-speaking-hint">{panel.hint}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
