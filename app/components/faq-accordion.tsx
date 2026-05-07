"use client";

import { useState } from "react";

export function FaqAccordion({
  items,
}: {
  items: { q: string; a: string }[];
}) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <ul className="border-t border-rule">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <li key={i} className="border-b border-rule">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : i)}
              className="w-full flex items-start justify-between gap-6 py-7 text-left transition-colors duration-200 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.997] hover:text-electric px-1"
            >
              <span className="font-display font-bold text-xl lg:text-2xl tracking-[-0.018em] leading-[1.25]">
                {item.q}
              </span>
              <span
                aria-hidden
                className={`mt-1 shrink-0 size-8 grid place-items-center rounded-full border transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  isOpen
                    ? "rotate-45 bg-electric text-bg border-electric"
                    : "bg-transparent border-rule"
                }`}
              >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path
                    d="M6 1v10M1 6h10"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  />
                </svg>
              </span>
            </button>
            <div
              className={`grid transition-[grid-template-rows] duration-400 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <p className="px-1 pb-7 pr-12 text-[15px] leading-relaxed text-bone-soft max-w-[65ch]">
                  {item.a}
                </p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
