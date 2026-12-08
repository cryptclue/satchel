import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { AgentryFrame } from "@/components/agentry-frame";
import { Button } from "@/components/ui/button";
import { ProductNavigation } from "@/components/product-page";

const summary =
  "whatsapp (personal), signal and telegram as add-ons for an agent, with imessage in limited coverage. each one is its own account on the same identity.";

export const Route = createFileRoute("/contact_/socials")({
  component: SocialsPage,
  head: () => ({
    meta: [
      { title: "agent socials — agentry" },
      { name: "description", content: summary },
      { property: "og:title", content: "agent socials — agentry" },
      { property: "og:description", content: summary },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

const socials = [
  [
    "whatsapp (personal)",
    "a personal whatsapp account for the agent, linked as its own device. chats and media join the same contact history as its calls, texts and email.",
  ],
  [
    "signal",
    "a signal account for the agent, for the people who prefer to message there. it runs as its own registered account and device session.",
  ],
  [
    "telegram",
    "a telegram account for the agent, for direct messages and groups. conversations are tied back to the same person and the same identity.",
  ],
] as const;

function SocialsPage() {
  return (
    <AgentryFrame>
      <ProductNavigation group="contact" />
      <section className="product-hero container">
        <p className="eyebrow">[ agent socials ]</p>
        <h1 className="editorial-title">the apps people already use.</h1>
        <p className="editorial-summary">
          messaging apps sit beside the inbox, the phone number and a2a, not inside any of them. each one is an
          add-on with its own account, switched on per agent.
        </p>
        <p className="product-status"><span className="sample-dot" />add-ons · accounts not connected</p>
      </section>

      <section className="capability-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">[ add-ons ]</p>
              <h2 className="section-title">messaging apps, added when you need them.</h2>
            </div>
          </div>
          <div className="capability-grid">
            {socials.map(([title, description], index) => (
              <article key={title}>
                <span className="capability-number">0{index + 1}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>

          <div className="section-heading addon-subheading">
            <div>
              <h3 className="section-title">limited coverage.</h3>
            </div>
            <p className="section-description">available in a narrower form, and only with a setup you bring yourself.</p>
          </div>
          <div className="capability-grid">
            <article>
              <span className="capability-number">01</span>
              <h3>imessage (email only)</h3>
              <span className="route-status addon-chip">bring-your-own-apple-id</span>
              <p>
                the agent sends and receives imessages from an apple id email address, not a phone number. it pairs
                with bring-your-own-mac, either a mac you own or a hosted mac instance, and uses bluebubbles under
                the hood to carry the messages.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="product-outro container">
        <div>
          <p className="eyebrow">[ one identity / every connection ]</p>
          <h2>part of its id kit.</h2>
        </div>
        <Button asChild className="action-primary">
          <Link to="/idkit">meet the sample agent<ArrowRight /></Link>
        </Button>
      </section>
    </AgentryFrame>
  );
}
