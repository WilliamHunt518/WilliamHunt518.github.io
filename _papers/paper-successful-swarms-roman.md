---
layout: paper
pub: paper-successful-swarms-roman
summary: >-
  Statistical model checking can tell a swarm operator, within a second, whether the swarm can still complete its tasks.
notice: >-
  This work is covered in more depth in our later journal paper,
  [A user study evaluation of predictive formal modelling at runtime in human-swarm interaction](/papers/paper-user-study-predictive-modelling/) (ACM THRI, 2025),
  which builds these predictions into HARIS and tests them with 180 users.
---

This work investigated whether formal verification can be fast enough to give swarm operators live predictions about whether their mission is feasible.

We modelled the swarm and its tasks probabilistically and checked the model at runtime, comparing exact model checking with statistical model checking, which samples runs to give an approximate answer.

Our key findings were that while exact model checking quickly became unusable, taking almost three days for four drones and running out of memory with five, statistical model checking gave answers in under a second that stayed within 2% of the exact solution. This makes it a viable way to give operators timely predictions during a mission.
