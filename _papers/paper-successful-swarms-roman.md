---
layout: paper
pub: paper-successful-swarms-roman
notice: >-
  This work is covered in more depth in our later journal paper,
  [A user study evaluation of predictive formal modelling at runtime in human-swarm interaction](/papers/paper-user-study-predictive-modelling/) (ACM THRI, 2025),
  which builds these predictions into HARIS and tests them with 180 people.
tldr: >-
  Formal verification can tell a swarm operator, within a second, whether the swarm can still get the job done.
findings:
  - stat: "< 1 s"
    text: to get a prediction using statistical model checking.
  - stat: "Within 2%"
    text: of the exact answer, in the worst case over 100 trials.
  - text: The exact method took almost three days for four drones, and ran out of memory with five.
---

An operator assigning tasks to a swarm needs to know whether the plan is feasible before committing to it. Formal verification can answer that precisely, but usually far too slowly to be useful during a mission.

## What we did

We modelled the swarm and its tasks probabilistically and checked the model while the mission ran. We compared exact model checking with statistical model checking, which samples runs to give an approximate answer.

## What we found

The exact approach grew from about a thousand states with one drone to around ten billion with five, which made it unusable in practice. The statistical approach answered in under a second and stayed within 2% of the exact answer, which is fast enough to show an operator live.
