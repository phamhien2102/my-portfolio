"use client";

import { useRef } from "react";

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

const GROWTH_STAGES = [
  { label: "Infant", hint: "crawling" },
  { label: "Toddler", hint: "first steps" },
  { label: "Child", hint: "middle childhood" },
  { label: "Adolescent", hint: "teenager" },
] as const;

/** Unit 3 · Diet — balance scales beside 1.1 (book margin illustration). */
export function DietBalanceFigure() {
  return (
    <figure className="cv-diet-figure">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/ielts/cambridge-vocab/unit-3/diet-balance.webp?v=1"
        alt="Balance scales weighing healthy fruit and vegetables against burgers, fries and other junk food"
        loading="lazy"
        decoding="async"
        width={1024}
        height={597}
      />
    </figure>
  );
}

/** Unit 5 · Study — stacked study scenes beside 1.1 (book margin illustration). */
export function StudyScenesFigure() {
  return (
    <figure className="cv-study-figure">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/ielts/cambridge-vocab/unit-5/study-scenes.webp?v=1"
        alt="Two study scenes: a student reading on the floor at home with the TV on, and a student reading at a desk among bookshelves"
        loading="lazy"
        decoding="async"
        width={331}
        height={316}
      />
    </figure>
  );
}

/** Unit 5 · Education — schoolyard scene beside 2.1 (book margin illustration). */
export function SchoolyardFigure() {
  return (
    <figure className="cv-schoolyard-figure">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/ielts/cambridge-vocab/unit-5/schoolyard.webp?v=1"
        alt="Students in a schoolyard: two boys with a football, a girl talking to them, and others skipping and running"
        loading="lazy"
        decoding="async"
        width={210}
        height={175}
      />
    </figure>
  );
}

/** Unit 9 · Flora and fauna — margin collage beside 1.1 (book p. 46). */
export function FloraFaunaFigure() {
  return (
    <figure className="cv-flora-figure">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/ielts/cambridge-vocab/unit-9/flora-fauna.webp?v=4"
        alt="Collage of flora and fauna: lion, kangaroo, elephant, trees, tulip and rose"
        loading="lazy"
        decoding="async"
        width={387}
        height={578}
      />
    </figure>
  );
}

/** Unit 9 · 1.4 — meerkat photo right of the Habitat/Diet table (book p. 47). */
export function MeerkatFigure() {
  return (
    <figure className="cv-meerkat-figure">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/ielts/cambridge-vocab/unit-9/meerkat.webp?v=1"
        alt="Meerkat standing upright on a rock in a sentry pose"
        loading="lazy"
        decoding="async"
        width={238}
        height={336}
      />
    </figure>
  );
}

/** Unit 10 · Space — Earth globe right of 1.1 (book p. 52). */
export function EarthFigure() {
  return (
    <figure className="cv-earth-figure">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/ielts/cambridge-vocab/unit-10/earth.webp?v=1"
        alt="Black-and-white satellite view of Earth showing the Americas"
        loading="lazy"
        decoding="async"
        width={278}
        height={285}
      />
    </figure>
  );
}

/** Unit 11 · Building — home sketches right of 1.1 (book p. 58). */
export function HomesFigure() {
  return (
    <figure className="cv-homes-figure">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/ielts/cambridge-vocab/unit-11/homes.webp?v=1"
        alt="Line drawings of a high-rise apartment block, a timber cottage, and a two-storey house"
        loading="lazy"
        decoding="async"
        width={454}
        height={236}
      />
    </figure>
  );
}

/** Unit 11 · Engineering — Otis elevator demo beside Error warning / above 3.1 (book p. 59). */
export function OtisElevatorFigure() {
  return (
    <figure className="cv-otis-figure">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/ielts/cambridge-vocab/unit-11/otis-elevator.webp?v=1"
        alt="Elisha Otis demonstrating his safety elevator above a crowd at the 1854 World Fair"
        loading="lazy"
        decoding="async"
        width={241}
        height={238}
      />
    </figure>
  );
}

/** Unit 12 · Telecommunications — early mobile beside 1.1 (book p. 64). */
export function FirstMobileFigure() {
  return (
    <figure className="cv-u12-phone-figure">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/ielts/cambridge-vocab/unit-12/first-mobile.webp?v=1"
        alt="One of the first mobile phones: a bulky black transportable base with a corded handset"
        loading="eager"
        fetchPriority="high"
        decoding="async"
        width={200}
        height={235}
      />
      <figcaption>One of the first mobile phones</figcaption>
    </figure>
  );
}

/** Unit 12 · Computers — discarded hardware beside 2.1 (book p. 65). */
export function ComputerJunkFigure() {
  return (
    <figure className="cv-u12-junk-figure">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/ielts/cambridge-vocab/unit-12/computer-junk.webp?v=2"
        alt="A pile of discarded computer monitors, towers and keyboards"
        loading="lazy"
        decoding="async"
        width={385}
        height={214}
      />
    </figure>
  );
}

/** Unit 13 · Globalisation — people around a globe beside 1.1 (book p. 68). */
export function GlobeFigure() {
  return (
    <figure className="cv-u13-globe-figure">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/ielts/cambridge-vocab/unit-13/globe.webp?v=2"
        alt="Diverse group of young people gathered around a globe"
        loading="eager"
        fetchPriority="high"
        decoding="async"
        width={461}
        height={573}
      />
    </figure>
  );
}

/** Unit 13 · Trends — population line chart beside 2.1 (book p. 69). */
export function PopulationTrendFigure() {
  return (
    <figure className="cv-u13-population-figure">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/ielts/cambridge-vocab/unit-13/population-trend.webp?v=3"
        alt="Line chart of population trend from 2010 to 2050"
        loading="lazy"
        decoding="async"
        width={308}
        height={234}
      />
    </figure>
  );
}

function ZoomInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M15.5 15.5 21 21M10.5 7.5v6M7.5 10.5h6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Unit 13 · Trends — Australia age-group bar chart beside 2.3 (book p. 70). */
export function AustraliaAgeFigure() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const src = "/ielts/cambridge-vocab/unit-13/australia-age.webp?v=3";
  const alt =
    "Bar chart of percentage of total population by age group for Australia in 2002 and projected 2101";

  return (
    <figure className="cv-u13-australia-figure">
      <div className="cv-u13-zoom-wrap">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} loading="lazy" decoding="async" width={436} height={336} />
        <button
          type="button"
          className="cv-u13-zoom-btn"
          aria-label="Zoom chart"
          onClick={() => dialogRef.current?.showModal()}
        >
          <ZoomInIcon />
        </button>
      </div>
      <dialog
        ref={dialogRef}
        className="cv-u13-zoom-dialog"
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current.close();
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") dialogRef.current?.close();
        }}
      >
        <form method="dialog" className="cv-u13-zoom-toolbar">
          <button type="submit" className="cv-u13-zoom-close" aria-label="Close zoom">
            Close
          </button>
        </form>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} />
      </dialog>
    </figure>
  );
}

/** Unit 13 · Test practice — GDP growth bar chart (book p. 71). */
export function GdpGrowthFigure() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const src = "/ielts/cambridge-vocab/unit-13/gdp-growth.webp?v=3";
  const alt =
    "Bar chart of average annual GDP growth for wealthy countries, globalisers and non-globalisers from the 1960s to the 1990s";

  return (
    <figure className="cv-u13-gdp-figure">
      <div className="cv-u13-zoom-wrap">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} loading="lazy" decoding="async" width={805} height={530} />
        <button
          type="button"
          className="cv-u13-zoom-btn"
          aria-label="Zoom chart"
          onClick={() => dialogRef.current?.showModal()}
        >
          <ZoomInIcon />
        </button>
      </div>
      <dialog
        ref={dialogRef}
        className="cv-u13-zoom-dialog"
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current.close();
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") dialogRef.current?.close();
        }}
      >
        <form method="dialog" className="cv-u13-zoom-toolbar">
          <button type="submit" className="cv-u13-zoom-close" aria-label="Close zoom">
            Close
          </button>
        </form>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} />
      </dialog>
    </figure>
  );
}

/** Unit 14 · Problems and solutions — traffic jam beside 1.1 (book p. 72). */
export function TrafficFigure() {
  return (
    <figure className="cv-u14-traffic-figure">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/ielts/cambridge-vocab/unit-14/traffic.webp?v=2"
        alt="Overhead view of a dense traffic jam with cars and buses locked in a crossroads"
        loading="eager"
        fetchPriority="high"
        decoding="async"
        width={323}
        height={167}
      />
    </figure>
  );
}

/** Unit 16 · Natural resources — kitchen energy waste beside 1.1 (book p. 84). */
export function KitchenWasteFigure() {
  return (
    <figure className="cv-u16-kitchen-figure">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/ielts/cambridge-vocab/unit-16/kitchen.webp?v=2"
        alt="Kitchen with pots boiling, a microwave, oven and running tap, suggesting wasted energy"
        loading="eager"
        fetchPriority="high"
        decoding="async"
        width={584}
        height={546}
      />
    </figure>
  );
}

/** Unit 17 · Employment — workplace scenes beside 1.1 (book p. 90). */
export function JobsFigure() {
  return (
    <figure className="cv-u17-jobs-figure">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/ielts/cambridge-vocab/unit-17/jobs.webp?v=2"
        alt="Collage of workplaces: a waiter with a tray, a supermarket checkout, and a hotel lobby"
        loading="eager"
        fetchPriority="high"
        decoding="async"
        width={640}
        height={418}
      />
    </figure>
  );
}

/** Unit 17 · Management and marketing — meeting beside 2.1 (book p. 91). */
export function MeetingFigure() {
  return (
    <figure className="cv-u17-meeting-figure">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/ielts/cambridge-vocab/unit-17/meeting.webp?v=2"
        alt="Business meeting around a round table with a presenter pointing at a chart"
        loading="eager"
        fetchPriority="high"
        decoding="async"
        width={682}
        height={516}
      />
    </figure>
  );
}

/** Unit 15 · The environment — leaflet cartoon beside 1.1 (book p. 78). */
export function LeafletFigure() {
  return (
    <figure className="cv-u15-leaflet-figure">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/ielts/cambridge-vocab/unit-15/leaflet.webp?v=5"
        alt="Man in a SAVE THE ENVIRONMENT sandwich board handing leaflets to two pedestrians"
        loading="eager"
        fetchPriority="high"
        decoding="async"
        width={585}
        height={603}
      />
    </figure>
  );
}

/** Unit 15 · Test practice — aluminium can recycling flowchart (book p. 81). */
export function AluminiumFlowFigure() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const src = "/ielts/cambridge-vocab/unit-15/aluminium-flow.webp?v=5";
  const alt =
    "Flowchart of aluminium can recycling: collection, cleaning and shredding, heating, rolling, recycling into new cans, and reusing (74% UK)";

  return (
    <figure className="cv-u15-aluminium-figure">
      <p className="cv-u15-aluminium-title">
        The flowchart below shows the recycling process of aluminium cans.
      </p>
      <div className="cv-u13-zoom-wrap">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} loading="lazy" decoding="async" width={837} height={604} />
        <button
          type="button"
          className="cv-u13-zoom-btn"
          aria-label="Zoom aluminium recycling flowchart"
          onClick={() => dialogRef.current?.showModal()}
        >
          <ZoomInIcon />
        </button>
      </div>
      <dialog
        ref={dialogRef}
        className="cv-u13-zoom-dialog"
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current.close();
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") dialogRef.current?.close();
        }}
      >
        <form method="dialog" className="cv-u13-zoom-toolbar">
          <button type="submit" className="cv-u13-zoom-close" aria-label="Close zoom">
            Close
          </button>
        </form>
        <p className="cv-u15-aluminium-title">
          The flowchart below shows the recycling process of aluminium cans.
        </p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} />
      </dialog>
    </figure>
  );
}

/** Unit 14 · Big city life — megacity skyline beside 2.1 (book p. 73). */
export function MegacityFigure() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const src = "/ielts/cambridge-vocab/unit-14/megacity.webp?v=2";
  const alt = "Aerial view of a dense megacity packed with high-rise buildings";

  return (
    <figure className="cv-u14-megacity-figure">
      <div className="cv-u13-zoom-wrap">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} loading="lazy" decoding="async" width={345} height={200} />
        <button
          type="button"
          className="cv-u13-zoom-btn"
          aria-label="Zoom megacity figure"
          onClick={() => dialogRef.current?.showModal()}
        >
          <ZoomInIcon />
        </button>
      </div>
      <dialog
        ref={dialogRef}
        className="cv-u13-zoom-dialog"
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current.close();
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") dialogRef.current?.close();
        }}
      >
        <form method="dialog" className="cv-u13-zoom-toolbar">
          <button type="submit" className="cv-u13-zoom-close" aria-label="Close zoom">
            Close
          </button>
        </form>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} />
      </dialog>
    </figure>
  );
}

/** Unit 18 · Crime — vandal fleeing a tagged wall beside 1.1 (book p. 94). */
export function VandalFigure() {
  return (
    <figure className="cv-u18-vandal-figure">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/ielts/cambridge-vocab/unit-18/vandal.webp?v=2"
        alt="Teen in a beanie running with spray cans past a graffiti wall, black cat perched on top"
        loading="eager"
        fetchPriority="high"
        decoding="async"
        width={900}
        height={655}
      />
    </figure>
  );
}

/** Unit 18 · Punishment — courtroom scene beside 2.1–2.2 (book p. 95). */
export function CourtFigure() {
  return (
    <figure className="cv-u18-court-figure">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/ielts/cambridge-vocab/unit-18/court.webp?v=2"
        alt="Young man in the dock before a wigged judge with a gavel, lawyer in the foreground"
        loading="lazy"
        decoding="async"
        width={900}
        height={512}
      />
    </figure>
  );
}

/** Unit 21 · Using a dictionary — CALD “choice” collocation extract in the 1.7 Study tip (book p. 112). */
export function ChoiceCollocationsFigure() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const src = "/ielts/cambridge-vocab/unit-21/choice-collocations.webp?v=2";
  const alt =
    "Cambridge Advanced Learner's Dictionary extract for choice: WORDS THAT GO WITH choice [ACT] and [VARIETY] with example sentences";

  return (
    <figure className="cv-u21-choice-figure">
      <div className="cv-u13-zoom-wrap">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} loading="lazy" decoding="async" width={685} height={229} />
        <button
          type="button"
          className="cv-u13-zoom-btn"
          aria-label="Zoom dictionary extract"
          onClick={() => dialogRef.current?.showModal()}
        >
          <ZoomInIcon />
        </button>
      </div>
      <dialog
        ref={dialogRef}
        className="cv-u13-zoom-dialog"
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current.close();
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") dialogRef.current?.close();
        }}
      >
        <form method="dialog" className="cv-u13-zoom-toolbar">
          <button type="submit" className="cv-u13-zoom-close" aria-label="Close zoom">
            Close
          </button>
        </form>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} />
      </dialog>
    </figure>
  );
}

/** Unit 19 · The news — broadcast control room beside 1.1 (book p. 98). */
export function NewsroomFigure() {
  return (
    <figure className="cv-u19-newsroom-figure">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/ielts/cambridge-vocab/unit-19/newsroom.webp?v=2"
        alt="Broadcast control room with a wall of television monitors showing news feeds above desks and screens"
        loading="eager"
        fetchPriority="high"
        decoding="async"
        width={453}
        height={309}
      />
    </figure>
  );
}

/** Unit 20 · Art appreciation — numbered 1–7 art-form photos for 1.1 (book p. 102). */
export function ArtFormsFigure() {
  return (
    <figure className="cv-u20-art-figure">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/ielts/cambridge-vocab/unit-20/art-forms.webp?v=2"
        alt="Seven numbered photos: 1 an abstract painting, 2 a ballerina, 3 an old-master portrait, 4 actors on a theatre stage, 5 an opera singer, 6 an orchestra, 7 a marble sculpture"
        loading="eager"
        fetchPriority="high"
        decoding="async"
        width={837}
        height={426}
      />
    </figure>
  );
}

/** Unit 9 · Test practice — hedgehog photo under the first Test tip (book p. 49). */
export function HedgehogFigure() {
  return (
    <figure className="cv-hedgehog-figure">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/ielts/cambridge-vocab/unit-9/hedgehog.webp?v=4"
        alt="Hedgehog on soil, facing right with quills raised"
        loading="lazy"
        decoding="async"
        width={285}
        height={197}
      />
    </figure>
  );
}

/** Unit 8 · Time — clocks strip top-right of 1.1 (book p. 42). */
export function TimeClocksFigure() {
  return (
    <figure className="cv-time-clocks">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/ielts/cambridge-vocab/unit-8/time-clocks.webp?v=1"
        alt="Five timepieces: an ornate mantel clock, a pocket watch, a digital travel alarm, a digital wristwatch, and a minimalist desk clock"
        loading="lazy"
        decoding="async"
        width={442}
        height={155}
      />
    </figure>
  );
}

/** Unit 8 · History — Stonehenge photo beside 2.1 (book p. 43). */
export function StonehengeFigure() {
  return (
    <figure className="cv-stonehenge-figure">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/ielts/cambridge-vocab/unit-8/stonehenge.webp?v=1"
        alt="Aerial black-and-white photograph of Stonehenge"
        loading="lazy"
        decoding="async"
        width={302}
        height={162}
      />
    </figure>
  );
}

/** Unit 6 · Language — Funky Burger communication cartoon (book p. 32 margin). */
export function FunkyBurgerFigure() {
  return (
    <figure className="cv-funky-figure">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/ielts/cambridge-vocab/unit-6/funky-burger.webp?v=2"
        alt="Funky Burger counter: confused staff and customers while a multi-eyed alien in a 'just visiting this planet' shirt tries to order from a menu covered in icons and a question mark"
        loading="lazy"
        decoding="async"
        width={260}
        height={332}
      />
    </figure>
  );
}

/** Unit 2 · 1.1 — infancy → adolescence strip (book-style picture prompt). */
export function GrowthStagesFigure() {
  return (
    <figure className="cv-growth" aria-label="Stages of growing up">
      <div className="cv-growth-frame">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/ielts/cambridge-vocab/unit-2/growth-stages.webp?v=2"
          alt="Four stages of growing up: a crawling baby, a toddler, a school-age child walking, and a teenager"
          loading="lazy"
          decoding="async"
          width={416}
          height={249}
        />
      </div>
      <figcaption className="cv-growth-stages">
        {GROWTH_STAGES.map((stage) => (
          <span key={stage.label} className="cv-growth-stage">
            <span className="cv-growth-label">{stage.label}</span>
            <span className="cv-growth-hint">{stage.hint}</span>
          </span>
        ))}
      </figcaption>
    </figure>
  );
}

const LIFESTYLE_SCENES = [
  { label: "Leisure", hint: "time to unwind" },
  { label: "Work", hint: "late nights" },
  { label: "Adventure", hint: "living fully" },
] as const;

/** Unit 4 · 3.1 — compact photo for the leisure reading. */
export function LeisureArticleFigure() {
  return (
    <figure className="cv-article">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="cv-article-img"
        src="/ielts/cambridge-vocab/unit-4/leisure-hobbies.webp?v=3"
        alt="A girl roller skating, and someone sketching outdoors"
        loading="lazy"
        decoding="async"
        width={682}
        height={396}
      />
    </figure>
  );
}

/** Unit 4 · opener — lifestyle strip (no border frame). */
export function LifestylesFigure() {
  return (
    <figure className="cv-lifestyle" aria-label="Life, work and leisure">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="cv-lifestyle-img"
        src="/ielts/cambridge-vocab/unit-4/lifestyles-strip.webp?v=1"
        alt="Three scenes of lifestyle: fishing by a river, working late at a laptop, and snowboarding in the mountains"
        loading="lazy"
        decoding="async"
        width={842}
        height={187}
      />
      <figcaption className="cv-lifestyle-scenes">
        {LIFESTYLE_SCENES.map((scene) => (
          <span key={scene.label} className="cv-lifestyle-scene">
            <span className="cv-lifestyle-label">{scene.label}</span>
            <span className="cv-lifestyle-hint">{scene.hint}</span>
          </span>
        ))}
      </figcaption>
    </figure>
  );
}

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

/** Unit 23 · Chart type illustrations A–F (book p. 118). */
export function ChartTypesFigure() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const src = "/ielts/cambridge-vocab/unit-23/chart-types.webp?v=2";
  const alt =
    "Illustrations A to F: bar chart, flowchart, pie chart, process diagram, line graph, and table";

  return (
    <figure className="cv-u23-charts-figure">
      <div className="cv-u13-zoom-wrap">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} loading="lazy" decoding="async" width={852} height={578} />
        <button
          type="button"
          className="cv-u13-zoom-btn"
          aria-label="Zoom chart types"
          onClick={() => dialogRef.current?.showModal()}
        >
          <ZoomInIcon />
        </button>
      </div>
      <dialog
        ref={dialogRef}
        className="cv-u13-zoom-dialog"
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current.close();
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") dialogRef.current?.close();
        }}
      >
        <form method="dialog" className="cv-u13-zoom-toolbar">
          <button type="submit" className="cv-u13-zoom-close" aria-label="Close zoom">
            Close
          </button>
        </form>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} />
      </dialog>
    </figure>
  );
}

/** Unit 23 · National recycling rates graph (book p. 119). */
export function RecyclingRatesFigure() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const src = "/ielts/cambridge-vocab/unit-23/recycling-rates.webp?v=1";
  const alt = "National Recycling Rates, 1960 to 2005 — percent recycling and total waste recovery";

  return (
    <figure className="cv-u23-charts-figure">
      <div className="cv-u13-zoom-wrap">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} loading="lazy" decoding="async" width={1410} height={636} />
        <button
          type="button"
          className="cv-u13-zoom-btn"
          aria-label="Zoom recycling rates graph"
          onClick={() => dialogRef.current?.showModal()}
        >
          <ZoomInIcon />
        </button>
      </div>
      <dialog
        ref={dialogRef}
        className="cv-u13-zoom-dialog"
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current.close();
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") dialogRef.current?.close();
        }}
      >
        <form method="dialog" className="cv-u13-zoom-toolbar">
          <button type="submit" className="cv-u13-zoom-close" aria-label="Close zoom">
            Close
          </button>
        </form>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} />
      </dialog>
    </figure>
  );
}

/** Unit 23 · How chewing gum is made (book p. 121). */
export function ChewingGumFigure() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const src = "/ielts/cambridge-vocab/unit-23/chewing-gum.webp?v=2";
  const alt = "Process diagram: how chewing gum is made";

  return (
    <figure className="cv-u23-charts-figure">
      <div className="cv-u13-zoom-wrap">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} loading="lazy" decoding="async" width={1024} height={507} />
        <button
          type="button"
          className="cv-u13-zoom-btn"
          aria-label="Zoom chewing gum diagram"
          onClick={() => dialogRef.current?.showModal()}
        >
          <ZoomInIcon />
        </button>
      </div>
      <dialog
        ref={dialogRef}
        className="cv-u13-zoom-dialog"
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current.close();
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") dialogRef.current?.close();
        }}
      >
        <form method="dialog" className="cv-u13-zoom-toolbar">
          <button type="submit" className="cv-u13-zoom-close" aria-label="Close zoom">
            Close
          </button>
        </form>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} />
      </dialog>
    </figure>
  );
}
