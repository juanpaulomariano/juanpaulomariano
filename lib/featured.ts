/* ────────────────────────────────────────────────────────────────────────────
   Featured build (section 02): the one piece of work the page leads with.

   ONE object, not an array. The section exists to say "this is the build I am
   proudest of", and a carousel of proudest builds says nothing. To feature a
   different build later, replace the object; the layout does not change.

   ── Why this build is named and linked when the Web Design sites are not ──
   lib/sites.ts keeps client names out of the page and carries no live links,
   because those are clients' brands and crediting them is their call. This
   one is different on both counts, and the owner decided it (2026-11-27): the
   section is the featured build BY NAME, and the live address is the proof.
   Do not copy the name-and-link treatment back into lib/sites.ts.

   ── Every fact below is checkable against the site's own repository ──
   Hand-coded with no framework and no build step; a Content-Security-Policy
   that allows scripts from the site's own origin only; a booking form that
   posts to an API route, which validates the submission, drops obvious bots
   and forwards it to n8n, which writes the contact to GoHighLevel. If the
   Ally Virtual site changes how any of that works, change the line here. The
   page's rule is that it never claims more than the build does.

   Captures are the same kind as lib/sites.ts (full-page WebP under
   /public/sites/{key}/, sources in assets/site-sources/{key}/), so the types
   are shared. `capturedOn` is shown under the frames: the captures are a
   recording of a site that keeps changing, and the page says so. Retake them
   when the live site changes visibly, and update the month with them.

   The current pair was taken from the live site on 2026-11-27 (desktop at
   1440 CSS px, mobile at 390), replacing the pre-launch captures from
   October. The video is still the October walkthrough.
──────────────────────────────────────────────────────────────────────────── */

import type { Capture, Walkthrough } from "@/lib/sites";

export type FeaturedFact = {
  /** Two or three words: the thing that is true about the build. */
  label: string;
  /** One line that makes the label specific. */
  detail: string;
};

export type Featured = {
  /** Folder name under /public/sites and assets/site-sources. */
  key: string;
  /** The build's real name. Rendered as the second line of the heading. */
  name: string;
  /** The live address as a visitor would type it, with no protocol. */
  domain: string;
  /** The live address as a link. */
  href: string;
  /** First heading line, set in muted. */
  titleTop: string;
  /** The one line that says what the build is. */
  lead: string;
  /** Why this one. Two or three sentences, no feature list. */
  body: string;
  /** Exactly four, shown as a two-by-two ledger under the body. */
  facts: FeaturedFact[];
  /** Month and year the captures were taken, as shown to the visitor. */
  capturedOn: string;
  desktop: Capture;
  mobile: Capture;
  video: Walkthrough;
};

export const FEATURED: Featured = {
  key: "ally-virtual-ph",
  name: "Ally Virtual PH.",
  domain: "allyvirtual.io",
  href: "https://allyvirtual.io",
  titleTop: "The build I’m proudest of.",
  lead: "A hand-coded website for a Philippine automation agency, and the lead system behind its booking form.",
  body: "This is the build where I did both halves: the site a customer lands on, and what catches them after they press Book. The page has to explain a CRM to shop owners without showing them a dashboard, so it follows one customer from her first “hm po?” on Messenger to a booked and reminded visit.",
  facts: [
    {
      label: "Hand-coded",
      detail: "HTML, CSS and JavaScript. No framework, no build step.",
    },
    {
      label: "Locked down",
      detail: "A security policy that runs the site’s own script and nothing else.",
    },
    {
      label: "Booking form",
      detail: "One question at a time, checked on the server before it is saved.",
    },
    {
      label: "Behind the form",
      detail: "n8n writes every lead into GoHighLevel.",
    },
  ],
  capturedOn: "November 2026",
  desktop: {
    src: "/sites/ally-virtual-ph/desktop.webp",
    width: 1440,
    height: 7649,
    scrollSeconds: 24,
  },
  mobile: {
    src: "/sites/ally-virtual-ph/mobile.webp",
    width: 640,
    height: 15078,
    scrollSeconds: 26,
  },
  video: {
    muxPlaybackId: "SKrH01yHTho02zS8rB7pgAccuO7NmssPmzzBY9QLywZnI",
    posterTime: 2,
    seconds: 26,
    hasSound: true,
  },
};
