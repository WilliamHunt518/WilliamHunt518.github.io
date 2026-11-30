---
layout: paper
pub: paper-user-study-predictive-modelling
summary: >-
  Swarm operators who saw a live, formally-modelled prediction of their mission finished faster and delivered more, without any increase in workload.
video:
  clip: paper-user-study-predictive-modelling-with-prediction
  caption: The delivery mission with the prediction on, at 4x speed. The operator adds drones as soon as the estimate shows the mission running late.
---

This work investigated whether predictions of the future help swarm operators, and how operators behave towards a tool that makes suggestions: do they trust it, and does it affect their workload?

We built a model based on predictive formal modelling that runs alongside the mission and projects how it will turn out with the current number of drones, as well as counterfactuals such as the effect of adding or removing a drone. We built it into HARIS and tested it on 180 users across three experiments. Each user ran a drone delivery mission with a fixed time and budget, adding or removing drones as they went, either with the prediction, without it, or with a random prediction that looked the same.

{% include video.html clip="paper-user-study-predictive-modelling-without-prediction" caption="The same mission without the prediction, at 4x speed. The operator only adds drones once deliveries are visibly behind." %}

{% include figure.html src="assets/papers/paper-user-study-predictive-modelling/tasks-completed.webp" src2="assets/papers/paper-user-study-predictive-modelling/drones-used.webp" caption="Deliveries completed (left) and drones deployed (right) over the mission, with and without the prediction." %}

Our key findings were that while workload and usability did not change, performance went up: with the prediction, users completed more deliveries in less time. We also found that users without the prediction tended to add drones late, as if realising too late that they wouldn't finish, while users with it committed early and then scaled back. Even a random prediction helped a little, but it led users to spend more. Overall, predictive formal modelling at runtime is a viable way to give operators an early warning and help them manage their resources.

This journal paper extends [our HRI 2024 study]({{ '/papers/paper-predictive-formal-modelling-demo/' | relative_url }}).
