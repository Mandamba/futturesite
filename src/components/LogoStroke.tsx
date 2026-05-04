"use client";
import React from "react";

export default function LogoStroke({ width = 180, height = 60, colorFrom = '#FFC107', colorTo = '#0D1B3E' }: { width?: number; height?: number; colorFrom?: string; colorTo?: string; }) {
  return (
    <svg width={width} height={height} viewBox="0 0 260 70" xmlns="http://www.w3.org/2000/svg" aria-label="F.IMA Logo">
      <defs>
        <linearGradient id="gradLogo" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={colorFrom} />
          <stop offset="100%" stopColor={colorTo} />
        </linearGradient>
      </defs>
      <path id="stroke" d="M10 50 L40 20 L60 50" fill="none" stroke="url(#gradLogo)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" style={{ strokeDasharray: 400, strokeDashoffset: 400 }} />
      <path d="M70 50 L110 50" fill="none" stroke="url(#gradLogo)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M60 20 L100 20 L120 50" fill="none" stroke="url(#gradLogo)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <style jsx>{`
        #stroke { animation: draw 2s ease forwards; }
        @keyframes draw { to { stroke-dashoffset: 0; } }
      `}</style>
    </svg>
  );
}
