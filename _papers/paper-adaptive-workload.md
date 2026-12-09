---
layout: paper
pub: paper-adaptive-workload
summary: >-
  A first step towards swarm interfaces that adapt to the operator's workload: an adjustable heatmap view, and early work on measuring workload with fNIRS.
video:
  clip: paper-adaptive-workload-heatmap
  caption: As the operator raises the workload slider, the map switches from individual drones to the heatmap view, and back again as it drops. Shown at 2x speed.
---

## Problem

A swarm interface can show every drone, or it can group them to keep things simple, and the right choice depends on how busy the operator is. Asking operators about their workload after the fact misses how it changes during the mission. This work investigated how an interface could adapt to the operator's workload as it happens.

## Approach

We built a heatmap view in HARIS that groups drones and tasks into areas, and a slider that lets the operator switch between it and individual drones depending on their workload. We also took a first step towards measuring workload directly from brain activity, using functional near-infrared spectroscopy (fNIRS). We tested this with a single user, who controlled the swarm both drone by drone and with the heatmap.

## Key results

Both ways of controlling the swarm showed increased activity in the left dorsolateral prefrontal cortex, an area linked to workload, working memory and decision-making.

{% include figure.html src="assets/papers/paper-adaptive-workload/fnirs.webp" caption="Changes in blood oxygen across the prefrontal cortex while using the heatmap view. Darker blue marks larger changes." %}

With one user this can't be generalised, but it shows that fNIRS can pick up an operator's workload. The main challenges for an interface that adapts on its own are differences between individuals and noise outside the lab.
