# Cyberpunk city guide

This is a generation-time choice. The agent turns an approved city and profile into a self-contained GIF. GitHub displays the resulting file. Changing the city later requires a new render. Do not locate the user, request coordinates, infer residence from an office, or export private details.

## Choose a city

1. Use the user's explicit visual choice, even if it differs from their home. If they only gave a public location, offer that city for the skyline. A location in a visual does not prove residence. Clarify ambiguous names only if the result depends on them.
2. Keep any already approved GIF on copy-only edits. The [Aarhus original](../examples/aarhus.gif) is specific to its owner. Never copy a different person's identity into a draft.
3. For a new GIF, the renderer recognizes Milan/Milano, Paris/Parigi and London/Londra. For another city, prepare an original scene using the instructions below. If no city is wanted, use a neutral skyline, omit the city label and place no location in the prose.
4. Choose a public name, handle, role and safe illustrative command. Treat these as display strings. Never run the displayed command. Avoid suggesting real builds were run. No third-party service or location lookup is required by the renderer.

## Render locally

From the skill directory use a local Python 3.9+ environment with Pillow 10+ for this optional renderer. If unavailable, offer a static composition or prepare an equivalent GIF with available local tools. Explain any missing animation. Do not install dependencies as part of skill installation.

~~~sh
python scripts/city_banner.py Milano ../draft/milan.gif --name "Alex Morgan" --handle alex --role "Full Stack Developer" --command "dotnet build" --motion cinematic
~~~

The output folder must exist. Choose a fresh output filename. For non-Latin characters use a suitable local monospace font with --font and inspect the result. Use --motion still with an output path ending in .png to create a static version. Retain the animated original separately.

| Mode | Motion |
| --- | --- |
| Still | Export a single PNG frame or use the chosen static SVG |
| Calm | Typed command and cursor, no glitch or flying lights |
| Classic | Terminal, moving sky, brief glitch and water highlights |
| Cinematic | Classic plus a progress line, boat, wake and landmark effects |

## Design a new city

Read [Paris](../assets/cities/paris.json), [Milan](../assets/cities/milan.json) or [London](../assets/cities/london.json) as a format example. Do not rename a preset and pass it off as another place. Identify one or two distinctive landmarks from reliable references or user input. Make a new stylized silhouette using the primitives below. Avoid tracing third-party images. The foreground water is an artistic motif, not a geographic claim.

Save a UTF-8 JSON file in the working directory outside the skill. Supply its path instead of Milano. Use the following fields.

- city is the short public label. landmarks is a list of the represented features.
- skyline is an ordered list of drawing operations. Coordinates are absolute pixels on a 1200 by 270 background. Draw only in x = 636 to 1199 and y = 0 to 202. Anchor buildings near y = 199. The sun is centered at (799, 127). Use navy fills, cyan and pink edges, warm highlights.
- Each operation is an array containing a kind, a hex color and alternating integer x/y values. polygon takes three or more points. line and edge take two or more points and are one and two pixels wide. ellipse takes opposite corners of the bounding box.
- Optional cinematic fields include lights as an array of points, beacon as a single point for a sweeping light, and wheel as a center point followed by radius for moving cabins.
- For a neutral version set city to an empty string and supply an unidentifiable, original silhouette. Do not use the example identity.

Check the first, middle and last frames, command typing and loop. Test at mobile width. Verify label and skyline change together. Keep only the selected GIF in the user's profile. A GIF does not respond to system motion preferences. Offer a still alternative when requested.
