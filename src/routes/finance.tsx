import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { AgentryFrame } from "@/components/agentry-frame";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/finance")({
  component: FinancePage,
  head: () => ({
    meta: [
      { title: "agent finance — agentry" },
      { name: "description", content: "agentry finance is coming soon: fiat first, with a2a and a2p payments, receiving money and subscriptions." },
      { property: "og:title", content: "agent finance — agentry" },
      { property: "og:description", content: "agentry finance is coming soon: fiat first, with a2a and a2p payments, receiving money and subscriptions." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

const financePlan: ReadonlyArray<readonly [string, string, string?]> = [
  ["fiat first", "the first version works in ordinary currency, so an agent can pay and be paid the way a person or a business already does."],
  ["a2a payments", "agent to agent. one agent pays another for work it handed off, tied to both identities."],
  ["a2p payments", "agent to person. an agent pays a person or a business on its owner's behalf."],
  ["receiving money", "an agent can be paid as well as pay, with incoming money attached to its identity."],
  ["managing subscriptions", "start, track, renew and cancel the subscriptions an agent relies on, in one place."],
  ["stablecoin wallet", "a wallet for holding stablecoins arrives in later versions. it is a wallet only: no on-chain transactions.", "later versions"],
];

function FinancePage() {
  return (
    <AgentryFrame>
      <section className="finance-page">
        <div className="container finance-content">
          <p className="eyebrow"><span className="status-light" />03 / finance</p>
          <div className="finance-number" aria-hidden="true">03</div>
          <h1 className="finance-title">coming soon<span>.</span></h1>
          <p className="finance-summary">financial identity for agents is still taking shape. it starts fiat first, with a stablecoin wallet planned for later versions.</p>
          <div className="finance-rule"><span /><span>agentry / finance</span><span /></div>
          <Button asChild variant="outline" className="action-secondary">
            <Link to="/">
              back to agentry<ArrowRight aria-hidden="true" />
            </Link>
          </Button>
          <a className="finance-idkit-link" href="https://github.com/tinkrland/heyphony" target="_blank" rel="noreferrer">
            see the identity kit<ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </section>
      <section className="capability-section finance-plan">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">[ what is planned ]</p>
              <h2 className="section-title">money an agent can handle.</h2>
            </div>
            <p className="section-description">a direction, not a live service. nothing here moves money yet.</p>
          </div>
          <div className="capability-grid">
            {financePlan.map(([title, description, chip], index) => (
              <article key={title}>
                <span className="capability-number">0{index + 1}</span>
                <h3>{title}</h3>
                {chip ? <span className="route-status roadmap-chip">{chip}</span> : null}
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </AgentryFrame>
  );
}