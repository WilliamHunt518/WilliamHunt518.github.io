---
layout: paper
pub: paper-visualisation-quality
tldr: >-
  Letting swarm operators ask for better images made them more accurate and more trusting, at the cost of a higher workload.
findings:
  - stat: "120"
    text: participants in an online search-and-rescue study in HARIS.
  - stat: "73% → 87%"
    text: classification accuracy with low- and high-quality data.
  - stat: "83 → 49"
    text: fatal misclassifications, where a casualty was missed.
  - text: Trust and workload were both higher with high-quality data. The number of casualties found did not change, and how busy the map was made no clear difference.
---

Drones in a search-and-rescue mission send back images that the operator has to judge: is that a person or not? Low-quality images are quick but easy to get wrong. Sending a drone back for a better look costs time.

## What we did

In HARIS, 120 people ran a search-and-rescue mission with a drone swarm. Half of them could request a high-resolution image of anything they weren't sure about. We also varied how many targets were on the map.

{% include video.html youtube="HhD3zU6jTSQ" caption="The HARIS tutorial participants watched before the task." %}

## What we found

People who could get better images classified more accurately and made far fewer fatal mistakes. They also trusted the swarm more, but reported a higher workload. They found the same number of casualties overall.
