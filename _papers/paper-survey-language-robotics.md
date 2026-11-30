---
layout: paper
pub: paper-survey-language-robotics
tldr: >-
  A map of how language models are being used in robotics, organised by who is talking to whom.
links:
  - label: Project page
    url: https://sooratilab.com/publications/2024/A-Survey-of-Language-BasedCommunication-in-Robotics.php
findings:
  - text: "**Human to robot.** People tasking robots in plain language."
  - text: "**Robot to human.** Robots explaining what they are doing and why."
  - text: "**Robot to robot.** Robots coordinating with each other in language."
  - text: "**Inside the robot.** Language used for a robot's own planning and reasoning."
---

Language models have arrived in robotics fast, and the work is spread across many communities. We wanted a simple way to see what has been done and where the gaps are.

## What we did

We surveyed the field and sorted each piece of work by where language enters the system: a person giving a robot a task, a robot informing a person, robots talking to each other, or a robot reasoning with itself. For each, we cover the applications, what works, and the limits.

{% include figure.html src="assets/papers/paper-survey-language-robotics/overview.webp" caption="**How the survey is organised**, by direction of communication, with the advantages, applications and open challenges." %}

## Why it matters

Most work so far is about one person instructing one robot. Teams of several people and several robots, which is where my own research sits, are much less explored.
