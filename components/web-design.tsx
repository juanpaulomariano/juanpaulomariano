"use client";

import { useEffect, useRef, useState } from "react";
import { useReveal } from "@/hooks/useReveal";
import GalleryLightbox from "@/components/gallery-lightbox";
import SiteFrame from "@/components/site-frame";
import VideoModal from "@/components/video-modal";
import { TOKENS, TYPE, TYPE_STYLE } from "@/lib/tokens";
import { SITES, WEB_DESIGN, type Site } from "@/lib/sites";
import type { Shot } from "@/lib/works";

/* ────────────────────────────────────────────────────────────────────────────
   Web Design — client sites built in GoHighLevel, one composition per site.

   ── What a visitor can do with a site ──
   Three artefacts, three verbs, in order of how much they ask of the visitor:

     hover    the desktop and mobile captures are full-page screenshots
              cropped into fixed frames, and they scroll on hover. This is the
              gallery convention (One Page Love, Land-book, Siteinspire crop
              full-page captures top-aligned into a fixed ratio); the scroll
              lets a visitor read the whole page without leaving this one.
     click    either frame opens the full capture in the lightbox, which is
              also the touch path, since a phone has no hover.
     play     the walkthrough opens in the video modal WITH sound. It is never
              autoplayed: the recording carries music, browsers block unmuted
              autoplay anyway, and unexpected sound is one of the fastest ways
              to lose a visitor. The control says the length and that it has
              sound, so playing it is an informed choice.

   ── Why this section's hierarchy is inverted ──
   Sections 03-05 each give the argument a text column and the proof a visual
   beside it. Here the argument is one line ("I build the sites too") and the
   proof is the whole width, so the heading drops to TYPE.subsection, sits in
   a band across the top, and the composition takes everything underneath.
   The difference from its neighbours is carried by proportion, not by a new
   colour or a dark ground: the page law (white, one dark section, grotesk
   headings, one accent) is intact.

   ── Why a device composition and not a row of frames ──
   The first build of this section was a row of portrait autoplay loops. The
   assets are not that: a landscape walkthrough with music, plus two full-page
   captures. A desktop frame with the phone overlapping its corner is the
   standard way to show one site across two devices, and it reads as one
   object, which is what lets the eye compare sites when there are several.

   ── Several sites ──
   Sites live on a horizontal snap track, one composition per stop. With one
   site there is no track chrome at all; arrows and the counter appear only
   once a second site exists, the same rule the white-label section uses.

   ── Frames ──
   The desktop frame is a plain hairline rectangle and the phone a rounded
   one: no drawn browser chrome, because the white-label section owns the
   browser-chrome device on this page and repeating it here would blur what
   that section demonstrates.

   The frame itself is components/site-frame.tsx, shared with the featured
   build in section 02 so a capture behaves the same in both places.

   The hover-scroll is pure CSS (see `.site-frame` in globals.css): the image
   translates by (frame height − image height) using container-query units,
   so nothing here measures anything. Under prefers-reduced-motion the frames
   stay still and the lightbox remains the way to see a whole page.
──────────────────────────────────────────────────────────────────────────── */

export default function WebDesign() {
  const [reduced, setReduced] = useState(false);
  const [index, setIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const reveal = useReveal<HTMLDivElement>();
  const multiple = SITES.length > 1;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  /* Keep the counter honest when the visitor scrolls the track by hand
     (trackpad, swipe) rather than with the arrows. */
  useEffect(() => {
    const el = trackRef.current;
    if (!el || !multiple) return;
    const onScroll = () => {
      setIndex(Math.round(el.scrollLeft / el.clientWidth));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [multiple]);

  const go = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({
      left: dir * el.clientWidth,
      behavior: reduced ? "auto" : "smooth",
    });
  };

  return (
    <section
      id="design"
      className="px-6 py-20 sm:px-10 sm:py-24"
      style={{ background: TOKENS.white }}
    >
      <div ref={reveal} className="mx-auto max-w-[1320px]">
        {/* Same hairline + numeral as every other section. The section's
            identity comes from what happens BELOW this, not from breaking
            the page's shared furniture. */}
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
              06
            </span>
          </div>
        </div>

        {/* ── The inverted header: one band, heading left, lead right ── */}
        <div className="mt-8 md:flex md:items-end md:justify-between md:gap-10">
          <h2
            data-reveal="rise"
            className="max-w-[22ch] text-balance"
            style={
              {
                "--i": 2,
                fontFamily: "var(--font-grotesk)",
                color: TOKENS.ink,
                fontSize: TYPE.subsection,
                ...TYPE_STYLE.subsection,
              } as React.CSSProperties
            }
          >
            <span className="block" style={{ color: TOKENS.muted }}>
              {WEB_DESIGN.titleTop}
            </span>
            <span className="block">{WEB_DESIGN.titleBottom}</span>
          </h2>

          <div
            data-reveal="rise"
            className="mt-4 md:mt-0 md:flex md:shrink-0 md:flex-col md:items-end"
            style={{ "--i": 3 } as React.CSSProperties}
          >
            <p
              className="max-w-[44ch] md:text-right"
              style={{
                color: TOKENS.muted,
                fontSize: TYPE.small,
                ...TYPE_STYLE.small,
              }}
            >
              {WEB_DESIGN.lead}
            </p>

            {multiple && (
              <div className="mt-3 flex items-center gap-2">
                <span
                  className="tabular-nums"
                  style={{
                    color: TOKENS.muted,
                    fontSize: TYPE.micro,
                    ...TYPE_STYLE.micro,
                  }}
                >
                  {index + 1} / {SITES.length}
                </span>
                <TrackArrow dir={-1} onClick={() => go(-1)} disabled={index === 0} />
                <TrackArrow
                  dir={1}
                  onClick={() => go(1)}
                  disabled={index === SITES.length - 1}
                />
              </div>
            )}
          </div>
        </div>

        {/* ── The track. One site = one stop; no chrome until there are two. ── */}
        <div
          ref={trackRef}
          data-reveal="rise"
          style={{ "--i": 4 } as React.CSSProperties}
          className={
            multiple
              ? "mt-10 flex snap-x snap-mandatory gap-10 overflow-x-auto overscroll-x-contain scroll-smooth [scrollbar-width:none] lg:mt-12 [&::-webkit-scrollbar]:hidden"
              : "mt-10 lg:mt-12"
          }
          aria-roledescription={multiple ? "carousel" : undefined}
        >
          {SITES.map((site) => (
            <SiteComposition
              key={site.key}
              site={site}
              reduced={reduced}
              inTrack={multiple}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── One site: desktop frame, phone overlapping its corner, caption row ──── */
function SiteComposition({
  site,
  reduced,
  inTrack,
}: {
  site: Site;
  reduced: boolean;
  inTrack: boolean;
}) {
  const [videoOpen, setVideoOpen] = useState(false);
  const [lightbox, setLightbox] = useState<null | 0 | 1>(null);

  /* The lightbox takes Shots; the desktop capture is index 0, mobile 1. */
  const shots: Shot[] = [
    {
      src: site.desktop.src,
      label: "Desktop",
      caption: `${site.name} — the full desktop page.`,
    },
    {
      src: site.mobile.src,
      label: "Mobile",
      caption: `${site.name} — the full mobile page.`,
    },
  ];

  return (
    <article
      className={inTrack ? "w-full shrink-0 snap-start" : "w-full"}
      aria-label={site.name}
    >
      {/* Composition. Width is driven by the viewport HEIGHT so the whole
          thing, caption included, stays inside one laptop screen: at 900px
          tall it comes out around 830px wide, at 1080 it opens up. The
          desktop frame takes ~82% of that width at 16:10; the phone takes
          ~21% at a phone's 9:19.5 and hangs 5% below the desktop's bottom
          edge, which is the padding-bottom on the wrapper. */}
      <div
        className="relative mx-auto"
        style={{
          width: "min(100%, calc((100vh - 420px) * 1.55))",
          minWidth: "min(100%, 560px)",
          paddingBottom: "5%",
        }}
      >
        {/* Desktop */}
        <div className="relative" style={{ width: "82%" }}>
          <SiteFrame
            capture={site.desktop}
            aspect="16 / 10"
            radius={0}
            reduced={reduced}
            label={`View the full desktop page of ${site.name}`}
            onOpen={() => setLightbox(0)}
          />

          {/* The one primary action, sitting on the thing it plays. A sibling
              of the frame button, not a child: no nested interactives. It
              shows even before the recording is on Mux: the modal then
              explains that the walkthrough is not configured yet, which is
              a better first impression than a site with no way to play. */}
            <button
              type="button"
              onClick={() => setVideoOpen(true)}
              className="absolute bottom-4 left-4 flex min-h-11 items-center gap-2.5 rounded-full bg-[#0A0A0A] pl-3 pr-5 text-[13.5px] font-medium text-white transition-colors duration-300 hover:bg-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{ outlineColor: TOKENS.accent }}
            >
              <PlayMark />
              <span>Play the walkthrough</span>
              <span
                className="tabular-nums opacity-70"
                style={{ fontSize: TYPE.micro, fontWeight: 400 }}
              >
                {site.video.seconds}s{site.video.hasSound ? " · sound" : ""}
              </span>
            </button>
        </div>

        {/* Phone. A white ring separates it from the desktop image beneath,
            which is what makes it read as in front rather than pasted on. */}
        <div
          className="absolute bottom-0 right-0"
          style={{
            width: "21%",
            boxShadow: `0 0 0 6px ${TOKENS.white}`,
            borderRadius: "clamp(14px, 2.2vw, 30px)",
          }}
        >
          <SiteFrame
            capture={site.mobile}
            aspect="9 / 19.5"
            radius="clamp(14px, 2.2vw, 30px)"
            reduced={reduced}
            label={`View the full mobile page of ${site.name}`}
            onOpen={() => setLightbox(1)}
          />
        </div>
      </div>

      {/* Caption row: who it is, what it does, where to go next. */}
      <div className="mx-auto mt-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between sm:gap-8" style={{ width: "min(100%, calc((100vh - 420px) * 1.55))", minWidth: "min(100%, 560px)" }}>
        <div className="min-w-0">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span
              style={{
                fontFamily: "var(--font-grotesk)",
                color: TOKENS.ink,
                fontSize: TYPE.indexItem,
                ...TYPE_STYLE.indexItem,
              }}
            >
              {site.name}
            </span>
            <span
              style={{
                color: TOKENS.muted,
                fontSize: TYPE.small,
                ...TYPE_STYLE.small,
              }}
            >
              {site.sector}
            </span>
          </div>
          <p
            className="mt-1.5 max-w-[60ch]"
            style={{
              color: TOKENS.body,
              fontSize: TYPE.small,
              ...TYPE_STYLE.small,
            }}
          >
            {site.note}
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setLightbox(0)}
            className="rounded-full border-[0.5px] border-black/20 px-5 py-2.5 text-[13.5px] font-medium text-[#0A0A0A] transition-colors duration-300 hover:border-black/45 hover:bg-black/[0.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            View the full pages
          </button>
          {/* No "open the live site" link, by design. These sites are shown
              as work without naming the client, and an outbound link to the
              live domain undoes that: it is a stronger association for a
              crawler than the client's name in text ever was. See the note
              on the Site type in lib/sites.ts. */}
        </div>
      </div>

        <VideoModal
          open={videoOpen}
          onClose={() => setVideoOpen(false)}
          playbackId={site.video.muxPlaybackId}
          posterSrc=""
          posterTime={site.video.posterTime}
          title={`${site.name} — walkthrough`}
        />


      <GalleryLightbox
        open={lightbox !== null}
        onClose={() => setLightbox(null)}
        shots={shots}
        title={site.name}
        startIndex={lightbox ?? 0}
      />
    </article>
  );
}

function TrackArrow({
  dir,
  onClick,
  disabled,
}: {
  dir: -1 | 1;
  onClick: () => void;
  disabled: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={dir === -1 ? "Previous site" : "Next site"}
      className="flex h-9 w-9 items-center justify-center rounded-full border-[0.5px] border-black/20 transition-colors duration-300 hover:border-black/45 hover:bg-black/[0.03] disabled:cursor-default disabled:opacity-30 disabled:hover:border-black/20 disabled:hover:bg-transparent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
      style={{ color: TOKENS.ink }}
    >
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
        <path
          d={dir === -1 ? "M9 2 4 7l5 5" : "M5 2l5 5-5 5"}
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}

function PlayMark() {
  return (
    <span
      className="flex h-6 w-6 items-center justify-center rounded-full"
      style={{ background: "rgba(255,255,255,0.14)" }}
      aria-hidden="true"
    >
      <svg width="9" height="10" viewBox="0 0 9 10" fill="currentColor">
        <path d="M0.5 0.8v8.4L8.3 5 0.5 0.8z" />
      </svg>
    </span>
  );
}
