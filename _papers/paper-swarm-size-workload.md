---
layout: paper
pub: paper-swarm-size-workload
tldr: >-
  When a swarm grows or shrinks mid-mission, how the operator feels depends on the direction and size of the change, even when their performance barely moves.
findings:
  - stat: "N = 34"
    text: participants across two studies, each monitoring a simulated drone swarm whose size changed during the task.
  - text: "**Workload residue.** After a small decrease, workload stays high, as if the operator is still carrying the bigger swarm."
  - text: "**Easing in.** After a small increase, workload stays lower than the new swarm size alone would suggest."
  - text: "**A reset.** Large changes in either direction weaken both effects, as though the operator starts afresh."
---

Real swarms don't stay the same size. Drones run low on battery, get reassigned or join part-way through a mission. We know a lot about how many robots one person can supervise, but much less about what happens to that person when the number changes under them.

## What we did

We ran two studies with 34 people in total. Each person watched a swarm of simulated drones in a monitoring task. Partway through, the swarm grew or shrank, by a little or a lot. We measured how accurately they worked and how demanding they found it.

## What we found

Accuracy was largely unaffected by small changes. How hard the task felt was not. Shrinking the swarm a little left people feeling as loaded as before, while growing it a little felt easier than expected. Big jumps in either direction cancelled out both effects.

## Why it matters

Systems that hand robots to an operator, or take them away, should think about the direction and size of the change, not just the final count. A small handover can cost more than it looks.
