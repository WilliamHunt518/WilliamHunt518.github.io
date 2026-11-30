---
# Copy this file to _papers/<paper-id>.md and fill in what you have.
# Every field except `layout` and `pub` is optional: a section only appears once it's filled in.
# Files starting with "_" are never published.
layout: paper
pub: paper-aamas-demo          # must match an "id" in _data/publications.json (title, authors, venue, PDF come from there)

# One-sentence takeaway, shown big under the title and used for link previews.
tldr: >-
  Operators can supervise a whole swarm when ...

# A row of quick facts under the title.
# facts:
#   - label: Participants
#     value: "120"
#   - label: Platform
#     value: HARIS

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

# Key findings, shown as a numbered list. `stat` is optional and shown large.
findings:
  - stat: "32%"
    text: lower workload when ...
  - text: A finding without a headline number.

# Extra buttons next to "Read the paper", e.g. code, slides, a dataset, a live demo.
# links:
#   - label: Code
#     url: https://github.com/...

# Optional: paste the publisher's BibTeX here to replace the generated one.
# bibtex: |
#   @inproceedings{...}
---

Start with the problem in one or two sentences, for someone outside the field.

## What we did

Put figures and graphs from the paper in assets/papers/<paper-id>/ and drop them in anywhere:

{% include figure.html src="assets/papers/paper-aamas-demo/figure.png" caption="**Figure 2.** What the graph shows." %}

Add `wide=true` for a big results plot, or `src2=` to put two images side by side.
Short clips can go inline too:

{% include video.html youtube="dQw4w9WgXcQ" caption="The operator re-plans a route." %}

## What we found

## Why it matters
