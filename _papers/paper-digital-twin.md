---
layout: paper
pub: paper-digital-twin
summary: >-
  We turned the views of drone operators, swarm experts and industry into trust requirements, and built them into a shared simulator for human-swarm teams.
video:
  clip: paper-digital-twin-operator
  caption: The operator's view of the disaster-response mission, toggling the explored-area, hazard, uncertainty and range overlays. The simulation runs at 4x.
---

This work investigated what it takes for people to trust a human-swarm system, and how to build a platform for studying it. People under stress and uncertainty tend not to trust autonomous systems, and a system nobody trusts doesn't get used properly.

We interviewed six experienced drone operators about what builds and repairs their trust, and asked 26 swarm experts what a swarm should be able to explain. From this we developed a taxonomy of swarm explanations and a list of trust requirements. With eleven experts from defence and maritime organisations, we then co-created a realistic use case, a hurricane response in which an operator runs the swarm, an analyst triages casualties and autonomous ground vehicles carry out rescues, and implemented it in HARIS (then called HutSim) as a digital twin.

{% include video.html clip="paper-digital-twin-analyst" caption="Triage: scans arrive and are marked high, medium or low priority, and the map then shows each target's priority." %}

{% include video.html clip="paper-digital-twin-ground-teams" caption="Autonomous ground vehicles drive to triaged casualties in priority order, shown at 8x speed." %}

Our key findings were that operators' trust depends on direct experience, live information about each drone's status, clear monitoring and standard procedures, and that the explanations experts want from a swarm fall into six categories: consensus, path planning, communication, scheduling, hardware, and architecture and design. We also found that mapping these requirements onto software quality standards is a viable way to check how well a simulator supports trustworthy human-swarm interaction.
