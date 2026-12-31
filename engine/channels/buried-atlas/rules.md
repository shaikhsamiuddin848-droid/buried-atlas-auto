# Buried Atlas: channel rules

**LENGTH (user, 2026-12-31, stronger than every other length in this file): each video is UNDER 12 minutes; aim for 9–11 minutes.** One strong story, no filler; a fresh question or reveal every 1–2 minutes.

Faceless archaeology-discovery channel, set up 2026-12-11 (second "like Deep Time" channel; same format and the same
semi-automatic pipeline in `projects/buried-atlas-auto/`). Read `profile.json` first.

## Lane (keep it separate)
- **Buried Atlas = the human past found by archaeology**, from the first towns (~10,000 BCE) to ~1700 CE: lost cities,
  sealed tombs, shipwrecks, hoards, decoded scripts, vanished civilisations, and above all **how they were found** (the dig,
  the LiDAR flight, the muon or CT scan, the diver, the satellite, the codebreaker).
- Not here: Earth's deep past, fossils, human evolution and early humans (Deep Time); strange places as they are today
  (Strange Earth, which already did Göbekli Tepe, Derinkuyu, the Paris catacombs, Nazca); geopolitics and megaprojects
  (Decoded Planet, Mega Machines); survival stories (Last Light, Dernier Souffle); animals and nature (the other discovery
  channel). If a topic sits on two lists, make it on one channel only (check the other `topics.md` first).
- No "ancient aliens", lost super-race, Atlantis-as-fact or "mainstream archaeology is hiding it" angles. Fringe claims may be
  mentioned only to show what the evidence actually says.

## Format (fixed)
- **Voiceover only.** No AI avatar, presenter, talking head or split-screen host.
- **25–35 min**, script **3,000–5,000 words** (aim ~4,000). Never pad: if the story runs out, add a second find or a
  second excavation season, not filler.
- 1920×1080, warm wise American narrator (ai33 **Bill**, see profile), steady premium pace, a cut every **5–7 s**.
- One video a week at most; quality over quantity.

## Script structure
1. **Cold open (0:00–0:30)**: the moment of discovery or the object in the hand + one "impossible" true fact + the question.
   No "Welcome to Buried Atlas", no channel intro, no "in this video".
2. **The world as it was**: the place alive (second person allowed: "If you walked through this gate in 1400 BCE…"),
   built only from what the excavations show.
3. **How it was found**: the discovery story in order (first clue → the people → the dig / scan / dive / decipherment →
   the publication). Real archaeologists and historical people are named and quoted only from their reports, letters,
   interviews or inscriptions; they are never AI-drawn.
4. **What it changed** ("we were wrong about…"): the old idea vs the new evidence; where archaeologists still argue, both sides.
5. **What is still unknown / today's stake**: looting, climate threat, a new season, a new scan, an unread text. End on a
   quiet, memorable line, then a one-line subscribe ask at most.
- 5–8 chapters, each with a TRENCH chapter card. Every 2–3 min a fresh question or reveal.
- **Every claim true and sourced** (excavation report, paper, museum, university). Dates checked twice and given with
  "around / about" where they are ranges. "Archaeologists think / the evidence suggests" where it isn't settled.
  No made-up quotes, no invented inscriptions or translations.
- Respect for the dead: human remains are shown only as museums/excavators published them, never sensationally; no
  close-ups of mummified faces as thumbnails.
- AI text via OmniRoute (`npm run llm`) is a draft only; Claude checks every fact and line against these rules.

## Titles
- Honest curiosity, short (≤ ~60 chars). Formats:
  - "The Lost City Lasers Found Under the Jungle"
  - "What They Found Inside the Sealed Tomb"
  - "We Finally Read the Script No One Could Read"
  - "The Shipwreck That Rewrote Bronze Age History"
  - "Why the Indus Cities Were Abandoned"
- **Never**: SHOCKING, BREAKING, UNREAL, "archaeologists are terrified", "they don't want you to know", aliens, all caps,
  emoji, fake urgency, claims the video doesn't prove.

## Thumbnails
- One big cinematic visual: the find (a real striking object/site photo) or a photoreal reconstruction of the site; warm
  umber edges.
- **2–4 words** in **DM Serif Display** (papyrus white, one word in lapis blue); optional tiny Red Hat Mono tag ("3,000 YEARS
  UNDERWATER").
- No arrows, red circles, news bars, logos, shocked faces, real people (no AI faces, no mummy faces). Premium and quiet.
- Make 3 options per video; the user picks (YouTube Test & Compare).

## Visuals
- **At least a third real material**: site and excavation photos, artifacts, museum objects, LiDAR/scan images, period maps,
  site plans (`npm run archive`, museum CC0 open access; credits in `projects/buried-atlas/<video>/footage/credits.json`).
- **AI renders** (`npm run kaggle`) for what no camera saw: the city alive, the ship before it sank, the tomb sealed, objects
  whole, cut-aways. Photoreal, documentary framing, built from the reports. Tag **AI RECONSTRUCTION** small in a corner.
- **Never AI-generate a real person** (pharaohs, kings, archaeologists, anyone named). Anonymous townspeople only small,
  from behind or as silhouettes, never presented as a specific individual. Real people come from statues, portraits,
  coins, reliefs and archive photos.
- Stock (`npm run footage`) only when it honestly matches what is said (generic desert, jungle, sea); never stock of a
  different site posing as the real one.
- No fake news bars, LIVE tags, broadcaster or museum logos over footage.
- Vary shot types: site photo, artifact close-up, render, map/plan, dig grid, scan sweep, dateline, find card, big number.

## Look (must stay distinct, see `channels/STYLES.md`)
- Colours: umber, trench brown, papyrus white, dust; **lapis blue** accent; terracotta only for destruction/danger moments.
- Fonts: DM Serif Display (titles, chapter names), Source Sans 3 (text), Red Hat Mono (dates, numbers, catalogue data).
- Signature graphics (kit `graphics/assets/buried-atlas/ba.js`): **find card**, **dig grid**, **scan sweep**, **dateline**
  (BCE | CE ruler), **TRENCH** chapter cards, lapis count-ups.
- Never reuse another channel's cards: no Deep Time era strip / LAYER cards / Cinzel, no DOC cards, no Strange Earth pin
  tags/parchment, no Last Light CHAPTER cards, no Impact Desk paper.

## Audio
- Voice: ai33 Bill (`elevenlabs_pqHfZKP75CvOlQylNhV4`), speed 0.95. Check credits before voicing a 4,000-word script.
- Music: own set in `music/buried-atlas/` (ancient ambience / low mystery / slow wonder), −20 dB under voice, switch per
  chapter with 4 s crossfades. Licensed only (Kevin MacLeod CC BY with credit, or Epidemic Sound when it works).
- Light SFX only (wind, sand, water, a trowel on stone) under renders; no whooshes on every cut.
- Final loudness −14 LUFS; captions `.srt` delivered with the video.

## Publishing
- Description < 5,000 characters: 2-line hook (no clickbait), chapters, sources (excavation reports/papers with year,
  museums, universities), AI disclosure + footer from profile.json; full photo credits as pinned comments if they don't fit.
- Tick YouTube's "altered or synthetic content" box when AI renders are realistic.
