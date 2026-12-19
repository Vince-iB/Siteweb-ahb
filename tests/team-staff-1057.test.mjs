import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {orderedTeamCoaches} from '../src/lib/teamOverview.js';
import {staffAvatarUrl} from '../src/lib/staffAvatars.js';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');

test('Principal, adjoints dans l’ordre reçu, autres fonctions ; sans mélanger les équipes',()=>{
 const rows=[{team_id:'a',role:'Coach adjoint',name:'Z'},{team_id:'a',role:'Contact communication',name:'C'},{team_id:'b',role:'Coach principal',name:'B'},{team_id:'a',role:'Coach adjoint',name:'A'},{team_id:'a',role:'Coach principal',name:'P'}];
 assert.deepEqual(orderedTeamCoaches(rows,'a').map(c=>c.name),['P','Z','A','C']);
 assert.deepEqual(rows.map(c=>c.name),['Z','C','B','A','P']);
 assert.deepEqual(orderedTeamCoaches(rows,'b').map(c=>c.name),['B']);
});
test('Les fiches reprennent l’avatar de l’organigramme, y compris si la photo échoue',()=>{
 const src=read('src/components/site/TeamCoachPortrait.tsx'),page=read('src/app/equipes/[id]/page.tsx');
 assert.match(src,/isPhoto\?src:staffAvatarUrl\(avatar\)/);
 assert.match(src,/onError=\{isPhoto\?\(\)=>setFailed\(true\):undefined\}/);
 assert.match(page,/orderedTeamCoaches\(d.coaches,id\)/);
 assert.match(page,/avatar=\{c.avatar_id\}/);
 assert.equal(staffAvatarUrl('f3'),'/images/staff-avatars/f3.webp');
 assert.equal(staffAvatarUrl(null),'/images/staff-avatars/h1.webp');
});
test('RPC conserve les critères de publication et la date des affectations existantes',()=>{
 const sql=read('supabase/migrations/20261218230000_site_team_staff_order.sql');
 assert.match(sql,/when 'Coach principal' then 0 when 'Coach adjoint' then 1 else 2 end,\s*r.created_at asc/);
 assert.match(sql,/'avatar_id',s.avatar_id/);assert.match(sql,/case when p.photo then s.photo_url end/);
 assert.match(sql,/case when p.contact then s.email end/);assert.match(sql,/tp.status='published'/);
 assert.match(sql,/ON CONFLICT \(team_id,staff_id,role\) DO UPDATE SET/);
 assert.doesNotMatch(sql,/created_at\s*=/);
});
test('Un classement personnalisé peut placer le principal après les adjoints',()=>{
 const rows=[{team_id:'a',role:'Coach principal',name:'P',display_order:3},{team_id:'a',role:'Coach adjoint',name:'Z',display_order:2},{team_id:'b',role:'Coach principal',name:'B',display_order:1},{team_id:'a',role:'Coach adjoint',name:'A',display_order:1}];
 assert.deepEqual(orderedTeamCoaches(rows,'a').map(c=>c.name),['A','Z','P']);
 assert.deepEqual(rows.map(c=>c.name),['P','Z','B','A']);
});
