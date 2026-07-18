# Lawig Diwa Website

Static v1 prototype for Lawig Diwa, designed around an event-forward public website, Mindanao Art as the flagship program, lightweight artist discovery, artwork cards, and a simulated Facebook approval queue.

The current build is dependency-free: HTML, CSS, vanilla JavaScript, and local structured data. It is ready to run from any static server.

## Access After Closing the Terminal

The active development checkout is a Git worktree:

```bash
cd /Users/corally/Documents/codex/lawigdiwa/.worktrees/website-v1
git status -sb
```

Start the local server:

```bash
npm run dev
```

Open:

```text
http://localhost:4173
```

If port `4173` is already busy, run a different static server port:

```bash
python3 -m http.server 4174
```

Then open `http://localhost:4174`.

## Test

```bash
npm test
```

## Project Shape

- `index.html`: public site shell and section anchors.
- `src/data.js`: sample content model for posts, artists, artworks, editions, programs, and stories.
- `src/app.js`: rendering, filtering, artwork lightbox, and admin approval demo.
- `src/styles.css`: event-forward visual system.
- `src/assets/hero-lawig-diwa.svg`: original placeholder artwork for the prototype.
- `tests/data.test.mjs`: smoke tests for content and approval behavior.

## Current Facebook Sync Limitation

Real automatic Facebook syncing is not implemented yet. This prototype models the intended workflow:

1. Facebook posts are represented in `src/data.js`.
2. Approved posts appear publicly in "Recent from Facebook."
3. Pending posts appear in the admin approval queue.
4. Staff actions are simulated in the browser.

Production syncing will require:

- Meta app setup.
- Facebook Page admin access.
- Page access tokens.
- API permissions and possible app review.
- Backend storage so approved posts persist after review.

## Current Non-Goals

- No ecommerce.
- No cart or checkout.
- No full artwork detail pages.
- No public user accounts.
- No unapproved Facebook posts on the public site.
