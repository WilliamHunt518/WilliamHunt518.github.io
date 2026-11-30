---
layout: paper
pub: paper-predictive-formal-modelling-demo
tldr: >-
  A live estimate of when a swarm's mission will finish helped operators complete more deliveries in less time, without adding to their workload.
image: assets/papers/paper-predictive-formal-modelling-demo/interface.webp
image_caption: HARIS with the prediction in the top right, showing the estimated time to finish with the current number of drones.
notice: >-
  This was our first study of predictions at runtime. The full version, with 180 participants and a comparison against a random prediction, is in
  [our 2025 THRI journal paper](/papers/paper-user-study-predictive-modelling/).
facts:
  - label: Participants
    value: "60"
  - label: Task
    value: Drone parcel delivery
  - label: Platform
    value: HARIS
findings:
  - stat: "314 s vs 329 s"
    text: average time to finish with and without the prediction. People also completed significantly more deliveries.
  - text: No change in workload or usability.
---

## The question

A swarm operator constantly has to judge whether they have enough drones to finish the job. Too few and the mission fails. Too many and it costs more than it should. We wanted to know whether giving them a prediction, worked out by a formal model of the swarm as the mission runs, would help.

## What we did

Each of 60 participants ran a parcel delivery mission in HARIS twice: once with an estimate of the time to finish, and once without. They had a fixed time and budget, and could add or remove drones at any point.

## What we found

{% include figure.html src="assets/papers/paper-predictive-formal-modelling-demo/tasks-completed.webp" src2="assets/papers/paper-predictive-formal-modelling-demo/drones-used.webp" caption="Deliveries completed (left) and drones deployed (right) over the mission. Without the prediction, people added drones late." %}

With the prediction, people finished faster and completed more deliveries. Their workload didn't go up, and they rated the system just as usable. Without it, people started with the fewest drones and finished with the most, which suggests they only realised late that they were falling behind.
