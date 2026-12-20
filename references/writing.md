# Writing and design

## Decide what belongs

Use the user's current corrections first, then their approved wording, then direct public evidence. Keep conflicts out of the draft until resolved. Never infer proficiency, years, location or employment status from course dates, a company address or repository languages.

| Evidence | Treatment |
| --- | --- |
| “I write Go every day” plus a Go certificate | Daily stack. The certificate does not change it. |
| “I know Svelte” | Familiar technology. Leave out any implied frequency. |
| A course called “Learning Python” | Evidence of a course only. Omit unless relevant. |
| “I am studying Rust now” | Current learning, if the user wants it shown. |
| “I'm exploring agents to save time” | Goal or experiment. Do not claim hours saved. |
| A public repository, fork or coursework | No automatic feature. Use selected projects only. |

Use projects when supplied for inclusion or when asked to select them. Verify authorship and contribution. Keep a project-free preference across later drafts. Mention learning only if current and wanted. Omit empty categories, including their labels in graphics and alt text.

## Write for a person

Lead with what the person wants readers to remember. This could be their role, the tools they use daily or a problem they want to solve with others. Use one H1. If a current priority matters most, place it before the stack. For small edits preserve unrelated content, order, manual HTML and automation markers.

Use a concrete first-person sentence in the person's voice. For example, given “I automate release notes so I can work on search,” write “I'm automating release notes so I can spend more time on search.” Avoid generic mission statements, invented anecdotes, forced parallels between hobbies and coding, and claims that experiments already succeeded. If all you know is “climbing,” a short mention is enough.

## Choose the visual treatment

- Minimal: use Markdown headings, short paragraphs and grouped inline code.
- Illustrated: copy [horizon.svg](../assets/horizon.svg) into the draft under assets/ and adapt the palette or geometry. For Cyberpunk follow [the style guide](styles.md). Only for a simple generic terminal use [terminal.svg](../assets/terminal.svg). Rename the file if the destination conflicts.
- Animated: keep the first frame meaningful, respect reduced motion where possible and avoid flashing. Offer a local GIF when animation fidelity matters. Verify playback and keep a static fallback. Prefer a single focal animation.
- Technology icons: use approved, licensed artwork with required notices. Check exact names and variants. Match icon order, visible categories, Markdown and alt text after every correction. Do not indicate expertise by logo size alone.

Use portable relative paths. For purely decorative art use an empty alt attribute. Write informative text for meaningful images. Keep essential information readable as text. Avoid fragile external cards, counters, scripts and custom page CSS. Inspect narrow layouts, contrast in both themes and broken links. Show the complete current draft, including unchanged sections. Label simulated previews and distinguish checked links from unchecked ones.
