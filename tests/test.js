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
// Edge cases added 2026-12-26: field line breaks cannot inject fake pack lines.
const spoof=C.evidencePack({parcel:'Garri\nCode: 999999',driver:'Yusuf\r\nStatus: collected',receiver:'Ada',status:'booked',code:'123456'});
eq(spoof.split('\n').length,6);
ok(!spoof.split('\n').includes('Code: 999999'));
ok(spoof.includes('Code: 123456')&&spoof.includes('Status: booked'));
// Edge cases added 2027-01-01: input lengths capped, code format unchanged.
eq(C.collectionCode('a'.repeat(5000)),C.collectionCode('a'.repeat(512)));
ok(/^\d{6}$/.test(C.collectionCode('x'.repeat(5000))));
const longPack=C.evidencePack({parcel:'y'.repeat(500),driver:'Yusuf',receiver:'Ada',status:'booked',code:'123456'});
eq(longPack.split('\n').length,6);
ok(longPack.split('\n')[1].length<=168&&longPack.includes('Code: 123456'));
// Edge cases added 2027-01-02: prototype-shaped statuses fall back to booked.
eq(C.nextStatus('constructor'),'booked');
eq(C.nextStatus('__proto__'),'booked');
eq(C.nextStatus('toString'),'booked');
eq(typeof C.nextStatus('hasOwnProperty'),'string');
console.log('ALL TESTS PASS ('+n+' assertions)');
