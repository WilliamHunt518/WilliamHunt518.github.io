---
layout: paper
pub: paper-conversational-hil
# Wording taken from the paper where possible.
tldr: >-
  A decentralised, dialogical approach in which a team of agents with different abilities plans solutions through peer-to-peer and human-robot discussion.
video:
  youtube: cVCwG8aLIvI
  caption: Two robots discuss how to solve a cleaning problem set by a human, define roles, and agree on paths they each take.
facts:
  - label: Robots
    value: Two TurtleBot3s
  - label: Task
    value: Collecting rubbish from rooms
  - label: Human role
    value: Supervisor who approves the plan
---

## Background

With the increasing prevalence and diversity of robots interacting in the real world, there is need for flexible, on-the-fly planning and cooperation. Large Language Models are starting to be explored in a multimodal setup for communication, coordination, and planning in robotics. Existing approaches generally use a single agent building a plan, or have multiple homogeneous agents coordinating for a simple task.

LLMs can facilitate some degree of communication between agents that helps them organise while keeping the control flow understandable and accessible to a human operator. We suggest that argument-style dialogues are an effective way to facilitate adaptive use of each agent's abilities within a cooperative team.

## How it works

An LLM is used to create a conversation where agents build paths to be executed on hardware. The pipeline uses text at every step of the process, maintaining transparency and effective human-multi-robot interaction. In brief, the steps are:

1. **Agent ego.** Each agent is given a description of itself, plus some general guidance on how to debate.
2. **Environment description.** A flowchart-style map shows agents which rooms are connected.
3. **Human supervisor.** The supervisor presents a task to the agents.
4. **Discussion.** Agents discuss the task and plan their approach.
5. **Calling the supervisor.** Agents call the supervisor when done, or if they need help. The supervisor can ask for alterations or approve the plan.

The system prompt encourages agents to negotiate with each other. This is important because the default configuration is polite and rarely contradicts its interlocutor; for collective planning, agents should point out mistakes.

{% include figure.html src="assets/papers/paper-conversational-hil/dialogue.webp" caption="**An example dialogue.** The agents negotiate, the supervisor accepts, and a path of rooms is extracted for each robot." %}

## On real robots

When the agents reach a decision, a path of rooms for each agent is extracted and passed to the robots. Two TurtleBot3 robots each carry a LIDAR, used for collision avoidance, and an optical camera that detects markers indicating rooms. A bin is mounted on top of each robot, turning the robots into mobile bins.

{% include figure.html src="assets/papers/paper-conversational-hil/robots.webp" src2="assets/papers/paper-conversational-hil/map.webp" caption="The cleaning robots (left) and the map of the environment given to the agents (right)." %}

At the demo, participants could engage by typing a task into the supervisor PC and then watching the agents converse. They could also offer advice to the robots or point out issues before approving the plan. The robots then move around the arena to solve the task in real time.
