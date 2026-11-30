---
layout: paper
pub: paper-predictive-formal-modelling-demo
summary: >-
  A live prediction of when a swarm's mission will finish helped operators complete more deliveries in less time, without adding to their workload.
notice: >-
  This was our first study of this idea. The full version, with 180 users, is in
  [our 2025 THRI journal paper](/papers/paper-user-study-predictive-modelling/).
video:
  clip: paper-user-study-predictive-modelling-with-prediction
  caption: The delivery mission with the prediction on, at 4x speed. The operator adds drones as soon as the estimate shows the mission running late.
---

This work investigated whether showing swarm operators a prediction of how their mission will end helps them decide how many drones to use.

We built a formal model of the swarm that runs alongside the mission in HARIS and estimates the time to finish, and tested it on 60 users. Each user ran a drone delivery mission twice, once with the prediction and once without, adding or removing drones within a fixed time and budget.

{% include figure.html src="assets/papers/paper-predictive-formal-modelling-demo/tasks-completed.webp" src2="assets/papers/paper-predictive-formal-modelling-demo/drones-used.webp" caption="Deliveries completed (left) and drones deployed (right) over the mission, with and without the prediction." %}

Our key findings were that while workload and usability did not change, performance went up: with the prediction, users finished faster and completed more deliveries. We also found that users without the prediction tended to start small and add drones near the end, suggesting they realised late that they were falling behind.
