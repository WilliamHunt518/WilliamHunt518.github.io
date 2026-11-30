---
layout: paper
pub: paper-adaptive-workload
tldr: >-
  Measuring an operator's mental workload from brain activity, in real time, so the swarm interface can adapt to them.
findings:
  - text: Proposes a loop that measures workload with fNIRS, a light-based brain sensor, and adapts the interface in response.
  - text: A first feasibility test with one participant showed trends in the left prefrontal cortex during both heatmap and single-drone control.
  - text: Early results only. They show the approach is workable, not that it generalises.
---

An operator who is overloaded makes mistakes, but people are poor at noticing their own workload in the moment. If the system could measure it, the interface could step in.

## What we did

We used functional near-infrared spectroscopy (fNIRS), which reads changes in blood oxygen in the front of the brain, to estimate workload while someone controlled a swarm in HARIS. The plan is for a machine learning model to turn that signal into a workload estimate, and for the interface to adapt to it.
