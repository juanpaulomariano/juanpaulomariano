import type { Capture } from "@/lib/sites";

/* ────────────────────────────────────────────────────────────────────────────
   Forms (section 07) — forms built in GoHighLevel for client teams. The
   marketing emails shown below the form blocks live in lib/emails.ts: they
   got their own file and layout (full-length, never cropped, sideways row)
   instead of slotting in as pieces here, because every email brand is its
   own one-piece "client" and the owner's rule is that an email is shown
   whole. `kind` stays on Piece for a future newsletter under a client.

   Live since 2026-12-10 (Mapecon). Copperline added the same day. Each
   Mapecon `note` is written from the owner's as-built record of the Mapecon
   build (WORKFLOWS_BUILT.md and INTAKE_FORM_HANDOVER.md in the "Mapecon PH
   Demo for 21st" project): who fills the form in, and what the submit
   starts. "44 branches" is from the same record. Staff names in that record
   are never used here.

   ── Consent ──
   New Inquiry got 2 consent checkboxes on 2026-12-10, at the owner's
   request, because Mapecon calls, texts and emails (including marketing)
   the customers logged through it: a required T&C box ("contacted about
   this inquiry", query key terms_and_conditions) and an optional checkbox
   custom field Marketing Consent (contact.marketing_consent, folder Mapecon
   Intake), kept separate so marketing goes only to customers who said yes.
   The two request forms have none: staff-only, no customer data. A note
   saying so used to sit under the forms; the owner had it removed on
   2026-12-10.

   ── How a piece is shown ──
   Each piece is one full-length capture of the PUBLIC form page
   (api.leadconnectorhq.com/widget/form/{id}), taken at 500 CSS px wide and
   2x, then cropped just below the last element. Captures are empty forms:
   placeholders only, no submissions, no open dropdowns, so no staff or
   customer names appear.

   They are captures, not live embeds, on purpose. These forms live in the
   client's own sub-account and are wired to their workflows: a portfolio
   visitor who typed into a live embed would create a real lead or a real
   task for the client's staff.

   ── Client names ──
   lib/sites.ts keeps client names OUT of page text. This section is the
   exception the owner asked for (2026-12-09): the client's logo and name are
   shown. Confirm with the client before this ships.

   `fields` is the number of inputs visible on the public form, counted from
   the capture. Re-count when a form changes.
──────────────────────────────────────────────────────────────────────────── */

export type PieceKind = "form" | "email" | "newsletter";

export type Piece = {
  key: string;
  kind: PieceKind;
  /** The form's own title, as its users see it. */
  name: string;
  /** Who fills it in and what it is for. One sentence. */
  note: string;
  /** Inputs visible on the public form. */
  fields: number;
  capture: Capture;
};

export type ClientSet = {
  key: string;
  client: string;
  sector: string;
  logo: { src: string; width: number; height: number };
  pieces: Piece[];
};

export const FORMS = {
  titleTop: "Forms and emails built in GoHighLevel,",
  titleBottom: "styled to the client's brand.",
  lead: "3 internal forms for Mapecon Pest Control, a company with 44 branches, and 2 customer-facing forms for brands I made up: a signup for Copperline, a coffee roaster, and a booking form for Tallow Creek, a heating and air company. Hover a form to scroll it. Click to see it in full.",
} as const;

export const FORM_SETS: ClientSet[] = [
  {
    key: "mapecon",
    client: "Mapecon Pest Control",
    sector: "Pest control, Philippines",
    logo: { src: "/logos/mapecon.png", width: 408, height: 196 },
    pieces: [
      {
        key: "inquiry",
        kind: "form",
        name: "New Inquiry",
        note: "Head office logs every inquiry that comes in by call, SMS, Viber or walk-in, with the customer's consent. On submit, n8n checks the client database and routes the lead to an account manager or to the right branch.",
        fields: 10,
        capture: {
          src: "/forms/mapecon/inquiry.webp",
          width: 1000,
          height: 2928,
          scrollSeconds: 5,
        },
      },
      {
        key: "branch-request",
        kind: "form",
        name: "Branch Request",
        note: "A branch asks head office for signage, flyers or brochures. On submit, a card opens on the Requests board under For Task Assignment, and head office gets an email and an in-app alert.",
        fields: 11,
        capture: {
          src: "/forms/mapecon/branch-request.webp",
          width: 1000,
          height: 3670,
          scrollSeconds: 7,
        },
      },
      {
        key: "task",
        kind: "form",
        name: "Assign a Task",
        note: "A manager gives a task to someone on the team. It lands on the same board under Pending Request, and in that person's to-do list with the date it is needed by.",
        fields: 4,
        capture: {
          src: "/forms/mapecon/task.webp",
          width: 1000,
          height: 1946,
          scrollSeconds: 3,
        },
      },
    ],
  },
  {
    /* Copperline is a demonstration brand (logo, stamp and copy made for this
       portfolio on 2026-12-10), so the lead says so. The form is real and
       live in the owner's own sub-account: assets/copperline-tasting-form.md
       is the spec, assets/brands/copperline/tasting-form.css the styling.
       The address on the form is invented. */
    key: "copperline",
    client: "Copperline Coffee Roasters",
    sector: "Coffee roaster, demo brand",
    logo: { src: "/logos/copperline.png", width: 456, height: 180 },
    pieces: [
      {
        key: "tasting-night",
        kind: "form",
        name: "Tasting Night signup",
        note: "A customer books seats for a Thursday tasting night: pick a night, pick 1 to 4 seats, and a name field opens for each extra guest. The required box covers the booking emails and texts. The newsletter box is separate and optional.",
        fields: 10,
        capture: {
          /* 3x, not 2x: the lightbox's zoom mode shows native pixels, and
             the 2x capture looked jagged on the stub's notches there.
             Recaptured 2026-12-10 with a TRANSPARENT page: the webp is the
             ticket alone, edge to edge, so the frame's own grey shows
             through the notch holes and the rounded corners. A kraft strip
             around the ticket looked wrong in the frame. */
          src: "/forms/copperline/tasting-night.webp",
          width: 1500,
          height: 5511,
          scrollSeconds: 7,
        },
      },
    ],
  },
  {
    /* Tallow Creek is the second demonstration brand (logo, towns, prices and
       copy made for this portfolio; the knowledge base is
       assets/tallow-creek-knowledge-base.md). The form is real and live in
       the owner's own sub-account (form id drXZixfoOQMHArp0Lz7z);
       assets/brands/tallow-creek/book-a-visit.css is the styling. The phone
       number is invented.

       This replaced a 6-step dark survey on 2026-12-10: the owner wanted one
       short page in the brand's own colours instead. The first short version
       was plain inputs and dropdowns; the owner's audit the same day said it
       lacked visuals, so v2 added a navy hero band, trust chips, the three
       visit types as price cards and the arrival windows as pills. Captured
       at 500 CSS px and 3x with a transparent page, like Copperline, so the
       sheet sits edge to edge in the frame. */
    key: "tallow-creek",
    client: "Tallow Creek Heating & Air",
    sector: "HVAC contractor, demo brand",
    logo: { src: "/logos/tallow-creek.png", width: 472, height: 136 },
    pieces: [
      {
        key: "book-a-visit",
        kind: "form",
        name: "Book a visit",
        note: "A homeowner books a technician in one short page. The three visit types are price cards ($89 repair, $119 tune-up, free estimate) so the cost is settled before the first field, the arrival windows are four pills, and the only checkbox is consent to be contacted about the visit. A safety line sends a gas smell to the phone, not the form.",
        fields: 7,
        capture: {
          src: "/forms/tallow-creek/book-a-visit.webp",
          width: 1500,
          height: 4278,
          scrollSeconds: 5,
        },
      },
    ],
  },
];
