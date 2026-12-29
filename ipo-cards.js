/* Current IPO cards data — 29 Dec 2026 shaam tak ke approx aakde. GMP UNOFFICIAL hai. */
var IPO_CARDS=[{"slug": "conceptia-technologies", "name": "Conceptia Technologies", "ini": "CT", "typ": "sme", "sec": "live", "dates": "28 Dec – 30 Dec, 2026", "badge": "Open", "price": "₹77–81", "lot": "1,600", "subs": "165x+", "subslabel": "Day 2", "size": "₹21.07 Cr", "gmp": "₹45–50", "gmppct": "+55.6–61.7%", "est": "₹126–131", "flames": 5}, {"slug": "shriram-food-industry", "name": "Shriram Food Industry", "ini": "SF", "typ": "mainboard", "sec": "live", "dates": "28 Dec – 30 Dec, 2026", "badge": "Open", "price": "₹52–57", "lot": "260", "subs": "5.20x", "subslabel": "Day 2", "size": "₹150.43 Cr", "gmp": "₹0–3", "gmppct": "0–5.3%", "est": "₹57–60", "flames": 3}, {"slug": "transline-technologies", "name": "Transline Technologies", "ini": "TT", "typ": "mainboard", "sec": "live", "dates": "28 Dec – 30 Dec, 2026", "badge": "Open", "price": "₹252–265", "lot": "56", "subs": "2.98x", "subslabel": "Day 2", "size": "₹429.07 Cr", "gmp": "₹5–6", "gmppct": "+1.9–2.3%", "est": "₹270–271", "flames": 2}, {"slug": "oswal-cables", "name": "Oswal Cables", "ini": "OC", "typ": "mainboard", "sec": "live", "dates": "28 Dec – 30 Dec, 2026", "badge": "Open", "price": "₹100–106", "lot": "141", "subs": "1.20x", "subslabel": "Day 2", "size": "₹435 Cr", "gmp": "₹2–3", "gmppct": "+1.9–2.8%", "est": "₹108–109", "flames": 1}, {"slug": "supreet-chemicals", "name": "Supreet Chemicals", "ini": "SC", "typ": "mainboard", "sec": "await", "dates": "22 Dec – 24 Dec, 2026", "badge": "Listing on 30 Dec", "price": "₹134–142", "lot": "105", "subs": "42.69x", "subslabel": "Final", "size": "₹400 Cr", "gmp": "₹8–9", "gmppct": "+5.6–6.3%", "est": "₹150–151", "flames": 4}, {"slug": "krishna-buildspace", "name": "Krishna Buildspace", "ini": "KB", "typ": "mainboard", "sec": "await", "dates": "22 Dec – 24 Dec, 2026", "badge": "Listing on 30 Dec", "price": "₹129–136", "lot": "110", "subs": "6.52x", "subslabel": "Final", "size": "₹134.64 Cr", "gmp": "₹2–3", "gmppct": "+1.5–2.2%", "est": "₹138–139", "flames": 2}, {"slug": "sagar-defence-engineering", "name": "Sagar Defence Engineering", "ini": "SD", "typ": "mainboard", "sec": "await", "dates": "22 Dec – 24 Dec, 2026", "badge": "Listing on 30 Dec", "price": "₹93–98", "lot": "153", "subs": "1.74x", "subslabel": "Final", "size": "₹3,409.29 Cr", "gmp": "₹0.50", "gmppct": "+0.5%", "est": "₹98.50", "flames": 1}, {"slug": "maharaja-polyfab", "name": "Maharaja Polyfab", "ini": "MP", "typ": "sme", "sec": "await", "dates": "22 Dec – 24 Dec, 2026", "badge": "Listing on 30 Dec", "price": "₹84 fixed", "lot": "1,600", "subs": "1.32x", "subslabel": "Final", "size": "₹47.47 Cr", "gmp": "₹0", "gmppct": "0%", "est": "₹84", "flames": 1}, {"slug": "ndr-invit-trust", "name": "NDR InvIT Trust", "ini": "NDR", "typ": "mainboard", "sec": "await", "dates": "18 Dec – 22 Dec, 2026", "badge": "Listing on 31 Dec", "price": "₹144–145", "lot": "103", "subs": "1.29x", "subslabel": "Final", "size": "₹755.21 Cr", "gmp": "₹0", "gmppct": "0%", "est": "₹145", "flames": 1}];
(function(){
 var host=document.getElementById('ipoCards'); if(!host) return;
 function flames(n){var s='';for(var i=1;i<=5;i++)s+='<span class="'+(i<=n?'':'off')+'">\uD83D\uDD25</span>';return s;}
 function card(c){
  var type=c.typ==='sme'?'SME':'Mainboard';
  var btns='<a class="ipocard-btn" href="ipo-analysis-'+c.slug+'.html">View Analysis</a>';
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
  +'<div class="ipocard-gmp">GMP: <b>'+c.gmppct+'</b> &nbsp;'+c.gmp+'<span class="unoff">UNOFFICIAL</span></div>'
  +'<div class="ipocard-est">\u2728 Listing Estimate* <b>'+c.est+'</b><small>per share<br>*estimate hai, guarantee nahi</small></div>'
  +'<div class="ipocard-btns">'+btns+'</div></article>';
 }
 function section(sec,title,dot){
  var list=IPO_CARDS.filter(function(c){return c.sec===sec;});
  return '<div class="ipocards-block" data-sec="'+sec+'"><div class="ipocards-sec"><i class="'+dot+'"></i>'+title+' <b>'+list.length+'</b></div>'
  +'<div class="ipocards-grid">'+list.map(card).join('')+'</div></div>';
 }
 host.innerHTML='<section class="ipocards"><div class="ipocards-head"><h3>Current IPO <span class="ipocards-active">'+IPO_CARDS.length+' Active</span></h3>'
 +'<div class="ipocards-filter" role="tablist"><button class="on" data-f="all">All</button><button data-f="mainboard">Mainboard</button><button data-f="sme">SME</button></div></div>'
 +section('live','Live &amp; Applicable','dot-live')
 +section('await','Awaiting Allotment &amp; Listing','dot-await')
 +'<p class="ipocards-note">Subscription aur GMP 29 December 2026 shaam tak ke approx aakde hain, din bhar badalte hain. <b>GMP unofficial hai</b> — SEBI is par bharosa na karne ki salah deta hai, listing gain ki koi guarantee nahi. Flame sirf demand (subscription) ka sanket hai, apply/avoid ki salah nahi. Ye jaankari hai, investment advice nahi.</p></section>';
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
