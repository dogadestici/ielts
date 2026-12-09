const assert=require('node:assert/strict');
const {writingCharts,writingForDay,speakingForDay,wordCountOf,countdownRemaining,ensureWritingTasks}=require('../productive.js');
assert.equal(writingCharts.length,4);
for(let i=0;i<52;i++){
 let one=writingForDay(i,'','Task 1'),two=writingForDay(i,'','Task 2'),sp=speakingForDay(i);
 assert.ok(one.prompt&&one.chart.rows.length>=3&&one.chart.rows.every(r=>r.length===3&&Number.isFinite(r[1])&&Number.isFinite(r[2])));
 assert.equal(one.minimum,150);assert.equal(two.minimum,250);assert.ok(two.prompt);
 assert.ok(sp.part1.length>=3&&sp.part3.length>=3&&sp.cue);
}
assert.match(writingForDay(5,'science education','Task 2').prompt,/science/i);
assert.equal(wordCountOf('  one  two\nthree  '),3);assert.equal(wordCountOf('  '),0);
assert.equal(countdownRemaining(60,15),45);assert.equal(countdownRemaining(60,90),0);assert.equal(countdownRemaining(60,-2),60);
let legacy={type:'Task 1',original:'keep original',revision:'keep revision'};let tasks=ensureWritingTasks(legacy,'Task 2');assert.equal(tasks['Task 1'].original,'keep original');tasks['Task 2']={original:'separate'};assert.equal(legacy.original,'keep original');assert.equal(tasks['Task 1'].revision,'keep revision');assert.equal(ensureWritingTasks(legacy,'Task 2')['Task 2'].original,'separate');
console.log('PASS: 52 daily Writing and Speaking prompts, chart data, word counts and countdown bounds');
