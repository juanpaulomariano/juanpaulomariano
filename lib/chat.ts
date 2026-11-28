/* ────────────────────────────────────────────────────────────────────────────
   Chat AI (section 05).

   The bot: GoHighLevel Conversation AI ("Nora"), answering for Tallow Creek
   Heating & Air, a demonstration heating and air conditioning company. It
   replaced June, the Bright Hollow Family Dental chat bot, on 2026-11-28.
   Section 04 (the recorded call) is still Bright Hollow, so the two sections
   are now two different businesses: one answered on the phone, one on the
   website.

   It lives in the "Juan Paulo Mariano" sub-account, which is set to Central
   time so the bot offers Central arrival windows. Its prompt, knowledge base
   and widget settings are version-controlled in assets/tallow-creek-*.md,
   because GoHighLevel exposes no API for bot configuration and the live
   values otherwise exist only inside its UI with no history.

   Copy rules inherited from the rest of the site: no invented metrics, no
   "coming soon" theater, and the demonstration-business disclosure travels
   with the business name wherever it appears.
──────────────────────────────────────────────────────────────────────────── */

export const CHAT = {
  titleTop: "Tallow Creek Heating & Air.",
  titleBottom: "Type to its AI agent.",
  /* Short on purpose. This section's text column is the narrow one — the
     panel takes the wide track — so every extra line costs more here than it
     would in section 04. The earlier lead spent two of its three sentences
     explaining sub-account architecture to a reader whose only job is to
     start typing.

     What was cut: "on a client build, voice and chat share one calendar and
     one contact record". That precision existed to stop the section claiming
     a shared calendar it does not have in this demo. The claim is simply
     gone now rather than hedged, which settles the same honesty problem
     without spending three lines on it. Do not reintroduce the plumbing
     here; if it needs saying, it belongs in the receipts, not above the
     thing itself. */
  lead:
    "Nora answers the website chat for a heating and AC company. She answers questions, handles emergencies and books visits into a real calendar. Try it.",
  /** Honest pending state, shown when CHAT_EMBED.enabled is false. */
  pendingNote:
    "The chat agent is being built in GoHighLevel. It goes live here once it is booking reliably.",

  /* ── The panel ──
     The widget loads when the panel scrolls into view rather than on a
     press: it asks for a name and email itself, which is the real friction
     layer, so a second gate in front of it was two doors to the same room. */
  lockedLabel: "Live chat",
  lockedTitle: "Tallow Creek Heating & Air",
  loadingNote: "Loading the chat agent.",

  /* ── The close ──
     The section used to end in silence: a visitor could talk to the live
     agent, be convinced, and then be offered nothing — while section 04,
     which only replays a recording, closes with a bridge to the contact
     form. This arrives after the visitor actually engages, so it reads as a
     response to what they just did rather than a banner that was always
     there. */
  closeText: "Every reply came from one prompt and one knowledge base in GoHighLevel.",
  closeLinkLabel: "Have one built for your business",

  /* Above the panel once the chat is live. Carries the only two facts a
     visitor needs BEFORE typing: this is not a real dentist, and a third
     party reads what they write.

     It used to run three sentences and say "GoHighLevel" three times, which
     was the third telling — the panel header already names the practice and
     the widget's own subtitle already calls it a demonstration. The full
     detail lives at /privacy, linked from the footer, which is where
     someone who wants it will look. */
  liveNote:
    "A real agent, on a demonstration business. What you type goes to GoHighLevel and OpenAI.",

  /* ── Failure states. Neither invents a reason; both leave the visitor
     somewhere useful. ── */
  failedNote:
    "The chat widget didn't load. It runs on GoHighLevel's servers, that's a real dependency, and this is what it looks like when a dependency is down.",

  /** Status words, right side of the panel header. */
  status: {
    loading: "Loading",
    live: "Live",
    failed: "Unavailable",
  },
} as const;

/* ── What the chat agent runs on ────────────────────────────────────────────
   The same grammar as section 04's CAPABILITIES: a plain claim over the
   literal machine names underneath. There it reads check_availability ·
   book_appointment; here it reads the GoHighLevel objects and the knowledge
   base that actually back this widget.

   This exists because section 05's text column ran 225px shorter than its
   panel, which made the live section — the one thing on the page a visitor
   can operate — read as thinner than the recorded one beside it. The honest
   fix was not padding; it was that section 04 had five receipts and section
   04 had none, while both are the same receptionist.

   EVERY LINE IS CHECKABLE against assets/tallow-creek-bot-prompts.md and
   assets/tallow-creek-knowledge-base.md. Nothing here is aspirational: the
   calendar runs two-hour slots in Central time, the knowledge base has 12
   sections, the gas and CO rules are in both the prompt and the knowledge
   base, and the agent is capped at 20 messages per conversation (12 cut a
   full booking short). If a value changes in GoHighLevel, it changes in
   those files and then here.

   DO NOT reintroduce "no confirmation email" here. It was on the last row
   and was cut, for two reasons. It advertises an absence — GoHighLevel
   sends confirmations natively from a calendar setting, so the line read as
   "this build lacks a basic feature" to exactly the visitor deciding
   whether to hire someone to build one. And it was never verified: it came
   from a sentence in the bot's post-booking script, not from checking the
   calendar's notification toggle. The bot saying it mid-conversation is
   honest context for someone who just booked; a ledger row saying it is a
   spec sheet listing what is missing. */
export const CHAT_STACK: { label: string; detail: string }[] = [
  {
    label: "Books into a real calendar",
    detail: "GoHighLevel Conversation AI · two-hour arrival windows, Central time",
  },
  {
    label: "Answers from a written knowledge base",
    detail: "12 sections: services, prices, hours, service area, warranty, safety",
  },
  {
    label: "Handles emergencies first",
    detail: "Gas smell or CO alarm: leave the house, call 911, no booking",
  },
  {
    label: "Bounded on purpose",
    detail: "Conversation capped at 20 messages",
  },
];

/* ── The embed ──────────────────────────────────────────────────────────────
   Config for the live widget, kept as data so the section can be turned off
   in one edit.

   ENTRY: the widget loads when the panel scrolls into view, not on page
   load. It costs ~30 requests to GoHighLevel's CDNs plus their own Google
   Analytics events, so a visitor who never reaches section 05 should never
   pay for it. There is no press gate: the widget asks for a name and email
   before the agent engages, and a second door to the same room was friction
   without a matching gain.

   Abuse defense therefore lives entirely on the GHL side: the 20-message
   limit per conversation, content filters, that name-and-email form, and a
   low-limit card on the wallet — since HighLevel offers NO hard spend cap
   (their own docs state wallet auto-recharge cannot be disabled), the card
   is the only true ceiling.

   `enabled` is the kill switch: false reverts the section to the pending
   state above, so a bad night is one edit away from being over without the
   section looking broken. */
export type ChatEmbedConfig = {
  /** Master switch and kill switch. False ships CHAT.pendingNote. */
  enabled: boolean;
  /** From GHL: Sites → Chat Widget → Get Code. The loader resolves the
      sub-account from this id, so no location id is needed here. */
  widgetId: string;
  /** Loader script and the resources url it is given, kept as data so a GHL
      CDN change is one edit rather than a code change. */
  loaderSrc: string;
  resourcesSrc: string;
  /** Reserved panel height. MUST equal the Custom height set in the GHL
      widget style panel — two systems agreeing by convention is fragile, so
      the convention is named here and checked by eye at verification. */
  heightPx: number;
};

/* Annotated, deliberately NOT `as const`/`satisfies`: either would give
   `enabled` the literal type `false`, which narrows the live branch to
   `never` and silently stops TypeScript checking the code that matters. */
export const CHAT_EMBED: ChatEmbedConfig = {
  enabled: true,
  widgetId: "6b0aec5099b17dec21ad89b3",
  loaderSrc: "https://widgets.leadconnectorhq.com/loader.js",
  resourcesSrc: "https://widgets.leadconnectorhq.com/chat-widget/loader.js",
  /* Matches the Custom height set on the widget in GHL (760 x 416). */
  heightPx: 416,
};
