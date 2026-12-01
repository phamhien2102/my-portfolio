"use client";

import { useState, type SVGProps } from "react";

import { cn } from "@/lib/cn";

import type { OfficialSkill } from "./types";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

/** Cute learner in lavender hoodie with laptop & pen, inspired by the left character in the sketchnote. */
export function LearnerDeskIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 124 128"
      fill="none"
      className={cn("of-learner-anim", className)}
      aria-hidden="true"
    >
      {/* Twinkling sparkle above */}
      <path
        className="of-learner-star"
        d="M22 14c1.1 4.8 2.5 6.2 7.3 7.3-4.8 1.1-6.2 2.5-7.3 7.3-1.1-4.8-2.5-6.2-7.3-7.3 4.8-1.1 6.2-2.5 7.3-7.3Z"
        fill="#fef08a"
        stroke="#1b2333"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      {/* Desk line */}
      <path d="M8 116h108" stroke="#1b2333" strokeWidth="2.8" strokeLinecap="round" />
      {/* Hoodie shoulders */}
      <path
        d="M20 115c2-21 14-33 34-33s31 11 33 33H20Z"
        fill="#d8b4fe"
        stroke="#1b2333"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Hoodie collar */}
      <path
        d="M39 83c4 6 24 6 29 0"
        fill="#c084fc"
        stroke="#1b2333"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      {/* Neck */}
      <path d="M49 75v9h10v-9" fill="#fde6d2" stroke="#1b2333" strokeWidth="2.3" />
      {/* Subtle nodding head group */}
      <g className="of-learner-head">
        <circle cx="54" cy="54" r="20" fill="#fde6d2" stroke="#1b2333" strokeWidth="2.6" />
        {/* Ear */}
        <path
          d="M34 54c-3.5 0-5.5 2.5-5.5 5.5S31 65 34.5 64"
          fill="#fde6d2"
          stroke="#1b2333"
          strokeWidth="2.3"
          strokeLinecap="round"
        />
        {/* Fluffy dark hair */}
        <path
          d="M34 51c-2-13 8-24 22-23 11 0 20 7 19 19-4-4-10-6-18-5-9 1-17 4-23 9Z"
          fill="#1e293b"
          stroke="#1b2333"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Blinking eyes */}
        <g className="of-learner-eyes">
          <circle cx="49" cy="53" r="1.9" fill="#1b2333" />
          <circle cx="62" cy="53" r="1.9" fill="#1b2333" />
        </g>
        {/* Brows & smile */}
        <path
          d="M46 47.5c2-1.5 4.5-1.5 6 0M59.5 47.5c2-1.5 4.5-1.5 6 0M52 61.5c2.5 2.2 6.5 2 8.5-.5"
          stroke="#1b2333"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      </g>
      {/* Stylus pen in hand */}
      <g className="of-learner-pen">
        <path d="m61 68 9 10" stroke="#ffffff" strokeWidth="4.2" strokeLinecap="round" />
        <path d="m61 68 9 10" stroke="#1b2333" strokeWidth="2.2" strokeLinecap="round" />
      </g>
      {/* Laptop back cover */}
      <rect
        x="43"
        y="86"
        width="54"
        height="30"
        rx="4.5"
        fill="#cbd5e1"
        stroke="#1b2333"
        strokeWidth="2.6"
      />
      <text
        x="70"
        y="105"
        textAnchor="middle"
        fill="#ffffff"
        fontSize="12"
        fontWeight="800"
        fontFamily="var(--font-jbm), monospace"
      >
        &lt;/&gt;
      </text>
      {/* Rising coffee steam wisps */}
      <path
        className="of-coffee-steam is-s1"
        d="M19 94c-1.5-3 1.5-5.5 0-8.5"
        stroke="#94a3b8"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        className="of-coffee-steam is-s2"
        d="M24.5 93c-1.5-3 1.5-5.5 0-8.5"
        stroke="#94a3b8"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      {/* Coffee mug */}
      <rect
        x="14"
        y="99"
        width="15"
        height="17"
        rx="2.5"
        fill="#ffffff"
        stroke="#1b2333"
        strokeWidth="2.4"
      />
      <path
        d="M29 103c4 0 5.5 2 5.5 4.5S33 112 29 112"
        stroke="#1b2333"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

const BOT_SLOGANS = [
  { top: "Small Drills Daily", bottom: "Big Bands Next", tone: "yellow" },
  { top: "One Part a Day", bottom: "Closer to 9.0!", tone: "sky" },
  { top: "Highlight Smart", bottom: "Sync Your Notes!", tone: "mint" },
  { top: "Steady Practice", bottom: "Zero Exam Stress!", tone: "lavender" },
] as const;

/** Cute animated smiling AI / IELTS 9.0 study companion inspired by the sketchnote mascot. */
export function StudyBotIllustration({
  className,
  cheering = false,
  onAnimationEnd,
}: {
  className?: string;
  cheering?: boolean;
  onAnimationEnd?: (animationName: string) => void;
}) {
  return (
    <svg
      viewBox="-4 -6 128 134"
      fill="none"
      className={cn("of-bot-anim", cheering && "is-cheering", className)}
      aria-hidden="true"
      onAnimationEnd={(e) => onAnimationEnd?.(e.animationName)}
    >
      {/* Synchronized breathing ground shadow */}
      <ellipse className="of-bot-shadow" cx="58" cy="114" rx="31" ry="6" fill="#e2e8f0" />

      {/* Staggered sunny yellow idea rays */}
      <g className="of-bot-rays">
        <path
          className="of-bot-ray is-r1"
          d="M84 16 90 6"
          stroke="#eab308"
          strokeWidth="3.4"
          strokeLinecap="round"
        />
        <path
          className="of-bot-ray is-r2"
          d="M97 22l10-6"
          stroke="#eab308"
          strokeWidth="3.4"
          strokeLinecap="round"
        />
        <path
          className="of-bot-ray is-r3"
          d="M103 34l11-2"
          stroke="#eab308"
          strokeWidth="3.4"
          strokeLinecap="round"
        />
      </g>

      {/* Floating robot assembly */}
      <g className="of-bot-float">
        {/* Left arm (gentle balance swing) */}
        <path
          className="of-bot-arm-l"
          d="M34 87c-7 3-10 9-9 15"
          stroke="#1b2333"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        {/* Right arm (friendly periodic wave!) */}
        <path
          className="of-bot-arm-r"
          d="M82 87c7 3 10 9 9 15"
          stroke="#1b2333"
          strokeWidth="2.8"
          strokeLinecap="round"
        />

        {/* Torso */}
        <path
          d="M35 84c0-9 8-15 23-15s23 6 23 15v21c0 3-2.5 5-6 5H41c-3.5 0-6-2-6-5V84Z"
          fill="#e0f2fe"
          stroke="#1b2333"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Belly 9.0 badge */}
        <text
          className="of-bot-score"
          x="58"
          y="102"
          textAnchor="middle"
          fill="#1b2333"
          fontSize="13.5"
          fontWeight="800"
          fontFamily="var(--font-sketch), sans-serif"
        >
          9.0
        </text>

        {/* Articulated tilting head group */}
        <g className="of-bot-head">
          {/* Springy antenna */}
          <g className="of-bot-antenna">
            <path d="M58 29v-9" stroke="#1b2333" strokeWidth="2.8" strokeLinecap="round" />
            <circle
              className="of-bot-bulb"
              cx="58"
              cy="16"
              r="5.5"
              fill="#bae6fd"
              stroke="#1b2333"
              strokeWidth="2.6"
            />
          </g>

          {/* Ear headphone cups */}
          <rect
            x="14"
            y="46"
            width="10"
            height="21"
            rx="5"
            fill="#bfdbfe"
            stroke="#1b2333"
            strokeWidth="2.6"
          />
          <rect
            x="92"
            y="46"
            width="10"
            height="21"
            rx="5"
            fill="#bfdbfe"
            stroke="#1b2333"
            strokeWidth="2.6"
          />

          {/* Head shell */}
          <rect
            x="22"
            y="29"
            width="72"
            height="52"
            rx="22"
            fill="#ffffff"
            stroke="#1b2333"
            strokeWidth="2.8"
          />
          {/* Soft inner sky highlight */}
          <path
            d="M28 52c0-11 8-18 20-18h24c12 0 18 7 18 18"
            stroke="#dbeafe"
            strokeWidth="4"
            strokeLinecap="round"
          />
          {/* Screen visor */}
          <rect
            x="32"
            y="39"
            width="52"
            height="32"
            rx="12"
            fill="#1e293b"
            stroke="#1b2333"
            strokeWidth="2.4"
          />

          {/* Animated visor face (blinking eyes, rosy cheeks, happy smile) */}
          <g className="of-bot-face">
            <g className="of-bot-eyes">
              <path
                d="M43 53c1.6-3.5 5.4-3.5 7 0M66 53c1.6-3.5 5.4-3.5 7 0"
                stroke="#ffffff"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
            </g>
            <path
              className="of-bot-smile"
              d="M53 60c2.2 3 7.8 3 10 0"
              stroke="#fde047"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            <circle
              className="of-bot-cheek"
              cx="40"
              cy="59"
              r="2.7"
              fill="#fda4af"
              opacity="0.85"
            />
            <circle
              className="of-bot-cheek"
              cx="76"
              cy="59"
              r="2.7"
              fill="#fda4af"
              opacity="0.85"
            />
          </g>
        </g>
      </g>
    </svg>
  );
}

/** Interactive 9.0 StudyBot paired with an animated sketchnote slogan speech bubble (click to cycle). */
export function StudyBotMascot({
  variant = "hero",
  className,
}: {
  variant?: "hero" | "compact";
  className?: string;
}) {
  const [index, setIndex] = useState(0);
  const [cheering, setCheering] = useState(false);
  const slogan = BOT_SLOGANS[index];

  const handleCycle = () => {
    setIndex((prev) => (prev + 1) % BOT_SLOGANS.length);
    setCheering(false);
    requestAnimationFrame(() => setCheering(true));
  };

  return (
    <button
      type="button"
      className={cn("of-bot-stage", `is-${variant}`, className)}
      title="Click StudyBot to cycle slogan"
      aria-label={`${slogan.top} · ${slogan.bottom}. Click to cycle study slogan.`}
      onClick={handleCycle}
    >
      <span key={index} className={cn("of-bot-bubble", `tone-${slogan.tone}`)}>
        <span className="of-bot-bubble-top">{slogan.top}</span>
        <span className="of-bot-bubble-bottom">{slogan.bottom}</span>
      </span>

      <StudyBotIllustration
        className={variant === "hero" ? "of-bot-svg" : "of-exam-mini-bot"}
        cheering={cheering}
        onAnimationEnd={(name) => {
          if (name === "ofBotCheerHop") setCheering(false);
        }}
      />
    </button>
  );
}

/** Step 1 icon: Hand-drawn checklist sheet with folded dog-ear corner. */
export function ChecklistSheetIcon({ size = 54, className, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 56 56"
      fill="none"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {/* Offset pastel shadow */}
      <path d="M15 11h24l8 8v28a3 3 0 0 1-3 3H15a3 3 0 0 1-3-3V14a3 3 0 0 1 3-3Z" fill="#fde68a" />
      {/* Main paper */}
      <path
        d="M12 8h24l9 9v29a2.5 2.5 0 0 1-2.5 2.5h-30A2.5 2.5 0 0 1 10 46V10.5A2.5 2.5 0 0 1 12.5 8Z"
        fill="#ffffff"
        stroke="#1b2333"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Folded corner */}
      <path
        d="M36 8v9h9"
        fill="#fef08a"
        stroke="#1b2333"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Checkboxes + lines */}
      <rect
        x="15.5"
        y="18"
        width="6"
        height="6"
        rx="1.3"
        fill="#dcfce7"
        stroke="#1b2333"
        strokeWidth="1.9"
      />
      <path
        d="m17 21 1.5 1.6 3-3.2"
        stroke="#15803d"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M25.5 21h13" stroke="#1b2333" strokeWidth="2.2" strokeLinecap="round" />

      <rect
        x="15.5"
        y="28"
        width="6"
        height="6"
        rx="1.3"
        fill="#dcfce7"
        stroke="#1b2333"
        strokeWidth="1.9"
      />
      <path
        d="m17 31 1.5 1.6 3-3.2"
        stroke="#15803d"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M25.5 31h14" stroke="#1b2333" strokeWidth="2.2" strokeLinecap="round" />

      <rect
        x="15.5"
        y="38"
        width="6"
        height="6"
        rx="1.3"
        fill="#dcfce7"
        stroke="#1b2333"
        strokeWidth="1.9"
      />
      <path
        d="m17 41 1.5 1.6 3-3.2"
        stroke="#15803d"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M25.5 41h10" stroke="#1b2333" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

/** Step 2 icon: Hand-drawn open laptop with sky-blue exam screen. */
export function ExamLaptopIcon({ size = 54, className, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 56 56"
      fill="none"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {/* Screen frame */}
      <path
        d="M12 13.5c0-1.7 1.3-3 3-3h26c1.7 0 3 1.3 3 3V37H12V13.5Z"
        fill="#ffffff"
        stroke="#1b2333"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Sky pastel inner screen */}
      <rect
        x="15.5"
        y="14.5"
        width="25"
        height="19"
        rx="2"
        fill="#bfdbfe"
        stroke="#1b2333"
        strokeWidth="1.8"
      />
      {/* Split-screen exam bars inside laptop */}
      <path
        d="M20 20h6M20 24h5M20 28h6M28.5 18.5v11M32 21h5M32 26h4.5"
        stroke="#1b2333"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Base */}
      <path
        d="M7.5 37h41l2.5 5.2a2 2 0 0 1-1.8 2.8H6.8A2 2 0 0 1 5 42.2L7.5 37Z"
        fill="#dbeafe"
        stroke="#1b2333"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d="M24 40.8h8" stroke="#1b2333" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/** Step 3 icon: Hand-drawn mint cycle arrows (Sync & Review). */
export function SyncLoopIcon({ size = 54, className, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 56 56"
      fill="none"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {/* Top mint arrow */}
      <path
        d="M14 25c2.2-9 10.2-15 19.5-13.5 3.6.6 6.8 2.2 9.3 4.6L46 13v12H34l3.7-3.4c-1.8-1.6-4.2-2.7-6.9-3-5.7-.7-11 2.8-12.8 8.2L14 25Z"
        fill="#bbf7d0"
        stroke="#1b2333"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Bottom mint arrow */}
      <path
        d="M42 31c-2.2 9-10.2 15-19.5 13.5-3.6-.6-6.8-2.2-9.3-4.6L10 43V31h12l-3.7 3.4c1.8 1.6 4.2 2.7 6.9 3 5.7.7 11-2.8 12.8-8.2L42 31Z"
        fill="#86efac"
        stroke="#1b2333"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Hand-drawn 4-point sparkle star from the sketchnote margins. */
export function SketchSparkleIcon({
  size = 24,
  fill = "#fef08a",
  className,
}: {
  size?: number;
  fill?: string;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M14 2.5c1.4 6.2 3.3 8.1 9.5 9.5-6.2 1.4-8.1 3.3-9.5 9.5-1.4-6.2-3.3-8.1-9.5-9.5 6.2-1.4 8.1-3.3 9.5-9.5Z"
        fill={fill}
        stroke="#1b2333"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Hand-drawn horizontal arrow between workflow cards. */
export function SketchArrowRight({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 38 24"
      width="34"
      height="22"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M3 12.5c9-1.2 19-1.2 29-.3M24.5 5.5c3.5 2.6 6.5 4.8 9.5 6.7-3.2 2-6.3 4.3-9.2 6.8"
        stroke="#1b2333"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Green hand-drawn checkbox icon from the bottom strip of the reference picture. */
export function SketchCheckBoxIcon({ size = 22, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="2.5"
        y="3.5"
        width="17"
        height="17"
        rx="4"
        fill="#dcfce7"
        stroke="#15803d"
        strokeWidth="2.3"
      />
      <path
        d="m6.5 11.8 3.8 4 10.2-10.6"
        stroke="#15803d"
        strokeWidth="2.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Listening skill icon: Hand-drawn headphones with sky-blue ear cushions. */
export function ListeningSkillIcon({ size = 20, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4.5 13v-1a7.5 7.5 0 0 1 15 0v1"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <rect
        x="3"
        y="12"
        width="4.8"
        height="7.5"
        rx="2.2"
        fill="#bae6fd"
        stroke="currentColor"
        strokeWidth="2"
      />
      <rect
        x="16.2"
        y="12"
        width="4.8"
        height="7.5"
        rx="2.2"
        fill="#bae6fd"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}

/** Reading skill icon: Hand-drawn open book with sunny yellow page accent. */
export function ReadingSkillIcon({ size = 20, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 6.2C9.8 4.8 6.4 4.5 3.5 5.2v13c2.9-.7 6.3-.4 8.5 1 2.2-1.4 5.6-1.7 8.5-1v-13c-2.9-.7-6.3-.4-8.5 1Z"
        fill="#fef08a"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M12 6.5v12.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M6.2 9.2h3.3M6.2 12.2h3.3M14.5 9.2h3.3M14.5 12.2h3.3"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Writing skill icon: Hand-drawn pencil & ruled sheet with lavender accent. */
export function WritingSkillIcon({ size = 20, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="3.5"
        y="3.5"
        width="13"
        height="16.5"
        rx="2.2"
        fill="#f3e8ff"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M6.8 8h5.5M6.8 11.5h4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="m13.2 16.8 5.6-5.6a1.8 1.8 0 0 1 2.5 2.5L15.7 19.3l-3.3.8.8-3.3Z"
        fill="#fde047"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Speaking skill icon: Hand-drawn studio microphone with mint accent. */
export function SpeakingSkillIcon({ size = 20, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="8.5"
        y="3"
        width="7"
        height="11"
        rx="3.5"
        fill="#bbf7d0"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SkillSketchIcon({
  skill,
  size = 18,
  className,
}: {
  skill: OfficialSkill;
  size?: number;
  className?: string;
}) {
  switch (skill) {
    case "listening":
      return <ListeningSkillIcon size={size} className={className} />;
    case "reading":
      return <ReadingSkillIcon size={size} className={className} />;
    case "writing":
      return <WritingSkillIcon size={size} className={className} />;
    case "speaking":
      return <SpeakingSkillIcon size={size} className={className} />;
  }
}

/** Book collection icon tinted per practice book. */
export function BookVolumeIcon({
  fill = "#fef08a",
  size = 22,
  className,
}: {
  fill?: string;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M5 4.5A2.5 2.5 0 0 1 7.5 2H19v16.5H7.5A2.5 2.5 0 0 0 5 21V4.5Z"
        fill={fill}
        stroke="#1b2333"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <path
        d="M5 19.5A2.5 2.5 0 0 1 7.5 17H19v4.5H7.5A2.5 2.5 0 0 1 5 19.5Z"
        fill="#ffffff"
        stroke="#1b2333"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M9 7h6.5M9 10.5h4.5" stroke="#1b2333" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  );
}

/** Topbar History clock-rewind icon. */
export function HistoryClockIcon({ size = 16, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12.5" cy="12.5" r="8.5" fill="#fef08a" stroke="currentColor" strokeWidth="2.1" />
      <path
        d="M12.5 8v4.8l3.2 2"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Topbar Flashcards stacked cards icon. */
export function FlashcardsStackIcon({ size = 16, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="6.5"
        y="3.5"
        width="13.5"
        height="14.5"
        rx="2.4"
        fill="#e9d5ff"
        stroke="currentColor"
        strokeWidth="2"
      />
      <rect
        x="3.5"
        y="6.5"
        width="13.5"
        height="14.5"
        rx="2.4"
        fill="#ffffff"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M7 11.5h6.5M7 15h4.5"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Topbar Course Reader icon. */
export function CourseBookIcon({ size = 16, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M3.5 6.5 12 3l8.5 3.5L12 10 3.5 6.5Z"
        fill="#bae6fd"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M6.5 8.2v6.3c0 1.8 2.5 3.3 5.5 3.3s5.5-1.5 5.5-3.3V8.2"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Timer stopwatch icon for Timed / Untimed toggle. */
export function TimerSketchIcon({ size = 16, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M9.5 2.5h5M12 2.5v2.5"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <circle cx="12" cy="13.5" r="8" fill="#fef08a" stroke="currentColor" strokeWidth="2.1" />
      <path d="M12 9.5v4.2l2.8 1.8" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
    </svg>
  );
}
