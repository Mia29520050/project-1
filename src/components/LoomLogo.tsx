import React from "react";

interface LoomLogoProps {
  variant?: "brand" | "white";
  size?: "sm" | "md";
}

export const LoomLogo: React.FC<LoomLogoProps> = ({
  variant = "brand",
  size = "md",
}) => {
  const isWhite = variant === "white";
  const boxSize = size === "sm" ? 28 : 34;

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "10px",
        userSelect: "none",
      }}
    >
      {/* Atlassian Loom Blue Square Mark */}
      <svg
        width={boxSize}
        height={boxSize}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect
          width="36"
          height="36"
          rx="9"
          fill={isWhite ? "#FFFFFF" : "#1868DB"}
        />
        <g
          stroke={isWhite ? "#1868DB" : "#FFFFFF"}
          strokeWidth="2.3"
          strokeLinecap="round"
        >
          <line x1="18" y1="7" x2="18" y2="12" />
          <line x1="18" y1="24" x2="18" y2="29" />
          <line x1="7" y1="18" x2="12" y2="18" />
          <line x1="24" y1="18" x2="29" y2="18" />
          <line x1="10.2" y1="10.2" x2="13.8" y2="13.8" />
          <line x1="22.2" y1="22.2" x2="25.8" y2="25.8" />
          <line x1="25.8" y1="10.2" x2="22.2" y2="13.8" />
          <line x1="13.8" y1="22.2" x2="10.2" y2="25.8" />
        </g>
        <circle
          cx="18"
          cy="18"
          r="3.8"
          fill={isWhite ? "#FFFFFF" : "#1868DB"}
          stroke={isWhite ? "#1868DB" : "#FFFFFF"}
          strokeWidth="2.1"
        />
      </svg>

      {/* Stacked ATLASSIAN / Loom wordmark */}
      <span
        style={{
          display: "inline-flex",
          flexDirection: "column",
          lineHeight: 1,
        }}
      >
        <span
          style={{
            fontSize: "9px",
            fontWeight: 700,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: isWhite ? "rgba(255,255,255,0.85)" : "#6B6E76",
            marginBottom: "2px",
          }}
        >
          ATLASSIAN
        </span>
        <span
          style={{
            fontSize: size === "sm" ? "18px" : "21px",
            fontWeight: 700,
            letterSpacing: "-0.03em",
            color: isWhite ? "#FFFFFF" : "#111214",
          }}
        >
          Loom
        </span>
      </span>
    </span>
  );
};
