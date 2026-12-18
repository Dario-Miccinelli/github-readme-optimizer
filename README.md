# GitHub README Optimizer

[Italiano](README_IT.md) · [Skill instructions](SKILL.md) · [MIT license](LICENSE)

![Terminal with a blinking cursor over a neon skyline](assets/terminal.svg)

Turn a few notes, a CV or a LinkedIn profile into a personal GitHub README. See the complete draft before you decide whether to publish. Bring your own style, from plain Markdown to an animated terminal.

## Try it

> Use $github-readme-optimizer to write my profile in English for recruiters. I work with Kotlin every day, know Python and want to spend less time on manual releases. Lead with automation. I enjoy bouldering. No project list. Show a preview only.

A short opening for this fictional profile might read

> I build software with Kotlin. Lately I've been looking for ways to automate the steps I repeat every time I ship a release.

The agent asks only for missing details. You can skip any field or paste the relevant parts of a profile if LinkedIn requires a login.

## Choose a mode

| Request | Result |
| --- | --- |
| Review my current bio | Feedback on accuracy, tone and layout. No edits. |
| Draft a profile or revise one section | A local README, any artwork and a full preview when rendering is available. |
| Publish my approved draft | The agent checks the target, applies authorized changes and checks the remote files. |

Courses do not determine your current stack. Public repositories are not automatically portfolio pieces. The agent keeps artwork and accessible descriptions aligned with your edits.

## Install

Ask a skill-capable agent to install the repository with this prompt.

> Install the github-readme-optimizer skill from https://github.com/Dario-Miccinelli/github-readme-optimizer for my user account. Inspect SKILL.md and its references first. Preserve existing customizations. Verify discovery without publishing anything.

For a manual Codex install, use a fresh destination. If you have customized CODEX_HOME, use its skills directory instead.

**macOS or Linux**

```sh
git clone https://github.com/Dario-Miccinelli/github-readme-optimizer.git "${CODEX_HOME:-$HOME/.codex}/skills/github-readme-optimizer"
```

**Windows PowerShell**

```powershell
git clone https://github.com/Dario-Miccinelli/github-readme-optimizer.git "$HOME/.codex/skills/github-readme-optimizer"
```

Open a new conversation and invoke `$github-readme-optimizer`. For another [Agent Skills](https://agentskills.io/) host, place this folder in its supported skills directory with SKILL.md directly inside. Invocation and available tools vary by host.

## What you need

Writing works with a compatible agent and your own notes. No LinkedIn account, API key or Python package is required for drafting. Reading URLs, rendering media and pushing to GitHub depend on the host. Publishing requires repository write access. Keep credentials out of prompts and personal drafts out of the installation directory.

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

[SKILL.md](SKILL.md) selects the action. [Writing](references/writing.md) covers content and visuals. [Delivery](references/delivery.md) covers snapshots and publication. The two bundled banners are [horizon](assets/horizon.svg) and [terminal](assets/terminal.svg).

Tests exercise the [checker](scripts/check_profile.py), file references and fixture structure. To evaluate agent behavior, run [the prompts](tests/routing_cases.json) in separate conversations against fictional data and a mock remote. Compare outcomes with the expectations. Unit tests alone cannot evaluate an agent's writing or authorization decisions.

Contributions are welcome. Use fictional examples, include a regression case for behavior changes and run the offline suite before opening a pull request.
