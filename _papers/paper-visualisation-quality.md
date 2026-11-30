---
layout: paper
pub: paper-visualisation-quality
tldr: >-
  Letting swarm operators ask for better images made them more accurate and more trusting, at the cost of a higher workload.
image: assets/papers/paper-visualisation-quality/operator-view.webp
image_caption: The HARIS operator view, where the operator tasks the swarm to search areas for casualties.
findings:
  - stat: "120"
    text: participants in an online search-and-rescue study in HARIS.
  - stat: "73% → 87%"
    text: classification accuracy with low- and high-quality images.
  - stat: "83 → 49"
    text: fatal misclassifications, where a casualty was missed.
  - text: Trust and workload were both higher with high-quality images. The number of casualties found didn't change, and how busy the map was made no clear difference.
---

Drones in a search-and-rescue mission send back images that the operator has to judge: is that a person or not? Low-quality images are quick but easy to get wrong. Sending a drone back for a better look costs time.

## What we did

In HARIS, 120 people ran a search-and-rescue mission with a drone swarm. Half of them could request a high-resolution image of anything they weren't sure about. We also varied how many targets were on the map.

{% include video.html youtube="HhD3zU6jTSQ" caption="The HARIS tutorial participants watched before the task." %}

## What we found

{% include figure.html src="assets/papers/paper-visualisation-quality/accuracy-low.webp" src2="assets/papers/paper-visualisation-quality/accuracy-high.webp" caption="**Classification accuracy** with low-quality images only (left, 72.8% correct) and with the option of high-quality images (right, 86.9% correct)." %}

People who could get better images classified more accurately and made far fewer fatal mistakes. They also trusted the swarm more, but reported a higher workload. They found the same number of casualties overall.

{% include figure.html src="assets/papers/paper-visualisation-quality/workload.webp" src2="assets/papers/paper-visualisation-quality/trust.webp" caption="**Workload (left) and trust (right)** in each of the four conditions. Both were higher for the group that could request better images." wide=true %}
