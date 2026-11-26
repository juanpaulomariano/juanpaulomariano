import ChatAi from "@/components/chat-ai";
import ConversationAi from "@/components/conversation-ai";
import Featured from "@/components/featured";
import FinalCta from "@/components/final-cta";
import Hero from "@/components/hero";
import SelectedWorks from "@/components/selected-works";
import WebDesign from "@/components/web-design";
import Whitelabel from "@/components/whitelabel";

/* Page rhythm is deliberate: airy white hero, one dark work section as the
   single visual reset, then white for the rest.

   Featured sits directly under the hero. It is the one item on the page that
   is a named business in production at an address the visitor can open, so
   it is the shortest route from the hero's claim to proof; everything after
   it is demonstration. It stays white, so the dark Selected Work section is
   still the page's only reset, one section later than before. See the note
   in featured.tsx.

   Conversation AI sits directly after Selected Work on purpose: Selected Work
   claims these systems hold real conversations, and this is where a reader who
   just read that claim gets to hear one.

   Chat AI follows it so the two conversation demos sit together — the same
   Bright Hollow receptionist on the phone, then on the website.

   Web Design comes after the conversation pair because it widens the claim:
   the sections before it argue that the automation works, and this one says
   the same hands also built the sites it runs on. Its hierarchy is
   deliberately inverted (small heading, dominant visuals) so that five
   text-left/visual-right sections in a row do not read as a template — see
   the note in web-design.tsx.

   White-label and the close come after, once the machine has been shown
   working. */
export default function Home() {
  return (
    <main>
      <Hero />
      <Featured />
      <SelectedWorks />
      <ConversationAi />
      <ChatAi />
      <WebDesign />
      <Whitelabel />
      <FinalCta />
    </main>
  );
}
