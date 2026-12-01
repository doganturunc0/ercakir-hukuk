// İnfaz hesaplama aracı: beklenen günler 5275 s. K. m.105/A, 107, 108, Geçici 6, 10/6, 11 ve TCK m.7/3, 61/7'ye göre elle hesaplanmıştır.
// ks: koşullu salıverilme (mahsup sonrası, gün), prison: denetimli serbestliğe kadar kurumda geçen süre, open: açık kuruma ayrılma günü.
// check: sonuç yerine uyarı beklenir (metin parçası). Kullanım: BASE=http://127.0.0.1:8000/ node .github/calc-tests/infaz.js
const {chromium}=require('playwright');const BASE=process.env.BASE||'http://127.0.0.1:8000/';
const A={birthDate:'1990-01-01'};
const S=[
 ['Hırsızlık 5 yıl, suç 01/2025',{crimeType:'theft141',sentenceYear:5,crimeDate:'2025-01-10',startDate:'2025-02-01'},{ks:912,prison:547,open:30}],
 ['Hırsızlık 1 yıl 6 ay, suç 07/2025 (105/A 1/10 kuralı)',{crimeType:'theft141',sentenceYear:1,sentenceMonth:6,crimeDate:'2025-07-01',startDate:'2025-08-01'},{ks:272,prison:27,open:0}],
 ['Hırsızlık 5 yıl, suç 05/2023 (Geçici 10/6)',{crimeType:'theft141',sentenceYear:5,crimeDate:'2023-05-01',startDate:'2024-01-01'},{ks:912,prison:120,open:30}],
 ['Hırsızlık 5 yıl, suç 05/2019 (Geçici 6)',{crimeType:'theft141',sentenceYear:5,crimeDate:'2019-05-01',startDate:'2024-01-01'},{ks:912,prison:0}],
 ['Kasten öldürme 15 yıl, suç 01/2024 (2/3)',{crimeType:'kill',sentenceYear:15,crimeDate:'2024-01-01',startDate:'2024-02-01'},{ks:3650,prison:3285,open:1095}],
 ['Müebbet, kasten öldürme, suç 01/2024',{crimeType:'kill',sentenceType:'muebbet',crimeDate:'2024-01-01',startDate:'2024-02-01'},{ks:8760,prison:8395,open:6935}],
 ['Uyuşturucu ticareti 10 yıl, suç 01/2025 (3/4)',{crimeType:'drug188',sentenceYear:10,crimeDate:'2025-01-01',startDate:'2025-02-01'},{ks:2737,prison:2372,open:913}],
 ['İlk tekerrür, hırsızlık 3 yıl, önceki ceza 1 yıl',{crimeType:'theft141',sentenceYear:3,crimeDate:'2025-01-01',startDate:'2025-02-01',recidivist:1,prevYear:1},{ks:730}],
 // 7550 öncesi 108/3 "hükümlü koşullu salıverilmez" diyordu; 3/4 oranı lehe olduğundan önceki suçlara da uygulanır (TCK m.7/2).
 ['İkinci tekerrür, suç 01/2024 (3/4, lehe kanun)',{crimeType:'theft141',sentenceYear:3,crimeDate:'2024-01-01',startDate:'2024-02-01',secondRecidivist:1},{ks:821,open:30}],
 ['İkinci tekerrür, suç 08/2025 (3/4)',{crimeType:'theft141',sentenceYear:3,crimeDate:'2025-08-01',startDate:'2025-09-01',secondRecidivist:1},{ks:821}],
 ['Mahsup 6 ay, hırsızlık 5 yıl',{crimeType:'theft141',sentenceYear:5,crimeDate:'2025-01-10',startDate:'2025-09-01',creditMonth:6},{ks:732,prison:367}],
 ['Çocuk, 15 yaşına kadar 1 gün 2 gün (107/5)',{crimeType:'theft141',sentenceYear:4,crimeDate:'2025-01-01',birthDate:'2011-01-01',startDate:'2025-02-01',childOffender:1},{ks:396,prison:31}],
 ['Taksirle öldürme 4 yıl (doğrudan açık)',{crimeType:'negKill',sentenceYear:4,crimeDate:'2025-01-01',startDate:'2025-02-01'},{ks:730,prison:365,open:0}],
 ['Tek satırda 150 yıl ceza',{crimeType:'theft141',sentenceYear:150,crimeDate:'2025-01-10',startDate:'2025-02-01'},{check:'tek bir suç için çok yüksek'}],
 ['Mahsup cezadan uzun',{crimeType:'theft141',sentenceYear:1,crimeDate:'2024-01-10',startDate:'2026-02-01',creditYear:1,creditMonth:6},{check:'cezanın tamamını karşılıyor'}],
 ['Gelecekteki suç tarihi',{crimeType:'theft141',sentenceYear:2,crimeDate:'2099-01-01'},{check:'Suç tarihi ileri'}],
];
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.dismiss());let ok=0;
for(const [name,f0,exp] of S){const f={...A,...f0};
 await p.goto(BASE+'infaz-hesaplama.html');
 for(const k of ['recidivist','secondRecidivist','childOffender'])if(f[k]){await p.check('#'+k,{force:true});await p.evaluate(k=>document.getElementById(k).dispatchEvent(new Event('change')),k)}
 for(const [k,v] of Object.entries(f)){if(['recidivist','secondRecidivist','childOffender'].includes(k))continue;const tag=await p.$eval('#'+k,e=>e.tagName);if(tag==='SELECT')await p.selectOption('#'+k,String(v));else await p.$eval('#'+k,(e,v)=>{e.value=v},String(v))}
 await p.click('#calculateBtn');await p.waitForTimeout(800);
 const r=await p.evaluate(()=>{const g=l=>{const s=[...document.querySelectorAll('#result .stat')].find(x=>x.querySelector('span')?.textContent.trim()===l);if(!s)return null;const m=s.querySelector('b').textContent.match(/\((\d+) gün\)/);return m?+m[1]:null};return{ks:g('MAHSUP SONRASI'),prison:g('TAHMİNİ KURUM SÜRESİ'),open:g('KAPALI KURUM (TAHMİNİ)'),text:(document.getElementById('result')||{}).innerText||''}});
 const pass=exp.check?r.text.includes(exp.check)&&r.ks===null:Object.entries(exp).every(([k,v])=>r[k]===v);if(pass)ok++;
 console.log((pass?'DOĞRU ':'FARK  ')+name+(pass?'':' | beklenen '+JSON.stringify(exp)+' | gelen '+JSON.stringify({ks:r.ks,prison:r.prison,open:r.open,text:r.text.slice(0,120)})))}
console.log(`İNFAZ ${ok}/${S.length}`);if(errs.length)console.log('JS hataları:',errs);await b.close();process.exit(ok===S.length&&!errs.length?0:1)})();
