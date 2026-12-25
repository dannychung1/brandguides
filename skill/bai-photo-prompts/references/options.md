# Options

These are the Image prompt builder's menus. Run `node scripts/build_prompt.js options` for the live list; it is the source of truth if this page and the script ever disagree.

## Which fields each hero uses

| Field | A pro (`Professional`) | Our product (`Product`) | Our slides (`Presentation`) |
|---|---|---|---|
| role, gender, age, race, build | yes | yes | no |
| setting | yes | yes | no |
| style (moment) | yes | no | no |
| shot (framing) | yes | no | no |
| pshot (framing) | no | yes | no |
| layout (scene) | no | no | yes |
| ground (background) | no | brand graphic only | brand graphic only |
| light | yes | yes, except brand graphic | no |
| wear (wardrobe) | yes | yes | no |
| float, panels | yes | no | no |
| copy | yes | yes | yes |

## The menus

**role:** Marketing, Sales, Business development, Consultants & analysts, Team leader, C-suite. Each role brings its own places and details, such as a studio wall for marketing or a boardroom for the C-suite.

**gender:** Male, Female, Other. **age:** 20s, 30s, 40s, 50s. **race:** Black, East Asian, South Asian, Southeast Asian, Latin American, Middle Eastern, White, Indigenous, Mixed heritage. **build:** Slim, Average, Broad, Plus-size.

**setting:**
- Office, Home, Home office, Café, In transit, Coworking, Hotel: everyday places to work.
- Lobby, Elevator, Campus: the moments between, such as walking in, riding up and crossing the campus. Best for "about to present" and "just nailed it."

**style (moment):**
- Candid: caught mid-work, never posed. The default. In an office, home, hotel or coworking space, the engine sometimes makes it a video call on its own.
- Portrait: an editorial portrait in their element; looking into the lens is fine.
- Detail: hands and work close up, no face.

**shot (framing, a pro):** Close-up (face and shoulders), Medium shot (waist up), Two-shot (with a colleague), Wide shot (whole person and room).

**pshot (framing, our product):** Screen close-up (screen and hands), Over the shoulder (their view, from behind), Point of view (through their eyes), Brand graphic space (a clean 3D render, no people).

**layout (scene, our slides):** Meeting room, Stage, Across the table, Brand graphic space.

**ground (brand graphic background):**
- Light: Gallery Grey with a soft floor reflection.
- Dark: Base Blue.
- Sampled: a tint or shade of the slide's own active color. Needs `sampleHex`, `sampleBase` and `sampleTone`; get them from `scripts/sample_color.py`.

**Moments and props (automatic, no menu):** every image is built around a story moment, the win it's about, from 272 moments in `scripts/ad-moments.js`. The engine picks one that fits the setting, the moment style and the person's career stage, which follows age (20s mostly early career, 30s early to mid, 40s mid to senior, 50s senior or executive; C-suite is always executive). It also picks a place: a major city, a second city like Portland ME or Boise, or a regional town that's still modern. Some moments are conversations (listening, reacting, explaining to one person) and some are hands-only details for the Detail style.

Each moment carries its own props; the engine uses 1 of them or none. Drinks are real coffees and teas in fitting cups (flat white, cortado, matcha latte, iced coffee and more), never a logo, bottle or can. Never as props: paper, notebooks, pen on paper, a phone in hand, a clip-on mic; a backpack only in transit; earbuds stay small and secondary.

To steer the moment, choose the setting, style and age that fit the brief, and rebuild until the moment fits. If none does, change only the Moment line and say so.

**light:**
- Mixed: window light plus practical lamps. The safe default.
- Sun: warm, direct sun on the face.
- Soft: overcast or bounced window light from one side, a gentle fall-off across the face, never flat.
- Backlit: rim light from behind, face still lit.
- Low-key: a dim, quiet room 2 to 3 stops down, 1 warm key light on the face. Cinematic and serious. Good with Lobby and Elevator.

**wear (wardrobe):** Brand color (1 deep, muted brand accent under 10% of the frame) or Neutral (quiet neutrals only, no brand color).

**float:** No, or Slides (open space left around the professional for real slides, placed in step 2). **panels:** 1 to 6.

**copy:** None, or Yes. For photographs, Yes makes one side copy-ready for white type: soft, mid-to-dark, low in contrast and neutral, with no window or lamp behind it. Only that side darkens; the light on the person still follows the time of day and the light choice. Brand graphics keep plain empty space on their own background.

## Mapping a brief

| The brief says | Choose |
|---|---|
| "about to present," "walking into the meeting" | setting Lobby or Elevator, light Low-key or Mixed |
| "nailed it," "after the meeting" | style Portrait or Candid |
| "working on the deck," "in flow" | style Candid, shot Medium shot |
| "with their manager," "with a teammate" | shot Two-shot |
| "on a call," "remote" | style Candid in Office, Home office, Hotel or Coworking, then rebuild until the engine makes it a call, or edit the Subject line and say so |
| "show the product," "the editor" | facet Product, pshot Over the shoulder or Screen close-up |
| "hero graphic," "clean," "no people" | facet Product or Presentation, the Brand graphic space option |
| "match our slide," "use our colors" | ground Sampled, from `sample_color.py` |
| "headline goes on it," "ad," "banner" | copy Yes |
| "presenting," "on stage" | setting Office or Hotel; the engine favors presenting rooms for presenting moments |
| "serious," "cinematic," "evening" | light Low-key |
| "no brand color," "understated" | wear Neutral |
