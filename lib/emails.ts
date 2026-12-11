/* ────────────────────────────────────────────────────────────────────────────
   Emails (section 07, below the forms) — marketing emails built in
   GoHighLevel's email builder, added 2026-12-12.

   All four brands are invented for this portfolio (Copperline is the same
   demo brand as the Tasting Night form above; Honeyrue, Wickhollow and
   Longline exist only in these emails). Every price, date and count in a
   `note` below is read from the email itself — re-read the email before
   changing one.

   ── How an email is shown ──
   One full-length capture per email, rendered at 600 CSS px (the email's
   native width) and 2x from the as-built HTML in assets/brands/{key}/email/.
   The owner's rule (2026-12-12): emails are never cropped — the page shows
   the whole thing, top to footer. The row scrolls sideways instead, and a
   click opens the same lightbox the forms use.

   How the emails themselves are built: the photo sections are designed as
   HTML, rendered to images and uploaded to the account's media library; the
   headings, body copy, buttons and the unsubscribe link between them are
   live text blocks in the GoHighLevel template, so the email still reads
   with images off. The templates are saved in the owner's own sub-account;
   none have been sent to a list.
──────────────────────────────────────────────────────────────────────────── */

export type EmailPiece = {
  key: string;
  /** The invented brand the email is for. */
  brand: string;
  sector: string;
  /** What the email is, as a name. */
  name: string;
  /** What is in it. Every figure comes from the email itself. */
  note: string;
  capture: { src: string; width: number; height: number };
};

export const EMAILS = {
  title: "Emails",
  count: "4 emails",
  lead: "4 marketing emails for brands I made up, built in GoHighLevel's email builder. The photo sections are designed in HTML and rendered to images; the headings, buttons and the unsubscribe link between them are live text, so each email still reads with images off. Every email is shown in full, nothing cropped. Scroll sideways for the rest, click one to read it at full size.",
} as const;

export const EMAIL_PIECES: EmailPiece[] = [
  {
    key: "copperline",
    brand: "Copperline Coffee Roasters",
    sector: "Coffee roaster, demo brand",
    name: "Tasting Night invite",
    note: "The invite that fills the Tasting Night form above: five coffees at one table, 16 seats a night, $15 at the door. The three date buttons and both Save my seat buttons go to the signup form.",
    capture: { src: "/emails/copperline.webp", width: 1152, height: 5396 },
  },
  {
    key: "honeyrue",
    brand: "Honeyrue",
    sector: "Tinted lip balm, demo brand",
    name: "New shades launch",
    note: "A launch email for a tinted lip balm: three new shades join the first two, the shade chart runs all five sheer to bold, and launch pricing is $12 a stick or any 3 for $30 until Sunday.",
    capture: { src: "/emails/honeyrue.webp", width: 1200, height: 6676 },
  },
  {
    key: "wickhollow",
    brand: "Wickhollow Candle Co.",
    sector: "Candles, demo brand",
    name: "Last-call sale",
    note: "The end of a holiday sale: 20% off everything until Sunday, four winter scents at $24, a $64 gift trio, and the three order-by dates for Christmas delivery.",
    capture: { src: "/emails/wickhollow.webp", width: 1200, height: 9279 },
  },
  {
    key: "longline",
    brand: "Longline Pilates",
    sector: "Pilates studio, demo brand",
    name: "Opening week invite",
    note: "An opening invitation: every first class free during opening week, 38 classes across 7 days, the two class types explained, and $149 a month for life for the first 50 members.",
    capture: { src: "/emails/longline.webp", width: 1200, height: 8046 },
  },
];
