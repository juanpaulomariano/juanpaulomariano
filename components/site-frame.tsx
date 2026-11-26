import { EASE, TOKENS, TYPE, TYPE_STYLE } from "@/lib/tokens";
import type { Capture } from "@/lib/sites";

/* A fixed-ratio frame holding a full-page capture, top-cropped, scrolling on
   hover and on keyboard focus. The whole frame is a button that opens the
   capture in the lightbox, which is the touch path and the reduced-motion
   path. `--scroll-ms` feeds the CSS transition in globals.css (`.site-frame`).

   Shared by the featured build (section 02) and Web Design (section 06), so
   a page capture behaves the same way wherever it appears on the site. It
   holds no state and no hooks; the sections that use it are already client
   components. */
export default function SiteFrame({
  capture,
  aspect,
  radius,
  reduced,
  label,
  onOpen,
}: {
  capture: Capture;
  aspect: string;
  radius: number | string;
  reduced: boolean;
  label: string;
  onOpen: () => void;
}) {
  if (!capture.src) {
    return (
      <div
        className="flex w-full items-center justify-center"
        style={{
          aspectRatio: aspect,
          borderRadius: radius,
          background: TOKENS.warm,
          border: `1px solid ${TOKENS.line}`,
        }}
      >
        <span
          style={{
            color: TOKENS.muted,
            fontSize: TYPE.micro,
            ...TYPE_STYLE.micro,
          }}
        >
          Capture to come
        </span>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={label}
      className="site-frame w-full cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
      style={
        {
          aspectRatio: aspect,
          borderRadius: radius,
          background: TOKENS.warm,
          border: `1px solid ${TOKENS.line}`,
          outlineColor: TOKENS.accent,
          "--scroll-ms": reduced ? "0ms" : `${capture.scrollSeconds * 1000}ms`,
          "--return-ease": EASE.move,
        } as React.CSSProperties
      }
    >
      <img
        src={capture.src}
        width={capture.width}
        height={capture.height}
        alt=""
        loading="lazy"
        decoding="async"
        draggable={false}
      />
    </button>
  );
}
