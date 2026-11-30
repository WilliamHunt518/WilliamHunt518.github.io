---
layout: paper
pub: paper-visualisation-quality
tldr: >-
  Operators who could ask for a better image of a possible casualty classified more accurately and trusted the swarm more, though they also felt more loaded.
image: assets/papers/paper-visualisation-quality/operator-view.webp
image_caption: The HARIS operator view, where the operator sends drones to search areas for possible casualties.
facts:
  - label: Participants
    value: "120"
  - label: Task
    value: Search and rescue
  - label: Platform
    value: HARIS
findings:
  - stat: "73% → 87%"
    text: classification accuracy without and with the option of high-quality images.
  - stat: "83 → 49"
    text: fatal misclassifications, where a real casualty was marked as clear.
  - text: Trust in the swarm and workload were both higher when better images were available.
  - text: The number of casualties found didn't change, and how busy the map was made no clear difference.
---

## The trade-off

Drones searching a disaster area send back images for a person to check. Over a weak connection, those images are often low resolution, quick to arrive but easy to misjudge. Getting a better one means sending a drone back and waiting for the upload. Is it worth it?

## What we did

We gave swarm operators the ability to request high-quality information during a simulated search and rescue task in HARIS. They reviewed low-resolution image scans of potential casualties and, if they weren't sure, could ask for a drone to revisit the spot and upload a higher-quality image.

{% include video.html youtube="HhD3zU6jTSQ" caption="The HARIS tutorial participants watched before the task." %}

120 people took part. Half could request high-quality images and half could not, and we also varied how many targets were on the map.

## What we found

Having the option made a clear difference to accuracy. People with access to better images got far more classifications right, and missed far fewer real casualties.

{% include figure.html src="assets/papers/paper-visualisation-quality/accuracy-low.webp" src2="assets/papers/paper-visualisation-quality/accuracy-high.webp" caption="**Classification accuracy** with low-quality images only (left, 72.8% correct) and with the option of high-quality images (right, 86.9% correct)." %}

They also trusted the swarm more. But it wasn't free. The same group reported a higher workload, and they found the same number of casualties overall.

{% include figure.html src="assets/papers/paper-visualisation-quality/workload.webp" src2="assets/papers/paper-visualisation-quality/trust.webp" caption="**Workload (left) and trust (right)** in each of the four conditions. Both were higher for the group that could request better images." %}

## Why it matters

Better data on demand makes operators more accurate and more confident, but it also asks more of them. Interfaces should offer it where mistakes are costly, and keep an eye on the extra load it brings.
