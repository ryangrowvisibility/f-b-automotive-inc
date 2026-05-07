import { JsonLd } from "./components/json-ld";
import { FaqAccordion } from "./components/faq-accordion";
import { ServiceTile } from "./components/service-tile";

const PHONE_DISPLAY = "(559) 292-3412";
const PHONE_TEL = "+15592923412";
const ADDRESS = "2851 N Sunnyside Ave #106, Fresno, CA 93727";

type Accent = "steel" | "electric" | "teal";

const SERVICES: {
  no: string;
  name: string;
  detail: string;
  spec: string[];
  accent: Accent;
}[] = [
  {
    no: "S/01",
    name: "Engine repair & rebuilds",
    detail:
      "Complete engine service from drivability diagnostics to full rebuilds. We work on foreign and domestic, and we tell you straight when a rebuild makes more sense than a replacement.",
    spec: ["Foreign", "Domestic", "Diesel-curious"],
    accent: "steel",
  },
  {
    no: "S/02",
    name: "Transmission service",
    detail:
      "Fluid services, valve-body work, full rebuilds and replacements. We diagnose the actual failure mode before quoting — no rebuild a customer does not need.",
    spec: ["Auto", "Manual", "CVT"],
    accent: "electric",
  },
  {
    no: "S/03",
    name: "Brake systems",
    detail:
      "Pads, rotors, calipers, lines, ABS sensors, hydraulic rebuilds. Most jobs done same-day with OE-quality parts and a written quote in hand before we begin.",
    spec: ["Pads", "Rotors", "ABS"],
    accent: "teal",
  },
  {
    no: "S/04",
    name: "AC service",
    detail:
      "Compressor, condenser, evaporator, lines, refrigerant. We test the system end-to-end before recommending parts so you only pay for the component that actually failed.",
    spec: ["R-134a", "R-1234yf"],
    accent: "steel",
  },
  {
    no: "S/05",
    name: "Electrical diagnostics",
    detail:
      "Drivability codes, parasitic draws, alternator and starter, harness troubleshooting, sensor work. The detective work most shops avoid — we do it on-site.",
    spec: ["OBD-II", "Manufacturer", "Harness"],
    accent: "electric",
  },
  {
    no: "S/06",
    name: "Routine maintenance",
    detail:
      "Oil services, fluid changes, belts, hoses, batteries, tire rotation. The schedule that keeps a 22-year customer roster on the road longer than the dealership average.",
    spec: ["Synthetic", "Conventional"],
    accent: "teal",
  },
];

const PROCESS = [
  {
    title: "Drop in or call",
    body:
      "Walk-ins welcome at 2851 N Sunnyside. Phone gets you the fastest path to a bay if it is a longer job.",
  },
  {
    title: "Real diagnosis",
    body:
      "We test, we drive it, we read the codes, and we tell you what we found before we charge for parts.",
  },
  {
    title: "Written quote",
    body:
      "Parts and labor on paper before any wrench moves. If we open it up and find more, we stop and call first.",
  },
  {
    title: "Stand behind it",
    body:
      "BBB A+ since 2014 is the public record. The private one is 22 years of customers who keep coming back.",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "One of the most trustworthy places ever. They take care of customers and don't take advantage. We bring all our family cars here.",
    context: "Long-time customer · multiple vehicles",
    src: "Yelp",
  },
  {
    quote:
      "F&B stands out as a trustworthy, honest choice for auto repair in Fresno. Verified customers rate them 5/5.",
    context: "Multi-platform reviewer",
    src: "CARFAX · 48 reviews",
  },
  {
    quote:
      "Honest, takes the time to explain. Fair pricing. Will not recommend work that does not need to happen.",
    context: "Diagnostic visit",
    src: "BBB profile",
  },
  {
    quote:
      "Twenty-two years on Sunnyside is not an accident. They have earned every one of those five-star reviews.",
    context: "Verified review",
    src: "CustomerLobby",
  },
];

const FAQ = [
  {
    q: "Are you BBB accredited?",
    a: "Yes. F&B Automotive has carried Better Business Bureau Accredited A+ status continuously since September 18, 2014. The accreditation file is open to anyone who wants to look it up.",
  },
  {
    q: "How long has F&B been in Fresno?",
    a: "Since 2004 — that's 22 years on Sunnyside Avenue serving Fresno and Clovis. The shop's reputation is built almost entirely on returning customers and word of mouth.",
  },
  {
    q: "Do you work on foreign vehicles?",
    a: "Yes. Foreign and domestic, every day. Toyota, Honda, Nissan, Subaru, BMW, Mercedes — and the older platforms many shops will not touch. Twenty-two years has put almost every nameplate through the bays.",
  },
  {
    q: "Will you give me a written estimate?",
    a: "Always, before any work begins. Parts, labor, and the timeline in writing. If we open the job up and find more, we stop and call you with the new number before we keep going.",
  },
  {
    q: "Do you offer same-day service?",
    a: "Most brake jobs, fluid services, and routine maintenance go in and out the same day. Larger work — engine, transmission, electrical that requires harness work — we give you a real timeline up front.",
  },
  {
    q: "What is your service area?",
    a: "Fresno and Clovis are the core market. The shop is on Sunnyside Avenue near Shaw, easy to reach from Clovis, northeast Fresno, and the rest of the metro.",
  },
];

export default function Home() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AutoRepair",
          name: "F & B Automotive, Inc.",
          telephone: PHONE_DISPLAY,
          address: {
            "@type": "PostalAddress",
            streetAddress: "2851 N Sunnyside Ave #106",
            addressLocality: "Fresno",
            addressRegion: "CA",
            postalCode: "93727",
            addressCountry: "US",
          },
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "5.0",
            reviewCount: "48",
          },
          priceRange: "$$",
          areaServed: ["Fresno", "Clovis"],
          award: "BBB Accredited A+ since 2014",
        }}
      />

      <Header />

      <main className="flex-1">
        {/* HERO — Asymmetric Bento */}
        <section
          id="top"
          className="relative pt-24 lg:pt-32 pb-20 lg:pb-32"
          aria-label="F&B Automotive overview"
        >
          {/* faint grid */}
          <div
            aria-hidden
            className="absolute inset-0 pointer-events-none opacity-[0.07]"
            style={{
              backgroundImage:
                "linear-gradient(to right, oklch(0.6 0.04 240) 1px, transparent 1px), linear-gradient(to bottom, oklch(0.6 0.04 240) 1px, transparent 1px)",
              backgroundSize: "80px 80px",
              maskImage:
                "radial-gradient(ellipse at 50% 30%, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 75%)",
            }}
          />

          <div className="relative mx-auto max-w-[1400px] px-6 lg:px-12">
            {/* Filing header */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-2 gap-x-8 mb-14 font-mono text-[10px] uppercase tracking-[0.22em] text-bone-mute fb-up">
              <span>SHOP / 2851 N SUNNYSIDE</span>
              <span>FRESNO · CALIFORNIA</span>
              <span>EST · 2004</span>
              <span className="text-electric flex items-center gap-2">
                <span aria-hidden className="size-1.5 rounded-full bg-electric fb-pulse" />
                BAYS OPEN — WALK-INS WELCOME
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-6 gap-y-12">
              {/* Big mono headline */}
              <div className="lg:col-span-12 fb-up fb-up-2">
                <h1 className="font-display font-extrabold tracking-[-0.045em] leading-[0.85] text-[clamp(3.6rem,12vw,11rem)]">
                  <span className="block">F&amp;B</span>
                  <span className="block text-bone-soft">AUTOMOTIVE.</span>
                  <span className="block text-electric italic font-medium tracking-[-0.02em] text-[clamp(1.6rem,3.5vw,3rem)] mt-4">
                    /* Fresno&rsquo;s BBB A+ shop. Twenty-two years on Sunnyside. */
                  </span>
                </h1>
              </div>

              {/* bento row */}
              <div className="lg:col-span-7 fb-up fb-up-3">
                <div className="border border-rule bg-bg-elev/60 backdrop-blur-sm p-8 lg:p-12 rounded-[1.4rem] h-full flex flex-col justify-between gap-12">
                  <p className="font-sans text-lg lg:text-[1.35rem] leading-[1.5] text-bone-soft max-w-[58ch]">
                    Established 2004, BBB Accredited A+ since 2014, and rated
                    five stars across forty-eight verified CARFAX reviews. F&amp;B
                    Automotive is a family-run shop on Sunnyside Avenue serving
                    Fresno and Clovis with the kind of honest diagnostic work
                    most chains have stopped doing.
                  </p>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={`tel:${PHONE_TEL}`}
                      className="group inline-flex items-center gap-2 bg-bone text-bg pl-6 pr-2 py-2 rounded-full font-mono text-sm tracking-wide transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:scale-[1.02] active:scale-[0.98]"
                    >
                      Call {PHONE_DISPLAY}
                      <span className="size-9 rounded-full bg-bg/10 grid place-items-center transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                          <path
                            d="M3 11L11 3M11 3H4M11 3V10"
                            stroke="currentColor"
                            strokeWidth="1.4"
                            strokeLinecap="square"
                          />
                        </svg>
                      </span>
                    </a>
                    <a
                      href="#services"
                      className="inline-flex items-center gap-2 border border-rule px-6 py-3 rounded-full font-mono text-sm tracking-wide text-bone-soft hover:border-bone hover:text-bone transition-colors"
                    >
                      What we work on
                    </a>
                  </div>
                </div>
              </div>

              {/* trust card */}
              <div className="lg:col-span-5 fb-up fb-up-3">
                <div className="border border-electric/40 bg-bg-card p-8 lg:p-10 rounded-[1.4rem] h-full">
                  <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-electric">
                    /// CREDENTIAL FILE
                  </p>
                  <ul className="mt-8 space-y-7">
                    <CredRow label="BBB Accredited" value="A+" sub="since 09/18/2014" />
                    <CredRow label="Star rating" value="5.0" sub="48 verified CARFAX reviews" />
                    <CredRow label="On Sunnyside Ave since" value="2004" sub="22 years operating" />
                    <CredRow label="Areas served" value="Fresno · Clovis" sub="and surrounding" />
                  </ul>
                </div>
              </div>

              {/* service-area chip */}
              <div className="lg:col-span-12 fb-up fb-up-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-bone-mute pt-6 border-t border-rule-soft">
                  Bay 106 · 2851 N Sunnyside Ave · Fresno, CA 93727 · &nbsp;
                  <span className="text-electric">{`> verify hours via call before driving across town`}</span>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* TICKER */}
        <section aria-label="Trust signals" className="border-y border-rule bg-bg-elev/40">
          <div className="overflow-hidden">
            <div className="flex flex-col fb-marquee will-change-transform">
              {[0, 1].map((dup) => (
                <ul
                  key={dup}
                  className="py-4 flex items-center gap-12 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.25em] text-bone-soft"
                >
                  {[
                    "BBB A+ since 2014",
                    "5.0 across 48 verified reviews",
                    "Foreign · Domestic · Diesel",
                    "Same-day on most jobs",
                    "22 years on Sunnyside",
                    "OE-quality parts",
                    "Written quote before we touch the car",
                    "Fresno · Clovis",
                  ].map((s, i) => (
                    <li key={`${dup}-${i}`} className="flex items-center gap-6">
                      <span aria-hidden className="text-electric">◇</span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </section>

        {/* SERVICES — Asymmetric Bento Grid */}
        <section id="services" aria-label="Services" className="relative">
          <div className="mx-auto max-w-[1400px] px-6 lg:px-12 py-28 lg:py-44">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-20">
              <div className="lg:col-span-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-electric mb-4">
                  /// SECTION 01 · DOSSIER
                </p>
                <h2 className="font-display font-bold tracking-[-0.035em] text-5xl lg:text-7xl leading-[0.92]">
                  What rolls
                  <br />
                  through the bays.
                </h2>
              </div>
              <p className="lg:col-span-6 lg:col-start-7 self-end font-sans text-lg leading-relaxed text-bone-soft max-w-[60ch]">
                Six categories cover most of what comes through Sunnyside in a
                given week. We diagnose the actual failure first, quote in
                writing, and finish same-day where the parts and the time
                allow.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 auto-rows-[minmax(180px,auto)]">
              <div className="lg:col-span-7 lg:row-span-2">
                <ServiceTile {...SERVICES[0]} size="lg" />
              </div>
              <div className="lg:col-span-5">
                <ServiceTile {...SERVICES[1]} />
              </div>
              <div className="lg:col-span-5">
                <ServiceTile {...SERVICES[2]} />
              </div>
              <div className="lg:col-span-4">
                <ServiceTile {...SERVICES[3]} />
              </div>
              <div className="lg:col-span-4">
                <ServiceTile {...SERVICES[4]} />
              </div>
              <div className="lg:col-span-4">
                <ServiceTile {...SERVICES[5]} />
              </div>
            </div>
          </div>
        </section>

        {/* HERO PULL-QUOTE — bone background */}
        <section
          aria-label="Customer voice"
          className="bg-bone text-bg border-y border-rule"
        >
          <div className="mx-auto max-w-[1400px] px-6 lg:px-12 py-32 lg:py-48">
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-bg/55">
              /// SECTION 02 · ON RECORD
            </p>
            <blockquote className="mt-12">
              <p className="font-sans tracking-[-0.012em] text-[clamp(2.4rem,5vw,5rem)] leading-[1.05] font-light max-w-[24ch]">
                <span className="text-bg">&ldquo;One of the most trustworthy places ever. They take care of customers and don&rsquo;t take advantage. We bring all our family cars here.&rdquo;</span>
              </p>
            </blockquote>
            <footer className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-y-2 gap-x-12 font-mono text-[11px] uppercase tracking-[0.22em] text-bg/70">
              <span>— A long-time F&amp;B customer</span>
              <span>One of 48 verified CARFAX reviews</span>
              <span className="md:text-right">&star; &star; &star; &star; &star;</span>
            </footer>
          </div>
        </section>

        {/* PROCESS */}
        <section
          id="process"
          aria-label="How it works"
          className="bg-bg-elev/40"
        >
          <div className="mx-auto max-w-[1400px] px-6 lg:px-12 py-28 lg:py-44">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
              <div className="lg:col-span-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-electric mb-4">
                  /// SECTION 03 · PROCEDURE
                </p>
                <h2 className="font-display font-bold tracking-[-0.035em] text-5xl lg:text-6xl leading-[0.95]">
                  Four steps.
                  <br />
                  Zero surprises.
                </h2>
              </div>
              <p className="lg:col-span-6 lg:col-start-7 self-end font-sans text-base leading-relaxed text-bone-soft max-w-[55ch]">
                Every visit follows the same protocol. Drop in or call,
                diagnosis on real terms, written quote, and a finished job we
                stand behind.
              </p>
            </div>

            <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-rule border border-rule rounded-[1.4rem] overflow-hidden">
              {PROCESS.map((p, i) => (
                <li
                  key={i}
                  className="bg-bg p-8 lg:p-10 flex flex-col gap-6 min-h-[280px]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-electric">
                      Step / {String(i + 1).padStart(2, "0")}
                    </span>
                    <span aria-hidden className="size-2 rounded-full bg-teal fb-pulse" style={{ animationDelay: `${i * 0.4}s` }} />
                  </div>
                  <h3 className="font-display font-bold text-3xl tracking-[-0.025em] leading-[1.05]">
                    {p.title}
                  </h3>
                  <p className="text-[14px] leading-relaxed text-bone-soft mt-auto">
                    {p.body}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section id="reviews" aria-label="Customer reviews" className="">
          <div className="mx-auto max-w-[1400px] px-6 lg:px-12 py-28 lg:py-44">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
              <div className="lg:col-span-7">
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-electric mb-4">
                  /// SECTION 04 · ON RECORD
                </p>
                <h2 className="font-display font-bold tracking-[-0.035em] text-5xl lg:text-6xl leading-[0.95]">
                  Forty-eight verified
                  <br />
                  five-star reviews.
                </h2>
              </div>
              <div className="lg:col-span-4 lg:col-start-9 self-end">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-bone-mute">
                  Sources: CARFAX, Yelp, Google, BBB, CustomerLobby. Twenty-two
                  years of repeat business is the harder review to fake.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {TESTIMONIALS.map((t, i) => (
                <figure
                  key={i}
                  className="border border-rule bg-bg-elev/50 p-9 lg:p-12 rounded-[1.4rem] flex flex-col justify-between gap-10 min-h-[300px] transition-colors duration-300 hover:bg-bg-card"
                >
                  <blockquote className="font-sans text-xl lg:text-2xl leading-[1.45] tracking-[-0.005em] text-bone">
                    <span className="text-electric">&ldquo;</span>
                    {t.quote}
                    <span className="text-electric">&rdquo;</span>
                  </blockquote>
                  <figcaption className="flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.2em]">
                    <span className="text-bone-mute">{t.context}</span>
                    <span className="text-electric">{t.src}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* STANDARDS BAND */}
        <section
          aria-label="Shop standards"
          className="border-y border-rule bg-bg-elev/40"
        >
          <div className="mx-auto max-w-[1100px] px-6 lg:px-12 py-28 lg:py-44">
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-electric mb-6">
              /// SECTION 05 · STANDARDS
            </p>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <h2 className="lg:col-span-6 font-display font-bold tracking-[-0.035em] text-4xl lg:text-5xl leading-[0.98]">
                The reason customers stay for twenty-two years.
              </h2>
              <div className="lg:col-span-6 space-y-6 text-[16px] leading-relaxed text-bone-soft">
                <p>
                  Trustworthiness is the word that comes up in almost every
                  review. The shop&rsquo;s rule is simple: diagnose what is
                  actually wrong, quote it in writing, and never sell a part
                  that does not need replacing. The Better Business Bureau has
                  certified A+ since 2014. Customers across CARFAX, Yelp,
                  Google, BBB, and CustomerLobby keep handing back five stars.
                </p>
                <p>
                  We work on foreign and domestic, every day, and we work on
                  the platforms most chains will not. If a job needs more time
                  than we estimated — bigger engine work, harness diagnostics,
                  rare-platform parts on backorder — we tell you. We do not
                  argue about good work, and we do not bury bad news in a
                  bigger bill.
                </p>
                <p className="font-mono text-[12px] uppercase tracking-[0.18em] pt-4 border-t border-rule text-bone">
                  — F&amp;B Automotive · est. 2004 · BBB Accredited A+ since 2014
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" aria-label="Questions" className="">
          <div className="mx-auto max-w-[1100px] px-6 lg:px-12 py-28 lg:py-44">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-12">
              <div className="lg:col-span-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-electric mb-4">
                  /// SECTION 06 · FAQ
                </p>
                <h2 className="font-display font-bold tracking-[-0.035em] text-5xl lg:text-6xl leading-[0.95]">
                  Before you call,
                  <br />
                  the basics.
                </h2>
                <p className="mt-8 text-bone-soft text-[15px] leading-relaxed max-w-[40ch]">
                  Phone is the fastest way to get a real answer. We pick up at{" "}
                  <a
                    className="text-bone underline decoration-electric decoration-2 underline-offset-4 hover:text-electric"
                    href={`tel:${PHONE_TEL}`}
                  >
                    {PHONE_DISPLAY}
                  </a>
                  .
                </p>
              </div>
              <div className="lg:col-span-7">
                <FaqAccordion items={FAQ} />
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" aria-label="Visit F&B" className="border-t border-rule">
          <div className="mx-auto max-w-[1400px] px-6 lg:px-12 py-28 lg:py-44">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
              <div className="lg:col-span-7">
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-electric">
                  /// SECTION 07 · DISPATCH
                </p>
                <h2 className="mt-6 font-display font-bold tracking-[-0.04em] text-[clamp(3.4rem,9vw,8.5rem)] leading-[0.88]">
                  Bay 106.
                  <br />
                  <span className="text-bone-soft">Sunnyside Ave.</span>
                </h2>
                <p className="mt-10 text-lg text-bone-soft max-w-[50ch]">
                  Pull up to the bay, describe what the car is doing, and we
                  will go from there. The phone is faster for engine and
                  transmission jobs.
                </p>

                <dl className="mt-14 grid grid-cols-1 sm:grid-cols-2 gap-y-10 gap-x-12">
                  <ContactBlock label="Phone" value={PHONE_DISPLAY} href={`tel:${PHONE_TEL}`} primary />
                  <ContactBlock label="Address" value={ADDRESS} />
                  <ContactBlock label="Hours" value="Verify via call" sub="Pacific Time" />
                  <ContactBlock label="Service area" value="Fresno · Clovis" sub="and surrounding metro" />
                </dl>

                <div className="mt-14 flex flex-wrap gap-3">
                  <a
                    href={`tel:${PHONE_TEL}`}
                    className="group inline-flex items-center gap-2 bg-electric text-bg pl-7 pr-2 py-2 rounded-full font-mono text-sm tracking-wide transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:scale-[1.02] active:scale-[0.98]"
                  >
                    Call now — {PHONE_DISPLAY}
                    <span className="size-9 rounded-full bg-bg/15 grid place-items-center transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                        <path
                          d="M3 11L11 3M11 3H4M11 3V10"
                          stroke="currentColor"
                          strokeWidth="1.4"
                          strokeLinecap="square"
                        />
                      </svg>
                    </span>
                  </a>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=F%26B+Automotive+Fresno"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-rule px-6 py-3 rounded-full font-mono text-sm tracking-wide text-bone-soft hover:border-bone hover:text-bone transition-colors"
                  >
                    Get directions
                  </a>
                </div>
              </div>

              <aside className="lg:col-span-5">
                <div className="border border-electric/40 bg-bg-card p-8 lg:p-10 rounded-[1.4rem] aspect-[4/5] flex flex-col justify-between">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-electric mb-8">
                      /// CREDENTIAL DISPLAY
                    </p>
                    <p className="font-display font-bold tracking-[-0.025em] text-3xl lg:text-4xl leading-[1.05]">
                      F&amp;B Automotive, Inc.
                      <br />
                      <span className="text-bone-soft">2851 N Sunnyside Ave</span>
                      <br />
                      <span className="text-bone-soft">#106 · Fresno, CA 93727</span>
                    </p>
                  </div>
                  <div className="space-y-6 border-t border-rule pt-8">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-bone-mute">
                        BBB Accredited
                      </p>
                      <p className="mt-2 font-display font-extrabold text-6xl tracking-tighter text-electric">
                        A+
                      </p>
                      <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-bone-mute">
                        since 09/18/2014
                      </p>
                    </div>
                    <div className="flex items-end justify-between gap-6">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-bone-mute">
                          Star rating
                        </p>
                        <p className="mt-2 font-display font-extrabold text-5xl tracking-tighter text-bone">
                          5.0
                        </p>
                      </div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-right text-bone-mute">
                        across 48 verified
                        <br />
                        CARFAX reviews
                      </p>
                    </div>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

function CredRow({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub: string;
}) {
  return (
    <li className="flex items-baseline gap-6 justify-between border-b border-rule-soft pb-6 last:border-0 last:pb-0">
      <div>
        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-bone-mute">
          {label}
        </p>
        <p className="mt-2 font-display font-bold text-2xl lg:text-3xl tracking-[-0.025em] text-bone">
          {value}
        </p>
      </div>
      <p className="font-mono text-[11px] tracking-wide text-electric whitespace-nowrap">
        {sub}
      </p>
    </li>
  );
}

function ContactBlock({
  label,
  value,
  sub,
  href,
  primary,
}: {
  label: string;
  value: string;
  sub?: string;
  href?: string;
  primary?: boolean;
}) {
  const content = (
    <>
      <dt className="font-mono text-[10px] uppercase tracking-[0.25em] text-bone-mute">
        {label}
      </dt>
      <dd
        className={`mt-3 font-display tracking-[-0.025em] ${
          primary
            ? "font-extrabold text-3xl lg:text-4xl text-bone"
            : "font-bold text-xl lg:text-2xl text-bone"
        }`}
      >
        {value}
      </dd>
      {sub && <p className="mt-2 text-sm text-bone-mute">{sub}</p>}
    </>
  );
  return href ? (
    <a href={href} className="block group hover:text-electric transition-colors">
      {content}
    </a>
  ) : (
    <div>{content}</div>
  );
}

function Header() {
  return (
    <header className="fixed top-4 left-1/2 -translate-x-1/2 z-30 w-[min(1380px,calc(100%-2rem))]">
      <div className="border border-rule bg-bg/85 backdrop-blur-xl rounded-full pl-4 pr-2 py-2 flex items-center justify-between">
        <a href="#top" className="font-display font-extrabold tracking-[-0.025em] text-bone flex items-center gap-3 px-3">
          <span aria-hidden className="size-2 rounded-full bg-electric fb-pulse" />
          F&amp;B
          <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-bone-mute font-normal hidden sm:inline">
            / Automotive · Fresno
          </span>
        </a>
        <nav className="hidden md:flex items-center gap-6 font-mono text-[11px] uppercase tracking-[0.22em] text-bone-soft px-2">
          <a href="#services" className="hover:text-bone">Services</a>
          <a href="#process" className="hover:text-bone">Process</a>
          <a href="#reviews" className="hover:text-bone">Reviews</a>
          <a href="#faq" className="hover:text-bone">FAQ</a>
        </nav>
        <a
          href="tel:+15592923412"
          className="inline-flex items-center gap-2 bg-electric text-bg pl-4 pr-1 py-1.5 rounded-full font-mono text-[11px] tracking-wider uppercase"
        >
          (559) 292-3412
          <span className="size-7 rounded-full bg-bg/15 grid place-items-center" aria-hidden>
            <svg width="11" height="11" viewBox="0 0 14 14" fill="none">
              <path d="M3 11L11 3M11 3H4M11 3V10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
            </svg>
          </span>
        </a>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-bg-elev/50 border-t border-rule">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <p className="font-display font-extrabold text-3xl tracking-[-0.025em]">
              F&amp;B Automotive, Inc.
            </p>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.22em] text-bone-mute">
              Fresno · Sunnyside Avenue · Established 2004
            </p>
          </div>
          <div className="md:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-bone-mute">Visit</p>
            <p className="mt-3 leading-relaxed text-bone-soft">
              2851 N Sunnyside Ave #106
              <br />
              Fresno, CA 93727
            </p>
          </div>
          <div className="md:col-span-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-bone-mute">Credentials</p>
            <p className="mt-3 leading-relaxed text-bone-soft">
              BBB A+ <span className="text-electric">since 2014</span>
              <br />
              5.0 / 48 reviews
            </p>
          </div>
          <div className="md:col-span-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-bone-mute">Phone</p>
            <a href="tel:+15592923412" className="mt-3 block font-display text-xl tracking-tight hover:text-electric">
              (559) 292-3412
            </a>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-rule-soft flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.22em] text-bone-mute">
          <span>© {new Date().getFullYear()} F&amp;B Automotive, Inc.</span>
          <span>BBB A+ · 5.0★ · 48 reviews · Fresno · Clovis</span>
        </div>
      </div>
    </footer>
  );
}
