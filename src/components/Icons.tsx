import type { ReactNode, SVGProps } from "react";

export type IconName =
  | "github"
  | "copy"
  | "check"
  | "menu"
  | "close"
  | "play"
  | "pause"
  | "spark"
  | "frame"
  | "mute"
  | "cut";

const PATHS: Record<IconName, ReactNode> = {
  github: (
    <path
      fill="currentColor"
      d="M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.2.8-.6v-2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.4 1 .1-.8.4-1.3.8-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6a11.5 11.5 0 0 0 7.9-10.9C23.5 5.7 18.3.5 12 .5Z"
    />
  ),
  copy: (
    <g
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="9" y="9" width="11" height="11" rx="2.5" />
      <path d="M5 15V6.5A2.5 2.5 0 0 1 7.5 4H15" />
    </g>
  ),
  check: (
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M4.5 12.5l5 5 10-11"
    />
  ),
  menu: (
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      d="M4 7h16M4 12h16M4 17h10"
    />
  ),
  close: (
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      d="M6 6l12 12M18 6L6 18"
    />
  ),
  play: <path fill="currentColor" d="M8 5.5v13l11-6.5-11-6.5Z" />,
  pause: <path fill="currentColor" d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z" />,
  frame: (
    <g
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3.5" y="4" width="17" height="16" rx="2.5" />
      <path d="M8 4v16M16 4v16M3.5 12h17" opacity="0.7" />
    </g>
  ),
  mute: (
    <g
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" />
      <path d="M16.5 9.5l4 5m0-5l-4 5" />
    </g>
  ),
  cut: (
    <g
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="6" cy="7" r="2.8" />
      <circle cx="6" cy="17" r="2.8" />
      <path d="M8.4 8.4L19 18M8.4 15.6L19 6" />
    </g>
  ),
  spark: (
    <path
      fill="currentColor"
      d="M12 2l1.9 6.1L20 10l-6.1 1.9L12 18l-1.9-6.1L4 10l6.1-1.9L12 2Zm7 11l.9 2.6 2.6.9-2.6.9L19 20l-.9-2.6-2.6-.9 2.6-.9L19 13Z"
    />
  ),
};

interface IconProps extends SVGProps<SVGSVGElement> {
  name: IconName;
  size?: number;
}

export function Icon({ name, size = 18, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {PATHS[name]}
    </svg>
  );
}

export function BrandMark({ size = 30 }: { size?: number }) {
  return (
    <svg viewBox="0 0 256 256" width={size} height={size} aria-hidden="true" focusable="false">
      <rect width="256" height="256" rx="56" fill="#07111c" />
      <path
        fill="#fff"
        fillRule="evenodd"
        d="M117 52H52A18 18 0 0 0 34 70V186A18 18 0 0 0 52 204H117V188H52A2 2 0 0 1 50 186V70A2 2 0 0 1 52 68H117ZM139 52H204A18 18 0 0 1 222 70V186A18 18 0 0 1 204 204H139V147.05A22 22 0 0 0 139 108.95ZM123 45A5 5 0 0 1 133 45V106.58A22 22 0 0 0 123 106.58ZM123 149.42A22 22 0 0 0 133 149.42V211A5 5 0 0 1 123 211Z"
      />
      <circle fill="#2CE683" cx="128" cy="128" r="14" />
    </svg>
  );
}
