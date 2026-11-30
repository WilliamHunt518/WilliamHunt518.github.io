---
layout: paper
pub: paper-visualisation-quality
summary: >-
  Operators who could request better images classified more accurately and trusted the swarm more, though their workload also went up.
video:
  clip: paper-visualisation-quality-search-and-classify
  caption: The operator draws search areas, lets HARIS allocate drones, then reviews scans and classifies each target. The simulation runs at 4x.
---

This work investigated whether giving swarm operators higher-quality information changes their accuracy, trust and workload.

We gave operators the ability to request high-quality information during a simulated search and rescue task in HARIS, and tested it on 120 users. They reviewed low-resolution image scans of potential casualties and could request a revisit and upload of a higher-quality image on demand. Half of the users had this option and half did not.

{% include video.html clip="paper-visualisation-quality-high-res-request" caption="Requesting a high-resolution revisit: the drone flies back and a sharper image arrives. The simulation runs at 4x, and the wait at 8x." %}

{% include figure.html src="assets/papers/paper-visualisation-quality/accuracy-low.webp" src2="assets/papers/paper-visualisation-quality/accuracy-high.webp" caption="Classification accuracy with low-quality images only (left, 72.8% correct) and with the option of high-quality images (right, 86.9% correct)." %}

Our key findings were that while the number of casualties found did not change, accuracy went up, from 73% to 87%, and fatal mistakes, where a real casualty was missed, fell from 83 to 49. We also found that users with better images trusted the swarm more but reported a higher workload, so on-demand data is a useful tool where mistakes are costly, as long as the extra load is accounted for.
