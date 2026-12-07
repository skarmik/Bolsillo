import type { ReactNode, SVGProps } from "react";

export type IconName =
  | "plus"
  | "arrowUpRight"
  | "arrowDownLeft"
  | "arrowRight"
  | "trash"
  | "bell"
  | "bellOff"
  | "download"
  | "wifi"
  | "wifiOff"
  | "pencil"
  | "close"
  | "check"
  | "search"
  | "alert"
  | "receipt"
  | "calendar"
  | "lock"
  | "sparkles"
  | "share"
  | "info"
  | "wallet"
  | "utensils"
  | "bus"
  | "printer"
  | "book"
  | "bolt"
  | "ticket"
  | "heart"
  | "dots"
  | "graduation"
  | "briefcase"
  | "tag"
  | "gift"
  | "pie"
  | "coin";

const shapes: Record<IconName, ReactNode> = {
  plus: <path d="M12 5v14M5 12h14" />,
  arrowUpRight: <path d="M7 17 17 7M8 7h9v9" />,
  arrowDownLeft: <path d="M17 7 7 17M16 17H7V8" />,
  arrowRight: <path d="M5 12h14M13 6l6 6-6 6" />,
  trash: (
    <>
      <path d="M4 7h16M9 7V4.8c0-.4.4-.8.8-.8h4.4c.4 0 .8.4.8.8V7" />
      <path d="m6.5 7 .8 12a2 2 0 0 0 2 1.9h5.4a2 2 0 0 0 2-1.9l.8-12" />
      <path d="M10 11v5.5M14 11v5.5" />
    </>
  ),
  bell: (
    <>
      <path d="M18 8a6 6 0 0 0-12 0c0 6.5-2.5 7.5-2.5 9h17C20.5 15.5 18 14.5 18 8" />
      <path d="M10.2 21a2 2 0 0 0 3.6 0" />
    </>
  ),
  bellOff: (
    <>
      <path d="M8.7 3.6A6 6 0 0 1 18 8c0 2.6.4 4.3 1 5.5M6 8.3C6.1 12.9 3.5 15.5 3.5 17h12" />
      <path d="M10.2 21a2 2 0 0 0 3.6 0M3 3l18 18" />
    </>
  ),
  download: (
    <>
      <path d="M12 3v12M7 10l5 5 5-5" />
      <path d="M5 21h14" />
    </>
  ),
  wifi: (
    <>
      <path d="M2.5 8.8a15 15 0 0 1 19 0M5.5 12.4a10.5 10.5 0 0 1 13 0M8.6 16.1a6 6 0 0 1 6.8 0" />
      <path d="M12 20h.01" strokeWidth="2.6" />
    </>
  ),
  wifiOff: (
    <>
      <path d="M8.6 16.1a6 6 0 0 1 6.8 0M5.5 12.4a10.5 10.5 0 0 1 4.1-2.1M14.6 10.5a10.5 10.5 0 0 1 3.9 1.9M2.5 8.8a15 15 0 0 1 4.4-2.8M17.5 7.2a15 15 0 0 1 4 1.6" />
      <path d="M12 20h.01M3 3l18 18" strokeWidth="2" />
    </>
  ),
  pencil: (
    <>
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
    </>
  ),
  close: <path d="M18 6 6 18M6 6l12 12" />,
  check: <path d="m20 6-11 11-5-5" />,
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m21 21-4.3-4.3" />
    </>
  ),
  alert: (
    <>
      <path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
      <path d="M12 9v4M12 17h.01" />
    </>
  ),
  receipt: (
    <>
      <path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2V3Z" />
      <path d="M9 8h6M9 12h6M9 16h3" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18" />
    </>
  ),
  lock: (
    <>
      <rect x="3.5" y="10.5" width="17" height="10.5" rx="2.5" />
      <path d="M7.5 10.5V7a4.5 4.5 0 0 1 9 0v3.5M12 15v2.5" />
    </>
  ),
  sparkles: (
    <>
      <path d="m12 3 1.7 4.8L18.5 9.5l-4.8 1.7L12 16l-1.7-4.8L5.5 9.5l4.8-1.7L12 3Z" />
      <path d="M19 15.5 19.8 18l2.2.8-2.2.7L19 22l-.8-2.5-2.2-.7 2.2-.8.8-2.5Z" />
    </>
  ),
  share: (
    <>
      <path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7" />
      <path d="M16 6l-4-4-4 4M12 2v13" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 16v-4M12 8h.01" />
    </>
  ),
  wallet: (
    <>
      <path d="M20 8H5a2 2 0 0 1 0-4h13v4" />
      <path d="M3 6v12a2 2 0 0 0 2 2h15V8" />
      <path d="M16 12h5v4h-5a2 2 0 0 1 0-4Z" />
    </>
  ),
  utensils: (
    <>
      <path d="M7 3v7M5 3v4a2 2 0 0 0 4 0V3M7 10v11" />
      <path d="M16 3c-1.5 2.5-1.5 6 0 8v10" />
    </>
  ),
  bus: (
    <>
      <rect x="3.5" y="3.5" width="17" height="14" rx="3" />
      <path d="M3.5 10h17M7 17.5v2M17 17.5v2M7 7h.01M17 7h.01" />
      <path d="M7.5 13.5h.01M16.5 13.5h.01" strokeWidth="2.5" />
    </>
  ),
  printer: (
    <>
      <path d="M7 8V3h10v5M7 17H4.5A1.5 1.5 0 0 1 3 15.5v-5A1.5 1.5 0 0 1 4.5 9h15a1.5 1.5 0 0 1 1.5 1.5v5a1.5 1.5 0 0 1-1.5 1.5H17" />
      <rect x="7" y="14" width="10" height="7" rx="1" />
      <path d="M17 12h.01" strokeWidth="2.5" />
    </>
  ),
  book: (
    <>
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" />
      <path d="M9 7h7" />
    </>
  ),
  bolt: <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z" />,
  ticket: (
    <>
      <path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4V8Z" />
      <path d="M13 6v2M13 11v2M13 16v2" />
    </>
  ),
  heart: (
    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 22l7.8-8.6 1-1a5.5 5.5 0 0 0 0-7.8Z" />
  ),
  dots: (
    <>
      <circle cx="5" cy="12" r="1" fill="currentColor" />
      <circle cx="12" cy="12" r="1" fill="currentColor" />
      <circle cx="19" cy="12" r="1" fill="currentColor" />
    </>
  ),
  graduation: (
    <>
      <path d="M22 10 12 5 2 10l10 5 10-5Z" />
      <path d="M6 12v5c0 1.6 2.7 3 6 3s6-1.4 6-3v-5M22 10v6" />
    </>
  ),
  briefcase: (
    <>
      <rect x="2.5" y="7" width="19" height="13.5" rx="2.5" />
      <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2M2.5 12.5h19" />
    </>
  ),
  tag: (
    <>
      <path d="M20.6 13.4 12 22 2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8Z" />
      <circle cx="7" cy="7" r="1.2" fill="currentColor" />
    </>
  ),
  gift: (
    <>
      <path d="M20 12v9H4v-9M2.5 8h19v4h-19zM12 8v13" />
      <path d="M12 8c-2.2 0-4-1-4-3a2 2 0 0 1 4 0 2 2 0 0 1 4 0c0 2-1.8 3-4 3Z" />
    </>
  ),
  pie: (
    <>
      <path d="M21 12A9 9 0 1 1 12 3v9h9Z" />
      <path d="M16 3.9A9 9 0 0 1 20.1 8H16V3.9Z" />
    </>
  ),
  coin: (
    <>
      <circle cx="12" cy="12" r="8.2" />
      <path d="M8.5 12h7" />
    </>
  ),
};

type IconProps = SVGProps<SVGSVGElement> & {
  name: IconName;
  size?: number;
};

export function Icon({ name, size = 20, strokeWidth = 1.7, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {shapes[name]}
    </svg>
  );
}

export function BrandMark({ size = 26 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      role="img"
      aria-label="Bolsillo"
      className="brand-mark"
      fill="none"
    >
      <rect
        x="4"
        y="8"
        width="24"
        height="17"
        rx="4.5"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path d="M4 13.25h24" stroke="currentColor" strokeWidth="2" />
      <rect x="21" y="17.75" width="3.25" height="2.25" rx="1.125" fill="currentColor" />
    </svg>
  );
}
