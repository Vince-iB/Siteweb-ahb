import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {STAFF_AVATARS,staffAvatarUrl,isStaffAvatar} from '../src/lib/staffAvatars.js';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('10 avatars locaux distincts, chemin sûr et fallback',()=>{assert.equal(new Set(STAFF_AVATARS).size,10);for(const id of STAFF_AVATARS){assert.equal(isStaffAvatar(id),true);assert.ok(existsSync(new URL('../public'+staffAvatarUrl(id),import.meta.url)));}for(const id of [null,undefined,'../../test','https://example.com','h6'])assert.equal(staffAvatarUrl(id),staffAvatarUrl('h1'));});
test('Les photos autorisées restent prioritaires; les équipes sont dans une boîte de dialogue hors du flux',()=>{const src=read('src/components/site/ClubLife.tsx'),css=read('src/app/globals.css');assert.match(src,/isPhoto\?src:staffAvatarUrl\(avatar\)/);assert.match(src,/avatar=\{p.avatar_id\}/);assert.match(src,/dialog.current\?\.showModal\(\)/);assert.match(src,/teams.map\(t=><li/);assert.match(src,/dialog.current\?\.close\(\)/);assert.match(css,/\.ah-person-uniform \.ah-person-copy\{[^}]*overflow:visible/);});
