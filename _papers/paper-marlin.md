---
layout: paper
pub: paper-marlin
summary: >-
  Letting robots negotiate a plan through a language model helps them perform well much earlier in reinforcement learning training.
links:
  - label: Code
    url: https://github.com/SooratiLab/MARLIN
---

## Problem

Early in reinforcement learning training, robots behave almost at random. That wastes training time, and on real hardware it can be risky. This work investigated whether letting robots talk a plan through with each other in natural language could give them a better start.

## Method

We built MARLIN, in which robots negotiate with each other through a large language model, and the plan they agree on guides their actions early in training. As the reinforcement learning policy improves, the system gradually hands control over to it. We tested it in several simulated scenarios and on two physical robots.

## Key results

Performance early in training went up in most scenarios, while final performance stayed about the same. Negotiation between robots through language models is a viable way to give them a head start in reinforcement learning.
