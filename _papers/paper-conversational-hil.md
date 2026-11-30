---
layout: paper
pub: paper-conversational-hil
tldr: >-
  Two robots talk through a cleaning job, split the roles and agree their routes, while a person can step in and approve the plan.
video:
  youtube: cVCwG8aLIvI
  caption: The demonstration, with two robots planning a cleaning task in conversation.
---

Most systems that coordinate robots use a central planner. We wanted to see whether robots with different abilities could plan together in conversation instead, with a person able to listen in and steer.

## What we did

Each robot has a language-model agent. Given a cleaning problem from a person, the agents discuss it with each other, decide who does what, and agree the paths they will each take. The person can interrupt at any point and must approve the plan. The robots then carry it out on real hardware: two TurtleBot3s that navigate between rooms using markers on the walls.

This was a demonstration at AAMAS 2024.
