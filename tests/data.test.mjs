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
    'contact',
    'admin'
  ].forEach((id) => assert.match(html, new RegExp(`id="${id}"`)));
});
