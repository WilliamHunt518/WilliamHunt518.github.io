---
layout: paper
pub: paper-survey-language-robotics
# Wording taken from the paper where possible.
tldr: >-
  Language can be used by a human to task a robot, by a robot to inform a human, between robots as a human-like communication medium, and internally for a robot's planning and control.
links:
  - label: Paper list and code
    url: https://sooratilab.com/publications/2024/A-Survey-of-Language-BasedCommunication-in-Robotics.php
facts:
  - label: Type
    value: Survey
  - label: Organised by
    value: Direction of communication
  - label: Covers
    value: Advantages, applications and challenges
findings:
  - text: "**Human to robot.** Language as an input space, so robots can respond to hand-written instructions without a rigid format or grammar."
  - text: "**Robot to human.** Robots generating language to explain or validate their decisions and behaviour."
  - text: "**Robot to robot.** Robots communicating with each other in language, simulating human collectives who plan and coordinate this way."
  - text: "**Inside the robot.** Language integrated internally into the model as part of its architecture."
---

## Why language?

Embodied robots which can interact with their environment and neighbours are increasingly being used as a test case to develop Artificial Intelligence. This creates a need for multimodal robot controllers that can operate across different types of information, including text. Large Language Models are able to process and generate textual as well as audiovisual data and, more recently, robot actions.

Among the many potential advantages of a language-based AI landscape is that natural language encapsulates deep meaning and complex relationships between semantic concepts; a sentence of only a few words may represent a detailed idea. Virtually all human interaction, coordination, and problem-solving is in some way facilitated by language, and yet robots have traditionally never benefited from this.

## A gap in existing surveys

None of the previous surveys explore the entire context of a mixed team of humans and robots. A scenario where one or more humans must control or operate alongside a team of multiple agents demands an understanding of how language could be employed in every part of the system. Viewing the team of robots and operators as a collective who communicate, report, and control each other and themselves through the use of language provides an appropriate grouping of works based on where in the system they could feasibly be deployed.

{% include figure.html src="assets/papers/paper-survey-language-robotics/overview.webp" caption="**Overview of the survey.** Works are categorised by direction of communication between members of the human-robot team. Advantages, applications, and limitations are also discussed." %}

## Limitations and challenges

Language models are inherently limited in several ways. They suffer from hallucinations and lack a true understanding or model of the environment in which they operate. Additionally, both safety and security make robotics applications ethically and financially risky. It is likely that language can never practically be used for the entire control flow of a robotic system. Rather, select parts of the whole can be language-based, with more reliable and tested approaches being used where required.

## Looking ahead

Language permits an overall information pipeline between multiple humans and multiple robots where any or every component part could feasibly operate entirely on language, allowing human participation and oversight across the entire observation, decision, communication, and action process. Language is a fundamentally irreplaceable ingredient of human intelligence, both social and individual, making it an exciting and necessary avenue for investigation in robotics and likely a cornerstone of many future systems.
