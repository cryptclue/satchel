import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, AtSign, Mail, MessageCircle, Network, Phone, Smartphone } from "lucide-react";

import { AgentryFrame } from "@/components/agentry-frame";
import { Button } from "@/components/ui/button";
import { ProductNavigation } from "@/components/product-page";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({
    meta: [
      { title: "agent contact — agentry" },
      { name: "description", content: "give an agent a phone number, email and connected contact identity." },
      { property: "og:title", content: "agent contact — agentry" },
      { property: "og:description", content: "give an agent a phone number, email and connected contact identity." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

const contactFeatures = [
  [
    "cross-channel consistency",
    "the agent remembers the person, not the thread. email, phone calls, texts and whatsapp (personal) from the same person are kept as one relationship, so it picks up where you left off on whichever channel you use next.",
  ],
  [
    "concurrency",
    "channels work at the same time. stay on a call and text a photo to the same number: the agent sees the image as it arrives, reads it with computer vision and uses it in the conversation you are already having.",
  ],
] as const;

function ContactPage() {
  return (
    <AgentryFrame>
      <ProductNavigation group="contact" />
      <section className="page-hero">
        <div className="container contact-layout">
          <div className="page-copy">
            <p className="eyebrow"><span className="status-light" />01 / reachability</p>
            <h1 className="page-title">agent contact.</h1>
            <p className="page-summary">
              give every agent a real place to receive a call, a message or an email. one contact identity,
              carried across services instead of split between them.
            </p>
            <div className="page-actions">
              <Button asChild className="action-primary">
                <Link to="/idkit">meet the sample agent<ArrowUpRight aria-hidden="true" /></Link>
              </Button>
              <Button asChild variant="outline" className="action-secondary">
                <a href="https://github.com/tinkrland/heyphony" target="_blank" rel="noreferrer">
                  explore heyphony<ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
            </div>
          </div>

          <article className="contact-console">
            <div className="contact-console-head">
              <div>
                <p className="eyebrow">sample agent / ava-01</p>
                <h2>one identity, every way in.</h2>
              </div>
              <span className="demo-label">demo only</span>
            </div>
            <div className="contact-rows">
              <Link className="contact-row" to="/contact/phone-number">
                <span className="contact-row-icon" data-tone="amber"><Phone aria-hidden="true" /></span>
                <span className="contact-row-copy"><span>phone / voice + sms</span><strong>+1 202 555 0146</strong></span>
                <ArrowUpRight className="row-arrow" aria-hidden="true" />
              </Link>
              <Link className="contact-row" to="/contact/email">
                <span className="contact-row-icon" data-tone="cyan"><Mail aria-hidden="true" /></span>
                <span className="contact-row-copy"><span>email</span><strong>ava@demo.agentry.dev</strong></span>
                <ArrowUpRight className="row-arrow" aria-hidden="true" />
              </Link>
              <Link className="contact-row" to="/contact/socials">
                <span className="contact-row-icon" data-tone="signal"><MessageCircle aria-hidden="true" /></span>
                <span className="contact-row-copy"><span>socials</span><strong>whatsapp (personal) · signal · telegram</strong></span>
                <span className="route-status">add-on</span>
              </Link>
              <Link className="contact-row" to="/contact/a2a">
                <span className="contact-row-icon" data-tone="cyan"><Network aria-hidden="true" /></span>
                <span className="contact-row-copy"><span>a2a / agent to agent</span><strong>agent://agentry/ava-01</strong></span>
                <span className="route-status">mapped</span>
              </Link>
            </div>
            <div className="contact-console-foot">
              <span><span className="status-light" />sample routing map</span>
              <span>not a live connection</span>
            </div>
          </article>
        </div>
      </section>

      <section className="capability-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">[ features ]</p>
              <h2 className="section-title">one conversation, wherever it happens.</h2>
            </div>
          </div>
          <div className="capability-grid">
            {contactFeatures.map(([title, description], index) => (
              <article key={title}>
                <span className="capability-number">0{index + 1}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="channel-band">
        <div className="container channel-band-inner">
          <div>
            <p className="eyebrow">one relationship</p>
            <h2 className="section-title">the person picks the channel.</h2>
          </div>
          <div className="channel-list" aria-label="sample contact channels">
            <span><Phone aria-hidden="true" />voice</span>
            <span><Smartphone aria-hidden="true" />sms</span>
            <span><MessageCircle aria-hidden="true" />socials</span>
            <span><AtSign aria-hidden="true" />email</span>
            <span><Network aria-hidden="true" />a2a</span>
          </div>
        </div>
      </section>
    </AgentryFrame>
  );
}