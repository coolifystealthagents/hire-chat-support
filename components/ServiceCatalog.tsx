import Link from 'next/link';
import { site } from '@/lib/site';

type Service = (typeof site.services)[number];
type Example = [string, string, string, string];

const examples: Record<string, Example> = {
  "live-chat-support": [
    "A shopper is about to leave checkout",
    "Before placing an order, the shopper asks whether a bundle will arrive for an event. The chat specialist checks the current catalog and delivery policy, answers the product question, and explains the options available for that address.",
    "Record the checkout blocker, the answer given, and any follow-up approved by the shopper. At shift change, the queue lead sees cases waiting on Stock or Fulfillment and what the shopper was told. Report resolved checkout questions separately from sales outcomes.",
    "The retailer defines staffed hours, which shipping estimates agents can share, and who handles requests outside those hours. Fulfillment confirms delivery exceptions. The specialist avoids commitments that aren't supported by the order system."
  ],
  "helpdesk-triage": [
    "A ticket lands in two queues",
    "A customer emails billing after opening a delivery ticket.",
    "Merge the history, tag the delivery issue and assign one response owner.",
    "The queue lead resolves conflicting priorities."
  ],
  "knowledge-base-support": [
    "A help article falls behind",
    "Customers still follow an old return process after a policy update.",
    "Draft revised instructions with the approved policy and a test case attached.",
    "The policy owner signs off before publication."
  ],
  "qa-review-support": [
    "Refund conversations surface conflicting explanations",
    "A dashboard flags a cluster of reopenings after refund chats. The reviewer checks which queues and reporting windows are included, then reads a sample against the current refund policy and QA rubric.",
    "Log the exact difference between the replies, the policy version, and the cases requiring review. If an approved tool suggests a trend, check it against the underlying conversations. The review queue keeps proposed coaching actions visible until a named owner resolves them.",
    "The support lead confirms the interpretation and chooses the coaching or policy action. Any change to a live macro or scorecard needs the accountable owner's approval."
  ],
  "customer-escalation": [
    "A repeated delivery issue crosses channels after hours",
    "A customer asks for a refund exception in chat after emailing about two failed deliveries. The agent links both threads, confirms the order and prior promises, and records the customer's requested outcome.",
    "Create one Tier-2 handoff with severity, evidence, the next owner, and when the customer expects an update. If the issue lands after the designated team's coverage window, use the agreed escalation and callback rules. Track the case until the owner records the decision and the customer is updated.",
    "The authorized manager decides the policy exception. The escalation owner coordinates the follow-up and keeps the customer informed using the approved language."
  ],
  "multichannel-support": [
    "One customer uses three channels",
    "A shopper moves from chat to email and then sends a social message.",
    "Connect the threads and record which channel will carry the next reply.",
    "The case owner approves any change in remedy."
  ]
};

export function ServiceExample({ slug }: { slug: string }) {
  const [title, ...steps] = examples[slug];
  const labels = ["When it happens", "Agent handoff", "Decision owner"];
  return (
    <section className="field-example" aria-label="Illustrative service assignment">
      <div><small>Example assignment</small><h2>{title}</h2></div>
      <dl>{steps.map((step, i) => <div key={labels[i]}><dt>{labels[i]}</dt><dd>{step}</dd></div>)}</dl>
    </section>
  );
}

function Entry({ service, directory, note }: { service: Service; directory: boolean; note?: string }) {
  return (
    <Link className="studio-entry" href={`/services/${service.slug}`}>
      <img loading="lazy" decoding="async" src={directory ? service.image : `/editorial/services-index/${service.slug}.webp`} width="640" height="360" alt="" />
      <div className="studio-copy"><h3>{service.name}</h3><p>{service.short}</p>
        {directory && <p className="studio-output"><b>Example assignment</b>{examples[service.slug][0]}</p>}
        {note && <p>{note}</p>}
        <span className="studio-link">View role <span aria-hidden="true">→</span></span>
      </div>
    </Link>
  );
}

export function ServiceCatalog({ directory = false, notes }: { directory?: boolean; notes?: Record<string, string> }) {
  const groups = ["Reply and route", "Improve answers", "Carry context"];
  const entry = (service: Service) => <Entry key={service.slug} service={service} directory={directory} note={notes?.[service.slug]} />;
  return (
    <section className="studio-catalog queue" id="service-directory" aria-label="Service catalog">
      <header><h2>Find support for the next conversation</h2><p>Start with the point where customers wait, repeat themselves or lose an answer.</p></header>
      {directory && <nav className="queue-navigation" aria-label="Support categories">
        {groups.map((group, i) => <a key={group} href={`#support-lane-${i + 1}`}>{group}</a>)}
      </nav>}
      <div className="queue-board">{groups.map((group, i) => <div className="queue-lane" key={group} id={directory ? `support-lane-${i + 1}` : undefined}><h3>{group}</h3>{site.services.slice(i * 2, i * 2 + 2).map(entry)}</div>)}</div>
    </section>
  );
}

export function SelectionGuide() {
  return (
    <section className="selection-guide">
      <header><h2>Is the delay in the reply or the handoff?</h2><p>Look at a recent conversation from first message to resolution. The point where the customer waited helps you choose the right kind of support.</p></header>
      <div><h3>Before the first reply</h3><p>A growing unread queue calls for live coverage. If agents spend their shifts finding the right owner, start with helpdesk triage.</p></div>
      <div><h3>After the first reply</h3><p>Repeated questions point to missing knowledge. A case that stalls at a refund, security or policy decision needs an escalation owner.</p></div>
    </section>
  );
}
