"use client";

import { useEffect, useState } from "react";

export function CursorGlow() {
  const [position, setPosition] = useState({ x: -1000, y: -1000 });

  useEffect(() => {
    const updatePosition = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", updatePosition, { passive: true });
    return () => window.removeEventListener("mousemove", updatePosition);
  }, []);

  return (
    <>
      {/* Intense center spotlight */}
      <div
        className="pointer-events-none fixed inset-0 z-50 mix-blend-overlay transition-opacity duration-300"
        style={{
          background: `radial-gradient(400px circle at ${position.x}px ${position.y}px, rgba(255, 255, 255, 0.4), transparent 40%)`
        }}
      />
      
      {/* Subdued wide aura for depth */}
      <div
        className="pointer-events-none fixed inset-0 z-[0] transition-opacity duration-300"
        style={{
          background: `radial-gradient(800px circle at ${position.x}px ${position.y}px, rgba(56, 189, 248, 0.08), transparent 40%)`
        }}
      />
    </>
  );
}
