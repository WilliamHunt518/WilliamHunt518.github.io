---
layout: paper
pub: paper-swarm-size-workload
tldr: >-
  When a swarm grows or shrinks mid-mission, how hard the operator finds the work depends on the direction and size of the change, even when their accuracy barely moves.
findings:
  - stat: "N = 34"
    text: participants across two studies, watching simulated drone swarms of between 4 and 24 drones.
  - text: "**Workload residue.** After a small decrease, workload stays high, as if the operator is still carrying the bigger swarm."
  - text: "**Easing in.** After a small increase, workload stays lower than the new swarm size alone would suggest."
  - text: "**A reset.** Large changes in either direction weaken both effects, as though the operator starts afresh."
---

Real swarms don't stay the same size. Drones fail, get redeployed or join part-way through a mission. We know a fair amount about how many robots one person can supervise, but much less about what happens to that person when the number changes under them.

## What we did

We built a simple monitoring task in HARIS. A swarm of coloured drones flies across the map, and partway through one drone disappears. Afterwards the operator says which colour vanished and rates their workload. The task isn't meant to model real failures. It measures how well someone keeps track of many things at once.

{% include figure.html src="assets/papers/paper-swarm-size-workload/task.webp" caption="**The task.** (1) A swarm of coloured drones flies over the map. (2) Afterwards, the operator picks the colour of the drone that disappeared and rates their workload." %}

Between episodes the swarm size changed. Study 1 (16 people) used small steps of two drones, between 4 and 20 drones. Study 2 (18 people) used bigger jumps of 4 to 16 drones, between 8 and 24.

## What we found

Unsurprisingly, more drones meant lower accuracy and higher workload. The interesting part is what happened around a change. In the graphs below, black dots are each swarm size with no change, blue arrows are increases and red arrows are decreases. An arrow that lands below the black dot means the change felt easier than that swarm size normally does.

{% include figure.html src="assets/papers/paper-swarm-size-workload/study1-workload.webp" src2="assets/papers/paper-swarm-size-workload/study1-accuracy.webp" caption="**Study 1, small changes of two drones.** Workload (left) and accuracy (right) against swarm size. Shading shows the standard error." wide=true %}

With small steps, decreases tended to leave workload above the baseline for the new size, and increases tended to land below it. Accuracy didn't follow the same pattern.

{% include figure.html src="assets/papers/paper-swarm-size-workload/study2-workload-d4.webp" src2="assets/papers/paper-swarm-size-workload/study2-workload-d12.webp" caption="**Study 2, workload after changes of four drones (left) and twelve drones (right).** Bigger jumps sit closer to the baseline." wide=true %}

With bigger jumps, the arrows sit back on the baseline. A large enough change seems to reset the operator's sense of how hard the task is.

## Why it matters

Systems that hand robots to an operator, or take them away, should think about the direction and size of the change, not just the final count. Taking a couple of drones away from someone doesn't immediately make their job feel easier.
