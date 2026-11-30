---
layout: paper
pub: paper-user-study-predictive-modelling
tldr: >-
  Showing swarm operators a live, formally-modelled estimate of when their mission will finish made them faster and more successful, without adding to their workload.
image: assets/papers/paper-user-study-predictive-modelling/interface-pfm.webp
image_caption: The HARIS interface with the prediction (top right) showing the estimated completion time for the current number of drones.
findings:
  - stat: "180"
    text: participants across three experiments, each running a drone delivery mission in HARIS.
  - stat: "39.55 vs 38.80"
    text: tasks completed on average with the prediction and without it, in 314 rather than 329 seconds. Both differences were significant.
  - text: Workload and usability were no different with the prediction on screen.
  - text: Even a deliberately random prediction helped people a little compared with none, but cost them more, which suggests some of the benefit comes from just having a target to aim at.
---

A swarm operator has to decide how many drones a mission needs. Too few and it won't finish in time. Too many and it costs more than it should. Without help, people tend to find out too late.

## What we did

We ran a formal model of the mission alongside it, which estimated the completion time for however many drones were deployed and updated as things changed. We call this predictive formal modelling (PFM).

Each of the 180 participants ran a parcel delivery mission in HARIS: 40 deliveries in 6 minutes, with a £2,000 budget and between 3 and 10 drones. They could add drones to go faster or remove them to save money. Across three experiments of 60 people each, we compared the real prediction with no prediction, and with a random prediction that looked the same but wasn't based on the model.

{% include figure.html src="assets/papers/paper-user-study-predictive-modelling/interface-no-pfm.webp" src2="assets/papers/paper-user-study-predictive-modelling/interface-pfm.webp" caption="**The two interfaces.** Without the prediction (left) and with it (right), where the circle shows the estimated time to finish." wide=true %}

## What we found

With the prediction, people completed more deliveries in less time. They also managed their drones differently. People without the prediction started small and piled drones on near the end, apparently realising late that they wouldn't finish. People with it used more drones early and scaled back once they knew they were on track.

{% include figure.html src="assets/papers/paper-user-study-predictive-modelling/tasks-completed.webp" src2="assets/papers/paper-user-study-predictive-modelling/drones-used.webp" caption="**Experiment 1.** Deliveries completed (left) and drones deployed (right) over the mission, with and without the prediction. Shading shows the standard deviation." wide=true %}

None of this came at a cost in workload or usability, which were the same in both conditions.

## Why it matters

Formal methods are usually used before a system is deployed. This shows they can also help the person running it, live, by turning a hard judgement call into a clear early warning.
