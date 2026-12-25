# GitHub README Optimizer

**[Try Profile Studio ↗](https://dario-miccinelli.github.io/github-readme-optimizer/)** · [Skill instructions](SKILL.md) · [MIT license](LICENSE)

**Profile Studio** is a free GitHub profile README generator. Choose an animated banner, group your tech stack into clickable cards and download your Markdown and images in one ZIP. The editor runs in your browser without a sign-in.

**GitHub README Optimizer** is an open-source Agent Skill for Codex and other compatible agents. Turn a CV, LinkedIn profile or a few notes into a draft, or update your existing README while keeping your wording. Preview changes before publishing.

## Install with your agent

**Copy this message into Codex or another agent that supports [Agent Skills](https://agentskills.io/).** No Python or terminal commands are needed for agent installation.

```text
Install the github-readme-optimizer skill for my user account from
https://github.com/Dario-Miccinelli/github-readme-optimizer

Inspect SKILL.md and its references first. Use the skills directory
supported by your environment and preserve existing customizations.
Verify that the skill is available and tell me how to invoke it.
Leave my GitHub profile unchanged.
```

## Try Profile Studio

[Open Profile Studio in your browser](https://dario-miccinelli.github.io/github-readme-optimizer/) and try the editor without downloading anything or signing in. Your edits stay in the current tab.

For offline use, download and extract this repository, then open [gallery.html](gallery.html) with the studio folder beside it.

![Profile Studio with animated banner controls, an AI workflow and linked technology tiles](examples/studio.png)

1. Select **Start blank** for your own details, or try the fictional example.
2. Choose a banner and personalize the terminal. Add the AI animation only if it fits your work.
3. Drag technologies between groups. Choose linked tiles or inline code, then set sections to open, closed or plain headings.
4. Switch themes and check the full profile. **Download ZIP** saves the README and its assets. **Copy prompt** prepares an agent request for your review.

[Studio guide](references/studio.md) · [Check a draft locally](references/delivery.md)

For a visual update to an existing profile, give the agent your current README and ask it to preserve the wording. Studio starts a fresh draft.

## My GitHub profile

I used this skill to build my profile. On [the live page](https://github.com/Dario-Miccinelli), you can follow the technology cards to their documentation and expand or collapse After hours.

![Dario’s profile with the Aarhus skyline, animated AI workflow, linked technology cards and expanded After hours section](examples/profile-preview.gif)

[View my profile on GitHub](https://github.com/Dario-Miccinelli) · [Open the full-size GIF](examples/profile-preview.gif)

## Choose a banner

![Six banner styles compared on my profile](examples/styles.png)

Each style has a still and a moving version. Select a style to preview its motion. A text-only profile is also an option.

| Style | Motion | Still |
| --- | --- | --- |
| [01 Minimal](assets/minimal.gif) | A rising sun above fine ink lines | [SVG](assets/minimal.svg) |
| [02 Editorial](assets/editorial.gif) | Rotating geometric print | [SVG](assets/editorial.svg) |
| [03 Blueprint](assets/blueprint.gif) | Light pulses along a circuit | [SVG](assets/blueprint.svg) |
| [04 Pixel Art](assets/pixel.gif) | Birds in flight and lake reflections | [SVG](assets/pixel.svg) |
| [05 Horizon](assets/horizon.gif) | Waves and a shooting star | [SVG](assets/horizon.svg) |
| [06 Cyberpunk](examples/aarhus.gif) | Terminal, sunset and a city skyline | PNG still |


## Your city in Cyberpunk

Tell the agent which city you want. It builds the skyline when it creates the banner. You can pick a place other than your hometown. The terminal shows your name, role and a command from your stack. The command is visual only.

![Animated Milan skyline featuring the Duomo, UniCredit Tower and Bosco Verticale](examples/milan.gif)

- [Milan](examples/milan.gif) lights up the spires of the Duomo.
- [London](examples/london.gif) moves the London Eye capsules beside the clock tower.
- [Paris](examples/paris.gif) sweeps a beam of light across the sky from the Eiffel Tower.

These three cities have ready-made silhouettes. For another city, the agent can draw a new scene around one or two local landmarks. The skylines are stylized interpretations. [Aarhus](examples/aarhus.gif) is my original banner, separate from the three presets. Ask for a neutral scene to omit a location.

GitHub displays an exported GIF or still. It stays the same until regenerated and never tracks visitors. Text rendering depends on available fonts. The optional local city renderer uses Pillow. Ready-made banners work without it.

**Motion** — Still for a static frame, Calm for terminal typing only, Classic for stars, reflections and glitch effects, Cinematic for landmark lights and a moving ferry.

```text
Use $github-readme-optimizer. Show me Cyberpunk Cinematic with the
Milan skyline and a second, static Blueprint version. Keep my text
and links unchanged. Preview only.
```

## Create your own profile

After installation, open a new Codex chat and try this prompt.

```text
Use $github-readme-optimizer to write my GitHub profile in English.
Ask about my daily tools, current focus and hobbies.
Give it a cyberpunk banner with an animated terminal and show me
the complete preview. Wait for my approval before publishing.
```

Prefer a minimal layout or a static illustration? Ask for it in the same prompt. You can skip any optional questions or paste profile text if LinkedIn requires a login.

## Choose a mode

| Request | Result |
| --- | --- |
| Review my current bio | Feedback on accuracy, tone and layout. No edits. |
| Draft a profile or revise one section | A local README, any artwork and a full preview when rendering is available. |
| Publish my approved draft | The agent checks the target, applies authorized changes and checks the remote files. |

Courses do not determine your current stack. Public repositories are not automatically portfolio pieces. The agent keeps artwork and accessible descriptions aligned with your edits.

Reading URLs, rendering media and pushing to GitHub depend on the agent’s tools. Publishing requires repository write access. Keep credentials out of prompts.

<details>
<summary>Alternative manual installation for Codex</summary>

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

</details>

## Resources

[Writing guide](references/writing.md) · [Optional developer checks](CONTRIBUTING.md) · [Devicon artwork license](examples/Devicon-LICENSE.txt)


## Customization and limits

Choose language, audience, tone, colors and icons. Separate daily tools from familiar technologies and current learning. Omit projects, emoji or contact details as needed. Ask for README.md, local assets and an optional ZIP. Request targeted edits before publishing.

[Style guide](references/styles.md) · [Design a city](references/cities.md) · [Publishing](references/delivery.md)
