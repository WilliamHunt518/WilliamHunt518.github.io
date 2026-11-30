---
layout: paper
pub: paper-predictive-formal-modelling-demo
tldr: >-
  Telling a swarm operator when their mission will finish, using a formal model that runs alongside it, helps them complete more tasks in less time.
image: assets/papers/paper-predictive-formal-modelling-demo/interface.webp
image_caption: HARIS with the prediction (top right), the estimated completion time for the current number of drones.
findings:
  - stat: "60"
    text: participants, each running a drone delivery mission with and without the prediction.
  - stat: "314 s vs 329 s"
    text: average time to finish, with and without the prediction. People also completed significantly more deliveries.
  - text: No change in workload or usability.
---

This short paper was our first study of predictive formal modelling at runtime. The full version, with 180 participants, is in [our THRI journal paper]({{ '/papers/paper-user-study-predictive-modelling/' | relative_url }}).

## What we did

Participants ran a parcel delivery mission in HARIS with a fixed time and budget, adding or removing drones as they went. In one condition, a formal model of the mission showed them the estimated completion time for the number of drones they had. In the other, they had to judge it themselves.

## What we found

{% include figure.html src="assets/papers/paper-predictive-formal-modelling-demo/tasks-completed.webp" src2="assets/papers/paper-predictive-formal-modelling-demo/drones-used.webp" caption="Deliveries completed (left) and drones deployed (right) over the mission. Without the prediction, people added drones late." wide=true %}

With the prediction, people finished faster and completed more deliveries, and their workload didn't go up. Without it, people started with the fewest drones and finished with the most, which suggests they realised late that they were behind.
