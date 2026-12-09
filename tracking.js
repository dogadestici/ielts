'use strict';
const TASK_STATUSES=['todo','in_progress','done','skipped','deferred'];
function statusOf(entry={}){return TASK_STATUSES.includes(entry.status)?entry.status:entry.done?'done':'todo'}
function elapsedSeconds(timer={},now=Date.now()){const elapsed=Math.max(0,Math.floor(Number(timer.elapsed)||0));return timer.startedAt?elapsed+Math.max(0,Math.floor((now-timer.startedAt)/1000)):elapsed}
function advanceTimer(timer,now,action){const elapsed=elapsedSeconds(timer,now);return {elapsed,startedAt:action==='start'&&!timer.startedAt?now:null}}
function validateScore(entry){const fields=['correct','wrong','blank','total'];for(const key of fields){let v=entry[key];if(v!==''&&v!==undefined&&v!==null&&(!Number.isInteger(Number(v))||Number(v)<0))return false}if(entry.total!==''&&entry.total!==undefined&&entry.total!==null){let sum=['correct','wrong','blank'].reduce((n,k)=>n+(entry[k]===''||entry[k]==null?0:Number(entry[k])),0);if(sum>Number(entry.total))return false}return true}
function remindersFor(days,date){return Object.entries(days).flatMap(([source,entries])=>source<date?Object.entries(entries||{}).filter(([,entry])=>entry?.carryTo===date).map(([key])=>({source,key})):[])}
if(typeof module!=='undefined')module.exports={TASK_STATUSES,statusOf,elapsedSeconds,advanceTimer,validateScore,remindersFor};
