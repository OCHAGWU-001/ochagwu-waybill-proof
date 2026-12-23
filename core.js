function collectionCode(seed){let h=0;for(const c of String(seed))h=(h*31+c.charCodeAt(0))>>>0;return String(100000+(h%900000));}
function nextStatus(s){return{booked:'departed',departed:'arrived',arrived:'collected',collected:'collected'}[s]||'booked';}
function evidencePack(p){return ['WAYBILL PROOF','Parcel: '+p.parcel,'Driver: '+p.driver,'Receiver: '+p.receiver,'Status: '+p.status,'Code: '+p.code].join('\n');}
if(typeof module!=='undefined')module.exports={collectionCode,evidencePack,nextStatus};
