# AI feedback for written tasks

When a student sends a written reply, the site first runs its normal checks (word count, banned words).
If those pass, it asks this Worker, and the manager's reply comes from Claude.
If the Worker is off, slow (12 s), over its daily limit or broken, the site gives its normal reply. Nothing breaks.

## Set up (about 10 minutes)

1. Get an Anthropic API key at https://console.anthropic.com (it costs money per use).
2. In this folder: `npm install`, then `npx wrangler login`.
3. `npx wrangler kv namespace create USAGE` and paste the id into `wrangler.toml`.
4. `npx wrangler secret put ANTHROPIC_API_KEY` and paste the key.
5. In `wrangler.toml`, add your site's address to `ALLOWED_ORIGINS`.
6. `npx wrangler deploy`, then put the Worker's address in `AI_URL` in `index.html`.

## Settings

- `AI_TASKS` in `index.html`: which written tasks use AI (`career:dayIndex`). On for all 17 written tasks except doctor and nurse, which stay off until a medical professional reviews them.
- `DAILY_LIMIT`: most AI replies per day for the whole site. After that, normal replies.
- `MODEL`: `claude-opus-5-5` is the smartest; `claude-haiku-5-5` is about 40x cheaper.
