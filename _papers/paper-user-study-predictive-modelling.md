---
layout: paper
pub: paper-user-study-predictive-modelling
summary: >-
  Swarm operators who saw a live, formally-modelled prediction of their mission finished faster and delivered more, without any increase in workload.
video:
  clip: paper-user-study-predictive-modelling-with-prediction
  caption: The delivery mission with the prediction on, at 4x speed. The operator adds drones as soon as the estimate shows the mission running late.
---

## Problem

A swarm operator only has so many drones. In a disaster they have to decide how many to commit to a job, and they usually find out they got it wrong when it is too late to fix. This work investigated whether a live prediction of how the mission will turn out helps operators make that call earlier, and whether they trust it or find it adds to their workload.

## Model

We built a model based on predictive formal modelling that runs alongside the mission in HARIS. From the live state of the swarm, it estimates when all the deliveries will be done, and how that would change if the operator added or removed a drone.

{% include figure.html src="assets/papers/paper-user-study-predictive-modelling/interface-no-pfm.webp" src2="assets/papers/paper-user-study-predictive-modelling/interface-pfm.webp" caption="Without the prediction (left) and with it (right): an estimated completion time in the top right, and the time and cost of each change on the add and remove buttons." %}

## Experiment

We tested it on 180 users across three experiments. Each user ran a drone delivery mission, 40 parcels in six minutes on a £2,000 budget, adding or removing drones as they went. They ran it twice: with and without the prediction, or against a random prediction that looked the same but ignored what they did.

## Key results

With the prediction, 46 of 60 users delivered every parcel in time, against 29 of 60 without it. They also finished sooner and stayed closer to budget, and their workload and usability ratings did not change.

{% include figure.html src="assets/papers/paper-user-study-predictive-modelling/tasks-completed.webp" src2="assets/papers/paper-user-study-predictive-modelling/drones-used.webp" caption="Deliveries completed (left) and drones deployed (right) over the mission, with and without the prediction." %}

It also changed how people worked. Without the prediction, users added drones late, as if realising too late that they wouldn't finish. With it, they committed early and then scaled back.

{% include video.html clip="paper-user-study-predictive-modelling-without-prediction" caption="The same mission without the prediction, at 4x speed. The operator only adds drones once deliveries are visibly behind." %}

Even the random prediction helped users finish sooner, but they used more drones and spent more, and many said the estimate felt wrong. So the accuracy of the prediction matters, not just having one on screen.

This journal paper extends [our HRI 2024 study]({{ '/papers/paper-predictive-formal-modelling-demo/' | relative_url }}).
