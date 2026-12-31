/* ---------- backup: cloud copy on the server, or a text code anywhere ---------- */
function newId(){const c='ABCDEFGHJKMNPQRSTUVWXYZ23456789';return Array.from(crypto.getRandomValues(new Uint8Array(12)),b=>c[b%c.length]).join('')}
const pretty=id=>id.match(/.{1,4}/g).join('-');
async function push(last){if(!SERVER||!cloudOK||!dirty)return;dirty=false;
try{const r=await fetch('/api/save/'+st.sid,{method:'PUT',body:JSON.stringify(st),keepalive:!!last});if(!r.ok)throw 0;cloudAt=Date.now()}catch(e){dirty=true}}
async function pull(id){const r=await fetch('/api/save/'+id,{cache:'no-store'});if(r.status===404)return null;if(!r.ok)throw 0;return r.json()}
/* put a restored save into the running game */
function adopt(d){if(!d||typeof d.coins!=='number'||!Number.isFinite(d.coins))return false;
for(const k in st)if(k in d)st[k]=d[k];if(d.sid)st.sid=d.sid;if(d.updated)st.updated=d.updated;
if(st.pending){st.coins+=st.pending;st.pending=0}st.opened=st.opened||{};st.bag=st.bag||{};st.furn=st.furn||{};st.plots=st.plots||[];
riding=false;mode='';moreInit();order=null;wjob=null;guest.g.visible=false;enShown=-1;lastBody='';missions();ui();energyUI();tick();showHomes();save();return true}
/* never push before we have seen what the server holds */
async function syncStart(fresh){if(!SERVER)return;try{const d=await pull(st.sid);cloudOK=true;if(d&&(fresh||d.updated>(st.updated||0)))adopt(d);else{dirty=true;push()}}catch(e){setTimeout(()=>syncStart(fresh),10000)}}
function openSave(){save();const b=panel('ذخیره‌ی بازی');
note(b,'بازی خودکار روی همین گوشی ذخیره می‌شود.');
if(SERVER){note(b,cloudOK?'نسخه‌ی پشتیبان روی سرور هم هست. این کد را جایی یادداشت کن:':'هنوز به سرور ذخیره وصل نشده‌ایم.');{const c=el('div',pretty(st.sid),'code');c.style.fontSize='20px';b.append(c)}
btn(b,'کپی کد',()=>navigator.clipboard?.writeText(pretty(st.sid)).then(()=>say('کپی شد'),()=>{}));
const i=el('input');i.placeholder='کد یا متن پشتیبان';i.dir='ltr';b.append(i);const info=el('p','');
btn(b,'برگرداندن با کد',async()=>{const raw=i.value.replace(/\s/g,'');if(raw.length>40){try{const d=JSON.parse(decodeURIComponent(escape(atob(raw))));delete d.sid;d.updated=Date.now();if(!adopt(d))throw 0;dirty=true;push();close_();say('پیشرفتت برگشت!',4)}catch(e){info.textContent='این متن کامل یا درست نیست.'}return}
const id=i.value.toUpperCase().replace(/[^A-Z0-9]/g,'');if(id.length!==12){info.textContent='کد ۱۲ حرف و عدد است.';return}
info.textContent='در حال دریافت...';try{const d=await pull(id);if(!d){info.textContent='با این کد چیزی پیدا نشد.';return}d.sid=id;cloudOK=true;if(adopt(d)){close_();say('پیشرفتت برگشت!',4)}}catch(e){info.textContent='دریافت نشد. دوباره بزن.'}},'w');b.append(info)}
else{note(b,'برای پشتیبان، متن زیر را کپی کن و جایی نگه دار:');const t=el('input');t.value=btoa(unescape(encodeURIComponent(JSON.stringify(st))));t.dir='ltr';t.readOnly=true;t.onclick=()=>t.select();b.append(t);
btn(b,'کپی پشتیبان',()=>navigator.clipboard?.writeText(t.value).then(()=>say('کپی شد'),()=>{t.select()}));
const i=el('input');i.placeholder='متن پشتیبان را اینجا بچسبان';i.dir='ltr';b.append(i);const info=el('p','');
btn(b,'برگرداندن',()=>{try{const d=JSON.parse(decodeURIComponent(escape(atob(i.value.trim()))));d.updated=Date.now();if(!adopt(d))throw 0;close_();say('پیشرفتت برگشت!',4)}catch(e){info.textContent='این متن درست نیست.'}},'w');b.append(info)}}
$('bSave').onclick=openSave;
