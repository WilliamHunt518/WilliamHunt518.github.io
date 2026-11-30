---
layout: paper
pub: paper-digital-twin
tldr: >-
  We developed a taxonomy of how people interact with swarms, grounded in interviews, and brought one of its use cases to life in the HARIS simulator.
facts:
  - label: Type
    value: Book chapter
  - label: Book
    value: Putting AI in the Critical Loop (Elsevier)
  - label: Platform
    value: HARIS
---

## The problem

For people to trust a swarm, they need to understand what it's doing and why, and to be able to step in. That depends heavily on how the human and the swarm interact. There are many ways that interaction could work, and little shared language for describing them.

## What we did

We interviewed people about how they would expect to work with a swarm and used what they told us to build a taxonomy of swarm interaction: the different ways an operator might task, monitor and correct a swarm.

We then took a use case developed from that taxonomy and implemented it in HARIS, our human-swarm simulator. Running it in simulation works like a digital twin. People can try the interaction safely and see how the swarm responds before anything is deployed for real.

## Why it matters

A digital twin lets designers test whether an interaction design actually supports trust, with real people, before committing to hardware. The taxonomy gives a way to describe and compare those designs.
