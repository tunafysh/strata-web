"use client";

import { useId, useState } from "react";

type StrataLogoProps = {
  size?: number;
  className?: string;
  variant?: "default" | "inverted" | "symbol";
  animated?: boolean;
};

const BAR_WIDTH = 304;
const BAR_HEIGHT = 32;

const S_POSITIONS = [120, 152, 120, 56, 120];
const ARROW_POSITIONS = [48, 112, 156, 112, 48];
const BAR_Y = [112, 176, 240, 304, 368];

function StrataGradient({ id }: { id: string }) {
  return (
    <radialGradient
      id={id}
      gradientUnits="userSpaceOnUse"
      cx="512"
      cy="0"
      r="570"
    >
      <stop offset="0%" stopColor="#FF625F" />
      <stop offset="45%" stopColor="#F45F70" />
      <stop offset="100%" stopColor="#B83255" />
    </radialGradient>
  );
}

export default function StrataLogo({
  size = 256,
  className,
  variant = "default",
  animated = true,
}: StrataLogoProps) {
  const id = useId();
  const gradientId = `strata-gradient-${id}`;
  const [hovered, setHovered] = useState(false);

  const isSymbol = variant === "symbol";
  const isInverted = variant === "inverted";

  const background = isInverted ? "#1D1A19" : `url(#${gradientId})`;

  const foreground = isInverted || isSymbol ? `url(#${gradientId})` : "#1D1A19";

  const isAnimating = animated && hovered;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 512 512"
      className={className}
      role="img"
      aria-label="Strata"
      onMouseEnter={() => animated && setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => animated && setHovered(true)}
      onBlur={() => setHovered(false)}
      tabIndex={animated ? 0 : undefined}
      style={{ overflow: "visible" }}
    >
      <defs>
        <StrataGradient id={gradientId} />
      </defs>

      {!isSymbol && <rect width="512" height="512" rx="46" fill={background} />}

      <g fill={foreground}>
        {S_POSITIONS.map((x, i) => (
          <rect
            key={i}
            x={x}
            y={BAR_Y[i]}
            width={BAR_WIDTH}
            height={BAR_HEIGHT}
            rx={BAR_HEIGHT / 2}
            style={{
              transform: `translateX(${
                isAnimating ? ARROW_POSITIONS[i] - x : 0
              }px)`,
              transition: animated
                ? "transform 450ms cubic-bezier(0.22, 1, 0.36, 1)"
                : "none",
            }}
          />
        ))}
      </g>
    </svg>
  );
}
