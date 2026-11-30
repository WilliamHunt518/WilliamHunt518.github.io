---
layout: paper
pub: paper-aamas-demo
tldr: >-
  The first public demo of HARIS, our simulator for people and drone swarms working together. It won Best Demo at AAMAS 2023.
image: assets/papers/paper-aamas-demo/interface.webp
image_caption: The HARIS interface, a command centre for the swarm built on a real map.
findings:
  - text: Introduces HARIS, a simulator where several people can interact with the same robot swarm at once.
  - text: Demonstrated on search and rescue, comparing a human in the loop with a fully autonomous swarm.
  - text: Won the Best Demo award at AAMAS 2023.
---

Human-swarm teaming is hard to study without a realistic place to do it. Real drones are expensive and slow to set up, and most simulators aren't built around the person.

## What we did

We built HARIS (Human And Robot Interactive Swarm), a simulator for running studies on how people and swarms work together. In the demo, a swarm searches an area for casualties. Visitors could run the same mission with themselves in the loop, or leave the swarm to allocate tasks itself, and compare the results.

{% include figure.html src="assets/papers/paper-aamas-demo/classify-early.webp" caption="Targets come into focus as a drone gets closer. The operator can classify early to save time, or wait for a clearer view." %}

HARIS has since been the platform for most of our studies, and [Project Moongazer]({{ site.moongazer }}) is its next phase of development.
