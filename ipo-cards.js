/* Current IPO cards data — 31 Dec 2026 ke approx aakde. GMP UNOFFICIAL hai. */
var IPO_CARDS=[{"slug": "conceptia-technologies", "name": "Conceptia Technologies", "ini": "CT", "typ": "sme", "sec": "await", "dates": "28 Dec – 30 Dec, 2026", "badge": "Allotment Today — 31 Dec", "price": "₹77–81", "lot": "1,600", "subs": "1,038x", "subslabel": "Final approx, trackers differ", "size": "₹21.07 Cr", "gmp": "₹45–52", "gmppct": "+55.6–64.2%", "est": "₹126–133", "flames": 5}, {"slug": "shriram-food-industry", "name": "Shriram Food Industry", "ini": "SF", "typ": "mainboard", "sec": "await", "dates": "28 Dec – 30 Dec, 2026", "badge": "Allotment Today — 31 Dec", "price": "₹52–57", "lot": "260", "subs": "12.51x", "subslabel": "Final", "size": "₹150.43 Cr", "gmp": "₹0–3", "gmppct": "0–5.3%", "est": "₹57–60", "flames": 3}, {"slug": "transline-technologies", "name": "Transline Technologies", "ini": "TT", "typ": "mainboard", "sec": "await", "dates": "28 Dec – 30 Dec, 2026", "badge": "Allotment Today — 31 Dec", "price": "₹252–265", "lot": "56", "subs": "12.20x", "subslabel": "Final", "size": "₹429.07 Cr", "gmp": "₹1.75–3", "gmppct": "+0.7–1.1%", "est": "₹267–268", "flames": 3}, {"slug": "oswal-cables", "name": "Oswal Cables", "ini": "OC", "typ": "mainboard", "sec": "await", "dates": "28 Dec – 30 Dec, 2026", "badge": "Allotment Today — 31 Dec", "price": "₹100–106", "lot": "141", "subs": "5.89–6.09x", "subslabel": "Final, trackers differ", "size": "₹435 Cr", "gmp": "₹1–2", "gmppct": "+0.9–1.9%", "est": "₹107–108", "flames": 2}];
(function(){
 var host=document.getElementById('ipoCards'); if(!host) return;
 function flames(n){var s='';for(var i=1;i<=5;i++)s+='<span class="'+(i<=n?'':'off')+'">\uD83D\uDD25</span>';return s;}
 function card(c){
  var type=c.typ==='sme'?'SME':'Mainboard';
  var btns='<a class="ipocard-btn" href="ipo-analysis-'+c.slug+'.html">View Analysis</a><button class="ipocard-btn" data-watchlist="'+c.slug+'" type="button">☆ Save karo</button>';
  if(c.sec==='await') btns+='<a class="ipocard-btn green" href="ipo-allotment-status.html">\u2713 Check Allotment</a>';
  return '<article class="ipocard" data-type="'+c.typ+'">'
  +'<div class="ipocard-top"><div class="ipocard-logo'+(c.typ==='sme'?' sme':'')+'">'+c.ini+'</div>'
  +'<div><div class="ipocard-name">'+c.name+'</div><div class="ipocard-dates">'+c.dates+'</div></div>'
  +'<div class="ipocard-flames" title="Demand heat (subscription ke hisaab se, salah nahi)">'+flames(c.flames)+'</div></div>'
  +'<div class="ipocard-badges"><span class="ipocard-badge'+(c.sec==='await'?' list':'')+'">'+c.badge+'</span><span class="ipocard-badge type">'+type+'</span></div>'
  +'<div class="ipocard-stats">'
  +'<div class="ipocard-stat"><span>Price Band</span><b>'+c.price+'</b><small>Lot: '+c.lot+'</small></div>'
  +'<div class="ipocard-stat"><span>Subscription</span><b class="subs">'+c.subs+'</b><small>'+c.subslabel+'</small></div>'
  +'<div class="ipocard-stat"><span>Issue Size</span><b>'+c.size+'</b><small>&nbsp;</small></div></div>'
  +'<div class="ipocard-gmp" style="font-size:12.5px;opacity:.92">GMP (grey market reports, koi official source nahi): <b>'+c.gmp+' ('+c.gmppct+')</b><span class="unoff">UNOFFICIAL</span><br><small>31 Dec 2026 tak ke approx aakde — listing gain ki guarantee nahi, GMP se listing price ka andaza na lagayein</small></div>'
  +'<div class="ipocard-btns">'+btns+'</div></article>';
 }
 function section(sec,title,dot){
  var list=IPO_CARDS.filter(function(c){return c.sec===sec;});
  return '<div class="ipocards-block" data-sec="'+sec+'"><div class="ipocards-sec"><i class="'+dot+'"></i>'+title+' <b>'+list.length+'</b></div>'
  +'<div class="ipocards-grid">'+list.map(card).join('')+'</div></div>';
 }
 host.innerHTML='<section class="ipocards"><div class="ipocards-head"><h3>Current IPO <span class="ipocards-active">'+IPO_CARDS.length+' Active</span></h3>'
 +'<div class="ipocards-filter" role="tablist"><button class="on" data-f="all">All</button><button data-f="mainboard">Mainboard</button><button data-f="sme">SME</button></div></div>'
 +section('live','Live &amp; Applicable — aaj koi IPO open nahi','dot-live')
 +section('await','Awaiting Allotment &amp; Listing','dot-await')
 +'<p class="ipocards-note">Subscription final aur GMP 31 Dec 2026 ke approx aakde hain, trackers par alag ho sakte hain. <b>GMP unofficial hai</b> — SEBI is par bharosa na karne ki salah deta hai, listing gain ki koi guarantee nahi. Flame sirf demand (subscription) ka sanket hai, apply/avoid ki salah nahi. Ye jaankari hai, investment advice nahi.</p></section>';
 host.querySelectorAll('.ipocards-filter button').forEach(function(b){
  b.addEventListener('click',function(){
   host.querySelectorAll('.ipocards-filter button').forEach(function(x){x.classList.remove('on');});
   b.classList.add('on'); var f=b.getAttribute('data-f');
   host.querySelectorAll('.ipocard').forEach(function(c){c.style.display=(f==='all'||c.getAttribute('data-type')===f)?'':'none';});
   host.querySelectorAll('.ipocards-block').forEach(function(bl){
    var any=false; bl.querySelectorAll('.ipocard').forEach(function(c){if(c.style.display!=='none')any=true;});
    bl.style.display=any?'':'none';
   });
  });
 });
})();
