import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('complete home composition retains its responsive scope and CMS safeguards',()=>{
 const css=read('src/app/globals.css'),visual=read('src/components/site/VisualPage.tsx');
 assert.match(visual,/isNeutralHomeWhite\(stored.fill\)/);
 assert.match(visual,/!stored.background&&!stored.mobile&&!stored.fill2/);
 assert.match(css,/\.ah-home-page \.ah-weekend-heading h2\{color:#fff3d4/);
 assert.ok(css.includes('linear-gradient(130deg,#d9bd86 0%,#f0dfb8 43%,#e0c495 100%)'));
 for(const name of ['ah-home-news-grid','ah-home-category-card','ah-home-team-photo','ah-home-partners-grid','ah-home-event-card','ah-home-join']) assert.ok(css.includes(name),name);
 assert.ok(css.includes('pointer-events:none;z-index:1;clip-path:polygon'));
 assert.ok(css.includes('.ah-weekend-desktop-extra{display:none}'));
 assert.ok(css.includes('@media(max-width:899px)'));
});
