const assert=require('assert');const C=require('../core.js');
let n=0;const eq=(a,b)=>{assert.strictEqual(a,b);n++;};const ok=v=>{assert.ok(v);n++;};
// Original behaviour
eq(C.collectionCode('garri').length,6);
eq(C.nextStatus('departed'),'arrived');
ok(C.evidencePack({parcel:'x',driver:'y',receiver:'z',status:'booked',code:'123456'}).includes('WAYBILL'));
// Edge cases added 2026-12-24
eq(C.nextStatus('booked'),'departed');
eq(C.nextStatus('arrived'),'collected');
eq(C.nextStatus('collected'),'collected'); // terminal state stays
eq(C.nextStatus('COLLECTED'),'collected'); // uppercase must not reset to booked
eq(C.nextStatus(' Arrived '),'collected'); // whitespace/case tolerant
eq(C.nextStatus('unknown'),'booked');
eq(C.nextStatus(null),'booked');
eq(C.collectionCode('garri'),C.collectionCode('garri')); // deterministic per parcel seed
ok(/^\d{6}$/.test(C.collectionCode('')));
const pack=C.evidencePack({parcel:'Garri 50kg',status:'arrived'});
ok(!pack.includes('undefined')); // missing fields never print "undefined"
ok(pack.includes('Driver: —')&&pack.includes('Parcel: Garri 50kg'));
ok(!C.evidencePack(null).includes('undefined'));
// Edge cases added 2026-12-25
eq(C.collectionCode(' Garri '),C.collectionCode('garri')); // re-typing seed with capitals/spaces gives same code
ok(C.evidencePack({parcel:'x',status:'COLLECTED'}).includes('Status: collected')); // status normalised in pack
ok(C.evidencePack({parcel:'x',status:'lost'}).includes('Status: lost')); // unknown status still shown as recorded
console.log('ALL TESTS PASS ('+n+' assertions)');
