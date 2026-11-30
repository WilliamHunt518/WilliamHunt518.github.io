---
layout: paper
pub: paper-digital-twin
tldr: >-
  What would it take for people to trust a swarm of drones? We asked drone operators, swarm experts and industry, turned their answers into requirements, and built them into a shared simulator for human-swarm teams.
image: assets/papers/paper-digital-twin/operator-view.webp
image_caption: The operator's view of the hurricane-response use case, with search areas, drones and a chat panel for talking to the analyst.
facts:
  - label: Type
    value: Book chapter
  - label: Book
    value: Putting AI in the Critical Loop (Elsevier, 2024)
  - label: Drew on
    value: Drone operators, swarm experts and industry partners
  - label: Platform
    value: HARIS (then called HutSim)
findings:
  - text: "**What builds trust.** Interviews with six experienced drone operators identified the factors that shape their trust, from hands-on experience and live drone status to clear monitoring and standard procedures."
  - text: "**What a swarm should be able to explain.** A survey of 26 swarm experts produced an early taxonomy of explanations, covering consensus, path planning, communication, scheduling, hardware, and architecture and design."
  - text: "**A realistic use case.** A workshop with industry partners co-created a disaster-response scenario with clear roles for people and machines."
  - text: "**A digital twin to test it.** We built the use case into our simulator and checked how well the platform meets the trust and explainability requirements."
---

## The problem

Drones are getting cheaper and more capable, but on their own they still struggle with the strategic decisions that matter most in a crisis. People are good at exactly those decisions. Pairing a human operator with a swarm should give the best of both: the reach and resilience of many drones, and human judgement where it counts.

The catch is trust. People under stress and uncertainty tend not to trust autonomous systems, and a system nobody trusts doesn't get used properly. Most swarm research focuses on the engineering. This chapter looks at the human side, drawing on swarm robotics, human factors and software engineering, and on people from both academia and industry.

## Asking drone operators what builds trust

We interviewed six experienced drone operators from industry, academia and the military about when they trust a drone, when they don't, and how trust is won back after something goes wrong. We analysed the interviews with a model from human factors that looks at what a person knows, what they do, and what the world shows them.

A handful of factors came up again and again: direct experience with the system, real-time information about each drone's status, a clear understanding of what the drones can and can't do, displays that match what the drone is actually doing, intuitive controls, standard operating procedures, and enough spare capacity for the operator to spot and deal with failures.

## Asking swarm experts what a swarm should explain

Explanations are central to trust, but a swarm is hard to explain. Its behaviour emerges from many robots interacting, and nobody had set out what questions an explainable swarm should actually be able to answer.

We asked 26 swarm experts, from academia and industry, to work through scenarios where a swarm failed or behaved unexpectedly, and to say what explanations they'd want. From their answers we built an early taxonomy of swarm explanations in six categories: how the swarm reached consensus, how it planned paths, how its robots communicated, how it scheduled tasks, the state of its hardware, and its underlying architecture and design.

## Co-creating a real use case with industry

Much human-swarm research is general-purpose and tested only in the lab. To ground ours, we ran a workshop with eleven experts from defence and maritime organisations that work with large autonomous systems, and asked them to design realistic scenarios. All three groups chose disaster response, and we combined their ideas into one use case.

A hurricane has hit a town. A drone swarm searches for survivors, an analyst assesses their condition from the drones' images, and ground vehicles are sent to bring them to safety. People and machines each have clear roles: an operator runs the swarm, an analyst triages casualties, and autonomous ground teams carry out rescues.

## Building it as a digital twin

We implemented the use case in our simulator, then called HutSim and now [HARIS]({{ '/#haris' | relative_url }}). Several people can join the same scenario from a web browser, each with their own view and their own job. Because it can run simulated and real drones side by side, it works as a digital twin: a safe place to test how people and swarms work together before anything flies for real.

{% include figure.html src="assets/papers/paper-digital-twin/overlays.webp" src2="assets/papers/paper-digital-twin/ground-teams.webp" caption="**Seeing what the swarm is doing.** Optional overlays show where drones are heading and how certain their positions are (left). Autonomous ground teams respond to casualties in order of priority (right)." %}

The operator creates search areas and patrol routes, assigns drones to them by hand or with an automatic allocation, keeps an eye on the wind, and chats with the analyst. The analyst reviews deliberately low-resolution images from the drones and decides how urgently each possible casualty needs help.

{% include figure.html src="assets/papers/paper-digital-twin/analyst-view.webp" caption="**The analyst's view.** A low-resolution scan from a drone, which the analyst inspects to decide whether there's a casualty and how urgent it is." %}

Finally, we turned the trust and explainability requirements into software quality characteristics, using an international standard for software quality, and assessed how well the platform met them. The platform already did well on things like realism, reliability and ease of use, while the gaps, such as gathering more data on user experience, set out what to work on next.

## Why it matters

This chapter set out a path from people's real concerns to a platform for testing trustworthy human-swarm teams. Much of our later work grew out of it, including studies on [data quality]({{ '/papers/paper-visualisation-quality/' | relative_url }}), [predictions at runtime]({{ '/papers/paper-user-study-predictive-modelling/' | relative_url }}) and [operator workload]({{ '/papers/paper-swarm-size-workload/' | relative_url }}).
