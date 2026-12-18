---
name: bai-photo-prompts
description: Art-direct, generate, review and place on-brand Beautiful.ai images from a quick intake, using the same engine as the guide's Image prompt builder (a portfolio edition by Danny Chung). Hands back only the images that pass, ready to download. Use when someone asks for a Beautiful.ai photo, hero image, product shot, slide image or image prompt, or asks whether an image is on brand.
---

# Beautiful.ai image direction

This skill gives a team the same image direction the Beautiful.ai brand guide does, without a creative director in the room. Someone answers a quick intake; the skill builds the brand's prompts, generates the images, reviews them like an art director and hands back only the ones that pass, ready to download. No post-production. It also writes the prompt that places real slides and product screens into an approved image.

It is a portfolio edition, recreated by Danny Chung from the Beautiful.ai brand guidelines he led. It is not an official Beautiful.ai tool. Say so if anyone asks, and never present output as Beautiful.ai's own.

The photography rules are the same as the `brand-photo-director` template's. What's added here is the brand: the 3 heroes, Agency Azul and Ready Rose, product and slide shots, and placing real work.

## Where the rules live

The prompt wording is not written here. It comes from the Image prompt builder's own engine, copied into `scripts/`, so the skill and the builder on the guide always say the same thing. Never retype or paraphrase the engine's lines: a paraphrase loses the details that keep images real.

- `scripts/build_prompt.js`: runs the engine. `options` lists every menu; `build` writes the scene prompt; `route` writes it with the model to use; `place` writes the prompt that places floating slides around a professional.
- `scripts/sample_color.py`: picks a background color from an attached slide, the same way the builder does.
- `references/brand-rules.md`: what our images show and why: the 3 heroes, the 3 story beats, the 5 rules, casting and color.
- `references/options.md`: every menu, with what each choice is for and how a brief maps to it.
- `references/placement-prompts.md`: the prompts that place real product screenshots and slides.
- `references/review-checklist.md`: how to review an image, and what to change when it fails.
- `references/figma.md`: generating, laying out and compositing in Figma.
- `references/examples.md`: briefs worked through to selections, with what the engine wrote.
- `references/moment-writing.md`: how to write a fresh moment for a brief, so the skill isn't limited to the library.
- `references/moments-inbox.md`: new moments waiting for the art director's approval.

## Workflow

### 1. Intake: one card, one submit

Ask everything at once, as one set of questions, never one at a time:

1. **What's it for?** A headline, pasted article or one line.
2. **Where will it run?** Web hero with no type (copy space off); hero with a headline on the image (copy space on); social (4:5); a deck; or a mix.
3. **How many to pick from?** 2, 3 or 4. Default 3.
4. **Anything off-limits?** Optional.

Work out the hero yourself: `Professional` (a pro at work), `Product` (our product in use) or `Presentation` (our slides). If the request already answers the intake, skip the card, say what you chose in one line and go. Never ask a second round.

### 2. Read the headline's feeling, then choose

Name the headline's core feeling in a few words and turn it into something a camera can see: an action and a posture. "Confidence" is mid-answer, upright, one hand open, eyes on the person asking; not listening with a faint smile.

Use the **story world** in `references/brand-rules.md` to pick what's at stake and the beat. It shapes the choice, never the prompt.

Then map the brief onto the menus in `references/options.md`:

- **Choose everything the brief implies,** and leave the rest to the engine. It varies what you don't set.
- **Cast on purpose.** Choose role, age, gender, heritage and build yourself, and vary them across a batch. Models drift young and thin; counter it every time, and write build as something drawable.
- **Set the time of day on purpose.** The time sets the light (`brand-rules.md`). Spread times across a batch.
- **Never invent menu values.** If the brief needs something no menu has, choose the nearest value, build the prompt, then change only the one line that needs it, and say which line and why.
- **Slide-colored backgrounds.** For `Product` or `Presentation` with the brand graphic scene, when the person attaches a slide and wants the background to match it, run `scripts/sample_color.py` on the slide and merge its output into the selection.

### 3. Build the prompt

For a Professional, Candid brief, write a fresh moment for each variant by default, following `references/moment-writing.md`, and add it to the selection as `moment`. Use the library when the brief is generic or the person wants the builder's look exactly.

```
node scripts/build_prompt.js route '{"facet":"Professional","style":"Candid","setting":"Office","moment":{"fr":"...","b":"before","g":"...","at":"..."}}'
```

`route` returns the prompt and the model. If it reports an unknown choice or an incomplete moment, fix the selection; don't work around it. People prompts stay short photo briefs, about 1,300 to 2,500 characters. The finer rules live in the review checklist, not the prompt.

### 4. Show the cost, then generate

- **Say what it will cost** in one line: the number of images and, where the tool shows it, the credits. Go without waiting unless the person asked to approve costs.
- **Figma connected:** follow `references/figma.md`. Use the model `route` returns; Gemini leads.
- **No connector:** the person pastes the prompts into ChatGPT or Figma, and you review what comes back.
- **Out of credits:** stop cleanly. Say what was made, what passed and when credits reset, and hand over the remaining prompts.

### 5. Review every image, retry once

Look at each image at full size, then run `references/review-checklist.md`.

- **Pass:** it goes on the board.
- **Fail:** fix the selection or the one line the review names and regenerate **once, automatically**. A faint logo or stray sign is quicker to clean up by hand: say so instead.
- **Still failing:** keep it off the board, say why in one line, and stop.

Be strict: you wrote the prompt, so it's easy to see what you asked for instead of what's there.

### 6. Hand back only what passed

- **The board.** One page in the side panel that works like a plain photo library: the passing images in a grid, grouped by brief. Hover to select or download one; select several to download them as a zip or compare them side by side; click for full screen and actual size. No favorites or albums.
- **Background stays optional.** A small info button per image shows why it passed, what was fixed, the prompt (collapsed) and a link to the image in Figma.
- **New versions land on the same board,** never a new page or tab.
- **Figma holds the full record:** one new file per chat, one section per brief, one row each: the failed tries, then the image that passed, labelled with the exact model. Beside each image: the prompt, the verdict, why it passed or failed, and what was fixed. The board stays clean; Figma keeps everything.
- **The chat reply** is a line or two: how many passed, and the specs.

When the rules change, re-review every image on the board and pull any that now fail.

### 7. Place real work

- **Floating slides around a professional:** `node scripts/build_prompt.js place '<same selection>'`.
- **Product screens or slide faces:** the matching prompt in `references/placement-prompts.md`.

The person runs it in a tool that takes attached images, such as ChatGPT: the approved image first, then each real file as its own image, in order. Up to 5 tries with the same prompt is normal. Then run the placement checks against each source file, reading every word and number. After 5 misses, or for a slide dense with numbers, composite by hand in Figma.

### 8. Grow the library

Add each new moment that produced a passing image to `references/moments-inbox.md`, with its brief, and list any new failure as a possible checklist line. The art director decides what goes in; never write into `scripts/ad-moments.js` yourself.

## Hard limits

- Never a real person's face or likeness, including public figures, and never a named real customer, logo or brand other than Beautiful.ai.
- No readable text, numbers, logos or signage in generated scenes. Screens and slide faces stay blank for real work placed later.
- Never put bright Agency Azul or Ready Rose on clothing or props.
- Never generate without saying what it costs.
