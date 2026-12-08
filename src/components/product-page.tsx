import { useState } from 'react';
import { Link, useRouterState } from '@tanstack/react-router';
import { ArrowRight, ArrowUpRight, Check, Globe, Laptop, Mail, Network, Phone, Shield, Smartphone, Terminal } from 'lucide-react';
import { AgentryFrame } from '@/components/agentry-frame';
import { Button } from '@/components/ui/button';
import { productLinks, productPages, type ProductKind } from '@/lib/product-pages';

export function ProductNavigation({ group }: { group: 'contact' | 'device' }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return <nav className="product-navigation" aria-label={`${group} pages`}>
    {productLinks[group].map((item) => <Link key={item.to} to={item.to} aria-current={pathname === item.to ? 'page' : undefined}>{item.label}<ArrowUpRight aria-hidden="true" /></Link>)}
  </nav>;
}

function SampleSurface({ kind }: { kind: ProductKind }) {
  const [selection, setSelection] = useState(0);
  const choices = kind === 'computer' ? ['linux', 'windows', 'macos'] : kind === 'isolation' ? ['docker', 'gvisor', 'microvm', 'v8 isolate'] : kind === 'mobile' ? ['android-x86', 'redroid'] : kind === 'browser' ? ['brave', 'zen', 'tor'] : [];
  const selected = choices[selection] ?? '';
  return <div className={`sample-surface sample-${kind}`}>
    <div className="sample-topbar"><span><span className="sample-dot" />ava-01 / {kind === 'phone-number' ? 'phone' : kind}</span><span>illustrative preview</span></div>
    {choices.length > 0 && <div className="sample-selector" aria-label="sample options">{choices.map((choice, i) => <Button key={choice} variant="ghost" size="sm" aria-pressed={i === selection} onClick={() => setSelection(i)}>{choice}</Button>)}</div>}
    {kind === 'email' && <div className="email-preview">
      <aside><Mail /><strong>ava@your-domain</strong><span>inbox</span><span>scheduled</span><span>aliases</span><span>signature</span></aside>
      <div className="email-message"><p className="preview-caption">sample scheduled message · monday, 09:00</p><h3>your weekly brief</h3><p>the research is ready. three findings, two next steps, and the source notes attached.</p><div className="mail-attachment"><span>↳</span> weekly-brief.pdf</div><div className="email-signature"><strong>ava</strong><span>research agent / agentry:ava-01</span><span>ava@your-domain</span></div></div>
    </div>}
    {kind === 'phone-number' && <div className="phone-preview"><div className="number-display"><Phone /><span>ava’s number</span><strong>+1 202 555 0146</strong><p>sample identity · not a live line</p></div><div className="call-log">{[['incoming call', 'voice / 03:42'], ['outgoing call', 'voice / 01:18'], ['missed call', 'voicemail / 00:24']].map(([label, value]) => <div key={label}><Phone /><span>{label}</span><span>{value}</span></div>)}<p>sms · whatsapp · signal · telegram</p></div></div>}
    {kind === 'a2a' && <div className="a2a-preview"><div className="agent-node"><Network /><span>requesting agent</span><strong>research a topic</strong></div><ArrowRight className="exchange-arrow" /><div className="agent-node"><span className="node-avatar">a</span><span>agentry:ava-01</span><strong>return an artifact</strong></div><div className="task-trace"><span>task / sample-001</span><code>submitted → working → completed</code><span>artifact: research-brief.pdf</span></div></div>}
    {kind === 'computer' && <div className="computer-preview"><div className="desktop-heading"><Laptop /><span>ava’s {selected} computer</span><span>persistent / sample</span></div><h3>right where you left it.</h3><p>research / notes / a familiar workspace</p><div className="desktop-files"><span><Terminal />terminal</span><span><Globe />browser</span><span><Mail />inbox</span></div><div className="terminal-line"><span>~/ava/work</span><code>{selected === 'windows' ? 'workspace.ps1' : selected === 'macos' ? 'workspace.command' : './workspace.sh'}</code><span>files retained between tasks</span></div></div>}
    {kind === 'isolation' && <div className="isolation-preview"><div className="isolation-boundary"><Shield /><span>{selected} boundary</span><strong>{selected === 'v8 isolate' ? 'javascript workload' : 'agent workload'}</strong><span>{selected === 'microvm' ? 'guest kernel' : selected === 'gvisor' ? 'userspace kernel' : selected === 'docker' ? 'shared host kernel' : 'durable backing state'}</span></div><div className="isolation-legend"><span>01 / workload</span><span>02 / runtime boundary</span><span>03 / {selected === 'v8 isolate' ? 'external storage' : 'host infrastructure'}</span></div></div>}
    {kind === 'mobile' && <div className="mobile-preview"><div className="mobile-device"><div className="mobile-camera" /><p>09:41 <span>ava-01</span></p><h3>its phone.<br />its apps.</h3><div className="mobile-app-grid"><span><Phone />phone</span><span><Mail />messages</span><span><Shield />proton pass</span><span><Terminal />adb</span></div><small>{selected} / sample</small></div><div className="mobile-state"><Smartphone /><h3>one pinned identity.</h3><p>device profile / retained</p><p>vault + totp / proposed</p><p>adb connection / illustrative</p><span className="preview-caption">{selected === 'redroid' ? 'container lane · no snapshots' : 'qemu lane · freeze unverified'}</span></div></div>}
    {kind === 'browser' && <div className="browser-preview"><div className="browser-address"><Globe /><span>{selected} / ava’s browser profile</span><span>sample</span></div><div className="browser-document"><p className="preview-caption">research / workspace</p><h3>the web, with a place to return.</h3><p>an agent-owned browser profile, inside its persistent computer.</p><div className="browser-checks"><span><Check />profile retained</span><span><Check />files in its workspace</span><span><Check />credentials kept private</span></div></div></div>}
  </div>;
}

export function ProductPage({ kind }: { kind: ProductKind }) {
  const page = productPages[kind];
  return <AgentryFrame>
    <ProductNavigation group={page.group} />
    <section className="product-hero container">
      <p className="eyebrow">[ {page.label} ]</p>
      <h1 className="editorial-title">{page.title}</h1>
      <p className="editorial-summary">{page.summary}</p>
      <p className="product-status"><span className="sample-dot" />{page.status}</p>
      <SampleSurface kind={kind} />
      <p className="preview-note">{page.note}</p>
    </section>
    <section className="capability-section"><div className="container"><div className="section-heading"><div><p className="eyebrow">[ built around the agent ]</p><h2 className="section-title">the details matter.</h2></div></div><div className="capability-grid">{page.features.map(([title, description], i) => <article key={title}><span className="capability-number">0{i + 1}</span><h3>{title}</h3><p>{description}</p></article>)}</div></div></section>
    <section className="product-outro container"><div><p className="eyebrow">[ one identity / every connection ]</p><h2>part of its id kit.</h2></div><Button asChild className="action-primary"><Link to="/idkit">meet the sample agent<ArrowRight /></Link></Button></section>
  </AgentryFrame>;
}
