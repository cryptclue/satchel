export type ProductKind = 'email' | 'phone-number' | 'a2a' | 'computer' | 'isolation' | 'mobile' | 'browser';
export const productLinks = {
  contact: [
    { label: 'overview', to: '/contact' },
    { label: 'email', to: '/contact/email' },
    { label: 'phone number', to: '/contact/phone-number' },
    { label: 'a2a', to: '/contact/a2a' },
  ],
  device: [
    { label: 'overview', to: '/device' },
    { label: 'computer', to: '/device/computer' },
    { label: 'isolation', to: '/device/isolation' },
    { label: 'mobile', to: '/device/mobile' },
    { label: 'browser', to: '/browser' },
  ],
} as const;

export const productPages = {
  email: {
    group: 'contact', label: 'agent email', title: 'an inbox of its own.',
    summary: 'your domain. its address. a familiar way to reach an agent, with the same identity behind every message.',
    status: 'product direction · provisioning not connected',
    features: [
      ['dedicated inboxes on your domain', 'give each agent its own inbox on your custom domain, or on a subdomain kept just for agents. domain ownership, dns records and provider setup belong in the provisioning flow.'],
      ['domain-wide reputation', 'treat deliverability as a shared domain concern: authentication, bounce handling and sending health, not an isolated score for each agent.'],
      ['alternate inbox aliases', 'give one inbox several addresses. role names like research@ or operations@ land with the right agent while it keeps a clear primary identity.'],
      ['email forwarding', 'forward incoming mail to an owner, a teammate or another inbox, by rule or for every message, so nothing sits unseen with the agent.'],
      ['custom relay addresses', 'hand out a relay address in place of the real one. mail passes through to the agent, and a relay can be switched off without changing its inbox.'],
      ['scheduled emails', 'prepare a message now and send it at the intended time. the planned flow includes a review step before a message leaves.'],
      ['white-label signatures', 'set a custom signature with the agent’s name, role and contact details under your own brand, with no agentry mark on the messages it sends.'],
      ['one conversation history', 'connect incoming mail and outgoing replies to the same agent. threaded history is part of the planned inbox experience.'],
    ],
    note: 'sample inbox only. no domain is provisioned and no messages are sent from this site.',
  },
  'phone-number': {
    group: 'contact', label: 'agent phone number', title: 'one number. more ways in.',
    summary: 'a dedicated line for voice and messages. the heyphony-inspired direction brings the conversation back to one agent, whichever channel you use.',
    status: 'product direction · channels not connected',
    features: [
      ['incoming + outgoing voice', 'a line for answering calls and placing calls, with call history and the agent identity attached to both directions.'],
      ['voicemail', 'missed calls should leave a message, not a dead end. recordings and transcripts are part of the intended voice inbox.'],
      ['sms', 'short messages and replies tied to the same number, subject to carrier coverage and messaging registration.'],
      ['whatsapp', 'link the same number where supported. whatsapp requires its own registration and provider approval; a voice number alone does not activate it.'],
      ['signal + telegram', 'the same-number identity is the goal, with separate app accounts and device sessions. support depends on each service’s requirements.'],
      ['one contact identity', 'voice, voicemail and app conversations belong to the same agent profile. each channel keeps its own setup and permissions.'],
    ],
    note: 'sample number only. calls, sms and messaging apps are not connected. channel availability is not guaranteed.',
  },
  a2a: {
    group: 'contact', label: 'agent-to-agent', title: 'a direct line between agents.',
    summary: 'an address people can recognise, and an agent card other agents can discover. exchange work without pretending every conversation is a chat message.',
    status: 'protocol direction · endpoint not connected',
    features: [
      ['discover the agent', 'an a2a agent card describes the agent, its endpoint and the capabilities it chooses to expose.'],
      ['hand off a task', 'send structured work to another agent, with context and a clear requested result instead of an untracked prompt.'],
      ['follow the task', 'track task states and returned artifacts. streaming and notifications depend on the capabilities advertised by the receiving agent.'],
      ['identity, not a phone protocol', 'a2a is a separate agent communication route. the phone number and inbox remain human-facing channels linked to that identity.'],
      ['permissions before action', 'authentication and authorisation are part of the intended integration. discovering a card should not grant access to private work.'],
      ['one profile to resolve', 'the id kit connects the discoverable agent, contact routes and personal devices without publishing secrets or device credentials.'],
    ],
    note: 'illustrative agent card and task exchange. no a2a endpoint is running on this site.',
  },
  computer: {
    group: 'device', label: 'agent computer', title: 'its computer. its place.',
    summary: 'not a fresh sandbox every time. a computer that keeps the agent’s files, logins and work, on infrastructure you choose.',
    status: 'spawnables direction · sample machines',
    features: [
      ['linux', 'a persistent linux workspace, with the distro, desktop and apps chosen for the work. spawnables describes mint desktops alongside other machine images.'],
      ['windows', 'a separate machine lane for windows-only software. image availability and licensing depend on the chosen infrastructure.'],
      ['macos', 'the apple-only lane runs on real apple hardware. it is not a promise of macos on arbitrary cloud infrastructure.'],
      ['keep its place', 'files and machine state can outlive a task. pause, freeze and resume support varies by the machine lane.'],
      ['bring your own infrastructure', 'local hardware, a vps or your cloud. spawnables is the control plane, not a bundled agent or model service.'],
      ['a disposable machine when needed', 'persistent is the default direction, not a restriction. an agent can use a separate ephemeral workspace for temporary work.'],
    ],
    note: 'illustrative machines. no computer is provisioned here; lifecycle support must be checked for each spawnables lane.',
  },
  isolation: {
    group: 'device', label: 'agent isolation', title: 'the right boundary for the job.',
    summary: 'a quick disposable environment or a place that stays. choose an isolation model for the workload, not because every runtime is interchangeable.',
    status: 'runtime options · not provisioned here',
    features: [
      ['docker containers', 'ephemeral containers for short tasks, or persistent volumes for retained files. containers share a host kernel; they are not virtual machines.'],
      ['gvisor', 'a userspace kernel boundary for supported linux container workloads. compatibility and performance need to be checked for the application.'],
      ['microvms / firecracker', 'a virtual-machine boundary with a guest kernel, suited to sandbox workloads on hosts with the required virtualisation support.'],
      ['durable v8 isolates', 'a lightweight javascript execution model with state stored through durable backing services. this is not an os container or a full desktop.'],
      ['ephemeral or persistent', 'lifetime and isolation are separate choices. retained files, snapshots and externally stored state need an explicit lifecycle policy.'],
      ['honest runtime capabilities', 'not every spawnables lane supports every operation. these are product options to evaluate, not a claim that all runtimes are already integrated.'],
    ],
    note: 'runtime comparison only. no isolation environment is launched, and no runtime security guarantee is made by this demo.',
  },
  mobile: {
    group: 'device', label: 'agent mobile', title: 'a phone beside its computer.',
    summary: 'mobile apps, phone-side logins and a device identity that stays coherent. a sidecar when the desktop needs one, or an android device in its own right.',
    status: 'experimental · sample device setup',
    features: [
      ['android phone + tablet', 'spawnables describes android-x86 in qemu and the redroid container lane. cuttlefish is parked, not presented as a ready option.'],
      ['a stable device identity', 'a pinned image and coherent device properties help sessions return to the same device. fingerprint consistency is not a promise to bypass service checks.'],
      ['proton pass + 2fa', 'the intended setup gives the agent its own proton pass vault for credentials and totp. this site does not connect a vault or expose any seeds.'],
      ['adb-driven mobile use', 'install apps, issue commands and drive supported android workflows through adb. spawnables describes ws-scrcpy for the visible device stream.'],
      ['phone-side login handoffs', 'use a mobile companion for supported qr and totp flows. a webauthn or passkey handshake needs genuine support, not just a decoded qr code.'],
      ['lifecycle by device type', 'qemu supports pause; freeze is unverified in the android lane. redroid does not offer snapshots. apple mobile support is not implied by android tooling.'],
    ],
    note: 'experimental product direction. no phone, vault, fingerprint configuration or 2fa session is connected.',
  },
  browser: {
    group: 'device', label: 'agent browser', title: 'its browser. familiar ground.',
    summary: 'a browser inside the agent’s own machine. keep the profile with the workspace, and let the agent work through websites as well as the shell.',
    status: 'spawnables direction · sample browser',
    features: [
      ['brave', 'the privacy-first chromium option described in spawnables, with broad website compatibility and its own fingerprint protections.'],
      ['zen', 'a firefox-based alternative. choose the browser engine that fits the work instead of assuming every profile is chromium.'],
      ['tor', 'a separate catalog option for workflows that call for it. network routing and website compatibility differ from a regular browser session.'],
      ['a profile that stays', 'keep cookies and approved logins with the persistent machine, under the agent’s ownership and the operator’s access policy.'],
      ['browser use', 'open pages, navigate, fill forms and check results through supported automation. driver compatibility varies by browser and workflow.'],
      ['coherent with its machine', 'the browser profile, device properties and network configuration should tell one consistent story. credentials stay in a vault, not in the public id kit.'],
    ],
    note: 'sample browser session only. no remote browser is attached and no website actions are executed.',
  },
} as const;

export const environmentGroups = [
  {
    id: 'use', label: 'ways to work', title: 'browser, computer, phone.',
    summary: 'three surfaces an agent can operate the way a person would: looking at the screen, then clicking, typing and tapping.',
    items: [
      { title: 'browser use', description: 'open pages, navigate, fill forms and read results inside a browser profile the agent owns, so cookies and approved logins stay with it.', to: '/browser', linkLabel: 'agent browser' },
      { title: 'computer use', description: 'drive a full desktop through screenshots, pointer and keyboard, including through vercel computer use. the machine keeps its files and apps between tasks.', to: '/device/computer', linkLabel: 'agent computer' },
      { title: 'phone use', description: 'install apps, tap, type and read the screen of an android device through adb, with a visible device stream for the person watching.', to: '/device/mobile', linkLabel: 'agent mobile' },
    ],
  },
  {
    id: 'isolation', label: 'isolation environments', title: 'the boundary underneath.',
    summary: 'where the work runs matters as much as what runs. each boundary trades startup time, compatibility and separation differently.',
    items: [
      { title: 'durable isolates', description: 'lightweight javascript execution that starts fast and keeps its state in durable storage. suited to small, long-lived agent logic rather than a full operating system.', to: '/device/isolation', linkLabel: 'agent isolation' },
      { title: 'containers', description: 'a familiar linux environment for tools and scripts, disposable for a short task or backed by a volume when files should stay. containers share the host kernel.' },
      { title: 'gvisor', description: 'a userspace kernel between the container and the host, for running less trusted work with a stronger boundary. compatibility and speed depend on the workload.' },
    ],
  },
  {
    id: 'emulators', label: 'emulators', title: 'a device without the hardware.',
    summary: 'when the work needs a device the host does not have, an emulator stands in for it.',
    items: [
      { title: 'android emulators', description: 'a virtual android phone or tablet with a pinned image, so an agent returns to the same apps, accounts and device profile.', to: '/device/mobile', linkLabel: 'agent mobile' },
      { title: 'system emulation', description: 'a whole machine emulated in software, for running an operating system or processor type that differs from the host.' },
      { title: 'paired with a computer', description: 'an emulated phone can sit beside the agent’s computer as a sidecar, for the logins and approvals that only happen on a phone.' },
    ],
  },
] as const;
