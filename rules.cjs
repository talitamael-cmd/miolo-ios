const key=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const shift=(k,n)=>{const d=new Date(k+'T12:00:00');d.setDate(d.getDate()+n);return key(d)};
const editable=(k,t)=>k===t||k===shift(t,1);
const week=k=>shift(k,-((new Date(k+'T12:00:00').getDay()+6)%7));
const occurs=(e,k)=>k===e.date||(k>e.date&&(e.repeat==='weekly'&&new Date(k+'T12:00:00').getDay()===new Date(e.date+'T12:00:00').getDay()||e.repeat==='monthly'&&k.slice(8)===e.date.slice(8)||e.repeat==='yearly'&&k.slice(5)===e.date.slice(5)));
module.exports={key,shift,editable,week,occurs};
