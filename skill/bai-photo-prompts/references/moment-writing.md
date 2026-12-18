# Writing a new moment

The library in `scripts/ad-moments.js` is where the builder draws from. The skill doesn't have to stop there. For a Professional, Candid brief, write a fresh moment for the brief, in the library's form, and pass it to the engine. The engine still makes every other choice: casting, wardrobe, light, lens and must-holds. That's what makes the skill endless while every image still looks like one brand.

## When to write one

- **Write one** when the brief describes a situation the library doesn't cover, or when the person asks for something new. Default to writing one for designers and art directors.
- **Use the library** when the brief is generic ("a pro at work") or the person wants the builder's look exactly.
- **Never** for Portrait, Detail, Product or Slides. Those keep the engine's own framing.

## The form

```json
"moment": {
  "fr": "Standing at the glass wall of a small meeting room, laptop closed against her hip, watching the client team file in on the far side of the glass",
  "b": "before",
  "g": "the people arriving, beyond the glass",
  "at": "in a small glass-walled meeting room on the office floor",
  "pair": false
}
```

- **fr, the frame:** one sentence, one frozen instant a camera could catch. Name a work action you can see in that place.
- **b, the beat:** `before` (the held breath, potential), `during` (in the flow, so easy it's second nature) or `after` (the release, quiet pride and hope).
- **g, where the eyes go:** a target **in the frame**, on the side away from the light. Out of frame, models send the eyes to the window. Never the middle distance.
- **at, the place:** where it happens, in plain words. For transit, a lobby, a café or a street, use `pl` instead: `subway`, `bus`, `taxi`, `car`, `train`, `platform`, `gate`, `lounge`, `plane`, `ferry`, `lobby`, `cafe` or `street`. A street becomes the civic center of a named city.
- **pair:** `true` when two people share the moment. The engine casts the colleague as a clearly different person.

Run it like any other selection:

```
node scripts/build_prompt.js build '{"facet":"Professional","style":"Candid","setting":"Office","moment":{...}}'
```

## What makes a good one

These came from reviewing real images. Each one failed when it was ignored.

- **A moment, not a mood.** Something is at stake and the face shows it. A blankly satisfied look into the middle distance is stock and fails, however good the light. "Content, gazing out the window" is a mood; "rereading the client's reply, the breath going out of her, a small smile arriving" is a moment.
- **Pay off the headline.** Name the headline's core feeling, then write it as an action and a posture a camera can see. "Confidence" is mid-answer, upright, one hand open, eyes on the person asking.
- **It's about work.** The action ties to the deck, the meeting, the client or the team. Not a lifestyle moment.
- **One instant, not a sequence.** "Closes the laptop and stands as boarding is called" is two moments. Pick one.
- **The win happens here.** "The regional manager closes the deal" happens somewhere else. Show the moment around it.
- **Hands stay natural and have a job:** on the table, rubbing the back of the neck, open and low mid-point. No counting on fingers, no hand on the chin or face, no straightening someone's collar, no fist pumps or high fives.
- **Nothing in the hands that breaks a must-hold.** No phone in hand, no paper or notebooks, no mug on a train (a to-go cup only in public places).
- **Leave the laptop out unless it's part of the story.** A look between two people, a breath at the door, a walk to the meeting: write "hands free" and the engine drops every laptop line. Image models show off any prop they're given, held up like a sign.
- **When a laptop is carried, it's an afterthought.** Tucked under one arm or held by its edge at their side, partly hidden. Never "against her hip" or held in front.
- **Laptop state matches the frame.** Carried or tucked under an arm means closed. Open means the screen faces away, or is kept blank.
- **Smiles are real.** Subtle and private, or one person's full laugh at something real. Never a posed half-smile at the screen, two people beaming at once or a reaction acted for the camera. In a pair, one laughs and the other holds back.
- **No stock tropes.** No "happy at the laptop," no manager over a shoulder with both grinning at the screen. After a win, the release shows in the body: leaning back, a breath out, a look away from the screen.
- **Presenting is a conversation.** Show the person talking with the room, the board or the client: seated and leaning in, answering a question. Not pointing at a screen or spreading both hands for the camera.

## Growing the library

The art director owns the library. After a batch, add each moment that produced an approved image to `references/moments-inbox.md`, with the brief it came from and the image it made. Never write into `scripts/ad-moments.js` yourself. The art director reviews the inbox and moves approved moments into the library, the way a pull request is merged.
