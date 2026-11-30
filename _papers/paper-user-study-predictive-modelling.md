---
layout: paper
pub: paper-user-study-predictive-modelling
tldr: >-
  Swarm operators who could see a live prediction of how their mission would end finished faster and delivered more, and it didn't add to their workload.
image: assets/papers/paper-user-study-predictive-modelling/interface-pfm.webp
image_caption: HARIS with the prediction in the top right, showing the estimated time to finish with the current number of drones.
facts:
  - label: Participants
    value: 180, in three experiments
  - label: Task
    value: Drone parcel delivery
  - label: Platform
    value: HARIS
  - label: Journal
    value: ACM THRI, 2025
findings:
  - stat: "39.55 vs 38.80"
    text: deliveries completed on average with and without the prediction, in 314 rather than 329 seconds. Both differences were significant.
  - text: Workload and usability were the same with and without the prediction.
  - text: People with the prediction added drones early and scaled back once they knew they were on track. People without it piled drones on near the end.
  - text: A random prediction that looked real still helped a little over no prediction, but led people to spend more.
---

## Why predictions?

Knowing how a mission is likely to play out could be extremely useful to a swarm operator. Will the drones finish in time? Do I need more of them, or am I wasting money? Without help, people tend to find out too late.

It's also interesting to understand how people behave towards a tool that makes suggestions. Do they trust it? Does it change how hard the job feels? A prediction is only useful if operators act on it without being overwhelmed by it.

## What we built

We built a model of the swarm based on predictive formal modelling. While the mission runs, it projects how things will turn out with the current number of drones, and it can also answer "what if" questions, such as how long the mission would take with one more drone or one fewer. In HARIS, this appears as a simple estimate of the time to finish.

{% include figure.html src="assets/papers/paper-user-study-predictive-modelling/interface-no-pfm.webp" src2="assets/papers/paper-user-study-predictive-modelling/interface-pfm.webp" caption="**The two interfaces.** Without the prediction (left) and with it (right)." %}

## The study

180 people took on the role of a drone swarm operator delivering parcels. Each had to make 40 deliveries in 6 minutes on a £2,000 budget, using between 3 and 10 drones. Adding drones speeds things up but costs money, so the challenge is to use as few as you can get away with.

We ran three experiments of 60 people each. The first compared the real prediction with no prediction. The other two added a "random" prediction that looked identical but wasn't based on the model, so we could separate the value of good information from the value of simply having a number on screen.

## What we found

With the real prediction, people completed more deliveries in less time. The graphs show how. People without the prediction started with fewer drones and added more towards the end, as if they realised late that they wouldn't make it. People with the prediction committed earlier and then trimmed their swarm once they could see they were on track.

{% include figure.html src="assets/papers/paper-user-study-predictive-modelling/tasks-completed.webp" src2="assets/papers/paper-user-study-predictive-modelling/drones-used.webp" caption="**Experiment 1.** Deliveries completed (left) and drones deployed (right) over the mission. Shading shows the standard deviation." %}

Importantly, this didn't come at a cost. Workload and usability scores were the same with and without the prediction.

The random prediction was revealing too. It still helped people a little compared with nothing, perhaps just by giving them a target to aim for, but it also led them to use more drones and spend more than the real one did.

## Why it matters

Formal methods are usually used to check a system before it's deployed. This work shows they can also help the person running it, live, by turning a hard judgement call into an early warning. An operator who sees trouble coming can move drones from where they aren't needed to where they are, long before a failure becomes unavoidable.

This journal paper extends [our HRI 2024 study]({{ '/papers/paper-predictive-formal-modelling-demo/' | relative_url }}) and builds on [our earlier work on fast verification at runtime]({{ '/papers/paper-successful-swarms-roman/' | relative_url }}).
