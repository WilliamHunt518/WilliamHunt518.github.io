---
layout: paper
pub: paper-survey-language-robotics
# Wording taken from the paper where possible.
summary: >-
  A survey of language-based robots, grouped by where language enters the control flow of a human-robot team.
links:
  - label: Paper list and code
    url: https://sooratilab.com/publications/2024/A-Survey-of-Language-BasedCommunication-in-Robotics.php
---

This survey motivates the use of language models in robotics. Language Models are increasingly being applied to robotic systems, and the use of language opens up multiple forms of information exchange between members of a human-robot team. None of the previous surveys explore the entire context of a mixed team of humans and robots.

We delineate works based on the part of the overall control flow in which language is incorporated. Language can be used by a human to task a robot, by a robot to inform a human, between robots as a human-like communication medium, and internally for a robot's planning and control.

{% include figure.html src="assets/papers/paper-survey-language-robotics/overview.webp" caption="Overview of the survey. Works are categorised by direction of communication between members of the human-robot team. Advantages, applications, and limitations are also discussed." %}

Applications of language-based robots are explored, and numerous limitations and challenges are discussed. Language models suffer from hallucinations and lack a true understanding or model of the environment in which they operate, and both safety and security make robotics applications ethically and financially risky. It is likely that language can never practically be used for the entire control flow of a robotic system. Rather, select parts of the whole can be language-based, with more reliable and tested approaches being used where required.
