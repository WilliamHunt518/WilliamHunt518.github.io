---
layout: paper
pub: paper-marlin
tldr: >-
  Robots that talk through a plan with each other learn faster at the start of reinforcement learning, without hurting where they end up.
links:
  - label: Code
    url: https://github.com/SooratiLab/MARLIN
findings:
  - text: Higher performance early in training than standard multi-agent reinforcement learning in most of the scenarios we tested.
  - text: Little effect on final performance once training finishes.
  - text: Ran on two physical TurtleBot3 robots in a maze-like corridor.
---

Multi-agent reinforcement learning works, but it takes a long time to get going. Early on, robots act more or less at random, which is slow, and on real hardware it can be risky.

## What we did

In MARLIN, the robots negotiate a plan in natural language using a language model, and that negotiation guides training in its early stages. The system switches between actions from the learned policy and actions from the negotiation as training goes on.

## What we found

Across several scenarios in simulation, MARLIN reached good performance much sooner than standard training, then converged to a similar final level. We also ran it on two real robots.
