"use client";

import { useEffect, useState } from "react";
import { useReveal } from "@/hooks/useReveal";
import EmailsRow from "@/components/emails-row";
import GalleryLightbox from "@/components/gallery-lightbox";
import SiteFrame from "@/components/site-frame";
import { TOKENS, TYPE, TYPE_STYLE } from "@/lib/tokens";
import { FORMS, FORM_SETS, type ClientSet, type Piece } from "@/lib/forms";
import type { Shot } from "@/lib/works";

/* ────────────────────────────────────────────────────────────────────────────
   Forms (section 07) — live since 2026-12-10.

   One block per client: the client's logo and name on a hairline, then that
   client's pieces as a row of equal frames (clients with one form each
   share one row, see SharedRow). A frame is the same SiteFrame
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

        {groupSets(FORM_SETS).map((group, n) =>
          group.length === 1 ? (
            <ClientBlock
              key={group[0].key}
              set={group[0]}
              reduced={reduced}
              order={4 + n}
            />
          ) : (
            <SharedRow
              key={group.map((s) => s.key).join("+")}
              sets={group}
              reduced={reduced}
              order={4 + n}
            />
          ),
        )}
      </div>

      {/* The emails block is its own reveal group, OUTSIDE the container
          above: adding ~4000px to that container pushed its intersection
          ratio under useReveal's 0.2 threshold on small screens, so the
          whole section stayed at opacity 0 on a phone. See emails-row.tsx,
          which observes itself with a lower threshold instead. */}
      <EmailsRow order={1} />
    </section>
  );
}

/* Clients with one form each are shown together in one row, each column
   under its own brand line, so a single form never sits alone in a row of
   three. A client with two or more forms keeps its own block. */
function groupSets(sets: ClientSet[]): ClientSet[][] {
  const out: ClientSet[][] = [];
  for (const set of sets) {
    const last = out[out.length - 1];
    const single = set.pieces.length === 1;
    if (single && last && last.length >= 1 && last[0].pieces.length === 1) {
      last.push(set);
    } else {
      out.push([set]);
    }
  }
  return out;
}

function ClientLine({ set, compact }: { set: ClientSet; compact?: boolean }) {
  const forms = set.pieces.filter((p) => p.kind === "form").length;
  return (
    /* Logo, name, count. The logo is shown in its own colours at a fixed
       height; it is the only colour outside the frames. */
    <div
      className="flex items-end justify-between gap-6 border-b pb-4"
      style={{ borderColor: TOKENS.line }}
    >
      <div className="flex min-w-0 items-center gap-4">
        <img
          src={set.logo.src}
          width={set.logo.width}
          height={set.logo.height}
          alt={`${set.client} logo`}
          className={compact ? "h-10 w-auto sm:h-12" : "h-12 w-auto sm:h-14"}
          loading="lazy"
          decoding="async"
        />
        <div className="min-w-0">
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
      {/* In a shared row every client has one form, so the count is noise. */}
      {!compact && (
        <span
          className="shrink-0 tabular-nums"
          style={{
            color: TOKENS.muted,
            fontSize: TYPE.micro,
            ...TYPE_STYLE.micro,
          }}
        >
          {forms} {forms === 1 ? "form" : "forms"}
        </span>
      )}
    </div>
  );
}

function PieceCard({
  piece,
  reduced,
  onOpen,
}: {
  piece: Piece;
  reduced: boolean;
  onOpen: () => void;
}) {
  return (
    <>
      <SiteFrame
        capture={piece.capture}
        aspect="4 / 5"
        radius={0}
        reduced={reduced}
        label={`View the full ${piece.name} form`}
        onOpen={onOpen}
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
    </>
  );
}

function toShot(p: Piece): Shot {
  return { src: p.capture.src, label: p.name, caption: p.note };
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

  return (
    <div
      data-reveal="rise"
      className="mt-14 lg:mt-16"
      style={{ "--i": order } as React.CSSProperties}
    >
      <ClientLine set={set} />

      <div className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {set.pieces.map((piece, i) => (
          <article key={piece.key}>
            <PieceCard
              piece={piece}
              reduced={reduced}
              onOpen={() => setOpen(i)}
            />
          </article>
        ))}
      </div>

      <GalleryLightbox
        open={open !== null}
        onClose={() => setOpen(null)}
        shots={set.pieces.map(toShot)}
        title={set.client}
        startIndex={open ?? 0}
      />
    </div>
  );
}

/* Two or three single-form clients in one row. On desktop the row is as
   wide as two of the three columns above it and centred, so every frame in
   the section is the same size. */
function SharedRow({
  sets,
  reduced,
  order,
}: {
  sets: ClientSet[];
  reduced: boolean;
  order: number;
}) {
  const [open, setOpen] = useState<number | null>(null);
  const pieces = sets.map((s) => s.pieces[0]);
  const narrow = sets.length === 2;

  return (
    <div
      data-reveal="rise"
      className={
        "mt-14 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:mt-16 " +
        (narrow
          ? "lg:mx-auto lg:max-w-[calc((100%-4rem)*2/3+2rem)]"
          : "lg:grid-cols-3")
      }
      style={{ "--i": order } as React.CSSProperties}
    >
      {/* Each column is a 2-row subgrid (brand line, form) so the brand
          lines share one height and the frames start level even when one
          client's name wraps to two lines. */}
      {sets.map((set, i) => (
        <article
          key={set.key}
          className="row-span-2 grid grid-rows-[subgrid] [&:not(:first-child)]:mt-6 sm:[&:not(:first-child)]:mt-0"
        >
          <ClientLine set={set} compact />
          <div>
            <PieceCard
              piece={pieces[i]}
              reduced={reduced}
              onOpen={() => setOpen(i)}
            />
          </div>
        </article>
      ))}

      <GalleryLightbox
        open={open !== null}
        onClose={() => setOpen(null)}
        shots={pieces.map(toShot)}
        title={open !== null ? sets[open].client : sets[0].client}
        startIndex={open ?? 0}
      />
    </div>
  );
}
