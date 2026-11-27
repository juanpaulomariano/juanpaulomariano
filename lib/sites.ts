/* ────────────────────────────────────────────────────────────────────────────
   Web Design content — client sites built natively in GoHighLevel. Edit copy,
   image paths and playback IDs here; nothing in this file touches layout.

   Every site ships the same three artefacts, and the section is built around
   exactly these, so do not add a site without all three:

     desktop   a full-page capture of the desktop site (one tall image)
     mobile    a full-page capture of the mobile site (one very tall image)
     video     a desktop scroll-through hosted on Mux, played WITH sound

   Captures live in /public/sites/{key}/ as lossy WebP. Desktop captures are
   downscaled to 1440px wide on the way in (the 2x source is ~2550 wide, which
   is more pixels than any laptop can show and four times the bytes). Mobile
   captures stay at source width, which is already small.

   The full-resolution originals, and the mp4 that was uploaded to Mux, are
   kept in assets/site-sources/{key}/ — same key as here and as /public/sites.
   See the README there for the conversion commands and for why the duration
   below must be read from Mux rather than from the source file.

   `scrollSeconds` is how long the hover-scroll takes to travel the whole
   page. Longer pages need more seconds or the scroll turns into a blur; the
   numbers below were set by eye at roughly 300px of page per second.

   `muxPlaybackId` is a Mux playback ID, never a raw MP4 URL and never an API
   token. Empty means "recording not uploaded yet": the play control still
   shows, and the modal says the recording is on its way.
──────────────────────────────────────────────────────────────────────────── */

export type Capture = {
  /** Path under /public. Empty string renders a placeholder frame. */
  src: string;
  /** Native pixel size of the file, so the frame can reserve the right
      height before the image arrives and the lightbox knows the aspect. */
  width: number;
  height: number;
  /** Seconds for the hover-scroll to travel the full page. */
  scrollSeconds: number;
};

export type Walkthrough = {
  muxPlaybackId: string;
  /** Seconds into the video for the poster frame. */
  posterTime: number;
  /** Length in seconds, shown beside the play control so the visitor knows
      what they are committing to before it opens. */
  seconds: number;
  /** Whether the recording carries audio. When true the control says so,
      because a visitor deserves to know before sound starts. */
  hasSound: boolean;
};

export type Site = {
  /* `key` is internal: it names the folders under /public/sites and
     assets/site-sources. It is never rendered, so it may carry the real
     client name even while the visible copy does not. */
  key: string;
  /* ── Client names are deliberately absent from this type ──────────────
     These sites are shown as work, not as endorsements, and naming a client
     in page text makes this page compete in search for that client's own
     brand name. The screenshots still carry each brand's logo, which is
     unavoidable and fine — Google does not index a logo inside a screenshot
     as page content the way it indexes a heading.

     So `name` is a DESCRIPTIVE label ("Filipino restaurant"), not a client
     name, and there is no `href`: a live link is a stronger brand signal
     than the text ever was, since it tells a crawler these two domains are
     related.

     If a client ever asks to be credited, that is their call to make and the
     fix is to add the name back for that one site — not to assume it. */
  /** What this site IS, used as its heading and in every accessible label.
      A description, never a client name. */
  name: string;
  /** The specific thing it does, sitting beside the name. */
  sector: string;
  /** One or two sentences: what the site does and what makes the walkthrough
      worth playing. Not a feature list, and no client names. */
  note: string;
  desktop: Capture;
  mobile: Capture;
  video: Walkthrough;
};

/** The section's own copy. Kept here so the component holds no prose. */
export const WEB_DESIGN = {
  titleTop: "Designed and built",
  titleBottom: "inside GoHighLevel.",
  lead: "Client sites built natively in the platform that runs the receptionist and the CRM. Hover a page to scroll it. Play the walkthrough for the full experience.",
} as const;

/* The allyvirtual.io website used to be the first entry here. It was taken
   out because it is hand-coded on Vercel, so it does not belong under a
   heading that says "inside GoHighLevel". Section 02 features Ally Virtual
   PH as a SYSTEM (its workflows and pipelines), not as a website, so the
   website is currently shown nowhere on the page. Its captures are still in
   /public/sites/ally-virtual-ph/ if a place for it is wanted later. */
export const SITES: Site[] = [
  {
    key: "ka-ferdie",
    name: "Filipino restaurant",
    sector: "Charcoal kitchen",
    note: "A family kitchen with the full menu on the page, whole-lechon pre-orders, and ordering handed off to a delivery platform. Video backgrounds and a music toggle run throughout, which is why this walkthrough is worth playing with the sound on.",
    desktop: {
      src: "/sites/ka-ferdie/desktop.webp",
      width: 1440,
      height: 4593,
      scrollSeconds: 14,
    },
    mobile: {
      src: "/sites/ka-ferdie/mobile.webp",
      width: 606,
      height: 12733,
      scrollSeconds: 22,
    },
    video: {
      muxPlaybackId: "eVmM84zQOdRX8mVojOBn47YXXMpS9FW70000MvCNZMtGk",
      posterTime: 3,
      seconds: 33,
      hasSound: true,
    },
  },
  {
    key: "banh-mi-oven",
    name: "Vietnamese restaurant",
    sector: "Sandwich counter",
    note: "A kitchen built around its sandwich counter: the menu, the story behind the bread, and ordering all on one page. The shorter build of the two, and the walkthrough shows how it moves.",
    desktop: {
      src: "/sites/banh-mi-oven/desktop.webp",
      width: 1440,
      height: 5245,
      scrollSeconds: 16,
    },
    mobile: {
      src: "/sites/banh-mi-oven/mobile.webp",
      width: 638,
      height: 11014,
      scrollSeconds: 20,
    },
    video: {
      muxPlaybackId: "oZvjU02B02kzy7ALA8tWOShkUduvCIqZY6OmYwhqRybEY",
      posterTime: 2,
      seconds: 19,
      hasSound: true,
    },
  },
];
