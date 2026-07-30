import React from 'react';

interface BatimattLogoProps {
  className?: string;
  showSubtitle?: boolean;
}

export const BatimattLogo: React.FC<BatimattLogoProps> = ({
  className = "h-10",
  showSubtitle = true,
}) => {
  return (
    <div className={`inline-flex flex-col justify-center select-none ${className}`}>
      <svg
        viewBox="0 0 520 170"
        className="w-full h-full max-h-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="BATIMATT House Finishing Logo"
      >
        {/* House Roof Stroke above BATI */}
        <path
          d="M 32 72 L 180 12 L 222 56 L 222 80"
          stroke="#000000"
          strokeWidth="11"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />

        {/* BATI in Green */}
        <text
          x="32"
          y="138"
          fill="#00A859"
          fontFamily="system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
          fontWeight="900"
          fontSize="82"
          letterSpacing="0.02em"
        >
          BATI
        </text>

        {/* MATT in Black */}
        <text
          x="245"
          y="138"
          fill="#000000"
          fontFamily="system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
          fontWeight="900"
          fontSize="82"
          letterSpacing="0.02em"
        >
          MATT
        </text>

        {/* Green underline under BATI */}
        <rect x="35" y="148" width="202" height="7" fill="#00A859" rx="1.5" />

        {/* HOUSE FINISHING in Red under MATT */}
        {showSubtitle && (
          <text
            x="246"
            y="162"
            fill="#E01E2E"
            fontFamily="system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
            fontWeight="800"
            fontSize="22"
            letterSpacing="0.08em"
          >
            HOUSE FINISHING
          </text>
        )}
      </svg>
    </div>
  );
};

export const BatimattText: React.FC<{ className?: string; size?: string }> = ({
  className = "",
}) => {
  return (
    <span className={`font-black tracking-tight uppercase ${className}`}>
      <span className="text-[#00A859]">BATI</span>
      <span className="text-[#1A1A1A]">MATT</span>
    </span>
  );
};
