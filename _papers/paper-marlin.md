---
layout: paper
pub: paper-marlin
summary: >-
  Letting robots negotiate a plan through a language model helps them perform well much earlier in reinforcement learning training.
links:
  - label: Code
    url: https://github.com/SooratiLab/MARLIN
---

This work investigated how to speed up the early stages of multi-agent reinforcement learning, when robots behave almost randomly. That wastes training time, and on real hardware it can be risky.

We built MARLIN, in which robots negotiate with each other through a large language model, and the plan they agree on guides their actions early in training. The system gradually hands over to the reinforcement learning policy as it improves. We tested it in several simulated scenarios and on two physical robots.

Our key findings were that while final performance did not change much, performance early in training went up in most scenarios. Inter-agent negotiation through language models is a viable way to give robots a head start and improve the training of reinforcement learning.
