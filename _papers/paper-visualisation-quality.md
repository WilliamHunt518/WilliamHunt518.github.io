---
layout: paper
pub: paper-visualisation-quality
summary: >-
  Operators who could request better images classified more accurately and trusted the swarm more, though their workload also went up.
video:
  clip: paper-visualisation-quality-search-and-classify
  caption: The operator draws search areas, lets HARIS allocate drones, then reviews scans and classifies each target. The simulation runs at 4x.
---

## Problem

Drones in a search and rescue mission often send back small, low-quality images, because bandwidth is limited. The operator then has to decide from a blurry picture whether someone needs help. This work investigated whether giving operators better images changes how accurate they are, how much they trust the swarm, and their workload, and whether a busier mission changes any of that.

## Experiment

We added the option to request a high-quality image to a search and rescue task in HARIS. Operators draw areas for the drones to search, then review a low-resolution scan of each potential casualty and decide whether it is a person. With the new option, they can send a drone back to take a sharper picture, at the cost of waiting for it.

{% include video.html clip="paper-visualisation-quality-high-res-request" caption="Requesting a high-resolution revisit: the drone flies back and a sharper image arrives. The simulation runs at 4x, and the wait at 8x." %}

We tested it on 120 users. Half had the option and half did not, and everyone ran two missions, one with 8 targets to classify and a busier one with 12.

## Key results

Users with the option asked for a better image about half the time. Their accuracy went up from 73% to 87%, and fatal mistakes, where a real casualty was marked as nothing, fell from 83 to 49.

{% include figure.html src="assets/papers/paper-visualisation-quality/accuracy-low.webp" src2="assets/papers/paper-visualisation-quality/accuracy-high.webp" caption="Classification accuracy with low-quality images only (left, 72.8% correct) and with the option of high-quality images (right, 86.9% correct)." %}

But waiting for images took time, so they classified fewer targets overall and the number of real casualties they found was about the same. They also trusted the swarm more and felt they had done better, while reporting a higher workload. The busier mission made no difference to trust, workload or perceived performance.

So better data is a classic speed against accuracy trade-off. It is worth it where a mistake is costly, such as sending a limited rescue team to the wrong place, as long as the extra load on the operator is accounted for.
