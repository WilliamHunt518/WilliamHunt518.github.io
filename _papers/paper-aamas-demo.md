---
layout: paper
pub: paper-aamas-demo
# Wording taken from the paper where possible.
tldr: >-
  We present the Human And Robot Interactive Swarm simulator (HARIS), and use it to show the performance gain offered by keeping a human in the loop over a fully autonomous swarm. Best Demo, AAMAS 2023.
image: assets/papers/paper-aamas-demo/interface.webp
image_caption: The HARIS interface uses Google Maps to provide a realistic command centre for the swarm.
facts:
  - label: Award
    value: Best Demo, AAMAS 2023
  - label: Scenario
    value: Search and rescue
  - label: Default setup
    value: 5 drones, 12 unknown targets
---

## Background

Autonomous swarms of robots can bring robustness, scalability and adaptability to safety-critical tasks such as search and rescue, but their application is still very limited. A single human operator is unable to effectively control individual agents, designate tasks, and achieve overall mission objectives in a timely and precise manner. On the other hand, fully autonomous systems are still lacking in their ability to handle a diverse range of real-world scenarios reliably, and as such their performance is not assured, nor deemed trustworthy, for safety-critical systems.

It is hypothesised that the optimal solution lies at the intersection between these two approaches, in human-swarm teaming. Human operators can define goals for the swarm, monitor their performance and interfere with, or overrule, the decisions and behaviour.

## HARIS

HARIS allows multi-user interaction with a robot swarm and facilitates qualitative and quantitative user studies through simulation of robot swarms completing tasks, from package delivery to search and rescue, with varying levels of human control. It runs in a web browser, making it ideal for large-scale user studies with multiple users that can access the same scenario instance simultaneously if desired. It can also connect to physical drones, allowing it to act as a digital twin platform.

The design of HARIS is based on our previous work, including a user study with 100 online participants, interviews with 6 experienced drone pilots, and a survey with 26 swarm experts from academia.

## The demonstration

Users are presented with a map showing a team of drones and a set of unknown targets. The swarm autonomously allocates drones to these targets. As the drones approach their targets, a popup shows a simulated camera feed of the area, which initially has a low resolution, but the resolution incrementally increases as the drone approaches the target.

{% include figure.html src="assets/papers/paper-aamas-demo/classify-early.webp" caption="Users are shown a simulated image of the target which gets clearer as the agent gets closer to the target. The user can classify the target early, saving the operation time." %}

The human user can support the swarm by viewing these images and providing an earlier classification of "Casualty" or "No Casualty" once the image becomes sufficiently clear. This allows a human to augment the swarm with their superior reasoning skills, reducing the number of wasted journeys, where drones travel to the target only to find that it is not a real casualty.

Performance is assessed by a combined metric of classifications per minute × accuracy of classifications. We ran the scenario using an entirely autonomous swarm and provide this as a benchmark with which users can compare their performance. This allows us to clearly demonstrate that even untrained users can empower the swarm, increasing its performance.

## What came next

HARIS has since been the platform for most of our human-swarm studies, and [Project Moongazer]({{ site.moongazer }}) is its next phase of development.
