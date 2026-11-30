---
layout: paper
pub: paper-adaptive-workload
summary: >-
  A first step towards swarm interfaces that adapt to the operator's workload: an adjustable heatmap view, and early work on measuring workload with fNIRS.
video:
  clip: paper-adaptive-workload-heatmap
  caption: As the operator raises the workload slider, the map switches from individual drones to the heatmap view, and back again as it drops. Shown at 2x speed.
---

This work investigated how a swarm interface could adapt to the operator's workload. There are many suggested ways to present information on a swarm interface, and it has been suggested that this should be adaptive or adaptable: operators should be able to adjust it based on their workload, or it could even adjust itself.

As a first step, we built a heatmap-based interface in HARIS that groups drones and tasks into areas, which the operator can adjust with a slider based on their subjective workload. We also made some early progress towards estimating workload directly from brain activity using functional near-infrared spectroscopy (fNIRS), testing it with a single user who controlled the swarm both drone by drone and with the heatmap.

{% include figure.html src="assets/papers/paper-adaptive-workload/fnirs.webp" caption="Changes in blood oxygen across the prefrontal cortex while using the heatmap view. Darker blue marks larger changes." %}

Our key finding was that both ways of controlling the swarm showed increased activity in the left dorsolateral prefrontal cortex, an area associated with workload, working memory and decision-making. With one user this can't be generalised, but it shows that fNIRS is a viable way to measure an operator's workload, and sets out the challenges, such as differences between individuals and noise outside the lab, for building an interface that adapts on its own.
