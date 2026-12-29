# contact center staffing model

## Understanding contact center staffing models

A contact center staffing model is a plan. It shows how many people you need on phones, chat, or email at a given time.

It starts with the work that comes in and the time each contact takes. Then it matches that work to shifts you can cover.

A contact center is a team that answers client calls, chats, and emails. Without a model, teams guess.

A small chat team can get swamped at lunch and quiet at 3 p.m. A phone queue can look fine most days and still miss calls every Monday morning.

A staffing model makes those swings visible. It uses past volume, handle time, and a service goal.

These show where gaps will appear. Then a manager decides how to fill them.

There are three common ways to build one. A simple ratio model links staff to a driver such as ticket volume. A workload model compares forecast demand to paid agent hours.

A queue model uses Erlang C or test runs. It estimates wait times and hang-up rates.

Each model needs four inputs. You need a forecast of contacts and the time each contact takes. You also need a service goal.

And you need the share of paid time agents spend off the queue. That off-queue time is called shrinkage. Better inputs give better answers, so check your own reports first.

This guide explains each approach in plain terms. It shows the math behind them and the tradeoffs between speed and cost. It also shows how to choose a model that fits your team.

## Mathematical approaches to staffing

The math can look scary at first. Each method answers a slightly different question. Pick one that matches your goal.

All numbers in this section are made up. They show how the math works, not results from a real firm.

### Ratio model

A ratio model uses one simple rule. One lead may cover every 15 agents, or one agent may take 40 chats per shift. You apply the rule to your forecast to get a headcount.

This model is fast and easy to explain. It works well for steady work like simple email replies.

It misses peaks, breaks, and long contacts. Check it against real queue data.

### Workload model and staffing math

A workload model adds up the minutes of work. Take contacts per hour and multiply by the time each one takes. Then divide by 60 to get the hours of work in an hour.

Say 120 chats arrive in one hour. Each takes 5 minutes. That is 600 minutes of work, or 10 agent-hours.

If agents are ready for contacts 70% of paid time, divide 10 by 0.70. That gives about 14.3 paid hours for that hour.

That last step is where shrinkage comes in. Shrinkage covers breaks, meetings, training, and time off. Skip it and your plan looks fine on paper but fails in the real queue.

### Erlang C queue model

Erlang C is a formula from queueing theory, the math of waiting lines. It is named after A.K. Erlang, who studied phone traffic.

The Erlang-C model assumes contacts arrive at random and service times vary at random. It also assumes waiting contacts stay in line until someone answers.

First, find the offered load. Multiply contacts per hour by the time each takes, in hours.

Say 100 calls per hour times 5 minutes (1/12 hour) gives about 8.3 erlangs. An erlang is the mean number of busy agents when traffic is steady.

Next, pick an agent count above that load. The formula estimates the chance a contact must wait and the mean wait.

As you add agents, the wait drops fast at first and then slow. That curve drives most staffing choices.

The basic formula has limits. It assumes no one hangs up while waiting and a line with no limit. Real teams compare it with test runs or real hang-up data.

## Balancing efficiency and customer experience

Efficiency means keeping labor cost low. The main lever is how busy agents are. That share of paid time spent on contacts is called occupancy.

A high occupancy looks good on a budget sheet. It also leaves agents no time to finish notes or rest. They get no reset time between hard calls.

Customer experience is about how people feel while they wait and after they reach someone. Wait time, hang-up rate, and first-contact resolution all shape that view.

A plan can have low cost per contact and still lose money. That happens when people wait too long.

Service level is the goal that links speed and staffing. It says what share of contacts should be answered within a set time. A team might aim to answer 80% of chats within 30 seconds.

That goal is a choice, not a law. Pick one based on what your buyers expect. Also think about what you can afford.

The tradeoff shows up in the math. Small staff changes near the edge of capacity move wait times a lot. After that, more people buy smaller gains.

Here is a made-up Erlang C table. It uses 100 calls per hour and a 5-minute handle time.

| Agents | Chance a call waits | Mean wait | Answered within 20 seconds | Occupancy |
| --- | --- | --- | --- | --- |
| 10 | 49% | 88 seconds | 56% | 83% |
| 11 | 30% | 34 seconds | 75% | 76% |
| 12 | 18% | 14 seconds | 86% | 69% |
| 13 | 10% | 6 seconds | 93% | 64% |

The table shows the tradeoff. Going from 10 to 11 agents cuts the mean wait by over half. Going from 12 to 13 helps too, but by less.

To balance, pick the wait goal first. Then pay for the staff to meet it. Agents who stay very busy have little room for notes or rest.

That can hurt quality and make people quit. A lower occupancy can cost less over time.

## Strategic staffing considerations

Strategic staffing means looking past next week. A good plan covers forecast error, hiring time, and training. It also covers how work moves between teams.

Start with a forecast. Use at least a year of past data. Look for weekly and yearly swings.

Track how far your forecast misses each week. Each miss turns into extra staff or long waits.

Add shrinkage and training time to the plan on purpose. New agents need time before they work alone. If you hire late, the gap shows up as overtime or poor service.

Decide which skills must stay in house. Refunds, account changes, and legal asks may need your own staff.

Route the rest by clear rules. Skills-based routing adds work, so keep it simple until volume justifies it.

Plan the service handoff. Write down who owns an open case at the end of a shift. Also write down how notes get passed on.

If you want help with that handoff and an outside team, you can [contact us](https://hirechatsupport.com/contact-us). A clear handoff keeps customers from telling their story twice.

Review the model each month. Compare planned staff hours with real staff hours.

Look at wait time, hang-up rate, occupancy, and forecast error at once. Then change one piece at a time and check the result.

## Case examples of staffing models

Examples help show how the methods differ. These cases are made up. They are not results from a real firm.

### Example 1: Ratio model for steady email

A small shop gets about 300 emails each weekday. Each agent can answer about 40 emails per shift. A ratio model says it needs 7.5 agent-shifts each day, so it schedules 8.

The shop checks real data after a month. Then it sees if the ratio holds.

### Example 2: Workload model with shrinkage

A chat team expects 1,000 chats on a sale day. Each chat takes 5 minutes, so the team needs 83.3 hours of pure handle time.

With 30% shrinkage, it divides by 0.70. That gives 119 paid hours to schedule.

### Example 3: Erlang C phone queue

A billing team gets 100 calls per hour with a 5-minute handle time. Its goal is to answer 86% of calls within 20 seconds.

The table above shows 12 agents hit that goal. With 10 agents, the team misses it.

### Staffing model comparison metrics

| Model | Key inputs | Metrics it produces | Best for | Main limitation |
| --- | --- | --- | --- | --- |
| Ratio | One simple rule per driver | Rough headcount | Steady, simple queues | Ignores peaks and breaks |
| Workload | Volume, handle time, shrinkage | Paid hours needed | Shifts and weekly schedules | No wait-time estimate |
| Erlang C | Offered load, agent count | Wait chance, mean wait, service level | Phone or chat queues with random arrivals | Assumes no hang-ups |
| Test runs | Many inputs and rules | Range of wait and cost results | Complex skills, priorities, and peaks | Needs data and time to build |

## References

- [Erlang distribution](https://en.wikipedia.org/wiki/Erlang_distribution). Wikipedia. Background on A.K. Erlang and Erlang C in call center design.
- [M/M/c queue](https://en.wikipedia.org/wiki/M/M/c_queue). Wikipedia. The Erlang-C model inputs and the waiting line.
- [Contact Hire Chat Support](https://hirechatsupport.com/contact-us). Contact page for the service handoff.
