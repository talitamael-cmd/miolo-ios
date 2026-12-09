const {test}=require('node:test');const a=require('node:assert/strict');const r=require('./rules.cjs');
test('only today and tomorrow',()=>{a.equal(r.editable('2026-12-10','2026-12-09'),true);a.equal(r.editable('2026-12-11','2026-12-09'),false);a.equal(r.editable('2026-12-08','2026-12-09'),false)});
test('week and rollover',()=>{a.equal(r.week('2026-12-13'),'2026-12-07');a.equal(r.shift('2026-12-31',1),'2027-01-01')});
test('recurrence',()=>{a.equal(r.occurs({date:'2026-12-09',repeat:'weekly'},'2026-12-16'),true);a.equal(r.occurs({date:'2026-12-09',repeat:'weekly'},'2026-12-02'),false)});
