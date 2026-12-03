import Link from 'next/link';
import { site } from '@/lib/site';

type Service = (typeof site.services)[number];
type Example = [string, string, string, string];

const examples: Record<string, Example> = {
  "live-chat-support": [
    "An order arrived short",
    "The customer reports a missing item. The dispatch record shows two parcels.",
    "Link the second tracking record and leave the promised follow-up in the chat.",
    "Fulfillment confirms a replacement if the second parcel is lost."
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
    "Two agents give different answers",
    "A sample of refund conversations contains conflicting explanations.",
    "Mark the exact replies against the agreed rubric and summarize the coaching point.",
    "The support lead decides coaching or policy changes."
  ],
  "customer-escalation": [
    "A refund exceeds the agent limit",
    "A customer requests an exception after repeated failed deliveries.",
    "Collect the order history, prior promises and requested resolution in one case.",
    "An authorized manager decides the exception."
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
      <img loading="lazy" decoding="async" src={`/editorial/services-index/${service.slug}.webp`} width="640" height="360" alt="" />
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
      <div className="queue-board">{groups.map((group, i) => <div className="queue-lane" key={group}><h4>{group}</h4>{site.services.slice(i * 2, i * 2 + 2).map(entry)}</div>)}</div>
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
