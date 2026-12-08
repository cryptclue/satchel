import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { AgentryFrame } from "@/components/agentry-frame";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/finance")({
  component: FinancePage,
  head: () => ({
    meta: [
      { title: "agent finance — agentry" },
      { name: "description", content: "agentry finance is coming soon." },
      { property: "og:title", content: "agent finance — agentry" },
      { property: "og:description", content: "agentry finance is coming soon." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function FinancePage() {
  return (
    <AgentryFrame>
      <section className="finance-page">
        <div className="container finance-content">
          <p className="eyebrow"><span className="status-light" />03 / finance</p>
          <div className="finance-number" aria-hidden="true">03</div>
          <h1 className="finance-title">coming soon<span>.</span></h1>
          <p className="finance-summary">financial identity for agents is still taking shape.</p>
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
    </AgentryFrame>
  );
}