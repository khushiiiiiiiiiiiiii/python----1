import { useState } from "react";

export function CuteArrowRight({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 20"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M2 10.5C9.5 8.5 18 11.5 29 9.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M24 4.5C27 7 30 8.5 32.5 9.5C30 11.2 27 13.5 24.5 15.8"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CutePointerArrow({
  direction = "down",
  className = "w-5 h-5",
}: {
  direction?: "down" | "up";
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 28"
      fill="none"
      className={`${className} ${direction === "up" ? "rotate-180" : ""}`}
      aria-hidden="true"
    >
      <path
        d="M12 2V22M12 22L5 14.5M12 22L19 14.5"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="3" r="2" fill="currentColor" />
    </svg>
  );
}

export function CuteBow({ className = "w-6 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M20 12C15 5 5 2 3 8.5C1.5 13.5 9 18 20 12Z"
        fill="#F472B6"
        stroke="#BE185D"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M20 12C25 5 35 2 37 8.5C38.5 13.5 31 18 20 12Z"
        fill="#F472B6"
        stroke="#BE185D"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M18 13L13 22M22 13L27 22"
        stroke="#DB1A74"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="20" cy="12" r="3.2" fill="#FBCFE8" stroke="#BE185D" strokeWidth="1.5" />
    </svg>
  );
}

export function SakuraPetalsLayer() {
  const petals = [
    { left: "8%", top: "12%", dur: "14s", delay: "0s", size: 12 },
    { left: "26%", top: "4%", dur: "17s", delay: "-4s", size: 9 },
    { left: "58%", top: "10%", dur: "15s", delay: "-8s", size: 11 },
    { left: "78%", top: "18%", dur: "13s", delay: "-2s", size: 13 },
    { left: "91%", top: "8%", dur: "16s", delay: "-6s", size: 10 },
    { left: "44%", top: "24%", dur: "19s", delay: "-11s", size: 8 },
  ];

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {petals.map((p, idx) => (
        <svg
          key={idx}
          viewBox="0 0 20 20"
          style={
            {
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              "--dur": p.dur,
              "--delay": p.delay,
            } as React.CSSProperties
          }
          className="animate-petal absolute opacity-50"
        >
          <path
            d="M10 1C15 4 18 9 14 15C12 18 10 19 10 19C10 19 8 18 6 15C2 9 5 4 10 1Z"
            fill={idx % 2 === 0 ? "#F9A8D4" : "#FBCFE8"}
          />
        </svg>
      ))}
    </div>
  );
}

export function SafeImage({
  src,
  alt,
  className = "",
  fallbackLabel,
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-pink-100 via-rose-200 to-pink-300 text-berry-800 ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="font-display text-sm font-semibold px-2 text-center">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
