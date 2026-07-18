# Lawig Diwa Website V1 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a polished static v1 website for Lawig Diwa that presents Mindanao Art as the flagship, includes artist discovery, artwork cards, program/story sections, and a simulated Facebook approval workflow.

**Architecture:** Use a dependency-free static site with structured JSON-like data in `src/data.js`, rendering helpers in `src/app.js`, and responsive visual styling in `src/styles.css`. This keeps v1 deployable anywhere while preserving clear data boundaries for future CMS/Facebook API integration.

**Tech Stack:** HTML, CSS, vanilla JavaScript, Node built-in test runner for data/renderer smoke tests, no build step.

---

## File Structure

- Create `index.html`: application shell, navigation, section anchors, modal root, script/style imports.
- Create `src/data.js`: canonical v1 data for Facebook posts, artists, artworks, stories, programs, and Mindanao Art editions.
- Create `src/app.js`: rendering functions, filters, lightbox behavior, admin approval queue simulation.
- Create `src/styles.css`: responsive visual system and component styles.
- Create `src/assets/hero-lawig-diwa.svg`: original generated vector-style event artwork used as the main visual asset.
- Create `tests/data.test.mjs`: smoke tests for data shape and approval behavior.
- Create `package.json`: local scripts for tests and static serving.
- Modify `README.md`: project overview and run/test instructions.

## Task 1: Project Skeleton and Data Contract

**Files:**
- Create: `package.json`
- Create: `README.md`
- Create: `src/data.js`
- Test: `tests/data.test.mjs`

- [ ] **Step 1: Write the failing data smoke test**

Create `tests/data.test.mjs`:

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  artists,
  artworks,
  facebookPosts,
  mindanaoArtEditions,
  programs,
  stories
} from '../src/data.js';

test('homepage data collections are populated', () => {
  assert.ok(facebookPosts.length >= 4);
  assert.ok(artists.length >= 4);
  assert.ok(artworks.length >= 6);
  assert.ok(mindanaoArtEditions.length >= 3);
  assert.ok(programs.length >= 3);
  assert.ok(stories.length >= 3);
});

test('only approved facebook posts are public by default', () => {
  const approved = facebookPosts.filter((post) => post.status === 'approved');
  const pending = facebookPosts.filter((post) => post.status === 'pending');

  assert.ok(approved.length >= 3);
  assert.ok(pending.length >= 1);
  assert.equal(approved.every((post) => post.facebookUrl.startsWith('https://')), true);
});

test('artwork cards keep ecommerce out of v1', () => {
  assert.equal(artworks.every((artwork) => !('price' in artwork)), true);
  assert.equal(artworks.every((artwork) => artwork.inquiryTarget === 'contact'), true);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/data.test.mjs`  
Expected: FAIL because `src/data.js` does not exist.

- [ ] **Step 3: Add project metadata and structured data**

Create `package.json`:

```json
{
  "name": "lawig-diwa-website",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "scripts": {
    "test": "node --test tests/*.test.mjs",
    "dev": "python3 -m http.server 4173"
  }
}
```

Create `src/data.js` with exported arrays for:

- `facebookPosts`: include approved and pending examples with `id`, `title`, `text`, `category`, `status`, `publishedAt`, `facebookUrl`, `image`, and relationships.
- `artists`: include lightweight profiles for Kublai Millan, Jeff Bangot, Victor Dumaguing, Waway Saway, and representative emerging artists.
- `artworks`: include artwork cards only, with no price fields.
- `mindanaoArtEditions`: include 2019, 2022, 2024, 2025, and 2026.
- `programs`: include Lunang, Daro, Shared Service Facility / MindaNEXT, and community workshops.
- `stories`: include curated sample stories derived from approved activity.

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test`  
Expected: PASS with all tests passing.

- [ ] **Step 5: Commit**

Run:

```bash
git add package.json README.md src/data.js tests/data.test.mjs
git commit -m "Add website data contract"
```

## Task 2: Static HTML Shell

**Files:**
- Create: `index.html`
- Modify: `tests/data.test.mjs`

- [ ] **Step 1: Add shell smoke test**

Extend `tests/data.test.mjs`:

```js
import { readFileSync } from 'node:fs';

test('index shell exposes required public sections', () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');

  [
    'hero',
    'facebook',
    'mindanao-art',
    'artists',
    'stories',
    'programs',
    'gallery',
    'about',
    'contact',
    'admin'
  ].forEach((id) => assert.match(html, new RegExp(`id="${id}"`)));
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test`  
Expected: FAIL because `index.html` does not exist.

- [ ] **Step 3: Create `index.html`**

Create semantic sections for the homepage, recent Facebook, Mindanao Art, Artists, Stories, Programs, Gallery, About, Contact, and Admin demo. Import `src/styles.css`, `src/data.js`, and `src/app.js`.

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test`  
Expected: PASS.

- [ ] **Step 5: Commit**

Run:

```bash
git add index.html tests/data.test.mjs
git commit -m "Add website shell"
```

## Task 3: Rendering and Interaction

**Files:**
- Create: `src/app.js`
- Modify: `tests/data.test.mjs`

- [ ] **Step 1: Add renderer smoke test**

Extend `tests/data.test.mjs`:

```js
import {
  getApprovedFacebookPosts,
  getPendingFacebookPosts,
  approvePost
} from '../src/app.js';

test('approval helpers separate public and pending posts', () => {
  assert.equal(getApprovedFacebookPosts().every((post) => post.status === 'approved'), true);
  assert.equal(getPendingFacebookPosts().every((post) => post.status === 'pending'), true);
});

test('approvePost returns an approved copy without mutating source data', () => {
  const pending = getPendingFacebookPosts()[0];
  const approved = approvePost(pending.id, 'stories');

  assert.equal(approved.status, 'approved');
  assert.equal(approved.category, 'stories');
  assert.equal(getPendingFacebookPosts()[0].status, 'pending');
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test`  
Expected: FAIL because `src/app.js` does not exist.

- [ ] **Step 3: Implement `src/app.js`**

Implement pure helpers:

- `getApprovedFacebookPosts()`
- `getPendingFacebookPosts()`
- `approvePost(id, category)`

Implement DOM renderers for:

- approved Facebook feed;
- Mindanao Art edition cards;
- artist directory cards;
- story cards;
- program cards;
- artwork gallery cards;
- admin pending post queue;
- artwork lightbox;
- artist/medium/category filters.

Guard DOM rendering with `if (typeof document !== 'undefined')` so tests can import helpers in Node.

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test`  
Expected: PASS.

- [ ] **Step 5: Commit**

Run:

```bash
git add src/app.js tests/data.test.mjs
git commit -m "Render website content"
```

## Task 4: Visual System and Assets

**Files:**
- Create: `src/styles.css`
- Create: `src/assets/hero-lawig-diwa.svg`

- [ ] **Step 1: Add responsive, event-forward styling**

Create `src/styles.css` with:

- bold event-style hero;
- image-forward cards;
- responsive section bands;
- accessible focus states;
- mobile navigation wrapping;
- artwork grid and lightbox;
- admin queue layout.

Use a varied palette with charcoal, white, electric blue, red, yellow, green, and restrained warm neutrals. Avoid beige-dominant, purple-dominant, or faux-ethnic decoration.

- [ ] **Step 2: Add original hero asset**

Create `src/assets/hero-lawig-diwa.svg` as an original abstract event artwork showing public art energy, installation forms, stage/fair movement, and large colorful forms without decorative tribal motifs.

- [ ] **Step 3: Run visual smoke check**

Run: `npm test`  
Expected: PASS.

- [ ] **Step 4: Commit**

Run:

```bash
git add src/styles.css src/assets/hero-lawig-diwa.svg
git commit -m "Add event-forward visual system"
```

## Task 5: Local Verification and Documentation

**Files:**
- Modify: `README.md`

- [ ] **Step 1: Update README**

Document:

- purpose of the site;
- how to run locally;
- how to run tests;
- current Facebook sync limitation;
- future integration notes.

- [ ] **Step 2: Run full tests**

Run: `npm test`  
Expected: PASS.

- [ ] **Step 3: Start local server**

Run: `npm run dev`  
Expected: server available at `http://localhost:4173`.

- [ ] **Step 4: Verify homepage loads**

Run: `curl -I http://localhost:4173`  
Expected: HTTP 200.

- [ ] **Step 5: Commit**

Run:

```bash
git add README.md
git commit -m "Document website prototype"
```

## Scope Notes

This plan intentionally builds a static but structured v1. It demonstrates the desired content model, visual direction, public sections, and admin approval behavior. It does not attempt real Facebook API syncing because that requires Meta app setup, Page access, long-lived tokens, permission review, and a backend/storage layer.

## Self-Review

- Spec coverage: covers public-first homepage, Facebook approval queue, Mindanao Art section/year archive, Artists tab, Stories, Programs, Gallery with artwork cards, About, Contact, admin workflow, no ecommerce, and future Facebook API notes.
- Placeholder scan: no TODO/TBD placeholders.
- Scope check: focused on a single working static v1; full CMS/Facebook API integration remains a later subsystem.
