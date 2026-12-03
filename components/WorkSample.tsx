import Link from 'next/link';
import { site } from '@/lib/site';

const needs: Record<string, string> = {
  "live-chat-support": "Answer a customer in real time",
  "helpdesk-triage": "Sort the incoming ticket queue",
  "knowledge-base-support": "Keep help articles accurate",
  "qa-review-support": "Review a sample of replies",
  "customer-escalation": "Route a sensitive issue",
  "multichannel-support": "Connect conversations across channels"
};

export function WorkSample({ directory = false }: { directory?: boolean }) {
  if (directory) return (
    <nav className="scope-index" aria-label="Service directory shortcuts">
      <h2>Choose a support role by conversation type.</h2>
      <ul>{site.services.map(role => <li key={role.slug}><Link href={`/services/${role.slug}`}><div><small>{needs[role.slug]}</small>{role.name}</div><span aria-hidden="true"> ↗</span></Link></li>)}</ul>
    </nav>
  );
  return (
    <section className="work-sample" aria-label="Illustrative workflow">
      <div><small>Conversation desk · Example</small><h2>From chat to a clear handoff</h2><p>Bring the customer’s question, the verified answer, and the next owner into one conversation.</p></div>
      <div className="conversation"><p><small>Customer</small>My order arrived with one item missing.</p><p><small>Support agent</small>I’ll check the dispatch record before we arrange the next step.</p><aside><b>Internal handoff</b> Send the packing discrepancy to fulfillment with the order reference.</aside></div>
    </section>
  );
}
