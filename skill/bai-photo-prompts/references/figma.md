# Working in Figma

Use the Figma connector's tools. Tool names and options change over time, so check the connector's own instructions before the first call.

## Before generating

1. **Start a session.** The Figma connector asks for a session on the target file before other file tools. Follow its instructions.
2. **One new file per chat.** Make a new design file in their drafts for the run, named "BAI photos · [headline] · [date]". Use their plan, and ask which one if they have several.
3. **Read the model list.** The connector's models lag the Figma app and change names. Use what the connector offers today, never a name from memory.
4. **Say what it costs** in one line before the first generation. Figma doesn't show per-model prices through the connector; a published table put Sunburst at about 2 credits, Gemini Lite at 6 and full Gemini at 16. Treat these as approximate.

## Generating

- Generate the number of variants the intake asked for, default 3.
- **Aspect ratio: 3:2 landscape by default** (1536 × 1024 on GPT Image; Gemini returns 1264 × 848). It crops to 16:9 for slides and web heroes and to 4:5 for social; crops center on the hero's face. Use 4:5 only when the designer names social alone.
- **Model.** Use what `scripts/build_prompt.js route` returns.
  - **Default: `gemini-3.1-flash-image`.** In December 2026 side-by-sides it gave the most filmic texture and the most believable expressions. The engine writes its light as where it lands on the person, which is what Gemini needs.
  - **`alt`: `gpt-image-2.5-flare`.** When directional light matters most and Gemini keeps dropping it, make one variant with Flare, which follows light, layout and build best.
  - Run other models only when a designer asks to compare. Sunburst is brighter and glossier, off our look by default; Flash Lite is nearly as filmic as Gemini at a lower cost.
- Paste the prompt as the engine wrote it. If realism is poor, try the other model before rewriting the prompt, and never add rule lists to it.

## Laying out the results

- One section per brief, one row per section: the failed tries left to right, the passing image last, each named with its version and exact model, such as "BAI photo · pro · gemini-3.1-flash-image · v2".
- Under each image, a text note: the prompt (or what changed from the last try), the verdict, why it passed or failed, and the fix.
- It's the paper trail: a lesson for non-designers, and a way to pick the work back up. The download board shows only what passed.

## Reviewing

Look at each generated image at full size before judging it, then run `review-checklist.md`. Never pass an image you haven't looked at.

## Out of credits

Figma returns an error when the plan's AI credits run out. Stop, say when they reset, and hand over the remaining prompts to paste into any image tool.

## Placing real work

The Figma connector generates from a text prompt only, so it can't place attached slides into an image. Run the placement prompts in `placement-prompts.md` in a tool that accepts several attached images, such as ChatGPT. Then bring the result back into the same Figma file beside the base image, and run the placement checks in `review-checklist.md`.

## Compositing by hand (fallback)

Use this when 5 tries at AI placement haven't landed, or when a slide is dense with numbers that must be exact.

1. Upload the real slides or product screenshots into the same Figma file, or use the Figma frames they live in.
2. Place each one on the blank screen or slide face. The designer sets the corners by hand or with a perspective plugin, so the content and ratio stay exact.
3. Match the scene: a soft shadow where the scene would cast one, a faint reflection on a screen, and the same light direction as the photo.
4. Check every word and number against the source.
