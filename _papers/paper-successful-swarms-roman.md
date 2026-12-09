---
layout: paper
pub: paper-successful-swarms-roman
summary: >-
  Statistical model checking can tell a swarm operator, within a second, whether the swarm can still complete its tasks.
notice: >-
  This work is covered in more depth in our later journal paper,
  [A user study evaluation of predictive formal modelling at runtime in human-swarm interaction](/papers/paper-user-study-predictive-modelling/) (ACM THRI, 2025),
  which builds these predictions into HARIS and tests them with 180 users.
video:
  clip: paper-user-study-predictive-modelling-with-prediction
  caption: The prediction in use, from our later study. The estimated finish time in the top right updates as the operator adds drones. Shown at 4x speed.
---

## Problem

An operator gets the most from a prediction while there is still time to act on it, so the prediction has to be quick. This work investigated whether formal verification can be fast enough to tell a swarm operator, during a mission, whether the swarm can still complete its tasks.

## Model

We modelled the swarm and its tasks probabilistically and checked the model at runtime. We compared exact model checking with statistical model checking, which samples many runs of the model to give an approximate answer.

## Key results

Exact model checking quickly became unusable. It took almost three days for four drones and ran out of memory with five. Statistical model checking gave answers in under a second that stayed within 2% of the exact solution, which makes it fast enough to give operators live predictions.
