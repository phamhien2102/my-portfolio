import type { ReactNode, SVGProps } from "react";

import { cn } from "@/lib/cn";

import type { HubLogoId } from "./data";

export type { HubLogoId };

type LogoProps = SVGProps<SVGSVGElement> & { size?: number };

const INK = "#1b2333";

function Stamp({ size = 88, className, children, ...rest }: LogoProps & { children: ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 88 88"
      fill="none"
      className={cn("ih-logo-svg", className)}
      aria-hidden="true"
      {...rest}
    >
      {children}
    </svg>
  );
}

/** Practice Lab — headphones + mic. */
export function PracticeLabLogo({ size, className, ...rest }: LogoProps) {
  return (
    <Stamp size={size} className={className} {...rest}>
      <rect
        x="6"
        y="6"
        width="76"
        height="76"
        rx="20"
        fill="#bbf7d0"
        stroke={INK}
        strokeWidth="2.6"
      />
      <path
        d="M28 42v8c0 8 6.5 14 14 14h4c7.5 0 14-6 14-14v-8"
        stroke={INK}
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M28 42c0-11 7-20 16-20s16 9 16 20"
        stroke={INK}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <rect
        x="22"
        y="38"
        width="10"
        height="16"
        rx="4"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="2.2"
      />
      <rect
        x="56"
        y="38"
        width="10"
        height="16"
        rx="4"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="2.2"
      />
      <path d="M44 58v6M40 68h8" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="68" cy="24" r="3.2" fill="#fef08a" stroke={INK} strokeWidth="1.8" />
    </Stamp>
  );
}

/** Official Tests — exam paper + check. */
export function OfficialTestsLogo({ size, className, ...rest }: LogoProps) {
  return (
    <Stamp size={size} className={className} {...rest}>
      <rect
        x="6"
        y="6"
        width="76"
        height="76"
        rx="20"
        fill="#fef08a"
        stroke={INK}
        strokeWidth="2.6"
      />
      <rect
        x="24"
        y="20"
        width="40"
        height="50"
        rx="6"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="2.4"
      />
      <path d="M32 32h24M32 40h18M32 48h22" stroke={INK} strokeWidth="2.1" strokeLinecap="round" />
      <circle cx="58" cy="58" r="12" fill="#bbf7d0" stroke={INK} strokeWidth="2.3" />
      <path
        d="M52 58.5l4 4 8-9"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Stamp>
  );
}

/** Study Course — open book + spark. */
export function StudyCourseLogo({ size, className, ...rest }: LogoProps) {
  return (
    <Stamp size={size} className={className} {...rest}>
      <rect
        x="6"
        y="6"
        width="76"
        height="76"
        rx="20"
        fill="#bae6fd"
        stroke={INK}
        strokeWidth="2.6"
      />
      <path
        d="M20 28c8 0 16 3 24 8 8-5 16-8 24-8v36c-8 0-16 3-24 8-8-5-16-8-24-8V28Z"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d="M44 36v36" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <path
        d="M68 18c1 3.5 2 4.5 5.5 5.5-3.5 1-4.5 2-5.5 5.5-1-3.5-2-4.5-5.5-5.5 3.5-1 4.5-2 5.5-5.5Z"
        fill="#fef08a"
        stroke={INK}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </Stamp>
  );
}

function DestinationMonogram({
  label,
  fill,
  size,
  className,
  ...rest
}: LogoProps & { label: string; fill: string }) {
  return (
    <Stamp size={size} className={className} {...rest}>
      <rect x="6" y="6" width="76" height="76" rx="20" fill={fill} stroke={INK} strokeWidth="2.6" />
      <rect
        x="18"
        y="22"
        width="52"
        height="44"
        rx="12"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="2.4"
      />
      <text
        x="44"
        y="51"
        textAnchor="middle"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
        fontSize="22"
        fontWeight="800"
        fill={INK}
        letterSpacing="-0.04em"
      >
        {label}
      </text>
      <circle cx="70" cy="20" r="3" fill="#fef08a" stroke={INK} strokeWidth="1.6" />
    </Stamp>
  );
}

/** Destination C1 & C2 — C1 monogram. */
export function DestinationC1Logo(props: LogoProps) {
  return <DestinationMonogram label="C1" fill="#bae6fd" {...props} />;
}

/** Destination B2 — B2 monogram. */
export function DestinationB2Logo(props: LogoProps) {
  return <DestinationMonogram label="B2" fill="#bbf7d0" {...props} />;
}

/** Destination B1 — B1 monogram. */
export function DestinationB1Logo(props: LogoProps) {
  return <DestinationMonogram label="B1" fill="#e9d5ff" {...props} />;
}

/** Cambridge Vocabulary — word-card stamp. */
export function CambridgeVocabLogo({ size, className, ...rest }: LogoProps) {
  return (
    <Stamp size={size} className={className} {...rest}>
      <rect
        x="6"
        y="6"
        width="76"
        height="76"
        rx="20"
        fill="#fef08a"
        stroke={INK}
        strokeWidth="2.6"
      />
      <rect
        x="22"
        y="18"
        width="36"
        height="48"
        rx="6"
        fill="#e9d5ff"
        stroke={INK}
        strokeWidth="2.2"
        transform="rotate(-8 40 42)"
      />
      <rect
        x="26"
        y="22"
        width="36"
        height="48"
        rx="6"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="2.4"
      />
      <text
        x="44"
        y="48"
        textAnchor="middle"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
        fontSize="16"
        fontWeight="800"
        fill={INK}
        letterSpacing="-0.03em"
      >
        CV
      </text>
      <path d="M34 56h20" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <path d="M36 62h16" stroke={INK} strokeWidth="2" strokeLinecap="round" />
    </Stamp>
  );
}

const HUB_LOGOS: Record<HubLogoId, (props: LogoProps) => ReactNode> = {
  practice: PracticeLabLogo,
  official: OfficialTestsLogo,
  study: StudyCourseLogo,
  "destination-c1": DestinationC1Logo,
  "destination-b2": DestinationB2Logo,
  "destination-b1": DestinationB1Logo,
  "cambridge-vocab": CambridgeVocabLogo,
};

/** Resolve a hub entry logo by id. */
export function HubRoomLogo({ id, ...props }: LogoProps & { id: HubLogoId }) {
  const Logo = HUB_LOGOS[id];
  return <Logo {...props} />;
}
