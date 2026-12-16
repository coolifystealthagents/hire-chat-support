import { additionalServices, ApprovedServicePage, approvedServiceMetadata } from "../approved-additions";
import "./service-editorial-layout.css";
import serviceReviews from "../service-reviews.json";
import { serviceOperatingGuide } from "../service-operating-guide";
import { ServiceExample } from '@/components/ServiceCatalog';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { site } from '@/lib/site';
import { serviceBySlug } from '@/lib/content';
import { AlertCircleIcon, ClipboardCheckIcon, DocumentTextIcon, UserCheckIcon } from '@/components/Icons';

const serviceWorkflowIcons = {
  'live-chat-support': [ClipboardCheckIcon, UserCheckIcon, DocumentTextIcon, AlertCircleIcon],
  'helpdesk-triage': [DocumentTextIcon, ClipboardCheckIcon, AlertCircleIcon, UserCheckIcon],
  'knowledge-base-support': [ClipboardCheckIcon, AlertCircleIcon, DocumentTextIcon, UserCheckIcon],
  'qa-review-support': [ClipboardCheckIcon, AlertCircleIcon, DocumentTextIcon, UserCheckIcon],
  'customer-escalation': [AlertCircleIcon, DocumentTextIcon, UserCheckIcon, ClipboardCheckIcon],
  'multichannel-support': [AlertCircleIcon, UserCheckIcon, DocumentTextIcon, ClipboardCheckIcon],
} as const;
type ServiceWorkflowSlug = keyof typeof serviceWorkflowIcons;

export function generateStaticParams() { return [...site.services.map(({ slug }) => ({ slug })), ...additionalServices.map((service) => ({ slug: service.slug }))]; }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const { slug } = await params;
  const approved = additionalServices.find((service) => service.slug === slug);
  if (approved) return approvedServiceMetadata(approved);
   const service = serviceBySlug(slug); return service ? { title: service.name, description: service.short, alternates: { canonical: `/services/${service.slug}` } } : {}; }

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const approved = additionalServices.find((service) => service.slug === slug);
  if (approved) return <ApprovedServicePage service={approved} />;

  const guide = serviceOperatingGuide[slug];
  const review = serviceReviews[slug as keyof typeof serviceReviews];

  const service = serviceBySlug(slug);
  if (!service) notFound();
  const isEscalationCoordination = service.slug === 'customer-escalation';
  const workflowIcons = serviceWorkflowIcons[service.slug as ServiceWorkflowSlug];
  if (!workflowIcons || workflowIcons.length !== service.workflow.length) throw new Error(`Workflow icon count mismatch for ${service.slug}`);
  const related = service.related.map((item) => serviceBySlug(item)).filter(Boolean);
  return <main data-service-guide="" data-service-editorial-page="" className={`service-detail${isEscalationCoordination ? ' service-detail--escalation' : ''}`}>
    {isEscalationCoordination && <nav className="service-breadcrumb" aria-label="Breadcrumb"><Link href="/services">Services</Link><span aria-hidden="true">/</span><span aria-current="page">{service.name}</span></nav>}
    <header className={`page-hero service-hero${isEscalationCoordination ? ' service-hero--escalation' : ''}`}><div className="service-hero-copy"><p className="eyebrow">Specialist chat support role</p><h1>{service.name}</h1><p>{service.short}</p><Link id={`cta-services-${service.slug}-bookcall`} className="button primary" href="/contact-us">Discuss this role in a free call</Link></div><figure className="page-hero-media service-detail-photo motion-image"><Image src={service.image} alt={service.imageAlt} fill priority style={{ objectPosition: service.imagePosition }} sizes={isEscalationCoordination ? '(max-width: 700px) 90vw, (max-width: 1100px) 95vw, 48vw' : '(max-width: 1100px) 90vw, 43vw'} /></figure></header>
      <nav className="service-layout-jumps" aria-label="On this service page">
        <a href="#inputs">Inputs</a>
        <a href="#workflow">Workflow</a>
        <a href="#service-review-example">Review example</a>
        <a href="#faq">Questions</a>
      </nav>

      <ServiceExample slug={slug} />
    <div className="service-manual">
      <article className="service-prose">
        <section className="service-audience motion-copy"><div><p className="eyebrow">Best fit</p><h2>Who this role is for</h2><p>{service.audience}</p></div><div><p className="eyebrow">Pressure point</p><h3>The operating problem</h3><p>{service.problem}</p><p>This role adds capacity by making repeatable preparation and coordination explicit. Your team still owns policy, material account actions, security decisions, and every exception that requires accountable judgment.</p></div></section>
        <section id="inputs" className="service-inputs"><div><p className="eyebrow">Source discipline</p><h2>Inputs and approved sources</h2><p>A dependable role begins with named sources. The assistant should know which system controls the record, how freshness is checked, and when incomplete information must be returned rather than guessed.</p></div><ul>{service.inputs.map((item) => <li key={item}>{item}</li>)}</ul></section>
        <section id="workflow" className="service-workflow-section"><div className="service-section-intro"><p className="eyebrow">Operating sequence</p><h2>Workflow and deliverables</h2><p>The exact tools can vary, but the handoff should always show what entered the workflow, what was checked, what changed, and who owns the next decision.</p></div><ol className="service-workflow-list">{service.workflow.map((item, index) => { const WorkflowIcon = workflowIcons[index]; return <li key={item}><span className="service-workflow-icon" aria-hidden="true"><WorkflowIcon /></span><p>{item}</p></li>; })}</ol><div className="service-output-ledger"><h3>Review ready outputs</h3><ul>{service.deliverables.map((item) => <li key={item}>{item}</li>)}</ul></div></section>
        <section className="service-controls"><div><p className="eyebrow">Quality checks</p><h2>Controls that keep the role inspectable</h2><ul>{service.qualityControls.map((item) => <li key={item}>{item}</li>)}</ul></div><div id="boundaries"><p className="eyebrow">Human decisions</p><h2>Decision boundaries</h2><p>Escalation is part of the role, not a failure of it. These boundaries protect the customer, the assistant, and the accountable owner.</p><ul>{service.boundaries.map((item) => <li key={item}>{item}</li>)}</ul></div></section>
        <section className="service-scenarios"><p className="eyebrow">Where to begin</p><h2>Common starting scenarios</h2><div>{service.scenarios.map((scenario) => <article key={scenario.title}><h3>{scenario.title}</h3><p>{scenario.description}</p></article>)}{guide && <article><h3>{guide.title}</h3><p>{guide.start}</p><p>{guide.example}</p><p>{guide.handoff}</p></article>}</div></section>
        <section className="service-review-example" id="service-review-example" aria-labelledby="service-review-heading">
        <div>
          <h2 id="service-review-heading" data-assistant-review="">{review.title}</h2>
          <p>{review.body}</p>
        </div>
      </section>
      <section id="faq" className="service-faq"><p className="eyebrow">Decision support</p><h2>Frequently asked questions</h2>{service.faq.map((item) => <details key={item.q}><summary>{item.q}</summary><p>{item.a}</p></details>)}{guide && <details><summary>{guide.question}</summary><p>{guide.answer}</p></details>}<details data-assistant-review-faq=""><summary>{review.question}</summary><p>{review.answer}</p></details></section>
        <section className="service-related"><h2>Related support roles</h2><div className="related-links">{related.map((item) => item && <Link href={`/services/${item.slug}`} key={item.slug}><strong>{item.name}</strong><span>{item.short}</span></Link>)}</div></section>
        <section className="service-final"><h2>Turn the first workflow into a role your team can inspect.</h2><p>Bring a recurring queue, its current source material, and the moments that still need human judgment. We will help define a controlled place to start.</p><Link id={`cta-services-${service.slug}-consultation`} className="button primary" href="/contact-us">Plan a free consultation</Link></section>
      </article>
    </div>
  </main>;
}
