import assert from'node:assert';import{scoreLead,enquiryCheck,SLOTS}from'../src/logic.js';
assert.equal(scoreLead({"service": "consult", "urgency": "today", "visit": "inperson"}).label,'Hot');
assert.equal(scoreLead({"service": "report", "urgency": "research", "visit": "either"}).label,'Cold');
assert.ok(scoreLead({"service": "consult", "urgency": "today", "visit": "inperson"}).score>scoreLead({"service": "report", "urgency": "research", "visit": "either"}).score);
assert.equal(SLOTS.length,6);
assert.equal(enquiryCheck({name:'A',email:'a@b.co',message:'hi'}),true);
assert.equal(enquiryCheck({name:'A',email:'nope',message:'hi'}),false);
assert.equal(enquiryCheck(null),false);
console.log('clinicwellness tests pass');
