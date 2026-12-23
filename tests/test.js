const assert=require('assert');const C=require('../core.js');
assert.strictEqual(C.collectionCode('garri').length,6);assert.strictEqual(C.nextStatus('departed'),'arrived');assert.ok(C.evidencePack({parcel:'x',driver:'y',receiver:'z',status:'booked',code:'123456'}).includes('WAYBILL'));
console.log('ALL TESTS PASS');
