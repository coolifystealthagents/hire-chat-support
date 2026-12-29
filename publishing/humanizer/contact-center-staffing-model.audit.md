# Humanizer audit: contact-center-staffing-model

Policy: plain-language-humanizer-2026-12-08. Skill commit: a32f24407364c74c812b43c15926d638bee1e072.
Source checked: publishing/2026-12-29/contact-center-staffing-model.md (exact final hash bound in the JSON report).
Pre-edit artifact: publishing/humanizer/contact-center-staffing-model.before.md (the saved 1,781-byte partial working draft checkpoint from the 2026-12-29 hirechatsupport sheet brief, reconstructed byte-for-byte from the original draft).

## Pass 1: humanize
- Read the saved partial draft and the complete rewrite, covering all 14 Markdown headings in order.
- Kept the valid opening section and its plain explanation of a staffing model, ratio model, workload model, and queue model. Split longer opening sentences and replaced "service target" with "service goal", "simulation" with "test runs", and "abandon rates" with "hang-up rates".
- Wrote the four missing outline sections in short, simple sentences for a grade 3 reader: mathematical methods (ratio, workload math, Erlang C), efficiency and experience balance, strategic staffing choices, and three clearly made-up case examples.
- Added the required "Staffing model comparison metrics" table and a second illustrative Erlang C wait-time table. All example numbers are labeled made up and were computed in Python from the standard Erlang C formula for 100 calls per hour, 5-minute handle time, and 10 to 13 agents.
- Removed staged or filler phrasing and kept one idea per sentence. No em dashes, no curly quotes, no bold labels, no forced triads.

## Pass 2: audit
- Verified every saved fact and heading from the partial draft remained: the four inputs, the three model families, and the internal service handoff link to https://hirechatsupport.com/contact-us, which now appears in "Strategic staffing considerations".
- Checked all factual claims against fetched sources: the Erlang distribution page for A.K. Erlang and Erlang C in call center design, and the M/M/c queue page for random arrivals, random service times, one line, and no hang-ups in the basic Erlang-C model.
- Plain-language check on the final article: average sentence length 8.94 words, estimated Flesch-Kincaid grade 3.85, zero sentences over 25 words, every body paragraph has 2 or 3 sentences.
- No facts, citations, link targets, table values, or labels were dropped. Examples remain labeled as fictional teaching numbers, not real firm results. No placeholder text remains.

## Pass 3: final_fix
- Final read of every section confirmed simple, direct wording, consistent terms (shrinkage, offered load, erlang, occupancy, service level), matching Markdown tables, and intact reference links.
- Final article hash regenerated after the last edit and bound in the JSON report.
