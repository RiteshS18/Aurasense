"use client";

interface BlueprintGridProps {
  className?: string;
  opacity?: number;
  size?: "coarse" | "fine" | "cad";
  withCorners?: boolean;
  withCoords?: boolean;
}

export function BlueprintGrid({
  className = "",
  opacity = 1,
  size = "coarse",
  withCorners = false,
  withCoords = false,
}: BlueprintGridProps) {
  const gridClass = {
    coarse: "engineering-grid bg-grid-48",
    fine: "engineering-grid-fine bg-grid-16",
    cad: "cad-grid bg-grid-40",
  }[size];

  return (
    <div
      className={`absolute inset-0 pointer-events-none ${gridClass} ${className}`}
      style={{ opacity }}
      aria-hidden="true"
    >
      {withCorners && (
        <>
          <div className="blueprint-corner blueprint-corner--tl" />
          <div className="blueprint-corner blueprint-corner--tr" />
          <div className="blueprint-corner blueprint-corner--bl" />
          <div className="blueprint-corner blueprint-corner--br" />
        </>
      )}
      {withCoords && (
        <>
          <span className="absolute top-4 left-4 coord-label">X:0000 Y:0000</span>
          <span className="absolute top-4 right-4 coord-label">REV:01 DATE:2025</span>
          <span className="absolute bottom-4 left-4 coord-label">SCALE:1:1 UNIT:mm</span>
          <span className="absolute bottom-4 right-4 coord-label">AURASENSE TECHNOLOGIES</span>
        </>
      )}
    </div>
  );
}
