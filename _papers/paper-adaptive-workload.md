---
layout: paper
pub: paper-adaptive-workload
tldr: >-
  A first step towards swarm interfaces that adapt to the operator: a heatmap view the operator can dial up or down, and early work on reading workload straight from the brain.
image: assets/papers/paper-adaptive-workload/heatmap.webp
image_caption: The HARIS heatmap view, which groups drones and tasks into areas. The slider sets how much detail is shown.
facts:
  - label: Venue
    value: ICRA 2024 workshop
  - label: Sensor
    value: fNIRS (light-based brain imaging)
  - label: Platform
    value: HARIS
findings:
  - text: A heatmap interface that the operator can adjust to match how loaded they feel, from individual drones to broad areas.
  - text: A feasibility test with fNIRS picked up activity in the left prefrontal cortex, an area linked to workload, during both heatmap and single-drone control.
  - text: Early results from a single participant. They show the approach is workable, not that it generalises.
---

## The idea

There are lots of ways to show a swarm on screen, from every drone as its own icon to a broad summary of where activity is. None of them is right all the time. With a handful of drones, detail helps. With hundreds, it overwhelms.

It's been suggested that swarm interfaces should therefore be adaptive or adaptable. In an adaptable interface, the operator changes the view themselves depending on how loaded they feel. In an adaptive one, the system notices and changes it for them. Either way, the interface needs to respond to the operator's workload.

## An adjustable heatmap

As a first step, we built a heatmap-based view in HARIS. Instead of showing every drone and task, it groups them into areas, so the operator can send a cluster of drones to a cluster of tasks rather than matching them one by one. A five-point slider lets the operator choose how much the view is abstracted, based on how they feel.

## Measuring workload directly

Asking people how hard they're working has limits. They answer after the fact, they remember the moments that stood out, and people are generally poor at judging their own mental state. So we also made some early progress towards measuring workload directly, using functional near-infrared spectroscopy (fNIRS). It shines near-infrared light into the front of the head to track changes in blood oxygen in the brain, and copes with movement better than many alternatives.

In a feasibility test, one participant controlled the swarm in two ways, first drone by drone and then with the heatmap, while wearing an fNIRS headset.

{% include figure.html src="assets/papers/paper-adaptive-workload/fnirs.webp" caption="Changes in blood oxygen across the prefrontal cortex while using the heatmap view. Darker blue marks larger changes." %}

## What we saw

Both ways of controlling the swarm showed increased activity in the left dorsolateral prefrontal cortex, an area associated with workload, working memory and decision-making. With one participant, this can't be generalised. But it shows the signal is there to be measured, and sets out the challenges for taking it further, from individual differences between brains to movement and lighting outside the lab.

## Where it's going

The longer-term plan is a closed loop: the headset estimates workload, a machine learning model interprets it, and the interface adapts on its own. [Our later work on changing swarm sizes]({{ '/papers/paper-swarm-size-workload/' | relative_url }}) looks at another side of the same problem.
