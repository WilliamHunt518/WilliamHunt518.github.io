---
layout: paper
pub: paper-swarm-size-workload
# Wording taken from the paper where possible.
summary: >-
  Objective performance is largely unaffected by small changes in swarm size, while subjective workload is sensitive to both change direction and magnitude.
video:
  clip: paper-swarm-size-workload-task
  caption: A 12-drone episode in HARIS. One drone disappears, then the operator says which colour vanished and rates their workload.
---

This work investigated how the magnitude and direction of changes in swarm size influence operator workload. Swarm size is often dynamic: robots may join or leave the mission due to failures or redeployment, causing abrupt workload fluctuations. Drawing on the concept of workload history, we tested three hypotheses: that workload remains elevated following decreases in swarm size, that small increases are more manageable than large jumps, and that sufficiently large changes override these effects by inducing a cognitive reset.

We built a monitoring task in the HARIS simulator, in which a swarm of drones flocks across the map, one drone disappears partway through, and the user must report the vanished drone's colour. We tested it on 34 participants across two studies, one using small step changes in swarm size and one using larger jumps.

{% include figure.html src="assets/papers/paper-swarm-size-workload/task.webp" caption="An example episode. Drones in four colours flock across the map and one disappears (1). The user then reports which colour disappeared and their workload (2)." %}

{% include video.html clip="paper-swarm-size-workload-size-change" caption="Consecutive episodes in which the swarm jumps from 8 drones to 20, then back to 12." %}

Our key findings were that while objective performance is largely unaffected by small changes in swarm size, subjective workload is sensitive to both change direction and magnitude. Small increases preserve lower workload, whereas small decreases leave workload elevated, indicating workload residue. Large changes in either direction attenuate these effects, suggesting a reset response.

{% include figure.html src="assets/papers/paper-swarm-size-workload/study1-workload.webp" src2="assets/papers/paper-swarm-size-workload/study2-workload-d12.webp" caption="Workload relative to the no-change baseline (black dots) after increases (blue) and decreases (red) in swarm size: changes of two drones (left) and twelve drones (right). Shaded areas denote standard error of the mean." %}

We also found that participants described reductions in swarm size as feeling easier yet not fully returning workload to baseline, and described large jumps, especially increases, as surprising, disorienting or panic-inducing. These findings offer actionable guidance for managing swarm-size transitions to support operator workload in dynamic human–swarm systems.
