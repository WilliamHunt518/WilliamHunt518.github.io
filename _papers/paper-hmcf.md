---
layout: paper
pub: paper-hmcf
tldr: >-
  A team of robots, each with its own language-model agent, plans tasks together and checks with a person before acting.
findings:
  - stat: "+4.76%"
    text: higher task success than state-of-the-art planners in simulation.
  - text: Tested across five simulated settings (a house, a store, a restaurant, an office and a garden), with ten tasks in each.
  - text: Worked zero-shot on three real robots, two rovers and a Unitree Go2 legged robot, in a find-the-apple task.
---

Large language models are good at breaking a request into steps, but on their own they make confident mistakes. With several robots of different kinds, those mistakes multiply.

## What we did

HMCF gives every robot a language-model agent. The agents plan together, and each one checks a task is feasible for its robot before carrying it out. A person stays in the loop to correct or approve the plan.

## What we found

In simulation, HMCF completed more tasks than the best existing planners. Removing the human check, or the robots' own verification, made it noticeably worse. On real hardware it generalised to a new team of robots without extra training.
