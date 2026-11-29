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

## Write a blog post for a paper

1. Copy `_papers/_TEMPLATE.md` to `_papers/<paper-id>.md`, for example `_papers/paper-marlin.md`.
2. Set `pub:` to that paper's `id`, and write in Markdown below the front matter.
3. Push. The post appears at `/papers/<paper-id>/`, and the paper's title on the home page links to it.

## Add a headshot or CV

Put the file in `assets/` and set `headshot:` or `cv:` in `_config.yml`. The hero shows the photo, and a "CV (PDF)" button appears.

## Preview locally

```sh
gem install jekyll
jekyll serve
```

Then open http://localhost:4000.
