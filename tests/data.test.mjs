import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  artists,
  artworks,
  facebookPosts,
  mindanaoArtEditions,
  programs,
  stories
} from '../src/data.js';
import {
  getApprovedFacebookPosts,
  getPendingFacebookPosts,
  approvePost,
  shouldShowAdmin
} from '../src/app.js';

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
    'contact'
  ].forEach((id) => assert.match(html, new RegExp(`id="${id}"`)));
});

test('admin panel is hidden from the public shell', () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');

  assert.match(html, /id="admin"[^>]*hidden/);
  assert.doesNotMatch(html, /href="#admin"/);
});

test('hero keeps a bold landing scale while preserving CTA visibility', () => {
  const css = readFileSync(new URL('../src/styles.css', import.meta.url), 'utf8');

  assert.match(css, /grid-template-columns: minmax\(0, 0\.95fr\) minmax\(580px, 1\.25fr\)/);
  assert.match(css, /min-height: calc\(100vh - 110px\)/);
  assert.match(css, /font-size: clamp\(4\.8rem, 8\.6vw, 8\.4rem\)/);
  assert.match(css, /min-height: clamp\(560px, calc\(100vh - 170px\), 820px\)/);
  assert.match(css, /min-height: 64px/);
  assert.match(css, /padding-top: clamp\(18px, 3vw, 34px\)/);
});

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

test('admin mode requires an explicit admin flag', () => {
  assert.equal(shouldShowAdmin('', null), false);
  assert.equal(shouldShowAdmin('?admin=1', null), true);
  assert.equal(shouldShowAdmin('', 'true'), true);
});
