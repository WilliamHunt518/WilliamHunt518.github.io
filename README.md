# williamhunt518.github.io

My personal site. It's a [Jekyll](https://jekyllrb.com/) site, which GitHub Pages builds automatically on every push to `main`. There's no build step to run yourself.

## Where things live

| What | File |
| --- | --- |
| Home page (all sections) | `index.html` |
| Name, email, links, headshot, CV | `_config.yml` |
| Publications | `_data/publications.json` |
| Paper write-ups | `_papers/<paper-id>.md` |
| Styles | `assets/css/styles.css` |

## Add a paper

Add an entry to `_data/publications.json`. Give it a unique `id`, which also becomes the `#anchor` on the home page. Add a one-line `summary` if you want a sentence shown under it. To put a paper in the Selected group at the top, give it `"selected": 1` (2, 3, … sets the order). Put the figure in `assets/img/pubs/` and a small copy (about 720px wide, `.webp`) in `assets/img/pubs/thumb/`.

## Write a blog page for a paper

Every paper has a page at `/papers/<paper-id>/`, written in `_papers/<paper-id>.md`. The paper's title and thumbnail on the home page link to it, and it gets a "Blog" tag. `_papers/_TEMPLATE.md` lists every option. Each section only appears once it's filled in:

| Section | How |
| --- | --- |
| Link-preview sentence | `summary:` |
| Highlighted note at the top | `notice:` |
| Narrated intro with a player | `narration: assets/audio/<paper-id>.mp3` (1 to 3 min, mono mp3) and an optional `transcript:` |
| Big video at the top | `video:` with a YouTube or Vimeo ID. Otherwise the paper's figure is shown |
| Figures and graphs in the text | `{% include figure.html src="assets/papers/<paper-id>/fig.png" caption="..." %}` |
| Videos in the text | `{% include video.html youtube="ID" caption="..." %}` |
| Button to the paper's HARIS demo | Paste the demo's URL into `_data/haris_demos.yml` |
| Paper link and citation at the end | Automatic, from `_data/publications.json`. Paste your own BibTeX as `bibtex:` to override |

**Keep big files off GitHub.** GitHub Pages limits each file to 100 MB and the whole site to about 1 GB. Put videos on YouTube (Unlisted is fine) or Vimeo and embed them by ID. Images, graphs and narration audio are small and can live in the repo. A short silent loop under about 10 MB can go in `assets/video/` with `{% include video.html src="..." %}`.

## The old HARIS Moongazer address

The HARIS Moongazer site used to be at `/haris-moongazer/` here and is now at <https://williamhunt518.github.io/harismoongazer-site/>. The `haris-moongazer/` folder holds one small page for each page of the old site, which passes the visitor on to the same page at the new address, and `404.html` does the same for anything else asked for under that folder. Leave both in place so that old links and QR codes keep working.

## Add a headshot or CV

Put the file in `assets/` and set `headshot:` or `cv:` in `_config.yml`. The hero shows the photo, and a "CV (PDF)" button appears.

## Preview locally

```sh
gem install jekyll
jekyll serve
```

Then open http://localhost:4000.
