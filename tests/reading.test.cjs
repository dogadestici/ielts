const assert=require('node:assert/strict');
const {localPassages,readingScore,questionErrorId}=require('../reading.js');
assert.equal(localPassages.length,3);
const ids=new Set();for(const p of localPassages){assert.ok(!ids.has(p.id));ids.add(p.id);assert.equal(p.paragraphs.length,4);assert.equal(p.questions.length,10);p.questions.forEach(q=>{assert.equal(q.length,5);assert.ok(q[1][q[2]]&&q[3]&&q[4]);assert.ok(['A','B','C','D'].includes(q[3]));});}
let q=localPassages[0].questions;assert.deepEqual(readingScore(q,{}),{correct:0,wrong:0,blank:10,total:10});assert.deepEqual(readingScore(q,Object.fromEntries(q.map((x,i)=>[i,x[2]]))),{correct:10,wrong:0,blank:0,total:10});assert.deepEqual(readingScore(q,{0:1}),{correct:0,wrong:1,blank:9,total:10});assert.notEqual(questionErrorId('2026-12-09','a',0),questionErrorId('2026-12-09','a',1));
console.log('PASS: 3 original passages, 30 answer keys, evidence references and scoring');
