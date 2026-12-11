type ServiceOperatingGuide = {
  title: string;
  start: string;
  example: string;
  handoff: string;
  question: string;
  answer: string;
};

export const serviceOperatingGuide: Record<string, ServiceOperatingGuide | undefined> = {
  "customer-escalation": {
    "title": "Keep a difficult case intact through the handoff",
    "start": "Set a priority matrix, escalation triggers and named decision owners. Require the original interaction IDs, what has already been promised and the next update time before moving a case to another queue.",
    "example": "A customer reports a recurring delivery issue in chat after a previous email escalation. Link both contacts, summarize the status and transfer the case to the owner with the disputed shipment detail clearly marked.",
    "handoff": "Return an escalation record that separates customer-visible updates, internal decisions and outstanding evidence. Make it possible for another agent to send an approved status update without reconstructing the whole thread.",
    "question": "When should the assistant promise resolution?",
    "answer": "Use approved status language and publish a next update only if it is authorized. Resolution commitments and policy exceptions go to the named owner."
  },
  "helpdesk-triage": {
    "title": "Record evidence before routing a ticket",
    "start": "Agree the supported systems, impact thresholds, and what a first-line assistant is allowed to verify. Define which symptoms should be captured and what information should never be requested in chat.",
    "example": "Three agents report that an app stopped syncing just after a routine update. Log version and symptom, connect reports under the documented rule and send evidence to the authorized technician without attempting a production change.",
    "handoff": "Return a prioritized ticket with verified requester, timestamps, affected service and escalation reason. Maintain an unassigned and waiting queue so work can be found even when access or an owner is pending.",
    "question": "Can triage staff reset accounts or change system settings?",
    "answer": "Follow the approved identity and access workflow. Route privileged or out-of-scope changes to the authorized administrator."
  },
  "knowledge-base-support": {
    "title": "Build guidance from cases that have been resolved",
    "start": "Select representative support questions and link their approved resolutions. Agree a version format, article owner and review cadence so guidance changes when a product or procedure changes.",
    "example": "A reset article still shows a screen that users no longer see. Capture the reported mismatch, link the new approved workflow and mark the proposed revision for the product owner before publication.",
    "handoff": "Return the updated draft, a link to verified source material, and a rotation list for articles with pending reviews. Record what changed and when so agents can trust the published version.",
    "question": "Who approves a knowledge base update?",
    "answer": "The help desk, product or policy owner named for the topic approves it. The assistant can draft, check links and route open questions."
  },
  "live-chat-support": {
    "title": "Set response boundaries before going live",
    "start": "Review approved greetings, identity verification and the types of requests each chat agent may handle. Define when to use a known response, when to ask for clarification, and how an unconfirmed case transfers to another owner.",
    "example": "A shopper requests a refund during an anonymous chat. Move the discussion into the approved verification flow and record the request, then route policy exceptions after the order owner can review the record.",
    "handoff": "Return a conversation log with outcomes, follow-up dates and pending decisions. Review a calibration sample together so supervisors can compare the response text, disposition and next step to the agreed standard.",
    "question": "What should agents do if they cannot verify the customer?",
    "answer": "Share the approved public guidance and direct the customer to the permitted verification channel. Protect order, payment and account details until the required check succeeds."
  },
  "multichannel-support": {
    "title": "Preserve one case history across channels",
    "start": "Choose which system is the authoritative case record and document channel-specific response limits. Set clear rules for merging duplicates, retaining opt-outs and moving private requests into secure channels.",
    "example": "A customer starts on email and repeats the issue in live chat while the email owner is offline. Locate the existing history using approved identifiers, avoid duplicate outreach and keep one owner responsible for the next response.",
    "handoff": "Return a cross-channel worklist with related IDs, current status, owners and any holds on customer communication. The team can review channel changes without losing the rationale for earlier decisions.",
    "question": "Can staff move a case from public social messaging to private chat?",
    "answer": "Use the approved public acknowledgment and private channel policy. Document the move and keep sensitive account facts out of the public thread."
  },
  "qa-review-support": {
    "title": "Make the quality review repeatable",
    "start": "Start with scored examples, policy checks, calibration rules and a balanced sample by channel and case type. Use specific notes about behaviors and evidence so the supervisor can compare reviews across agents.",
    "example": "Two reviewers give different scores because a customer started in chat and finished on email. Link the final record, review both interactions and ask the QA lead to clarify how transferred cases should be scored.",
    "handoff": "Return a scored worklist, representative examples and a list of ambiguous criteria requiring calibration. Coaching choice and policy change stay with the authorized support supervisor.",
    "question": "How should supervisors use quality scores?",
    "answer": "Review patterns and case context before drawing conclusions. Identify specific coaching opportunities and separate issues driven by tooling or unclear policy from individual decisions."
  }
};
