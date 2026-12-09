import ChatAi from "@/components/chat-ai";
import ConversationAi from "@/components/conversation-ai";
import Featured from "@/components/featured";
import FinalCta from "@/components/final-cta";
import Forms from "@/components/forms";
import Hero from "@/components/hero";
import SelectedWorks from "@/components/selected-works";
import WebDesign from "@/components/web-design";
import Whitelabel from "@/components/whitelabel";

/* Page rhythm is deliberate: airy white hero, one dark work section as the
   single visual reset, then white for the rest.

   Featured sits directly under the hero. It is the work the owner is
   proudest of: the complete Ally Virtual PH system, a named business with
   75 real workflows a visitor can open one by one. It stays white, so the
   dark Selected Work section is still the page's only reset. See the note in
   featured.tsx.

   Conversation AI sits directly after Selected Work on purpose: Selected Work
   claims these systems hold real conversations, and this is where a reader who
   just read that claim gets to hear one.

   Chat AI follows it so the two conversation demos sit together: a dental
   receptionist on the phone (Bright Hollow), then a heating and AC company's
   chat agent on the website (Tallow Creek).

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
      <Forms />
      <Whitelabel />
      <FinalCta />
    </main>
  );
}
