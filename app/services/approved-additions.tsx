import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import data from "./approved-additions.json";
import "./approved-additions.css";
import { ServiceHero, ServiceJumpNav } from "@/components/ServicePageLayout";
import { ClipboardCheckIcon, DocumentTextIcon, UserCheckIcon } from "@/components/Icons";

const design = { eyebrow: "eyebrow", body: "service-manual", pair: "service-output-ledger", close: "service-final", directory: "service-manual", back: "text-link", closeCta: "button primary" };
const origin = "https://hirechatsupport.com";

export const additionalServices = data.services;
type ApprovedService = (typeof additionalServices)[number];

export function approvedServiceMetadata(service: ApprovedService): Metadata {
  const url = `${origin}/services/${service.slug}`;
  return {
    title: service.title,
    description: service.summary,
    alternates: { canonical: url },
    openGraph: { type: 'website', title: service.title, description: service.summary, url, images: [{ url: service.image, alt: service.alt }] },
  };
}

export function ApprovedServicePage({ service }: { service: ApprovedService }) {
  const workflowIcons = [ClipboardCheckIcon, DocumentTextIcon, UserCheckIcon];
  return <main className="service-detail approved-service-page" data-approved-service="" data-service-editorial-page="">
    <ServiceHero title={service.title} description={service.summary} category={service.category}
      image={service.image} alt={service.alt} cta={service.cta} scopeHref="#service-scope" />
    <ServiceJumpNav links={[
      { href: "#service-scope", label: "Scope" },
      { href: "#service-workflow", label: "Workflow" },
      { href: "#service-deliverables", label: "Deliverables" },
      { href: "#service-example", label: "Work example" },
      { href: "#service-questions", label: "Questions" },
    ]} />
    <section id="service-scope" className={design.body}>
      <div className="service-scope-intro">
        <h2>Where this support helps</h2>
        <p>{service.problem}</p>
      </div>
      <div className={design.pair}>
        <div><h3>What we handle</h3><ul>{service.scope.map(s => <li key={s}>{s}</li>)}</ul></div>
        <div><h3>What you provide</h3><ul>{service.inputs.map(s => <li key={s}>{s}</li>)}</ul></div>
      </div>
    </section>
    <section id="service-workflow" className={design.body}>
        <h2>How the work runs</h2>
        <ol className="approved-service-steps">
          {service.workflow.map((step, index) => {
            const WorkflowIcon = workflowIcons[index] ?? ClipboardCheckIcon;
            return <li key={step.title}>
              <span className="service-workflow-icon" aria-hidden="true"><WorkflowIcon /></span>
              <div><h3>{step.title}</h3><p>{step.body}</p></div>
            </li>;
          })}
        </ol>
    </section>
    <section id="service-deliverables" className={design.body}>
      <div className={design.pair}>
        <div><h2>What you receive</h2><ul>{service.outputs.map(s => <li key={s}>{s}</li>)}</ul></div>
        <div><h2>Approval and handoff</h2><p>{service.boundary}</p><p>{service.handoff}</p></div>
      </div>
    </section>
    <section id="service-example" className={`${design.body} approved-service-example`}>
      <p className={design.eyebrow}>Illustrative workflow</p>
      <h2>What a handoff looks like</h2>
      <p>{service.example}</p>
    </section>
    <section id="service-questions" className={`${design.body} approved-service-questions`}>
      <h2>Questions before you start</h2>
      {service.faq.map(({ question, answer }) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
    </section>
    <section className={`${design.body} ${design.close} approved-service-close`}>
        <h2>Review your {service.closeTitle.toLowerCase()} scope</h2>
        <p>{service.closeBody}</p>
        <Link className={design.closeCta} href="/contact-us">{service.cta}</Link>
    </section>
    <nav className={design.body} aria-label="Related services">
      <Link className={design.back} href={service.related.href}>{service.related.label}</Link>
      <span aria-hidden="true"> · </span>
      <Link className={design.back} href="/services">See all services</Link>
    </nav>
  </main>;
}

export function ApprovedServiceDirectory() {
  return <section className={`${design.directory} approved-service-directory`} aria-labelledby="approved-directory-heading">
    <h2 id="approved-directory-heading">{data.directoryTitle}</h2>
    <nav className="approved-directory-jumps" aria-label="Additional service categories">
      {data.categories.map(c => <a href={`#${c.id}`} key={c.id}>{c.label}</a>)}
    </nav>
    {data.categories.map(c => <section key={c.id} aria-labelledby={c.id}>
      <h3 id={c.id}>{c.label}</h3>
      <ul className="approved-directory-cards">
        {additionalServices.filter(s => s.category === c.label).map(s => <li key={s.slug}>
          <Link href={`/services/${s.slug}`}>
            <Image src={s.image} width={480} height={300} sizes="(max-width: 650px) 90vw, 280px" alt="" />
            <div><h4>{s.title}</h4><p>{s.summary}</p></div>
          </Link>
        </li>)}
      </ul>
    </section>)}
  </section>;
}
