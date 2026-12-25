# Profile Studio

## Pick the starting point

For a new profile, open [Profile Studio](../gallery.html) locally with the adjacent studio directory intact. The English example is fictional. Use **Start blank** before adding someone else's facts. The browser keeps edits in memory. Download the ZIP before closing or replacing a draft.

For an existing README, work directly on a local copy. Studio creates new drafts and does not import arbitrary Markdown. Preserve every unaffected line, link, comment and asset. When someone asks for visuals only, compare the prose before and after. Keep the existing headings, order and visibility. A demo never supplies facts, hobbies, travel preferences, a stack or an identity for another person.

## Choose components independently

- **Banner** opens six styles and four skyline presets. Edit the terminal, scrub the timeline, change preview speed, or hide the banner. Playback speed only affects the preview. Use **Motion on** for a looping GIF or **Still** for PNG and static SVGs. **Save PNG** saves a single frame.
- **Current focus** can display a low-key pulse between a terminal, an agent and a check mark. For a direct edit, copy [agent-flow.svg](../assets/agent-flow.svg) into the draft and place an image with empty alt text between the approved heading and its first paragraph. For a still, remove the style element from a copy. Do not animate or shorten the prose.
- **Tech stack** supports inline code or animated tiles. Drag a skill between groups or type its name in the destination. Turn documentation links off when unwanted. Unknown names remain unlinked. Keep frequency and skill order grounded in the user's statements.
- **After hours** starts expanded with text only. **Heading**, **Open** and **Closed** control the exported structure. Use a details element with the open attribute for an expanded section. Removing a scene means removing the image reference and excluding the file from the draft. A request to pause motion can retain a still.
- **Introduction** and **Footer** are optional. Edit labels, hide sections or use the arrow controls to change order. Preview light and dark themes. Changing the preview theme does not set the visitor's theme.

## Generate a stack without a browser

The optional Node.js 18+ helper shares its SVG renderer with Studio and has no package dependencies. Use this example structure in a private JSON file outside the skill. Supply an empty first group when no daily tools are confirmed. Omit empty categories from the output.

```json
{
  "groups": [
    ["Daily stack", ["Python", "C#"]],
    ["Familiar", ["React"]],
    ["Learning", []]
  ],
  "motion": true,
  "links": true
}
```

```sh
node scripts/render_stack.cjs ../groups.json ../stack-preview
```

The destination must be new. Copy the contents of stack.md into the intended section and include the matching assets. Check for path conflicts before merging. Rename conflicting files and their references together. Without Node, use the Studio export or grouped inline code.

## Check the exact draft

**Download ZIP** collects README.md and only referenced local artwork. **Copy prompt** includes the draft text. Review it before sharing and attach the ZIP for exact images. Studio cannot publish. The preview approximates Markdown and supports basic links and bold text. Advanced Markdown and SVG motion may render differently on GitHub. Preview speed, editing and drag controls stay local.

Use [delivery checks](delivery.md) on the extracted folder. Check links, both themes, a narrow viewport, open and closed sections, and whether a still export actually stops movement. Keep the approved ZIP for a byte comparison. A request to update this skill does not authorize updating the user's profile.
