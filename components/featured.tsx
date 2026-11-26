"use client";

import { useEffect, useState } from "react";
import { useReveal } from "@/hooks/useReveal";
import GalleryLightbox from "@/components/gallery-lightbox";
import SiteFrame from "@/components/site-frame";
import VideoModal from "@/components/video-modal";
import { TOKENS, TYPE, TYPE_STYLE } from "@/lib/tokens";
import { FEATURED } from "@/lib/featured";
import type { Shot } from "@/lib/works";

/* ────────────────────────────────────────────────────────────────────────────
   Featured build (section 02): the one piece of work the page leads with.

   ── Why it sits directly under the hero ──
   The hero makes a claim; the sections after it prove it with demonstrations
   (a spec dental practice, recorded calls, client builds shown without their
   names). This is the one item on the page that is a named business, in
   production, at an address the visitor can open. It goes first because it is
   the shortest route from "is any of this real?" to yes.

   ── The proof is the address ──
   The live site refuses to be framed by other origins (it sends
   X-Frame-Options: DENY, correctly), so it cannot be embedded here. What the
   section shows instead is a capture of it, with the live address sitting on
   the frame as a real link. The strip above the desktop frame is a citation,
   not browser chrome: no dots, no buttons. The white-label section owns the
   browser-chrome device on this page.

   ── Layout ──
   Proof on the left, written case on the right: the mirror of Selected Work
   directly below, which puts its text on the left. Below xl it stacks in
   reading order (heading, the site, then the case), so a phone sees the build
   before it is asked to read about it. The grid places three blocks rather
   than two for that reason; do not merge the two text blocks.

   ── Controls ──
   Ruled text links, not pills. A pill on this page means "contact Juan";
   opening someone else's site is not that. The frames are buttons that open
   the full capture in the lightbox (the touch path, since a phone has no
   hover), and the walkthrough opens in the video modal with sound, never
   autoplayed: same contract as Web Design, same components.

   Nothing here loops or plays uninvited. The captures scroll on hover; the
   section's only entrance is the shared blueprint reveal.
──────────────────────────────────────────────────────────────────────────── */

const RULED_LINK =
  "link-arrow relative inline-flex items-center gap-2 border-b pb-0.5 transition-colors duration-300 before:absolute before:-inset-x-1 before:-inset-y-3 before:content-[''] hover:border-[#C0392B] hover:text-[#C0392B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4";

export default function Featured() {
  const [reduced, setReduced] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);
  const [lightbox, setLightbox] = useState<null | 0 | 1>(null);
  const reveal = useReveal<HTMLDivElement>();
  const f = FEATURED;
  const siteName = f.name.replace(/\.$/, "");

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  /* The lightbox takes Shots; the desktop capture is index 0, mobile 1. */
  const shots: Shot[] = [
    {
      src: f.desktop.src,
      label: "Desktop",
      caption: `${siteName}, the full desktop page. Captured ${f.capturedOn}; the live site is at ${f.domain}.`,
    },
    {
      src: f.mobile.src,
      label: "Mobile",
      caption: `${siteName}, the full mobile page. Captured ${f.capturedOn}; the live site is at ${f.domain}.`,
    },
  ];

  return (
    <section
      id="featured"
      className="px-6 py-20 sm:px-10 sm:py-24"
      style={{ background: TOKENS.white }}
    >
      <div ref={reveal} className="mx-auto max-w-[1320px]">
        {/* Same hairline + numeral as every other section. */}
        <div
          data-reveal="draw"
          style={{ "--i": 1, borderColor: TOKENS.ink } as React.CSSProperties}
          className="border-t"
        />
        <div className="pt-5">
          <div className="flex justify-end">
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
        </div>

        <div className="mt-8 xl:mt-6 xl:grid xl:grid-cols-[54fr_46fr] xl:gap-x-14">
          {/* ── Heading and lead. Top of the right column at xl. ── */}
          <div className="xl:col-start-2 xl:row-start-1 xl:self-end">
            <h2
              data-reveal="rise"
              style={
                {
                  "--i": 2,
                  fontFamily: "var(--font-grotesk)",
                  color: TOKENS.ink,
                  fontSize: TYPE.section,
                  ...TYPE_STYLE.section,
                } as React.CSSProperties
              }
            >
              <span
                className="block text-balance"
                style={{ color: TOKENS.muted }}
              >
                {f.titleTop}
              </span>
              <span className="block">{f.name}</span>
            </h2>
            <p
              data-reveal="rise"
              className="mt-5 max-w-[42ch]"
              style={
                {
                  "--i": 3,
                  color: TOKENS.ink,
                  fontSize: TYPE.lead,
                  ...TYPE_STYLE.lead,
                } as React.CSSProperties
              }
            >
              {f.lead}
            </p>
          </div>

          {/* ── The site. Left column at xl, spanning both text rows. ── */}
          <div
            data-reveal="rise"
            style={{ "--i": 3 } as React.CSSProperties}
            className="mt-10 xl:col-start-1 xl:row-span-2 xl:row-start-1 xl:mt-0 xl:self-center"
          >
            {/* The phone hangs 6% below the desktop frame's bottom edge and
                overlaps its right edge; the wrapper's padding reserves that
                overhang so nothing below is covered. */}
            <div className="relative" style={{ paddingBottom: "6%" }}>
              <div style={{ width: "85%" }}>
                {/* Citation strip: what this is a picture of, and where the
                    real one lives. Shares the frame's hairline so the two
                    read as one object. */}
                <div
                  className="flex items-center justify-between gap-4 border border-b-0 px-3.5 py-2.5 sm:px-4"
                  style={{ borderColor: TOKENS.line }}
                >
                  <span
                    className="uppercase tracking-[0.16em]"
                    style={{
                      color: TOKENS.muted,
                      fontSize: TYPE.micro,
                      ...TYPE_STYLE.micro,
                    }}
                  >
                    Live site
                  </span>
                  <a
                    href={f.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${f.domain} in a new tab`}
                    className={RULED_LINK}
                    style={{
                      borderColor: TOKENS.ink,
                      color: TOKENS.ink,
                      fontSize: TYPE.ui,
                      ...TYPE_STYLE.ui,
                    }}
                  >
                    {f.domain}
                    <span aria-hidden="true" className="arrow">
                      →
                    </span>
                  </a>
                </div>
                <SiteFrame
                  capture={f.desktop}
                  aspect="16 / 10"
                  radius={0}
                  reduced={reduced}
                  label={`View the full desktop page of ${siteName}`}
                  onOpen={() => setLightbox(0)}
                />
              </div>

              {/* Phone. The white ring separates it from the desktop image
                  beneath, which is what makes it read as in front. */}
              <div
                className="absolute bottom-0 right-0"
                style={{
                  width: "22%",
                  boxShadow: `0 0 0 6px ${TOKENS.white}`,
                  borderRadius: "clamp(14px, 2.2vw, 28px)",
                }}
              >
                <SiteFrame
                  capture={f.mobile}
                  aspect="9 / 19.5"
                  radius="clamp(14px, 2.2vw, 28px)"
                  reduced={reduced}
                  label={`View the full mobile page of ${siteName}`}
                  onOpen={() => setLightbox(1)}
                />
              </div>
            </div>

            {/* Honest about what the frames are: a recording, dated. */}
            <p
              className="mt-4 max-w-[52ch]"
              style={{
                color: TOKENS.muted,
                fontSize: TYPE.micro,
                ...TYPE_STYLE.micro,
              }}
            >
              Captured from the live site, {f.capturedOn}. Hover a page to
              scroll it; click or tap to open it full size.
            </p>
          </div>

          {/* ── The case, the ledger, the two ways in. Bottom of the right
              column at xl; under the site when stacked. ── */}
          <div className="mt-8 xl:col-start-2 xl:row-start-2 xl:mt-6 xl:self-start">
            <p
              data-reveal="rise"
              className="max-w-[50ch]"
              style={
                {
                  "--i": 4,
                  color: TOKENS.body,
                  fontSize: TYPE.body,
                  ...TYPE_STYLE.body,
                } as React.CSSProperties
              }
            >
              {f.body}
            </p>

            {/* A quiet two-by-two ledger, hairline-separated. No cards, no
                icons: the same grammar as the white-label capabilities. */}
            <dl
              data-reveal="rise"
              className="mt-7 grid gap-x-8 gap-y-5 border-t pt-6 sm:grid-cols-2"
              style={
                { "--i": 5, borderColor: TOKENS.line } as React.CSSProperties
              }
            >
              {f.facts.map((fact) => (
                <div key={fact.label}>
                  <dt
                    style={{
                      color: TOKENS.ink,
                      fontSize: TYPE.small,
                      ...TYPE_STYLE.small,
                    }}
                  >
                    {fact.label}
                  </dt>
                  <dd
                    className="mt-1"
                    style={{
                      color: TOKENS.muted,
                      fontSize: TYPE.micro,
                      ...TYPE_STYLE.micro,
                    }}
                  >
                    {fact.detail}
                  </dd>
                </div>
              ))}
            </dl>

            <div
              data-reveal="rise"
              style={{ "--i": 6 } as React.CSSProperties}
              className="mt-8 flex flex-wrap items-baseline gap-x-8 gap-y-4"
            >
              <a
                href={f.href}
                target="_blank"
                rel="noopener noreferrer"
                className={RULED_LINK}
                style={{
                  borderColor: TOKENS.ink,
                  color: TOKENS.ink,
                  fontSize: TYPE.ui,
                  ...TYPE_STYLE.ui,
                }}
              >
                Visit the live site
                <span aria-hidden="true" className="arrow">
                  →
                </span>
              </a>
              <span className="inline-flex items-baseline gap-3">
                <button
                  type="button"
                  onClick={() => setVideoOpen(true)}
                  className={RULED_LINK}
                  style={{
                    borderColor: TOKENS.ink,
                    color: TOKENS.ink,
                    fontSize: TYPE.ui,
                    ...TYPE_STYLE.ui,
                  }}
                >
                  Play the walkthrough
                  <span aria-hidden="true" className="arrow">
                    →
                  </span>
                </button>
                {/* Length and sound are stated before the visitor commits. */}
                <span
                  className="tabular-nums"
                  style={{
                    color: TOKENS.muted,
                    fontSize: TYPE.micro,
                    ...TYPE_STYLE.micro,
                  }}
                >
                  {f.video.seconds}s{f.video.hasSound ? ", with sound" : ""}
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>

      <VideoModal
        open={videoOpen}
        onClose={() => setVideoOpen(false)}
        playbackId={f.video.muxPlaybackId}
        posterSrc=""
        posterTime={f.video.posterTime}
        title={`${siteName} walkthrough`}
      />

      <GalleryLightbox
        open={lightbox !== null}
        onClose={() => setLightbox(null)}
        shots={shots}
        title={siteName}
        startIndex={lightbox ?? 0}
      />
    </section>
  );
}
