---
layout: paper
pub: paper-swarm-size-workload
# Wording taken from the paper where possible.
tldr: >-
  Objective performance is largely unaffected by small changes in swarm size, while subjective workload is sensitive to both change direction and magnitude.
facts:
  - label: Participants
    value: 34, across two studies
  - label: Swarm sizes
    value: 4 to 24 drones
  - label: Platform
    value: HARIS
  - label: Measures
    value: Accuracy and self-reported workload
findings:
  - text: "**Workload residue.** Small decreases in swarm size leave workload elevated."
  - text: "**Easing in.** Small increases preserve lower workload."
  - text: "**A reset.** Large changes in either direction attenuate these effects, suggesting a reset response."
  - text: Large, abrupt changes, especially increases, were described by participants as surprising, disorienting or panic-inducing.
---

## Background

Real-world deployments of human–swarm teams depend on balancing operator workload to leverage human strengths without inducing overload. A key challenge is that swarm size is often dynamic: robots may join or leave the mission due to failures or redeployment, causing abrupt workload fluctuations. Understanding how such changes affect human workload and performance is critical for robust human–swarm interaction design.

Workload history is the concept whereby the effects of a recent period of high demand persist after workload is reduced, often impacting performance. Such effects may arise in swarm operations, where the number of agents an operator must monitor can change dynamically. Most experimental studies assume a fixed swarm size for the duration of a task. In practice, however, swarm size is often dynamic.

Drawing on the concept of workload history, we test three hypotheses:

1. **H1:** workload remains elevated following decreases in swarm size;
2. **H2:** small increases are more manageable than large jumps;
3. **H3:** sufficiently large changes override these effects by inducing a cognitive reset.

## Method

We designed a simple experiment that measures an operator's ability to monitor a swarm for changes. A swarm of drones flocks across the map; partway through, one drone disappears, and the user must report the vanished drone's colour. This is not intended to model real drone failure (which could often be flagged automatically), rather serving as a measure for the operator's capacity to keep track of many entities within the swarm. After each episode, participants also report their mental workload on a 1 to 7 scale. All episodes were recorded in the HARIS simulator.

{% include figure.html src="assets/papers/paper-swarm-size-workload/task.webp" caption="**An example episode.** (1) Drones in four colours flock across the map, and one disappears partway through. (2) In the review panel, the user reports which colour drone disappeared and their workload." %}

We split the experiment into two studies:

- **Study 1** (16 participants) tested workload residue and easing-in using small step changes of two drones, with swarm sizes from 4 to 20.
- **Study 2** (18 participants) used larger jumps of 4 to 16 drones, with swarm sizes from 8 to 24, to examine potential shock effects.

## Results

In the graphs below, black dots show the baseline (all cases where the number of drones did not change), and arrows show the accuracy or workload resulting from each transition: blue for increases and red for decreases.

### Study 1: small changes

The results for small changes in swarm size were modest but promising. Accuracy results are variable, with the direction of change having minimal impact on performance. Regarding workload, increases generally resulted in equal or lessened workload, while decreases resulted in equal or higher workload. On the increase, operators appear to be "eased in", while on the decrease there exists a "workload residue".

{% include figure.html src="assets/papers/paper-swarm-size-workload/study1-workload.webp" src2="assets/papers/paper-swarm-size-workload/study1-accuracy.webp" caption="**Study 1.** Workload (left) and accuracy (right) for changes of two drones, relative to the no-change baseline. Shaded areas denote standard error of the mean." %}

### Study 2: larger changes

For changes of four drones, no clear pattern is seen for accuracy, but the workload results replicate those in Study 1. At larger jumps, workload differences begin collapsing; the deviations from baseline are gone, supporting the idea that a large enough change "shocks" the user, invalidating the other two effects. Meanwhile, a clearer accuracy pattern emerges: large increases in swarm size cause a drop in performance relative to baseline, and large decreases cause a slight improvement.

{% include figure.html src="assets/papers/paper-swarm-size-workload/study2-workload-d4.webp" src2="assets/papers/paper-swarm-size-workload/study2-workload-d12.webp" caption="**Study 2.** Workload after changes of four drones (left) and twelve drones (right). Differences from baseline shrink as the change gets larger." %}

### What participants said

A consistent theme was that reductions in swarm size feel easier yet do not fully return workload to baseline. One participant noted that it was "a bit of a relief when the number dropped down" because it gave their brain "a second to relax after trying so hard on the larger number of drones". Respondents frequently described large jumps in swarm size, especially increases, as surprising, disorienting, or panic-inducing. Participants also reported slightly higher surprise for increases than for decreases.

## Why it matters

These findings offer actionable guidance for managing swarm-size transitions to support operator workload in dynamic human–swarm systems.
