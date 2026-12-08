import { createFileRoute, Link } from "@tanstack/react-router";
import {
  AppWindow,
  ArrowRight,
  ArrowUpRight,
  FolderOpen,
  Laptop,
  Mail,
  MessageCircle,
  Phone,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Terminal,
} from "lucide-react";

import { AgentryFrame } from "@/components/agentry-frame";
import { Button } from "@/components/ui/button";
import { ProductNavigation } from "@/components/product-page";
import { productLinks } from "@/lib/product-pages";

export const Route = createFileRoute("/device")({
  component: DevicePage,
  head: () => ({
    meta: [
      { title: "agent computers & sidecar phones — agentry" },
      { name: "description", content: "a persistent computer for every agent, with linux or other environments and experimental cloud-phone sidecars." },
      { property: "og:title", content: "agent computers & sidecar phones — agentry" },
      { property: "og:description", content: "a persistent computer for every agent, with linux or other environments and experimental cloud-phone sidecars." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function DevicePage() {
  return (
    <AgentryFrame>
      <ProductNavigation group="device" />
      <section className="page-hero">
        <div className="container device-layout">
          <div className="page-copy">
            <p className="eyebrow"><span className="status-light" />02 / personal devices</p>
            <h1 className="page-title">agent devices.</h1>
            <p className="page-summary">
              every agent gets its own computer. a persistent linux, windows or macos environment keeps files, logins and state between sessions.
              pair it with an optional cloud-phone sidecar for mobile apps and phone workflows.
            </p>
            <div className="page-actions">
              <Button asChild className="action-primary">
                <a href="https://github.com/tinkrland/spawnables" target="_blank" rel="noreferrer">
                  explore spawnables<ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
              <Button asChild variant="outline" className="action-secondary">
                <Link to="/idkit">see the sample agent<ArrowRight aria-hidden="true" /></Link>
              </Button>
            </div>
          </div>

          <div className="machine-scene" aria-label="sample computer and cloud-phone homescreens for ava">
            <div className="machine-topline">
              <span>personal devices / ava-01</span>
              <span className="demo-label">sample setup</span>
            </div>
            <div className="machine-stage">
              <div className="workspace-view">
                <div className="machine-screen">
                  <div className="workspace-topbar">
                    <div className="machine-brand"><Laptop aria-hidden="true" /><span>ava's computer</span></div>
                    <span className="os-label">linux · persistent</span>
                  </div>
                  <div className="workspace-welcome">
                    <p className="workspace-greeting">good morning, ava</p>
                    <h2 className="machine-name">your work, right where it was.</h2>
                    <p className="machine-subtitle">private machine · ready to resume</p>
                  </div>
                  <div className="workspace-dashboard">
                    <article className="workspace-status">
                      <span>last session</span>
                      <strong>paused · 2 min ago</strong>
                      <div className="machine-progress"><span /></div>
                    </article>
                    <div className="workspace-apps" aria-label="sample computer apps">
                      <div className="workspace-app"><FolderOpen aria-hidden="true" /><span>files</span></div>
                      <div className="workspace-app"><Terminal aria-hidden="true" /><span>terminal</span></div>
                      <div className="workspace-app"><AppWindow aria-hidden="true" /><span>browser</span></div>
                      <div className="workspace-app"><Mail aria-hidden="true" /><span>inbox</span></div>
                    </div>
                  </div>
                </div>
                <div className="machine-base"><span /><span /><span /></div>
              </div>
              <aside className="sidecar-phone" aria-label="sample cloud-phone sidecar">
                <div className="phone-camera" />
                <div className="phone-status"><span>09:41</span><span>ava-01</span></div>
                <div className="phone-heading">
                  <span>sidecar</span>
                  <strong>your mobile apps</strong>
                </div>
                <div className="phone-apps" aria-label="sample phone apps">
                  <div className="phone-app"><Phone aria-hidden="true" /><span>phone</span></div>
                  <div className="phone-app"><MessageCircle aria-hidden="true" /><span>messages</span></div>
                  <div className="phone-app"><Mail aria-hidden="true" /><span>inbox</span></div>
                  <div className="phone-app"><ShieldCheck aria-hidden="true" /><span>2fa</span></div>
                </div>
                <div className="phone-prototype"><Smartphone aria-hidden="true" />prototype</div>
              </aside>
            </div>
            <div className="machine-caption"><span><RefreshCw aria-hidden="true" />keeps its place between tasks</span><span>computer + optional phone</span></div>
          </div>
        </div>
      </section>

      <section className="device-directory container"><p className="eyebrow">[ choose its workspace ]</p>{productLinks.device.filter((item) => item.to !== '/device').map((item) => <Link key={item.to} to={item.to}><span>{item.label}</span><ArrowUpRight aria-hidden="true" /></Link>)}</section>

      <section className="device-principles">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">one agent / one private setup</p>
              <h2 className="section-title">always theirs. never shared.</h2>
            </div>
            <p className="section-description">the computer stays with its agent. add a sidecar phone when its work needs mobile apps.</p>
          </div>
          <div className="principle-grid">
            <article><span>01</span><h3>state that stays</h3><p>files, logins and progress wait when the agent returns.</p></article>
            <article><span>02</span><h3>linux or another image</h3><p>choose the machine environment that fits the agent's work.</p></article>
            <article><span>03</span><h3>a phone as sidecar</h3><p>a cloud phone can host mobile apps and phone workflows; this part is still experimental.</p></article>
          </div>
        </div>
      </section>
    </AgentryFrame>
  );
}