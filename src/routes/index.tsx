import { createElement, useEffect, useRef } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  AtSign,
  Laptop,
  Phone,
  Globe,
} from "lucide-react";

import { AgentryFrame } from "@/components/agentry-frame";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "agentry — agent identity kits" },
      { name: "description", content: "one identity, a persistent computer and a phone sidecar for every agent." },
      { property: "og:title", content: "agentry — agent identity kits" },
      { property: "og:description", content: "one identity, a persistent computer and a phone sidecar for every agent." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function colorTokenAsHex(context: CanvasRenderingContext2D, tokenName: string): string | undefined {
  const tokenValue = getComputedStyle(document.documentElement).getPropertyValue(tokenName).trim();
  if (!tokenValue) return undefined;

  context.clearRect(0, 0, 1, 1);
  context.fillStyle = tokenValue;
  context.fillRect(0, 0, 1, 1);

  const [red, green, blue] = context.getImageData(0, 0, 1, 1).data;
  if (red === undefined || green === undefined || blue === undefined) return undefined;

  return `#${[red, green, blue].map((channel) => channel.toString(16).padStart(2, "0")).join("")}`;
}

function Index() {
  const glyphEffectRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const glyphEffect = glyphEffectRef.current;
    if (!glyphEffect) return;

    const colorCanvas = document.createElement("canvas");
    colorCanvas.width = 1;
    colorCanvas.height = 1;
    const colorContext = colorCanvas.getContext("2d", { willReadFrequently: true });
    if (!colorContext) return;

    const background = colorTokenAsHex(colorContext, "--background");
    const foreground = colorTokenAsHex(colorContext, "--foreground");
    const muted = colorTokenAsHex(colorContext, "--muted-foreground");
    const accent = colorTokenAsHex(colorContext, "--accent");
    const signal = colorTokenAsHex(colorContext, "--signal");
    if (!background || !foreground || !muted || !accent || !signal) return;

    // the supplied card accepts hex colors, so read them from the shared theme tokens.
    const cardAttributes: Array<[string, string]> = [
      ["sentence", ""],
      ["label1", ""],
      ["label2", ""],
      ["word", "agentry"],
      ["mark", "false"],
      ["background", "false"],
      ["bg", background],
      ["bgdark", background],
      ["text", foreground],
      ["textdark", foreground],
      ["ink", foreground],
      ["inkdark", foreground],
      ["mid", muted],
      ["middark", muted],
      ["dim", accent],
      ["dimdark", accent],
      ["accent", signal],
      ["accentdark", signal],
      ["density", "24"],
      ["radius", "0"],
      ["speed", "0.65"],
    ];
    for (const [attributeName, attributeValue] of cardAttributes) {
      glyphEffect.setAttribute(attributeName, attributeValue);
    }

    const relayPointer = (event: PointerEvent) => {
      if (!event.isTrusted) return;
      const surface = glyphEffect.querySelector<HTMLElement>("[data-mf-glyphcard]");
      if (!surface) return;

      surface.dispatchEvent(new PointerEvent(event.type, {
        bubbles: true,
        clientX: event.clientX,
        clientY: event.clientY,
        pointerId: event.pointerId,
        pointerType: event.pointerType,
        isPrimary: event.isPrimary,
      }));
    };

    window.addEventListener("pointermove", relayPointer);
    window.addEventListener("pointerdown", relayPointer);
    const existingScript = document.querySelector<HTMLScriptElement>("script[data-glyph-card-black]");
    let script: HTMLScriptElement | undefined;
    if (!existingScript) {
      script = document.createElement("script");
      script.src = "/vendor/glyph-card-black.js";
      script.async = true;
      script.dataset["glyphCardBlack"] = "loaded";
      document.head.appendChild(script);
    }

    return () => {
      window.removeEventListener("pointermove", relayPointer);
      window.removeEventListener("pointerdown", relayPointer);
      if (script && !customElements.get("glyph-card-black")) script.remove();
    };
  }, []);

  return (
    <AgentryFrame>
      <div className="home-screen-backdrop" aria-hidden="true">
        {createElement("glyph-card-black", {
          className: "glyph-fullscreen-effect",
          ref: glyphEffectRef,
        })}
      </div>
      <section className="home-hero">
        <div className="container hero-layout">
          <div className="hero-copy">
            <p className="eyebrow">[ an identity kit for agents ]</p>
            <h1 className="hero-title">agentry<span>.</span></h1>
            <h2 className="hero-tagline">your agents could do with <span>some agency.</span></h2>
            <p className="hero-summary">
              a name, a number, an inbox. a computer that keeps its place.
              all the ways to reach your agent, connected to one identity.
            </p>
            <div className="hero-actions">
              <Button asChild className="action-primary">
                <Link to="/idkit">
                  explore the id kit
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline" className="action-secondary">
                <Link to="/contact">see how it connects</Link>
              </Button>
            </div>
            <p className="hero-footnote">
              <span aria-hidden="true">↳</span> product preview / sample identities
              <a href="https://metalforge.xyz/glyphblack" target="_blank" rel="noreferrer">
                glyph effect by metalforge<ArrowUpRight aria-hidden="true" />
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className="kit-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">[ the pieces ]</p>
              <h2 className="section-title">one agent. all the doors.</h2>
            </div>
            <p className="section-description">
              a practical identity kit for agents that need to talk, work and be found outside a chat window.
            </p>
          </div>
          <div className="product-grid">
            <Link className="product-link" to="/contact">
              <article className="product-card">
                <div className="product-icon" data-tone="amber"><Phone aria-hidden="true" /></div>
                <p className="product-index">01 / reach</p>
                <h3>reach the agent</h3>
                <p>custom-domain email, a dedicated phone number and a2a. one identity across channels.</p>
                <span className="product-arrow" aria-hidden="true"><ArrowUpRight /></span>
              </article>
            </Link>
            <Link className="product-link" to="/device">
              <article className="product-card">
                <div className="product-icon" data-tone="cyan"><Laptop aria-hidden="true" /></div>
                <p className="product-index">02 / compute</p>
                <h3>a computer of its own</h3>
                <p>linux, windows or macos. persistent or ephemeral isolation. a mobile sidecar when it needs one.</p>
                <span className="product-arrow" aria-hidden="true"><ArrowUpRight /></span>
              </article>
            </Link>
            <Link className="product-link" to="/browser">
              <article className="product-card">
                <div className="product-icon" data-tone="signal"><Globe aria-hidden="true" /></div>
                <p className="product-index">03 / browser</p>
                <h3>familiar ground on the web</h3>
                <p>an agent-owned browser profile, with its sessions and workspace kept together.</p>
                <span className="product-arrow" aria-hidden="true"><ArrowUpRight /></span>
              </article>
            </Link>
          </div>
        </div>
      </section>
    </AgentryFrame>
  );
}