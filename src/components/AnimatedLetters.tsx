"use client";
import React from "react";

export default function AnimatedLetters({ text, className = "" }: { text: string; className?: string }) {
  return (
    <span aria-label={text} className={className}>
      {text.split("").map((ch, idx) => (
        <span
          key={idx}
          style={{ display: "inline-block", opacity: 0, transform: "translateY(6px)", animation: `reveal 0.6s forwards`, animationDelay: `${idx * 0.04}s` }}
        >
          {ch}
        </span>
      ))}
      <style jsx>{`
        @keyframes reveal { to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </span>
  );
}
