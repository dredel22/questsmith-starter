# QuestSmith (Beginner-Friendly Starter)

This is a tiny, working starter for your Devvit app. It posts a "Quest Thread" and lets users submit a title + image URL via a simple modal, storing entries in KV and echoing a confirmation comment. It's intentionally small so you can learn by doing.

## Prereqs
- Node 18+ and npm
- Devvit CLI installed and logged in:
  ```bash
  npm i -g @devvit/devvit
  devvit login
  ```
- A test subreddit where you are a moderator (e.g., `r/yourSub_staging`)

## Setup
```bash
cd questsmith-starter
npm install
```

## Run locally (sandbox)
```bash
npm run build
npm run dev
```
- Choose your test subreddit when prompted.
- Use the subreddit menu: **QuestSmith: Post Quest Thread**.
- Open the created post and click **Submit Entry** to try it.

## Deploy (later, once comfortable)
```bash
npm run deploy
```
Then enable it in your subreddit's **Developer Apps** panel and request the listed permissions.

## What this starter includes
- Minimal `src/index.ts` with:
  - A **subreddit menu** action to post a Quest Thread
  - A **post action** to submit an entry (title + image URL)
  - KV storage for the active quest and submissions
- `devvit.yaml` with a safe, minimal permission set (expand later)
- `tsconfig.json` with strict mode
- Basic test scaffold with Vitest

## Next steps to learn (in this order)
1. **Change the quest post title/text** inside `src/index.ts` and re-run `dev`.
2. **Add validation**: ensure `imageUrl` looks like an image (ends with .jpg/.png).
3. **Add a per-user rate limit** (1 submission per 24h) using KV timestamps.
4. **Add an approve/deny path**: store pending entries unless `autoApprove` is on.
5. **Add a simple gallery**: a comment that lists approved entries with links.
6. **Add a weekly scheduler**: store day/hour in KV and auto-post next week's thread.

When Codex gives you bigger blocks, paste them into **new helper files** inside `src/features/` and call them from the small entry points in `src/index.ts`. Grow gradually.

---

**Cheat sheet: Devvit object names you'll see often**
- `Devvit.addMenuItem` → adds actions to subreddit menus
- `Devvit.addAction` → adds actions to posts/comments/etc.
- `context.reddit.submitPost` / `submitComment` → creates posts/comments
- `Devvit.kv` → key-value storage (per subreddit)
- `context.ui.showForm` → collect user input in a modal
- `context.ui.showToast` → small success/error pop-ups
