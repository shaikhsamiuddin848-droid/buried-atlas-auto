# Buried Atlas Auto: plan

Semi-automatic production for **Buried Atlas** (@BuriedAtlasDocs, `channels/buried-atlas`). You pick a topic on the dashboard and
approve twice (script, draft); everything else runs in the cloud or is done by Claude. Copied 2026-12-11 from Deep Time Auto
(same quality bar as Deep Time video #1): 25–35 min, ai33 Bill (speed 0.95), real material ≥ ⅓, AI renders only for what no camera could
film, never an AI real person, every fact sourced, description < 5,000 characters with the full credits as pinned comments.

Kept fully separate from Deep Time Auto and Strange Earth Auto: own folder, own GitHub repo, own Worker (`buried-atlas-studio`), own env names
(`BA_*`), own release tags (`ba-<slug>`). Nothing in `projects/deep-time-auto/` or `projects/strange-earth-auto/` is used or changed.

## The pipeline (one video)

| # | Stage | Who | Output |
|---|---|---|---|
| 1 | Research | cloud | Wikipedia articles + the open papers / agencies / museum pages they cite (must be on-topic) → `research/*.txt|md`, `sources.json` |
| 2 | Script draft | cloud, free LLM (optional) | `research/draft.md` (never voiced as is). Skipped without a free-LLM key |
| 3 | **Script + fact check** | **Claude** | 16–22 scenes, 3,600–4,600 words, chapters, photo searches, 35–60 AI render prompts, sources, `factcheck.md`. `packet.mjs` rejects answers that break the rules (length, banned words, hype titles, AI prompts naming a real person or showing faces) |
| 4 | **Approve script** | **you** | dashboard. Request changes → back to gate 1 with your note |
| 5 | Voice | cloud | ai33 Bill (speed 0.95) → `vo/sNN.mp3/.srt`, `vo/plan.json` · ~1.25 credits/char ≈ 30k credits for 4,000 words |
| 6 | Real photos | cloud | Wikimedia Commons per scene, CC/PD only, curl, 1280 px, throttle-aware (≤ 80 min, resumable) → `footage/cNNN-*.jpg`, `credits.json`, `index.json` |
| 7 | AI renders | cloud (Kaggle, free) | FLUX stills → `footage/ai/*.png` as aNN + numbered contact sheets of everything. Skipped without Kaggle secrets |
| 8 | **Scene plan** | **Claude** | `edit.json`: picture per sentence, numbers, find cards, dig grids, scan sweeps, datelines, timelines, quotes, music, 3 thumbs. Rejected if real < 33% |
| 9 | Draft render | cloud | scenes (Buried Atlas kit `ba.js`), draft mix, frame sheets, 720p preview on the dashboard |
| 10 | **Approve draft** | **you** | dashboard. Request changes → back to gate 2 |
| 11 | Final render | cloud | one GitHub job per scene (render.yml), CRF 17 |
| 12 | Mix | cloud | -14 LUFS, captions, music −20 dB under Bill, no watermark |
| 13 | Description + thumbnails | cloud | `<slug>.description.txt` (< 5,000), `<slug>.credits-comment-N.txt`, `<slug>.thumb-1..3.jpg` |

Your work per video: pick a topic, 2 approvals (+ the two Claude gates in free claude.ai if no Claude Code), upload + "Mark as uploaded".

## Files
```
projects/buried-atlas-auto/
  studio.mjs        runner (next / run / approve / status) + local dashboard (serve, port 8791)
  packet.mjs        the two Claude gates: build the prompt, check + apply the answer
  build-scenes.mjs  edit.json → graphics/compositions/<slug>/scene-NN.html (Buried Atlas look, kit ba.js)
  cloud.mjs         GitHub: job (one video in Actions), render/wait/preview, pull, engine, sync
  stages/           research, script, voice, photos, renders, plan (rough fallback), draft, delivery, mix, music-bed, finish
  queue.json        the topic queue (from channels/buried-atlas/topics.md, 35 topics, checked against Deep Time + Strange Earth)
  dashboard/        the page (same page locally and online)
  worker/           Cloudflare Worker buried-atlas-studio (password, reads state/, writes state/inbox.json, starts pipeline.yml)
  .github/workflows pipeline.yml (whole video, PC off) · render.yml (final render, matrix per scene)
  engine/           copy of what the cloud needs (scripts, kits, profile, rules, music) — refresh: node cloud.mjs engine
  state/            small files the dashboard reads (queue, per-video auto.json, script, packets, thumbs, description)
```
Project files of a cloud video live in the release `ba-<slug>/project.tgz` (not on the PC). `node cloud.mjs pull <slug>` restores them.

## Setup (done once, needs the user's OK; see the session that built it)
1. GitHub repo `buried-atlas-auto` (public = unlimited free Actions minutes; only code, state and free-licence photos in it).
2. Fine-grained token for ONLY that repo (Contents, Actions, Workflows: read/write) → `projects/buried-atlas-auto/.env` as `BA_GH_TOKEN`.
3. `cloud/config.json` "repo" + `worker/wrangler.toml` REPO = `<owner>/buried-atlas-auto`; `git init` here, push.
4. Worker: `wrangler deploy` in `worker/`, secrets `GH_TOKEN` (the same token) and `DASH_PASSWORD` (also in `.env`).
5. Repo secrets the user adds (Settings → Secrets and variables → Actions): `AI33_API_KEY` (voice; needed from stage 5), Until it exists, the PC does the voice: `node cloud.mjs pc-voice <slug>` (or `sync`) uses the root .env key, uploads, and restarts the cloud run; the PC must be on for that step.
   optional `KAGGLE_USERNAME` + `KAGGLE_KEY` (AI renders), optional `GEMINI_API_KEY` / `GROQ_API_KEY` (free draft).

## Commands
```
node projects/buried-atlas-auto/studio.mjs serve                 # local dashboard http://localhost:8791
node projects/buried-atlas-auto/studio.mjs status [slug]
node projects/buried-atlas-auto/packet.mjs build|apply <slug> factcheck|plan [answer.txt]
node projects/buried-atlas-auto/build-scenes.mjs <slug>
node projects/buried-atlas-auto/cloud.mjs pull <slug> | runs | engine
```

## Limits (v1)
- No real video clips yet; photos + renders + graphics only. Claude can add clips by hand.
- In the automatic kit: TRENCH chapter cards, find cards, dig grid, scan sweep, dateline, timeline, numbers, quotes, title, end card. No animated maps yet (Claude can add by hand).
- AI renders need Kaggle secrets; without them the plan gate has only real photos (still fine for most topics, real ≥ ⅓ is easy).
- Free claude.ai: the gate-1 packet is large (~150k characters of sources); if it is too long for the free plan, Claude Code does it.

## Online (set up 2026-12-12)
- Dashboard: https://buried-atlas-studio.shaikhsebt.workers.dev (password = DASH_PASSWORD in `projects/buried-atlas-auto/.env`)
- Repo: public https://github.com/shaikhsamiuddin848-droid/buried-atlas-auto · token "buried-atlas-studio" (only this repo; Actions/Contents/Workflows read-write; expires 2027-12-10) in `.env` as BA_GH_TOKEN and as the Worker secret GH_TOKEN.
- Still for the user: repo secret `AI33_API_KEY` (Settings → Secrets and variables → Actions); until then `node projects/buried-atlas-auto/cloud.mjs pc-voice <slug>`. Optional KAGGLE_USERNAME + KAGGLE_KEY (AI renders), GEMINI_API_KEY / GROQ_API_KEY (free draft).
- Local dashboard: `node projects/buried-atlas-auto/studio.mjs serve` → http://localhost:8791
