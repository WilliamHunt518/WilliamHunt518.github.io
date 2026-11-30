---
layout: paper
pub: paper-aamas-demo
# Wording taken from the paper where possible.
summary: >-
  We present the Human And Robot Interactive Swarm simulator (HARIS) and use it to study the performance gain of keeping a human in the loop. Best Demo, AAMAS 2023.
video:
  clip: paper-aamas-demo-overview
  caption: Drones scout the area, targets appear as they are found, and the operator opens one and classifies it.
---

This work investigated the performance gain offered by maintaining a "human-in-the-loop" over a fully autonomous swarm. Autonomous swarms of robots can bring robustness, scalability and adaptability to safety-critical tasks such as search and rescue, but their application is still very limited. Using semi-autonomous swarms with human control can bring robot swarms to real-world applications.

We built the "Human And Robot Interactive Swarm" simulator (HARIS), which allows multi-user interaction with a robot swarm and facilitates user studies through simulation of robot swarms completing tasks, from package delivery to search and rescue, with varying levels of human control. Its design is based on our previous work, including a user study with 100 online participants, interviews with 6 experienced drone pilots, and a survey with 26 swarm experts. We demonstrated it at AAMAS 2023, where it won the Best Demo award.

{% include video.html clip="paper-aamas-demo-classify-early" caption="Users are shown a simulated image of the target which gets clearer as the agent gets closer to the target. The user can classify the target early, saving the operation time." %}

In the demonstration, the swarm autonomously allocates drones to unknown targets. As a drone approaches its target, a simulated camera feed gets clearer, and the human can support the swarm by classifying the target as "Casualty" or "No Casualty" early. This allows a human to augment the swarm with their superior reasoning skills, reducing the number of wasted journeys. Comparing against an entirely autonomous swarm allows us to clearly demonstrate that even untrained users can empower the swarm, increasing its performance.

{% include video.html clip="paper-aamas-demo-human-vs-auto" caption="The same mission run first with a human classifying targets, then fully autonomously, at 2x speed." %}
