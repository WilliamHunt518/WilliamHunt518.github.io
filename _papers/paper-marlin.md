---
layout: paper
pub: paper-marlin
tldr: >-
  Letting robots negotiate a plan with each other through a language model helps them perform well much earlier in reinforcement learning training.
facts:
  - label: Robots
    value: Simulation and two TurtleBot3s
  - label: Approach
    value: Reinforcement learning + LLM negotiation
links:
  - label: Code
    url: https://github.com/SooratiLab/MARLIN
findings:
  - text: Better performance early in training than standard multi-agent reinforcement learning in most of the scenarios we tested.
  - text: Little effect on where training ends up.
  - text: Demonstrated on two physical robots in a maze-like corridor.
---

## The problem

Multi-agent reinforcement learning can produce excellent coordination, but it's slow to get started. Early in training the robots behave almost randomly. That wastes time, and on real hardware it can be risky.

Large language models, by contrast, can come up with a sensible plan straight away, because they bring general knowledge about how tasks tend to work. They just aren't as good as a fully trained policy in the long run.

## What we did

MARLIN combines the two. During training, the robots can negotiate with each other through a language model, talking through what each of them should do. The plan they agree on guides their actions, especially in the early stages, and the system gradually hands over to the reinforcement learning policy as it improves.

## What we found

In simulation, MARLIN reached good performance much sooner than standard training in most scenarios, then converged to a similar final level. In other words, negotiation gave the robots a head start without holding them back later. We also ran it on two real robots.
