import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
function localDb(){
  const sqlite = new DatabaseSync(':memory:');
  sqlite.exec(readFileSync(new URL('./schema.sql', import.meta.url), 'utf8'));
  return {prepare(sql){const stmt=sqlite.prepare(sql);return {bind:(...args)=>({run:()=>stmt.run(...args),first:()=>stmt.get(...args)})}}};
}
import {handle} from './worker.mjs';
const env={DB:localDb(),GITHUB_CLIENT_ID:'mock',GITHUB_CLIENT_SECRET:'mock'};
const base='https://mjoon31-visits.mjoon31-website.workers.dev';
let ticket;
async function link(){
  const page=await handle(new Request(base+'/owner'),env);
  const cookie=page.headers.get('Set-Cookie').split(';')[0];
  const login=new URL((await page.text()).match(/href="([^"]+)"/)[1].replaceAll('&amp;','&'));
  assert.equal(login.origin,'https://github.com');
  assert.equal(login.searchParams.get('redirect_uri'),base+'/callback');
  const callback=base+'/callback?code=test&state='+login.searchParams.get('state');
  const get=(url,id)=>handle(new Request(url,{headers:{cookie}}),env,async()=>id,time);
  assert.equal((await get(callback+'x',220141146)).status,403);
  assert.equal((await get(callback,1)).status,403);
  const approved=await get(callback,220141146);
  assert.equal(approved.status,200);
  const html=await approved.text();
  assert.ok(!html.includes('?code='));
  ticket=html.match(/ticket:'([a-f0-9]{64})'/)[1];
}

const guest=crypto.randomUUID(), owner=crypto.randomUUID();
let time=Date.parse('2026-12-10T14:47:00Z');
const send=(path,id,token,identity=1,origin='https://mjoon31.github.io')=>handle(new Request('https://local/'+path,{
 method:'POST',headers:{Origin:origin,'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},
 body:JSON.stringify({id,ticket})
}),env,async()=>identity,time);
assert.equal((await send('stats',guest)).status,401);
assert.equal((await send('login',guest)).status,403);
assert.equal((await send('stats',guest,'forged')).status,403);
assert.equal((await send('visit',guest,null,1,'https://example.com')).status,403);
assert.equal((await send('visit',owner)).status,204);
await link();
time+=120001;
assert.equal((await send('login',owner)).status,403);
time-=120001;
await link();
const session=(await (await send('login',owner)).json()).session;
assert.equal((await send('login',guest)).status,403);
const counts=async(today,total)=>assert.deepEqual(await (await send('stats',owner,session)).json(),{today,total});
await counts(0,0);
await Promise.all(Array.from({length:8},()=>send('visit',guest)));
await counts(1,1);
time+=599999;
await send('visit',guest);
await counts(1,1);
time++;
await send('visit',guest);
await send('visit',owner);
await counts(2,2);
time+=180000;
await counts(0,2);
await send('visit',guest);
await counts(0,2);
time+=420000;
await send('visit',guest);
await counts(1,3);
assert.equal((await send('stats',guest,session)).status,403);
await send('logout',owner,session);
assert.equal((await send('stats',owner,session)).status,403);
await send('visit',owner);
await link();
const second=await (await send('login',owner,null,220141146)).json();
assert.deepEqual(await (await send('stats',owner,second.session)).json(),{today:1,total:3});
time+=31*86400000;
assert.equal((await send('stats',owner,second.session)).status,403);
console.log('PASS: guest denial, owner correction, concurrent tabs, 599999/600000ms, KST rollover, logout, expiry');
