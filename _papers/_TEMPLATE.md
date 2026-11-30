---
# Copy this file to _papers/<paper-id>.md and fill in what you have.
# Every field except `layout` and `pub` is optional: a section only appears once it's filled in.
# Files starting with "_" are never published.
layout: paper
pub: paper-aamas-demo          # must match an "id" in _data/publications.json (title, authors, venue, PDF come from there)

# One sentence used for link previews (LinkedIn, Slack, search results). Not shown on the page.
summary: >-
  Operators can supervise a whole swarm when ...

# A highlighted note at the top, e.g. to point to a newer paper. Markdown links work.
# notice: >-
#   This work is covered in more depth in [our journal paper](/papers/paper-id/).

# Narrated intro at the top of the page. Record 1 to 3 minutes, export as .mp3 (mono, 64 to 96 kbps is plenty),
# and put it in assets/audio/<paper-id>.mp3.
# narration: assets/audio/paper-aamas-demo.mp3
# narration_length: 2 min
# transcript: |
#   Optional. What you say in the recording, shown in a "Read the transcript" drop-down.

# The main video, shown as the big image at the top. Upload to YouTube (Unlisted is fine) or Vimeo
# and paste the ID: the part after "watch?v=" or "vimeo.com/". Don't commit long videos to the repo.
# video:
#   youtube: dQw4w9WgXcQ
#   caption: A full mission in HARIS, sped up 4x.
# Without a video, the paper's figure from publications.json is shown instead. Override it with:
# image: assets/papers/paper-aamas-demo/overview.png
# image_caption: What the figure shows.

# Extra buttons next to "Read the paper", e.g. code, slides, a dataset, a live demo.
# links:
#   - label: Code
#     url: https://github.com/...

# Optional: paste the publisher's BibTeX here to replace the generated one.
# bibtex: |
#   @inproceedings{...}
---

This work investigated ...

We built ... and tested it on N users.

{% include figure.html src="assets/papers/paper-aamas-demo/figure.png" caption="What the figure or graph shows." %}

Our key findings were that while X did not change, Y went up. We also found that users generally ..., and that ... is a viable way to do Z.

<!-- The page ends automatically with "Read the full paper here" and the citation.
     Figures: put them in assets/papers/<paper-id>/. Add src2= to show two side by side.
     Videos: {% include video.html youtube="ID" caption="..." %} -->
