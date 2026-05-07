"use client";

type Accent = "steel" | "electric" | "teal";

const accentMap: Record<Accent, { dot: string; ring: string; tag: string }> = {
  steel: {
    dot: "bg-steel",
    ring: "group-hover:ring-steel/30",
    tag: "text-steel border-steel/30",
  },
  electric: {
    dot: "bg-electric",
    ring: "group-hover:ring-electric/30",
    tag: "text-electric border-electric/30",
  },
  teal: {
    dot: "bg-teal",
    ring: "group-hover:ring-teal/30",
    tag: "text-teal border-teal/30",
  },
};

export function ServiceTile({
  no,
  name,
  detail,
  spec,
  accent,
  size,
}: {
  no: string;
  name: string;
  detail: string;
  spec: string[];
  accent: Accent;
  size?: "lg";
}) {
  const a = accentMap[accent];
  const isLg = size === "lg";
  return (
    <article
      className={`group h-full bg-bg-elev/50 border border-rule rounded-[1.4rem] p-7 lg:p-8 flex flex-col gap-6 transition-[background-color,box-shadow] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-bg-card ring-0 ring-offset-0 hover:ring-1 ${a.ring} ${
        isLg ? "lg:p-12 lg:gap-10" : ""
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-bone-mute">
          {no}
        </span>
        <span aria-hidden className={`size-2 rounded-full ${a.dot}`} />
      </div>

      <h3
        className={`font-display font-bold tracking-[-0.03em] leading-[1.0] text-bone ${
          isLg ? "text-4xl lg:text-5xl" : "text-2xl lg:text-3xl"
        }`}
      >
        {name}
      </h3>

      <p
        className={`text-bone-soft leading-relaxed ${
          isLg ? "text-[16px] max-w-[55ch]" : "text-[14px]"
        }`}
      >
        {detail}
      </p>

      <ul className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-rule-soft">
        {spec.map((s) => (
          <li
            key={s}
            className={`font-mono text-[10px] uppercase tracking-[0.18em] px-2.5 py-1.5 border ${a.tag}`}
          >
            {s}
          </li>
        ))}
      </ul>
    </article>
  );
}
