(function(){
'use strict';
/* 2026-2027 Avukatlık Asgari Ücret Tarifesi (Resmî Gazete 3.11.2026, sayı 33419):
   m.11/1: takip miktarı 78.125,00 TL'ye kadar olan icra takiplerinde ücret, ikinci kısım ikinci bölümde
   icra dairelerindeki takipler için öngörülen maktu ücrettir (12.500 TL); bu ücret takipte kesinleşen miktarı geçemez.
   Daha büyük takiplerde ücret üçüncü kısımdaki dilimlere göre belirlenir.
   m.11/4: borçlu ödeme süresi içinde öderse ücretin dörtte üçü takdir edilir.
   m.11/5: tahliyeye ilişkin icra takiplerinde maktu ücret (ikinci kısım ikinci bölüm sıra 4: 26.000 TL). */
var MAKTU=12500,TAHLIYE=26000,ESIK=78125;
var DILIM=[[800000,16],[800000,15],[1600000,14],[1600000,13],[2400000,11],[3200000,8],[4000000,5],[4800000,3],[5600000,2],[Infinity,1]];
var el=function(id){return document.getElementById(id)};
function money(x){return new Intl.NumberFormat('tr-TR',{style:'currency',currency:'TRY',minimumFractionDigits:2,maximumFractionDigits:2}).format(x)}
function num(id){var s=String(el(id).value).trim().replace(',','.');if(s==='')return NaN;var v=parseFloat(s);return isFinite(v)?v:NaN}
function r2(x){return Math.round(x*100)/100}
function tiles(items){return '<div class="res-grid">'+items.map(function(t){return '<div class="res-item'+(t[2]?' res-main':'')+'"><span>'+t[0]+'</span><strong>'+t[1]+'</strong></div>'}).join('')+'</div>'}
function nispi(x){
  var kalan=x,alt=0,top=0,rows=[];
  for(var i=0;i<DILIM.length&&kalan>0;i++){
    var pay=Math.min(kalan,DILIM[i][0]),u=r2(pay*DILIM[i][1]/100);
    rows.push([alt,alt+pay,DILIM[i][1],u]);top+=u;kalan-=pay;alt+=pay;
  }
  return {top:r2(top),rows:rows};
}
function sync(){el('miktarWrap').hidden=el('tur').value==='tahliye'}
el('tur').addEventListener('change',sync);sync();
el('vekaletBtn').addEventListener('click',function(e){
  e.preventDefault();
  var out=el('vekaletResult'),ucret,yontem,tablo='';
  if(el('tur').value==='tahliye'){
    ucret=TAHLIYE;yontem='Maktu ücret (tahliye takibi)';
  }else{
    var x=num('miktar');
    if(!(x>0)){out.innerHTML='Takip miktarını 0\'dan büyük bir tutar olarak girin.';return}
    if(x<=ESIK){
      ucret=Math.min(MAKTU,r2(x));
      yontem=x<MAKTU?'Maktu ücret, takip miktarıyla sınırlı':'Maktu ücret';
    }else{
      var n=nispi(x);ucret=n.top;yontem='Nispi ücret (üçüncü kısım)';
      tablo='<div class="table-wrap"><table class="law-table"><caption>Dilim dilim hesap</caption><thead><tr><th>Dilim</th><th>Oran</th><th>Ücret</th></tr></thead><tbody>'+
        n.rows.map(function(r){return '<tr><td data-label="Dilim">'+money(r[0])+' – '+money(r[1])+'</td><td data-label="Oran">%'+r[2]+'</td><td data-label="Ücret">'+money(r[3])+'</td></tr>'}).join('')+
        '</tbody></table></div>';
    }
  }
  out.innerHTML=tiles([['İcra vekâlet ücreti',money(ucret),1],['Ödeme süresinde ödenirse (dörtte üç)',money(r2(ucret*0.75))],['Hesap yöntemi',yontem]])+tablo+
    '<p class="note">Hesap, 3 Kasım 2026\'da yürürlüğe giren 2026-2027 Avukatlık Asgari Ücret Tarifesi\'ne göredir. Takipte kesinleşen miktar takip miktarından azsa maktu ücret o miktarı geçemez.</p>';
});
})();
