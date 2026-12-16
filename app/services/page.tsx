import { ApprovedServiceDirectory } from "./approved-additions";

import { ServiceCatalog } from '@/components/ServiceCatalog';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { site } from '@/lib/site';
import { ArrowIcon } from '@/components/Icons';

const serviceIndexPhotos: Record<string, { src: string; alt: string }> = {
  'live-chat-support': {
    src: '/editorial/services-index/live-chat-support.webp',
    alt: 'Live support specialists wearing headsets in a customer service workspace',
  },
  'helpdesk-triage': {
    src: '/editorial/services-index/helpdesk-triage.webp',
    alt: 'Helpdesk colleague reviewing an issue with a headset support agent',
  },
  'knowledge-base-support': {
    src: '/editorial/services-index/knowledge-base-support.webp',
    alt: 'Colleague editing documentation beside an open laptop and notebook',
  },
  'qa-review-support': {
    src: '/editorial/services-index/qa-review-support.webp',
    alt: 'Two quality reviewers comparing anonymized examples beside laptops',
  },
  'customer-escalation': {
    src: '/editorial/services-index/customer-escalation.webp',
    alt: 'Two colleagues discussing an escalation handoff over a shared tablet',
  },
  'multichannel-support': {
    src: '/editorial/services-index/multichannel-support.webp',
    alt: 'Support specialists working across adjacent computer workstations',
  },
};

export const metadata: Metadata = { title: 'Chat support services', description: `Explore remote support roles shaped for ${site.audience}.`, alternates: { canonical: '/services' } };

export default function ServicesPage() {
  return <main data-work-design="hirechatsupport">
    <header className="art-hero">
      <div className="art-copy"><p className="eyebrow">Services</p><h1>Give each conversation a clear path.</h1><p>Choose a focused support lane, then define the approved sources, completion standard, accountable owner, and escalation conditions that make it reliable.</p><Link className="button primary" href="/contact-us">Plan a free consultation <ArrowIcon /></Link></div>
      <figure className="art-photo">
        <Image src="/brand-studio/services.webp" alt="A teal headset beside a notebook on a coral desk" width={1344} height={768} priority sizes="(max-width: 760px) 100vw, 55vw" />
      </figure>
    </header>
    <ServiceCatalog directory notes={Object.fromEntries(site.services.map(s => [s.slug, [s.problem, ...s.tasks.slice(0, 3)].join(" · ")]))} />

    <section className="service-decisions">
      <div><h2>Where do customers get stuck?</h2></div>
      <div><h3>Customers wait too long for a reply.</h3><p>Live chat support handles incoming conversations. If several agents share the inbox, helpdesk triage can sort urgent tickets and assign each one to a person.</p>
      <h3>Customers have to explain the same problem twice.</h3><p>Multichannel support carries the conversation from chat to email or social. For an unresolved refund or account issue, escalation support collects the history for the person who can decide.</p>
      <h3>Customers get different answers from different agents.</h3><p>Knowledge-base support updates the instructions agents use. Quality review checks a sample of replies against those instructions and identifies where coaching would help.</p></div>
    </section>
    <ApprovedServiceDirectory />
  <section className="closing"><p className="eyebrow">Shape a controlled first workflow</p><h2>Bring one queue and leave with a clearer role brief.</h2><p>We will discuss inputs, permissions, output standards, review ownership, and the exceptions that must remain with your team.</p><Link className="button primary" href="/contact-us">Book a free consultation</Link></section>
  </main>;
}
