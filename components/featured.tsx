"use client";

import { useEffect, useRef, useState } from "react";
import { useReveal } from "@/hooks/useReveal";
import GalleryLightbox from "@/components/gallery-lightbox";
import { ALLY_WORKFLOWS } from "@/lib/ally-workflows";
import { FEATURED, type Segment } from "@/lib/featured";
import { TOKENS, TYPE, TYPE_STYLE } from "@/lib/tokens";

/* ────────────────────────────────────────────────────────────────────────────
   Featured build (section 02): the work the owner is proudest of, the
   complete Ally Virtual PH system. Content lives in lib/featured.ts.

   ── Why it is this simple ──
   Three earlier versions were thrown out: a black takeover with a moving wall
   of screenshots and a scroll-locked scene, then two colour-block versions.
   The owner's verdict was that a visitor has to understand the section the
   first time they see it, in the site's own black-and-white branding. So the
   layout is one heading, one real screenshot, one short column. See CLAUDE.md.

   The pattern is the one Vercel, Linear and Attio use for their own product:
   a statement, a large untouched product shot, a slim column of facts.

   ── What makes it the highlight ──
     scale    the heading uses TYPE.flagship, the only section heading on the
              page larger than its neighbours
     marks    a few phrases sit on ink with white text: the label, and the
              three facts a skimming visitor must not miss
     numbers  six real counts in a ledger
   No colour, no ground change. The page's one dark section is still Selected
   Work, directly below.

   ── Motion ──
   Two things happen once, when the section arrives, and then it rests:
   the marks sweep in left to right (CSS, see `.mark` in globals.css), and
   the six numbers count up. Under prefers-reduced-motion neither moves and
   both render in their final state. Without JavaScript the same is true: the
   server renders the real numbers and the marks are on by default.

   ── The screenshot ──
   One workflow at 100% zoom, cropped to the canvas, in GoHighLevel's own
   colours. Never recolour or invert it. It is a button: it opens the gallery
   on that workflow. The strip above it is a citation, not browser chrome;
   the white-label section owns the browser-chrome device on this page.

   ── The gallery ──
   "See all 75 workflows" opens the same lightbox the IronPulse and Glow
   Theory galleries use, with one whole-canvas capture and one written
   description per workflow (lib/ally-workflows.ts, generated). The captures
   are deliberately zoomed out; the description is what makes each legible.
──────────────────────────────────────────────────────────────────────────── */

const COUNT_MS = 900;

export default function Featured() {
  const [reduced, setReduced] = useState(false);
  const [arrived, setArrived] = useState(false);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const ledgerRef = useRef<HTMLDListElement>(null);
  const reveal = useReveal<HTMLDivElement>();
  const f = FEATURED;

  const imageIndex = Math.max(
    0,
    ALLY_WORKFLOWS.findIndex((w) => w.label === f.image.workflow),
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  /* Arm the count-up once, when the ledger is actually on screen. */
  useEffect(() => {
    const el = ledgerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setArrived(true);
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      id="featured"
      className="px-6 py-16 sm:px-10 sm:py-[72px]"
      style={{ background: TOKENS.white }}
    >
      <div ref={reveal} className="mx-auto max-w-[1320px]">
        {/* Same hairline + numeral as every other section. The one addition
            is the label on the left of that row. */}
        <div
          data-reveal="draw"
          style={{ "--i": 1, borderColor: TOKENS.ink } as React.CSSProperties}
          className="border-t"
        />
        <div className="flex items-baseline justify-between gap-6 pt-5">
          <span
            data-reveal="rise"
            className="uppercase"
            style={
              {
                "--i": 1,
                fontSize: TYPE.micro,
                ...TYPE_STYLE.micro,
                /* After the spread on purpose: the role sets tracking to
                   normal, and this label is the one place it is opened up. */
                letterSpacing: "0.16em",
              } as React.CSSProperties
            }
          >
            <span className="mark" style={{ "--i": 1 } as React.CSSProperties}>
              {f.label}
            </span>
          </span>
          <span
            data-reveal="stamp"
            className="inline-block tabular-nums tracking-[0.2em]"
            style={
              {
                "--i": 0,
                color: TOKENS.muted,
                fontSize: TYPE.micro,
                ...TYPE_STYLE.micro,
              } as React.CSSProperties
            }
          >
            02
          </span>
        </div>

        <h2
          data-reveal="rise"
          className="mt-7 text-balance"
          style={
            {
              "--i": 2,
              fontFamily: "var(--font-grotesk)",
              color: TOKENS.ink,
              fontSize: TYPE.flagship,
              ...TYPE_STYLE.flagship,
            } as React.CSSProperties
          }
        >
          <span className="block" style={{ color: TOKENS.muted }}>
            {f.titleTop}
          </span>
          <span className="block">{f.titleBottom}</span>
        </h2>

        <div className="mt-9 xl:grid xl:grid-cols-[58fr_42fr] xl:items-start xl:gap-[52px]">
          {/* ── The screenshot ── */}
          <div
            data-reveal="rise"
            style={{ "--i": 3 } as React.CSSProperties}
          >
            <div className="border" style={{ borderColor: TOKENS.line }}>
              <div
                className="flex items-center justify-between gap-4 border-b px-4 py-[11px]"
                style={{ borderColor: TOKENS.line }}
              >
                <span
                  className="uppercase"
                  style={{
                    color: TOKENS.muted,
                    fontSize: TYPE.micro,
                    ...TYPE_STYLE.micro,
                    letterSpacing: "0.16em",
                  }}
                >
                  {f.frame.label}
                </span>
                <span
                  style={{
                    color: TOKENS.ink,
                    fontSize: TYPE.ui,
                    ...TYPE_STYLE.ui,
                  }}
                >
                  {f.frame.stack}
                </span>
              </div>
              <button
                type="button"
                data-no-press
                onClick={() => setLightbox(imageIndex)}
                aria-label={`Open the gallery of all ${ALLY_WORKFLOWS.length} workflows, starting at ${f.image.workflow}`}
                className="block w-full cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                <img
                  src={f.image.src}
                  width={f.image.width}
                  height={f.image.height}
                  alt={f.image.alt}
                  className="block h-auto w-full"
                  decoding="async"
                />
              </button>
            </div>
            <p
              className="mt-3.5"
              style={{
                color: TOKENS.muted,
                fontSize: TYPE.micro,
                ...TYPE_STYLE.micro,
              }}
            >
              {f.image.caption}
            </p>
          </div>

          {/* ── The words, the numbers, the two ways on ── */}
          <div className="mt-9 xl:mt-0">
            {f.paragraphs.map((segments, p) => (
              <p
                key={p}
                data-reveal="rise"
                className={p === 0 ? "" : "mt-3.5"}
                style={
                  {
                    "--i": 4 + p,
                    color: p === 0 ? TOKENS.ink : TOKENS.body,
                    fontSize: TYPE.indexItem,
                    lineHeight: 1.6,
                  } as React.CSSProperties
                }
              >
                <Segments segments={segments} i={5 + p} />
              </p>
            ))}

            <dl
              ref={ledgerRef}
              data-reveal="rise"
              className="mt-6 grid grid-cols-2 gap-x-8 border-t"
              style={
                { "--i": 6, borderColor: TOKENS.ink } as React.CSSProperties
              }
            >
              {f.counts.map((c, n) => (
                <div
                  key={c.label}
                  className="grid grid-cols-[62px_1fr] items-baseline gap-1.5 border-b py-2.5"
                  style={{ borderColor: TOKENS.line }}
                >
                  <dd
                    className="tabular-nums"
                    style={{
                      fontFamily: "var(--font-grotesk)",
                      color: TOKENS.ink,
                      fontSize: "28px",
                      fontWeight: 700,
                      lineHeight: 1,
                      letterSpacing: "-0.03em",
                    }}
                  >
                    <CountUp
                      to={c.n}
                      run={arrived && !reduced}
                      delay={380 + n * 60}
                    />
                  </dd>
                  <dt
                    style={{
                      color: TOKENS.body,
                      fontSize: TYPE.body,
                      lineHeight: 1.4,
                    }}
                  >
                    {c.label}
                  </dt>
                </div>
              ))}
            </dl>

            <div
              data-reveal="rise"
              style={{ "--i": 7 } as React.CSSProperties}
              className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-4"
            >
              <button
                type="button"
                onClick={() => setLightbox(0)}
                className="link-arrow inline-flex min-h-11 items-center gap-2 rounded-full bg-[#0A0A0A] px-6 text-[14.5px] font-medium text-white transition-colors duration-300 hover:bg-[#333333] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                {f.galleryLabel}
                <span aria-hidden="true" className="arrow">
                  →
                </span>
              </button>
              <a
                href={f.contactHref}
                className="link-arrow relative inline-flex items-center gap-2 border-b pb-0.5 transition-colors duration-300 before:absolute before:-inset-x-1 before:-inset-y-3 before:content-[''] hover:border-[#767676] hover:text-[#767676] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
                style={{
                  borderColor: TOKENS.ink,
                  color: TOKENS.ink,
                  fontSize: TYPE.ui,
                  ...TYPE_STYLE.ui,
                }}
              >
                {f.contactLabel}
                <span aria-hidden="true" className="arrow">
                  →
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <GalleryLightbox
        open={lightbox !== null}
        onClose={() => setLightbox(null)}
        shots={ALLY_WORKFLOWS}
        title="Ally Virtual PH"
        startIndex={lightbox ?? 0}
      />
    </section>
  );
}

/* A paragraph as plain text and marked phrases. Each mark sweeps in a beat
   after the one before it, in reading order. */
function Segments({ segments, i }: { segments: Segment[]; i: number }) {
  let marks = 0;
  return (
    <>
      {segments.map((s, n) =>
        typeof s === "string" ? (
          <span key={n}>{s}</span>
        ) : (
          <span
            key={n}
            className="mark"
            style={{ "--i": i + marks++ * 2 } as React.CSSProperties}
          >
            {s.mark}
          </span>
        ),
      )}
    </>
  );
}

/* Counts from zero to `to` once, when `run` turns true. The server and the
   first client render both show the real number, so nothing is ever wrong
   without JavaScript or before the section arrives; tabular figures and a
   fixed column keep the row from shifting while the digits change. */
function CountUp({
  to,
  run,
  delay,
}: {
  to: number;
  run: boolean;
  delay: number;
}) {
  const [value, setValue] = useState(to);

  useEffect(() => {
    if (!run) return;
    let raf = 0;
    setValue(0);
    const timer = window.setTimeout(() => {
      const t0 = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / COUNT_MS);
        /* Decelerating: quick off the mark, slow into the final figure. */
        setValue(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, delay);
    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
      setValue(to);
    };
  }, [run, to, delay]);

  return <>{value}</>;
}
