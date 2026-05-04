"use client";

import Image from "next/image";
import Link from "next/link";

export default function Logo({ compact = false, size = 64, className = "" }: { compact?: boolean; size?: number; className?: string }) {
  const imageSize = compact ? 48 : size;

  return (
    <Link href="#inicio" className={`inline-flex items-center gap-3 ${className}`}>
      <div className="relative rounded-3xl overflow-hidden shadow-lg border border-[var(--brand-blue-500)]" style={{ width: imageSize, height: imageSize }}>
        <Image src="/fima.jpeg" alt="F.IMA Artes Gráficas" fill className="object-cover" />
      </div>
      {!compact && (
        <div className="hidden sm:flex flex-col leading-tight">
          <span className="text-white font-black text-base tracking-[0.08em] uppercase">F.IMA</span>
          <span className="text-[var(--brand-sky)] text-[0.65rem] uppercase tracking-[0.35em]">Artes Gráficas</span>
        </div>
      )}
    </Link>
  );
}
