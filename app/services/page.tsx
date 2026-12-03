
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

    <section className="service-decisions"><div><p className="eyebrow">A practical selection lens</p><h2>Choose by the work product, not by a broad title.</h2></div><div><h3>Choose live coverage when response continuity is the gap.</h3><p>Live chat and multichannel support keep approved conversations moving while preserving customer context.</p><h3>Choose operations support when the handoff is the gap.</h3><p>Triage and escalation coordination create reliable routing, ownership, and evidence for the people who make decisions.</p><h3>Choose knowledge or quality support when consistency is the gap.</h3><p>Knowledge maintenance and review preparation help managers improve the sources and controls behind frontline work.</p></div></section>
    <section className="closing"><p className="eyebrow">Shape a controlled first workflow</p><h2>Bring one queue and leave with a clearer role brief.</h2><p>We will discuss inputs, permissions, output standards, review ownership, and the exceptions that must remain with your team.</p><Link className="button primary" href="/contact-us">Book a free consultation</Link></section>
  </main>;
}
