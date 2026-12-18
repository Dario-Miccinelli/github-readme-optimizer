# GitHub README Optimizer

[Italiano](README_IT.md) · [Skill instructions](SKILL.md) · [MIT license](LICENSE)

Turn a LinkedIn profile, a CV or a few notes into a personal GitHub README. Choose a style and see the full preview before publishing.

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

## Real example · Dario Miccinelli’s profile

[View the live GitHub profile](https://github.com/Dario-Miccinelli) · [Open the full-size GIF](examples/profile-preview.gif)

![Animated preview of Dario Miccinelli’s README with a terminal, Aarhus skyline, AI and automation focus, tech stack and hobbies](examples/profile-preview.gif)

This dark-mode preview recreates the published README. The terminal animates `dotnet build`, the stack highlights C# and .NET as daily tools, and the introduction puts AI and automation ahead of the technology list.

## Create your own profile

After installation, open a new Codex chat and try this prompt.

```text
Use $github-readme-optimizer to write my GitHub profile in English
for recruiters. Ask about my daily tools, current focus and hobbies.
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
