const assert=require('node:assert/strict');
const fs=require('node:fs');
const {minutes,detailsFor,resourceCatalog}=require('../planner.js');
const plans=JSON.parse(fs.readFileSync('curriculum.json','utf8'));
assert.equal(plans.length,52);
assert.equal(new Set(plans.map(p=>p.date)).size,52);
plans.forEach((p,i)=>{
 assert.equal(p.date,new Date(Date.UTC(2026,11,9+i)).toISOString().slice(0,10));
 const times=minutes(p);assert.equal(times.length,4);assert.ok(times.every(n=>Number.isInteger(n)&&n>0));
 for(const key of ['reading','grammar','vocabulary','extra']){let d=detailsFor(p,key);assert.ok(p[key]&&d.steps.length>=3&&d.measure&&d.heading);assert.ok(d.resource.url.startsWith('https://')&&d.alternate.url.startsWith('https://'));}
});
assert.equal(plans.filter(p=>p.mode==='F').length,12);
const last=plans.at(-1);assert.equal(last.date,'2027-01-29');assert.ok(minutes(last).reduce((a,b)=>a+b,0)>=30&&minutes(last).reduce((a,b)=>a+b,0)<=60);
assert.equal(minutes(plans[0])[0],75);
assert.match(detailsFor(last,'reading').note,/do not start a new test/i);
assert.match(detailsFor(plans.find(p=>p.date==='2027-01-23'),'extra').note,/do not repeat/i);
assert.match(detailsFor(plans[0],'reading').note,/fresh mock only/i);
assert.equal(detailsFor(plans[1],'extra').resource,resourceCatalog.listening);
assert.equal(detailsFor(plans[2],'extra').resource,resourceCatalog.writing);
console.log('PASS: 52 consecutive days, 208 guided tasks, final-period and source routing checks');
