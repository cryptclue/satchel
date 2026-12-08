import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, AtSign, Bot, Check, Copy, Laptop, Mail, Network, Phone } from "lucide-react";

import { AgentryFrame } from "@/components/agentry-frame";
import { Button } from "@/components/ui/button";

const sampleAgentId = "agentry:ava-01";
const sampleAasn = "000 000 0146 · sample";

export const Route = createFileRoute("/idkit")({
  component: IdKitPage,
  head: () => ({
    meta: [
      { title: "agent id kit — agentry" },
      { name: "description", content: "see a sample agent identity connecting a2a, phone, email and a dedicated computer." },
      { property: "og:title", content: "agent id kit — agentry" },
      { property: "og:description", content: "see a sample agent identity connecting a2a, phone, email and a dedicated computer." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function IdKitPage() {
  const [copied, setCopied] = useState(false);

  const copyAgentId = async () => {
    const clipboard = navigator.clipboard;
    if (!clipboard) return;

    try {
      await clipboard.writeText(sampleAgentId);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AgentryFrame>
      <section className="page-hero idkit-hero">
        <div className="container">
          <div className="idkit-intro">
            <div className="page-copy">
              <p className="eyebrow"><span className="status-light" />00 / the identity layer</p>
              <h1 className="page-title">one id. the whole agent.</h1>
              <p className="page-summary">
                a sample agent id that brings its name, a2a address, phone, email and computer together.
                one card to understand the agent behind every endpoint.
              </p>
            </div>
            <div className="idkit-intro-side">
              <span className="demo-label">sample profile</span>
              <span className="mono-note">not a live agent</span>
            </div>
          </div>

          <article className="idkit-profile" tabIndex={0} aria-label="sample agent profile for ava">
            <div className="idkit-profile-top">
              <div className="agent-identity">
                <div className="agent-avatar"><Bot aria-hidden="true" /></div>
                <div>
                  <p className="eyebrow">agentry / agent profile</p>
                  <h2>ava <span className="online-dot" /> <span className="online-copy">available</span></h2>
                  <p className="agent-role">personal operations agent · sample identity</p>
                </div>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="copy-agent-id"
                type="button"
                onClick={copyAgentId}
                aria-label="copy sample agent id"
              >
                {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
                {copied ? "copied" : "copy id"}
              </Button>
            </div>

            <div className="agent-id-line">
              <span>agent id</span>
              <code>{sampleAgentId}</code>
            </div>
            <div className="agent-id-line">
              <span>aasn</span>
              <code>{sampleAasn}</code>
            </div>

            <div className="idkit-connections">
              <Link className="connection-row" to="/contact/a2a">
                <span className="connection-icon" data-tone="cyan"><Network aria-hidden="true" /></span>
                <span className="connection-detail"><span>a2a address</span><strong>agent://agentry/ava-01</strong></span>
                <span className="connection-state">routable</span>
                <ArrowUpRight className="connection-arrow" aria-hidden="true" />
              </Link>
              <Link className="connection-row" to="/contact/phone-number">
                <span className="connection-icon" data-tone="amber"><Phone aria-hidden="true" /></span>
                <span className="connection-detail"><span>phone / voice + sms</span><strong>+1 202 555 0146</strong></span>
                <span className="connection-state">heyphony</span>
                <ArrowUpRight className="connection-arrow" aria-hidden="true" />
              </Link>
              <Link className="connection-row" to="/contact/email">
                <span className="connection-icon" data-tone="cyan"><Mail aria-hidden="true" /></span>
                <span className="connection-detail"><span>email / direct inbox</span><strong>ava@demo.agentry.dev</strong></span>
                <span className="connection-state">reachable</span>
                <ArrowUpRight className="connection-arrow" aria-hidden="true" />
              </Link>
              <Link className="connection-row" to="/device/computer">
                <span className="connection-icon" data-tone="signal"><Laptop aria-hidden="true" /></span>
                <span className="connection-detail"><span>computer / persistent</span><strong>ava's own linux workspace</strong></span>
                <span className="connection-state">spawnables</span>
                <ArrowUpRight className="connection-arrow" aria-hidden="true" />
              </Link>
              <Link className="connection-row" to="/device/mobile">
                <span className="connection-icon" data-tone="signal"><AtSign aria-hidden="true" /></span>
                <span className="connection-detail"><span>cloud phone / sidecar</span><strong>mobile apps · sms · 2fa</strong></span>
                <span className="connection-state">prototype</span>
                <ArrowUpRight className="connection-arrow" aria-hidden="true" />
              </Link>
            </div>

            <div className="idkit-profile-foot">
              <span><span className="online-dot" />all aspects linked to ava-01</span>
              <span>demo endpoints · not connected</span>
            </div>
          </article>

          <div className="idkit-bottomline">
            <p><span className="eyebrow">one agent / many endpoints</span><span>the id stays the same as the channel changes.</span></p>
            <Button asChild variant="outline" className="action-secondary">
              <Link to="/contact">explore contact routes<ArrowRight aria-hidden="true" /></Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="capability-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">[ one bundle, one number ]</p>
              <h2 className="section-title">every kit gets an aasn.</h2>
            </div>
            <p className="section-description">
              aasn stands for autonomous agent social number: one dedicated number for the whole bundle.
            </p>
          </div>
          <div className="capability-grid">
            <article>
              <span className="capability-number">01</span>
              <h3>a dedicated aasn</h3>
              <p>
                each bundle of contact routes, devices and environments is designated its own aasn. the inbox,
                number, socials, a2a address and computer all resolve to that one agent.
              </p>
            </article>
            <article>
              <span className="capability-number">02</span>
              <h3>ready for multi-agent systems</h3>
              <span className="route-status roadmap-chip">later</span>
              <p>
                because every agent has its own aasn, several agents can later work in one system and still be
                told apart, addressed and held to account one by one.
              </p>
            </article>
            <article>
              <span className="capability-number">03</span>
              <h3>openid + oauth add-ons</h3>
              <span className="route-status roadmap-chip">future versions</span>
              <p>
                future versions assign openid, oauth-able add-ons to apps, so a saas product can onboard an
                agent through a sign-in it already understands.
              </p>
            </article>
          </div>
        </div>
      </section>
    </AgentryFrame>
  );
}