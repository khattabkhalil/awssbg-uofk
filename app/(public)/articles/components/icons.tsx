import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = "h-4 w-4 shrink-0 text-[#AD5CFF]";

export function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M3 8h9" />
      <path d="M8.5 4.5 12 8l-3.5 3.5" />
    </svg>
  );
}


export function CalendarIcon({ className = "", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`${base} ${className}`}
      aria-hidden="true"
      {...props}
    >
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  );
}

export function Arrow({ className = "", ...props }: IconProps) {
  return (
    <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 55.214380536902326 20.01525500925476" width="55.214380536902326" height="20.01525500925476"><metadata></metadata><defs><style>
      </style></defs><g stroke-linecap="round"><g transform="translate(10 10) rotate(0 17.607190268451163 0.007627504627379267)"><path d="M0 0 C5.87 0, 29.35 0.01, 35.21 0.02 M0 0 C5.87 0, 29.35 0.01, 35.21 0.02" stroke="#1e1e1e" stroke-width="4" fill="none"></path></g><g transform="translate(10 10) rotate(0 17.607190268451163 0.007627504627379267)"><path d="M19.24 7.43 C24.23 5.12, 29.21 2.8, 35.21 0.02 M19.24 7.43 C23.03 5.67, 26.81 3.92, 35.21 0.02" stroke="#1e1e1e" stroke-width="4" fill="none"></path></g><g transform="translate(10 10) rotate(0 17.607190268451163 0.007627504627379267)"><path d="M19.25 -7.41 C24.23 -5.1, 29.21 -2.78, 35.21 0.02 M19.25 -7.41 C23.03 -5.65, 26.81 -3.89, 35.21 0.02" stroke="#1e1e1e" stroke-width="4" fill="none"></path></g></g><mask></mask></svg>
  );
}

export function ClockIcon({ className = "", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`${base} ${className}`}
      aria-hidden="true"
      {...props}
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

export function PinIcon({ className = "", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`${base} ${className}`}
      aria-hidden="true"
      {...props}
    >
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

export function ShieldIcon({ className = "", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`${base} ${className}`}
      aria-hidden="true"
      {...props}
    >
      <path d="M12 2 4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6z" />
    </svg>
  );
}
