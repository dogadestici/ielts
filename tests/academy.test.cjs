const assert=require('node:assert/strict');
const {grammarSequence,grammarForDay,vocabularyForDay,vocabularySets,gradeQuiz,nextReview}=require('../academy.js');
assert.equal(grammarSequence.length,52);
for(let i=0;i<52;i++){let g=grammarForDay(i);assert.ok(g.title&&g.lesson);assert.equal(g.questions.length,3);g.questions.forEach(q=>{assert.equal(q.options.length,3);assert.ok(q.explanation&&q.options[q.answer])});assert.equal(vocabularyForDay(i).length,5)}
assert.equal(new Set(vocabularySets.flat().map(x=>x[0])).size,45);
let q=grammarForDay(0).questions;assert.deepEqual(gradeQuiz(q,[q[0].answer,(q[1].answer+1)%3,'']),{attempted:2,correct:1,total:3});
assert.deepEqual(nextReview('2026-12-31',0,true),{stage:1,due:'2027-01-01',lastReviewed:'2026-12-31'});
assert.equal(nextReview('2027-01-01',1,true).due,'2027-01-04');
assert.equal(nextReview('2027-01-01',3,false).due,'2027-01-02');
console.log('PASS: 52 mapped lessons, quiz scoring, 45 words and review scheduling');
