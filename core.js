// Waybill Proof core logic (shared by web/Android/Windows shells via index.html).
// Seed length capped before hashing so a huge pasted seed cannot stall
// code generation; normal parcel seeds are far below the cap.
function collectionCode(seed){let h=0;for(const c of String(seed==null?'':seed).trim().toLowerCase().slice(0,512))h=(h*31+c.charCodeAt(0))>>>0;return String(100000+(h%900000));}
// Status flow: booked -> departed -> arrived -> collected (terminal).
// Case/whitespace-insensitive so a stored "COLLECTED" never resets to "booked".
function nextStatus(s){
  const key=String(s==null?'':s).trim().toLowerCase();
  const flow=Object.assign(Object.create(null),{booked:'departed',departed:'arrived',arrived:'collected',collected:'collected'});return flow[key]||'booked'; // null-prototype: 'constructor'/'__proto__' are unknown statuses, not inherited Object members
}
function evidencePack(p){
  p=p||{};
  // Collapse line breaks so a field cannot inject fake pack lines (e.g. a spoofed Code:).
  // Each field capped so one huge field cannot bloat/bury the pack.
  const field=v=>{if(v==null||String(v).trim()==='')return '—';const s=String(v).replace(/\s+/g,' ').trim();return s.length>160?s.slice(0,157)+'...':s;};
  return ['WAYBILL PROOF','Parcel: '+field(p.parcel),'Driver: '+field(p.driver),'Receiver: '+field(p.receiver),'Status: '+field(['booked','departed','arrived','collected'].includes(String(p.status||'').trim().toLowerCase())?String(p.status).trim().toLowerCase():p.status),'Code: '+field(p.code)].join('\n');
}
if(typeof module!=='undefined')module.exports={collectionCode,evidencePack,nextStatus};
