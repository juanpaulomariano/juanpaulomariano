"use client";

import { useState } from "react";
import { useReveal } from "@/hooks/useReveal";
import GalleryLightbox from "@/components/gallery-lightbox";
import { TOKENS, TYPE, TYPE_STYLE } from "@/lib/tokens";
import { EMAILS, EMAIL_PIECES, type EmailPiece } from "@/lib/emails";
import type { Shot } from "@/lib/works";

/* ────────────────────────────────────────────────────────────────────────────
   Emails — the back half of section 07, under the form blocks.

   The owner's one layout rule here (2026-12-12): an email is never cropped.
   So this is not another grid of 4/5 frames — each email is one full-length
   image at its natural height, and the row scrolls sideways instead of the
   page scrolling through four whole emails stacked. The track is the same
   snap pattern Web Design uses, so sideways scrolling is already a learned
   move by this point in the page. A slide is 440px at most — about 73% of
   the email's real size, enough to read the headings — and a click opens
   the same lightbox as the forms, where the email is full size.
──────────────────────────────────────────────────────────────────────────── */

export default function EmailsRow({ order }: { order: number }) {
  const [open, setOpen] = useState<number | null>(null);
  /* Own observer, low threshold: this block is ~4–5000px tall, so at the
     default 0.2 a phone viewport could never show 20% of it at once and the
     reveal would simply never fire. 0.1 fires once about half a screen of
     the block is visible on a phone, a third of a screen on a laptop. */
  const reveal = useReveal<HTMLDivElement>(0.1);

  return (
    <div
      ref={reveal}
      id="emails"
      className="mx-auto mt-16 max-w-[1320px] lg:mt-20"
    >
      <div
        data-reveal="rise"
        style={{ "--i": order } as React.CSSProperties}
      >
      <div
        className="flex items-end justify-between gap-6 border-b pb-4"
        style={{ borderColor: TOKENS.line }}
      >
        <div
          style={{
            fontFamily: "var(--font-grotesk)",
            color: TOKENS.ink,
            fontSize: TYPE.indexItem,
            ...TYPE_STYLE.indexItem,
          }}
        >
          {EMAILS.title}
        </div>
        <span
          className="shrink-0 tabular-nums"
          style={{
            color: TOKENS.muted,
            fontSize: TYPE.micro,
            ...TYPE_STYLE.micro,
          }}
        >
          {EMAILS.count}
        </span>
      </div>

      <p
        className="mt-4 max-w-[62ch]"
        style={{
          color: TOKENS.body,
          fontSize: TYPE.small,
          ...TYPE_STYLE.small,
        }}
      >
        {EMAILS.lead}
      </p>

      {/* The sideways track. Slides keep their natural height, so the row is
          as tall as the tallest email at 440px — that is the point: whole
          emails, one page-scroll. The right-edge fade says there is more. */}
      <div
        className="mt-8 flex snap-x snap-mandatory items-start gap-8 overflow-x-auto overscroll-x-contain pb-2 [mask-image:linear-gradient(to_right,black_calc(100%-3rem),transparent)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        aria-label="4 emails, scroll sideways"
      >
        {EMAIL_PIECES.map((piece, i) => (
          <EmailSlide key={piece.key} piece={piece} onOpen={() => setOpen(i)} />
        ))}
      </div>

      <GalleryLightbox
        open={open !== null}
        onClose={() => setOpen(null)}
        shots={EMAIL_PIECES.map(toShot)}
        title="Emails"
        startIndex={open ?? 0}
      />
      </div>
    </div>
  );
}

function toShot(p: EmailPiece): Shot {
  return { src: p.capture.src, label: `${p.brand} — ${p.name}`, caption: p.note };
}

function EmailSlide({
  piece,
  onOpen,
}: {
  piece: EmailPiece;
  onOpen: () => void;
}) {
  const { capture } = piece;
  return (
    <article className="w-[min(440px,82vw)] shrink-0 snap-start">
      <div
        className="flex items-baseline justify-between gap-4 border-b pb-3"
        style={{ borderColor: TOKENS.line }}
      >
        <h3
          className="min-w-0 truncate"
          style={{
            fontFamily: "var(--font-grotesk)",
            color: TOKENS.ink,
            fontSize: TYPE.indexItem,
            ...TYPE_STYLE.indexItem,
          }}
        >
          {piece.brand}
        </h3>
        <span
          className="shrink-0"
          style={{
            color: TOKENS.muted,
            fontSize: TYPE.micro,
            ...TYPE_STYLE.micro,
          }}
        >
          {piece.sector}
        </span>
      </div>

      <button
        type="button"
        onClick={onOpen}
        aria-label={`Open the ${piece.brand} ${piece.name} email at full size`}
        className="mt-5 block w-full cursor-zoom-in border"
        style={{ borderColor: TOKENS.line }}
      >
        <img
          src={capture.src}
          width={capture.width}
          height={capture.height}
          alt=""
          className="block h-auto w-full"
          loading="lazy"
          decoding="async"
        />
      </button>

      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h4
          style={{
            fontFamily: "var(--font-grotesk)",
            color: TOKENS.ink,
            fontSize: TYPE.indexItem,
            ...TYPE_STYLE.indexItem,
          }}
        >
          {piece.name}
        </h4>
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
  );
}
