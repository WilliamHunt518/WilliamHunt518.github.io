---
layout: paper
pub: paper-conversational-hil
# Wording taken from the paper where possible.
summary: >-
  A decentralised, dialogical approach in which a team of robots with different abilities plans solutions through peer-to-peer and human-robot discussion.
video:
  youtube: cVCwG8aLIvI
  caption: Two robots discuss how to solve a cleaning problem set by a human, define roles, and agree on paths they each take.
---

## Problem

Existing approaches to multi-robot planning generally use a single agent building a plan, or have multiple homogeneous agents coordinating for a simple task. This work investigated whether Large Language Models can support flexible, on-the-fly planning and cooperation in a team of robots with different abilities. We suggest that argument-style dialogues are an effective way to facilitate adaptive use of each agent's abilities within a cooperative team.

## System

We built a decentralised, dialogical system in which agents plan solutions through peer-to-peer and human-robot discussion. Two robots discuss how to solve a cleaning problem set by a human, define roles, and agree on paths they each take. Each step can be interrupted by a human advisor, and agents check their plans with the human. The agents then execute the plan in the real world on two TurtleBot3 robots, collecting rubbish from people in each room.

{% include figure.html src="assets/papers/paper-conversational-hil/dialogue.webp" caption="An example dialogue where the rooms are extracted." %}

## Key results

We demonstrated the system at AAMAS 2024, where participants could type a task into the supervisor PC, watch the agents converse, offer advice or point out issues, and then approve the plan. Our implementation uses text at every step, maintaining transparency and effective human-multi-robot interaction.

{% include figure.html src="assets/papers/paper-conversational-hil/robots.webp" src2="assets/papers/paper-conversational-hil/map.webp" caption="Cleaning robots (left) and the map of the environment (right)." %}
