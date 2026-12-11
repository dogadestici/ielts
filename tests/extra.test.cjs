'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const content=require('../extra-content.js');
for(const skill of ['reading','listening','writing'])assert.equal(content[skill].length,5,skill);
for(const [i,item] of content.reading.entries()){
 assert.ok(item.title&&item.paragraphs.length>=3);
 assert.equal(item.questions.length,5);
 for(const q of item.questions)assert.ok(q.question&&q.answer&&q.explanation,`Reading ${i+1}`);
}
assert.ok(content.reading.flatMap(x=>x.questions).some(q=>q.answer==='NOT GIVEN'));
for(const [i,item] of content.listening.entries()){
 assert.ok(item.title&&item.script);
 assert.equal(item.questions.length,5);
 assert.ok(item.questions.every(q=>q.question&&q.answer));
 const wav=fs.readFileSync(`audio/listening-${i+1}.wav`);
 assert.equal(wav.toString('ascii',0,4),'RIFF');
 assert.equal(wav.toString('ascii',8,12),'WAVE');
 assert.ok(wav.length>10000);
}
for(const item of content.writing){
 assert.ok(item.task2&&item.title&&item.unit);
 assert.equal(item.categories.length,item.rows.length);
 assert.ok(item.rows.every(row=>row.length===item.years.length&&row.every(Number.isFinite)));
}
assert.equal(new Set(content.writing.map(x=>x.title)).size,5);
console.log('PASS: five reading, listening and writing sets, answer keys, table data and playable WAV containers');
