import test from 'node:test';
import assert from 'node:assert/strict';
import {resolveCommand, completions} from '../src/lib/terminal.js';
import {portfolio} from '../src/data/portfolio.js';
import {cases} from './cli-round5-cases.mjs';
const morning = new Date(2026, 11, 22, 9, 30);
for (const [input,type,target,correction] of cases) test(`CLI: ${input}`,()=>{
  const result = resolveCommand(input,morning);
  assert.equal(result.type,type);
  if(target) assert.equal(result.social?.command || result.project?.slug || result.certificate?.slug || result.path || result.items?.map(i=>i.slug).join(','),target);
  if(correction) assert.equal(result.correction,correction);
  if(type==='unknown') assert.equal(result.chips.length,4);
  if(type==='suggestions') { assert.ok(result.chips.length>=2); assert.equal(result.correction,undefined); }
});
test('greeting uses local time of day; all social aliases resolve without warnings',()=>{
  assert.match(resolveCommand('hello',morning).text,/Good morning/);
  assert.match(resolveCommand('hello',new Date(2026,11,22,14)).text,/Good afternoon/);
  assert.match(resolveCommand('hello',new Date(2026,11,22,20)).text,/Good evening/);
  assert.ok(resolveCommand('hello',morning).chips.length>=2);
  assert.match(resolveCommand('date',morning).text,/2026/);
});
test('all item names and page names support fuzzy matching and stable numbering',()=>{
  assert.equal(resolveCommand('cert oracle devps').certificate.slug,'oracle-devops');
  assert.equal(resolveCommand('goto skilsl').path,'/skills');
  assert.equal(resolveCommand('open customer analytcs').project.slug,'customer-analytics');
  portfolio.certificates.forEach((item,i)=>assert.equal(resolveCommand(`cert ${i+1}`).certificate,item));
  assert.deepEqual(completions('goto pro'),['goto projects']);
  assert.deepEqual(completions('neo'),['neofetch']);
});
