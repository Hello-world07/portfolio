import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { portfolio } from '../src/data/portfolio.js';
import { resolveCommand } from '../src/lib/terminal.js';

test('Round 6 projects have stable order and CLI partial / typo resolution', () => {
  assert.deepEqual(portfolio.projects.map(project => project.slug), ['fynara', 'aranyam', 'expense-tracker', 'customer-analytics', 'portfolio']);
  for (const [command, slug] of [['open fynara', 'fynara'], ['open fyn', 'fynara'], ['open fynra', 'fynara'], ['open aranyam', 'aranyam'], ['open arany', 'aranyam'], ['open aranyma', 'aranyam']]) {
    const result = resolveCommand(command);
    assert.equal(result.type, 'open', command);
    assert.equal(result.project.slug, slug, command);
    assert.ok(result.project.description);
    assert.ok(result.project.features.length >= 6);
    assert.ok(result.project.status);
  }
  assert.equal(resolveCommand('projects').type, 'projects');
});

test('unconfirmed outcome and proposal technology remain distinct from published website facts', () => {
  const project = portfolio.projects.find(project => project.slug === 'aranyam');
  assert.equal(project.unconfirmedOutcome.confirmed, false);
  assert.deepEqual(project.tags, []);
  assert.deepEqual(project.proposal.tags, ['React Native', 'Node.js', 'Supabase', 'Firebase Auth', 'Razorpay']);
  assert.equal(project.type, 'Independent redesign');
  assert.equal(project.proposal.status, 'Proposal submitted, not taken forward (budget)');
  assert.equal(project.links[0].url, 'https://project1-aranyam.vercel.app');
  assert.ok(portfolio.projectTodos.aranyam.some(todo => todo.startsWith('TODO-CONFIRM')));
});

test('published screenshot sources exist, have alt text and exclude the lock screen', () => {
  assert.equal(portfolio.projects.find(project => project.slug === 'fynara').gallery.length, 7);
  assert.equal(portfolio.projects.find(project => project.slug === 'aranyam').gallery.length, 5);
  assert.equal(portfolio.projects.find(project => project.slug === 'portfolio').gallery.length, 8);
  for (const project of portfolio.projects) for (const image of project.gallery) {
    assert.ok(image.alt || image.label);
    assert.doesNotMatch(image.src, /lock/i);
    if (image.src.startsWith('file:')) {
      if (project.frame === 'phone') assert.ok(image.height <= 900);
      else assert.ok(image.width <= 1600);
      const bytes = readFileSync(new URL(image.src));
      assert.equal(bytes.subarray(0, 4).toString(), 'RIFF');
      assert.equal(bytes.subarray(8, 12).toString(), 'WEBP');
    } else assert.ok(readFileSync(`public${image.src}`).length);
  }
});


test('shareable case-study URLs resolve the original content in CLI and retain SPA fallback', () => {
  const expected = [
    ['fynara', '/projects/fynara'],
    ['aranyam', '/projects/aranyam'],
    ['expense-tracker', '/projects/daily-expense-tracker'],
    ['customer-analytics', '/projects/customer-segmentation'],
    ['portfolio', '/projects/portfolio-website'],
  ];
  assert.deepEqual(portfolio.projects.map(project => [project.slug, project.url]), expected);
  for (const [id, url] of expected) {
    assert.equal(resolveCommand(`open ${id}`).project.url, url);
    assert.equal(resolveCommand(`open ${url.split('/').at(-1)}`).project.slug, id);
  }
  const config = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'));
  assert.deepEqual(config.rewrites.at(-1), { source: '/(.*)', destination: '/index.html' });
  for (const path of ['/sitemap.xml', '/robots.txt']) {
    const first = config.rewrites.find(rule => rule.source === path || rule.source === '/(.*)');
    assert.equal(first.destination, path);
  }
});
