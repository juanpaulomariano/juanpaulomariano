/* ────────────────────────────────────────────────────────────────────────────
   Featured build (section 02): the work the owner is proudest of.

   That work is the complete Ally Virtual PH SYSTEM, built on GoHighLevel and
   n8n: its workflows, pipelines, payments, invoices and documents. It is not
   the allyvirtual.io website; an earlier version of this section showed the
   website and was wrong.

   ONE object, not an array. To feature a different build later, replace the
   object; the layout does not change.

   ── Wording ──
   Plain sentences, the way a person explains their own work. The paragraphs
   below started from the owner's own sentence and were only tidied. Do not
   make them cleverer. See CLAUDE.md, "Every word is written to convert".

   ── Numbers ──
   Every count here was read from the live account and from n8n on
   2026-11-27: 75 published workflows, 9 pipelines with 42 stages, 49 tags,
   61 custom fields, and 12 n8n workflows tagged for this system. They change
   when the system changes. Re-read them before editing, and keep the 75 in
   step with lib/ally-workflows.ts, which holds one entry per workflow.

   ── Marked words ──
   A paragraph is a list of segments. A plain string is plain text;
   `{ mark: "…" }` is a phrase the section highlights (ink behind white
   text, swept in when the section arrives). Mark the few facts a skimming
   visitor must not miss. Three is already a lot.

   ── The SOP ──
   The team's operating guide and the written documentation exist and the
   copy says so. They are private and are never uploaded here.
──────────────────────────────────────────────────────────────────────────── */

export type Segment = string | { mark: string };

export type FeaturedCount = {
  n: number;
  label: string;
};

export type Featured = {
  /** The line that says why this section exists. Shown as a marked label. */
  label: string;
  /** First heading line, muted: the name. */
  titleTop: string;
  /** Second heading line, ink: what it is. */
  titleBottom: string;
  paragraphs: Segment[][];
  /** Shown as a two-column ledger, so keep the count even. */
  counts: FeaturedCount[];
  frame: {
    /** Left of the strip above the image. */
    label: string;
    /** Right of the strip: what it is built on. */
    stack: string;
  };
  image: {
    src: string;
    width: number;
    height: number;
    alt: string;
    caption: string;
    /** `label` of the workflow in lib/ally-workflows.ts that the image shows,
        so clicking the image opens the gallery on that workflow. */
    workflow: string;
  };
  /** Opens the gallery of every workflow. */
  galleryLabel: string;
  /** The way to get in touch. */
  contactLabel: string;
  contactHref: string;
};

export const FEATURED: Featured = {
  label: "The work I’m proudest of",
  titleTop: "Ally Virtual PH.",
  titleBottom: "An all-in-one GoHighLevel + n8n system.",
  paragraphs: [
    [
      "Ally Virtual PH is an all-in-one system built on GoHighLevel and n8n. It has ",
      { mark: "75 workflows" },
      " running at the same time, handling the daily operations of the business: new leads, sales, onboarding, projects, payments, invoices, documents and support.",
    ],
    [
      "Its ",
      { mark: "9 pipelines and 42 stages" },
      " follow how the team works every day. ",
      { mark: "I built all of it" },
      ", and I wrote the SOP and the documentation the team uses.",
    ],
  ],
  counts: [
    { n: 75, label: "workflows" },
    { n: 12, label: "n8n workflows" },
    { n: 9, label: "pipelines" },
    { n: 42, label: "pipeline stages" },
    { n: 49, label: "tags" },
    { n: 61, label: "custom fields" },
  ],
  frame: {
    label: "Live system",
    stack: "GoHighLevel + n8n",
  },
  image: {
    src: "/ally-system/hero-10-10.webp",
    width: 1676,
    height: 882,
    alt: "The workflow 10.10 Agreement Signed, open in the GoHighLevel workflow builder",
    caption: "One of the 75 workflows, taken from the live account.",
    workflow: "10.10 Agreement Signed - Advance",
  },
  galleryLabel: "See all 75 workflows",
  contactLabel: "Work with me",
  contactHref: "#contact",
};
