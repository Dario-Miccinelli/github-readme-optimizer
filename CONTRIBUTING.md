# Contributing

These checks are optional and separate from installation.

## Offline checks

Run from the skill folder with Python 3.9+. On Windows you can use `py -3` instead of `python3`.

```sh
python3 scripts/check_profile.py .
python3 scripts/check_profile.py ../draft --zip ../review.zip
python3 scripts/check_profile.py ../staging --compare ../review.zip
```

Use a folder containing README.md as the input. The first command checks this repository’s README. The checker reads simple inline Markdown images and HTML img tags, checks local paths and SVG syntax, and reports skipped remote images. It does not render Markdown, inspect animation playback, verify licensing or detect personal information. Review reference-style images, complex URLs, linked downloads and extra license files separately. The optional ZIP contains only README.md and detected local images by default. To include a license, add `--notice assets/LICENSE.txt` to both archive and comparison commands. Repeat for additional notices. It never overwrites an existing archive.

## Develop and test

```sh
python3 -B -m unittest discover -s tests -v
```

[SKILL.md](SKILL.md) selects the action. [Writing](references/writing.md) covers content and visuals. [Delivery](references/delivery.md) covers snapshots and publication. [Styles](references/styles.md) lists the available artwork. [City rendering](references/cities.md) explains how to add a skyline. The optional renderer uses Pillow, while the checker and base tests use only the standard library.

Tests exercise the [checker](scripts/check_profile.py), file references and fixture structure. To evaluate agent behavior, run [the prompts](tests/routing_cases.json) in separate conversations against fictional data and a mock remote. Compare outcomes with the expectations. Unit tests alone cannot evaluate an agent's writing or authorization decisions.

Contributions are welcome. Use fictional examples, include a regression case for behavior changes and run the offline suite before opening a pull request.

When packaging the profile example in this repository, include `--notice examples/Devicon-LICENSE.txt`.

## Studio checks

Open gallery.html locally. Test a new blank draft, the bundled example, both motion settings, a changed city and an empty category. Extract each exported ZIP outside this repository. Run the profile checker with --compare against the original ZIP and inspect the GIF in a browser. The demo must never appear in a blank export.

The shared stack renderer runs with Node.js 18+ and no packages. The optional gallery frame cache can be rebuilt with Python and Pillow with WebP support after changing the bundled GIFs or AI illustration.

```sh
python3 scripts/build_media.py
```

Keep the generated studio/media.js beside the other studio files. It contains only bundled artwork.
