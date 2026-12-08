import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { AgentryFrame } from "@/components/agentry-frame";
import { Button } from "@/components/ui/button";
import { environmentGroups } from "@/lib/product-pages";

const title = "agent environments — agentry";
const description =
  "browser use, computer use and phone use, plus the isolation environments and emulators an agent can work inside.";

export const Route = createFileRoute("/environments")({
  component: EnvironmentsPage,
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function EnvironmentsPage() {
  return (
    <AgentryFrame>
      <section className="product-hero container">
        <p className="eyebrow">[ agent environments ]</p>
        <h1 className="editorial-title">every place an agent can work.</h1>
        <p className="editorial-summary">
          a browser, a computer, a phone. and underneath them, the boundary that fits the job: an isolate, a
          container, a sandboxed kernel or an emulator. one identity carried into each.
        </p>
        <p className="product-status"><span className="sample-dot" />product direction · environments not provisioned here</p>
        <nav className="environment-index" aria-label="environment groups">
          {environmentGroups.map((group, index) => (
            <a key={group.id} href={`#${group.id}`}>
              <span>0{index + 1}</span>{group.label}
            </a>
          ))}
        </nav>
      </section>

      {environmentGroups.map((group) => (
        <section key={group.id} id={group.id} className="capability-section environment-section">
          <div className="container">
            <div className="section-heading">
              <div>
                <p className="eyebrow">[ {group.label} ]</p>
                <h2 className="section-title">{group.title}</h2>
              </div>
              <p className="section-description">{group.summary}</p>
            </div>
            <div className="capability-grid">
              {group.items.map((item, index) => (
                <article key={item.title}>
                  <span className="capability-number">0{index + 1}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  {"to" in item && (
                    <Link className="environment-link" to={item.to}>
                      {item.linkLabel}<ArrowUpRight aria-hidden="true" />
                    </Link>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="product-outro container">
        <div>
          <p className="eyebrow">[ one identity / every environment ]</p>
          <h2>part of its id kit.</h2>
        </div>
        <Button asChild className="action-primary">
          <Link to="/idkit">meet the sample agent<ArrowRight aria-hidden="true" /></Link>
        </Button>
      </section>
    </AgentryFrame>
  );
}
