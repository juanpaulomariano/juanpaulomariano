"use client";

import { useEffect, useState } from "react";
import { useReveal } from "@/hooks/useReveal";
import GalleryLightbox from "@/components/gallery-lightbox";
import SiteFrame from "@/components/site-frame";
import { TOKENS, TYPE, TYPE_STYLE } from "@/lib/tokens";
import { FORMS, FORM_SETS, type ClientSet } from "@/lib/forms";
import type { Shot } from "@/lib/works";

/* ────────────────────────────────────────────────────────────────────────────
   Forms (section 07) — MOCK, not approved, not pushed.

   One block per client: the client's logo and name on a hairline, then that
   client's pieces as a row of equal frames. A frame is the same SiteFrame
   the Web Design section uses, so a visitor who learned "hover scrolls,
   click opens" one section earlier already knows how this one works.

   The forms keep their own colours. The page stays black and white around
   them, which is what makes the client's red read as the client's.

   Why captures and not live embeds: see lib/forms.ts.
──────────────────────────────────────────────────────────────────────────── */

export default function Forms() {
  const [reduced, setReduced] = useState(false);
  const reveal = useReveal<HTMLDivElement>();

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <section
      id="forms"
      className="px-6 py-20 sm:px-10 sm:py-24"
      style={{ background: TOKENS.white }}
    >
      <div ref={reveal} className="mx-auto max-w-[1320px]">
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
              07
            </span>
          </div>
        </div>

        <h2
          data-reveal="rise"
          className="mt-8 text-balance"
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
          <span className="block" style={{ color: TOKENS.muted }}>
            {FORMS.titleTop}
          </span>
          <span className="block">{FORMS.titleBottom}</span>
        </h2>

        <p
          data-reveal="rise"
          className="mt-5 max-w-[62ch]"
          style={
            {
              "--i": 3,
              color: TOKENS.body,
              fontSize: TYPE.lead,
              ...TYPE_STYLE.lead,
            } as React.CSSProperties
          }
        >
          {FORMS.lead}
        </p>

        {FORM_SETS.map((set, n) => (
          <ClientBlock key={set.key} set={set} reduced={reduced} order={4 + n} />
        ))}
      </div>
    </section>
  );
}

function ClientBlock({
  set,
  reduced,
  order,
}: {
  set: ClientSet;
  reduced: boolean;
  order: number;
}) {
  const [open, setOpen] = useState<number | null>(null);

  const shots: Shot[] = set.pieces.map((p) => ({
    src: p.capture.src,
    label: p.name,
    caption: p.note,
  }));

  const forms = set.pieces.filter((p) => p.kind === "form").length;

  return (
    <div
      data-reveal="rise"
      className="mt-14 lg:mt-16"
      style={{ "--i": order } as React.CSSProperties}
    >
      {/* Client line: logo, name, count. The logo is shown in its own
          colours at a fixed height; it is the only colour outside the frames. */}
      <div
        className="flex items-end justify-between gap-6 border-b pb-4"
        style={{ borderColor: TOKENS.line }}
      >
        <div className="flex items-center gap-4">
          <img
            src={set.logo.src}
            width={set.logo.width}
            height={set.logo.height}
            alt={`${set.client} logo`}
            className="h-12 w-auto sm:h-14"
            loading="lazy"
            decoding="async"
          />
          <div>
            <div
              style={{
                fontFamily: "var(--font-grotesk)",
                color: TOKENS.ink,
                fontSize: TYPE.indexItem,
                ...TYPE_STYLE.indexItem,
              }}
            >
              {set.client}
            </div>
            <div
              style={{
                color: TOKENS.muted,
                fontSize: TYPE.small,
                ...TYPE_STYLE.small,
              }}
            >
              {set.sector}
            </div>
          </div>
        </div>
        <span
          className="shrink-0 tabular-nums"
          style={{
            color: TOKENS.muted,
            fontSize: TYPE.micro,
            ...TYPE_STYLE.micro,
          }}
        >
          {forms} forms
        </span>
      </div>

      <div className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {set.pieces.map((piece, i) => (
          <article key={piece.key}>
            <SiteFrame
              capture={piece.capture}
              aspect="4 / 5"
              radius={0}
              reduced={reduced}
              label={`View the full ${piece.name} form`}
              onOpen={() => setOpen(i)}
            />
            <div className="mt-4 flex items-baseline justify-between gap-4">
              <h3
                style={{
                  fontFamily: "var(--font-grotesk)",
                  color: TOKENS.ink,
                  fontSize: TYPE.indexItem,
                  ...TYPE_STYLE.indexItem,
                }}
              >
                {piece.name}
              </h3>
              <span
                className="shrink-0 tabular-nums"
                style={{
                  color: TOKENS.muted,
                  fontSize: TYPE.micro,
                  ...TYPE_STYLE.micro,
                }}
              >
                {piece.fields} fields
              </span>
            </div>
            <p
              className="mt-1.5 max-w-[46ch]"
              style={{
                color: TOKENS.body,
                fontSize: TYPE.small,
                ...TYPE_STYLE.small,
              }}
            >
              {piece.note}
            </p>
          </article>
        ))}
      </div>

      {/* Why there is no consent checkbox. Stated, not left for a visitor
          who knows forms to wonder about. */}
      <div
        className="mt-10 grid gap-2 border-t pt-5 sm:grid-cols-[200px_1fr] sm:gap-8"
        style={{ borderColor: TOKENS.line }}
      >
        <div
          style={{
            fontFamily: "var(--font-grotesk)",
            color: TOKENS.ink,
            fontSize: TYPE.body,
            fontWeight: 600,
          }}
        >
          {FORMS.internalLabel}
        </div>
        <p
          className="max-w-[72ch]"
          style={{
            color: TOKENS.body,
            fontSize: TYPE.small,
            ...TYPE_STYLE.small,
          }}
        >
          {FORMS.internalNote}
        </p>
      </div>

      <GalleryLightbox
        open={open !== null}
        onClose={() => setOpen(null)}
        shots={shots}
        title={set.client}
        startIndex={open ?? 0}
      />
    </div>
  );
}
