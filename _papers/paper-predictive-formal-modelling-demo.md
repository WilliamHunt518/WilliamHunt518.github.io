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

## Problem

A swarm operator has to decide how many drones a mission needs, and without help they often find out too late that they got it wrong. This work investigated whether showing operators a prediction of when their mission will finish helps them make that call.

## Model

We built a formal model of the swarm that runs alongside the mission in HARIS. From the live state of the drones, it estimates when every delivery will be done, and how that would change with one more or one fewer drone.

## Experiment

We tested it on 60 users. Each ran a drone delivery mission twice, once with the prediction and once without: 40 parcels in six minutes on a £2,000 budget, adding or removing drones as they went.

## Key results

With the prediction, users finished faster (314 seconds on average, against 329) and completed more deliveries, while their workload and usability ratings did not change.

{% include figure.html src="assets/papers/paper-predictive-formal-modelling-demo/tasks-completed.webp" src2="assets/papers/paper-predictive-formal-modelling-demo/drones-used.webp" caption="Deliveries completed (left) and drones deployed (right) over the mission, with and without the prediction." %}

Without the prediction, users tended to start small and add drones near the end, as if they realised late that they were falling behind.
