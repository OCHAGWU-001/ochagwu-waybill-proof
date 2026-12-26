// Waybill Proof core logic (shared by web/Android/Windows shells via index.html).
function collectionCode(seed){let h=0;for(const c of String(seed==null?'':seed).trim().toLowerCase())h=(h*31+c.charCodeAt(0))>>>0;return String(100000+(h%900000));}
// Status flow: booked -> departed -> arrived -> collected (terminal).
// Case/whitespace-insensitive so a stored "COLLECTED" never resets to "booked".
function nextStatus(s){
  const key=String(s==null?'':s).trim().toLowerCase();
  return{booked:'departed',departed:'arrived',arrived:'collected',collected:'collected'}[key]||'booked';
}
function evidencePack(p){
  p=p||{};
  // Collapse line breaks so a field cannot inject fake pack lines (e.g. a spoofed Code:).
  const field=v=>(v==null||String(v).trim()==='')?'—':String(v).replace(/\s+/g,' ').trim();
  return ['WAYBILL PROOF','Parcel: '+field(p.parcel),'Driver: '+field(p.driver),'Receiver: '+field(p.receiver),'Status: '+field(['booked','departed','arrived','collected'].includes(String(p.status||'').trim().toLowerCase())?String(p.status).trim().toLowerCase():p.status),'Code: '+field(p.code)].join('\n');
}
if(typeof module!=='undefined')module.exports={collectionCode,evidencePack,nextStatus};
