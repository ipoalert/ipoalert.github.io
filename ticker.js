/* IPO Alert live ticker ribbon — Moneycontrol pricefeed (direct) + Yahoo proxy fallback.
   Index codes: NIFTY in;NSX, SENSEX in;SEN, BANK NIFTY in;nbx (inidicesindia endpoint).
   Tata Motors = TMPV (demerger ke baad), Moneycontrol sc_id TEL.
   29 Dec 2026 live verify: in;SEN aur TEL dono sahi hain (SENSEX/TMPV data milta hai);
   semicolon URL me %3B encoded hi rakho, bina encode kiye API "No data found" deta hai.
   Ek MC try fail ho jaye to cache-buster ke saath dobara MC, phir equities ke liye
   BSE pricefeed, uske baad hi Yahoo proxy — taaki koi item dash par na atke. */
(function(){
/* [Yahoo symbol, label, Moneycontrol code (direct CORS source, null if none), alternate Yahoo symbol] */
var syms=[["^NSEI","NIFTY 50","in;NSX",null],["^BSESN","SENSEX","in;SEN",null],["^NSEBANK","BANK NIFTY","in;nbx",null],["RELIANCE.NS","RELIANCE","RI","500325.BO"],["TCS.NS","TCS","TCS","532540.BO"],["HDFCBANK.NS","HDFC BANK","HDF01","500180.BO"],["INFY.NS","INFOSYS","IT","500209.BO"],["SBIN.NS","SBI","SBI","500112.BO"],["ITC.NS","ITC","ITC","500875.BO"],["LT.NS","L&T","LT","500510.BO"],["ICICIBANK.NS","ICICI BANK","ICI02","532174.BO"],["TMPV.NS","TATA MOTORS","TEL","500570.BO"]];
var proxies=["https://api.allorigins.win/raw?url=","https://api.codetabs.com/v1/proxy?quest=","https://api.allorigins.win/get?url="];
var got={}, cache={};
try{localStorage.removeItem("ipoTickerV2");localStorage.removeItem("ipoTickerV3");localStorage.removeItem("ipoTickerV4")}catch(e){}
try{cache=JSON.parse(localStorage.getItem("ipoTickerV5")||"{}")}catch(e){cache={}}
function fmt(n){return n.toLocaleString("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2})}
function tickHtml(s,p,prev){var ch=p-prev,pc=prev?ch/prev*100:0;
  return '<span class="tick"><b>'+s[1]+'</b> '+fmt(p)+' <span class="'+(ch>=0?"up":"down")+'">'+(ch>=0?"▲":"▼")+' '+fmt(Math.abs(ch))+' ('+Math.abs(pc).toFixed(2)+'%)</span></span>';}
var FALLBACK={'^NSEI':'<span class="tick"><b>NIFTY 50</b> 25,310</span>','^BSESN':'<span class="tick"><b>SENSEX</b> 82,249</span>'};
var items=syms.map(function(s){var c=cache[s[0]];
  if(c&&c.p>0&&c.prev>0&&(Date.now()-c.ts)<4*864e5){got[s[0]]=1;return tickHtml(s,c.p,c.prev)}
  return FALLBACK[s[0]]||'';});
function render(){var el=document.getElementById("tickerTrack");if(!el)return;
  var html=items.filter(Boolean).join('<span class="tick-sep">•</span>');
  el.innerHTML=html+'<span class="tick-sep">•</span>'+html;}
function save(){try{localStorage.setItem("ipoTickerV5",JSON.stringify(cache))}catch(e){}}
function fetchT(u,ms){var c=new AbortController();var t=setTimeout(function(){c.abort()},ms);
  return fetch(u,{signal:c.signal}).then(function(r){clearTimeout(t);if(!r.ok)throw new Error(r.status);return r.text()})}
function parseJson(txt){var j=JSON.parse(txt);
  if(j&&typeof j.contents==="string")return JSON.parse(j.contents);
  return j;}
function yahooUrl(sym,idx){var host=(idx%2)?"query2":"query1";
  return "https://"+host+".finance.yahoo.com/v8/finance/chart/"+encodeURIComponent(sym)+"?interval=1d&range=1d&_="+Date.now();}
function one(idx){
  var s=syms[idx], tries=[];
  if(s[2]){var mcUrl=s[2].indexOf("in;")===0?"https://priceapi.moneycontrol.com/pricefeed/notapplicable/inidicesindia/in%3B"+s[2].slice(3):"https://priceapi.moneycontrol.com/pricefeed/nse/equitycash/"+s[2];
    tries.push({kind:"mc",url:mcUrl});
    tries.push({kind:"mc",url:mcUrl+"?_="+Date.now()});
    if(s[2].indexOf("in;")!==0)tries.push({kind:"mc",url:"https://priceapi.moneycontrol.com/pricefeed/bse/equitycash/"+s[2]});}
  proxies.forEach(function(p,i){tries.push({kind:"yahoo",url:proxies[(idx+i)%proxies.length]+encodeURIComponent(yahooUrl(s[0],idx))})});
  if(s[3])proxies.forEach(function(p,i){tries.push({kind:"yahoo",url:proxies[(idx+i)%proxies.length]+encodeURIComponent(yahooUrl(s[3],idx+1))})});
  function attempt(n){
    if(n>=tries.length){render();return} /* fail par static fallback rehta hai, dash/loading nahi */
    fetchT(tries[n].url,7000).then(function(txt){
      var j=parseJson(txt), p, prev;
      if(tries[n].kind==="mc"){p=parseFloat(j.data.pricecurrent);prev=parseFloat(j.data.priceprevclose);}
      else{var m=j.chart.result[0].meta;p=m.regularMarketPrice;prev=m.chartPreviousClose||m.previousClose;}
      if(!(p>0&&prev>0)||Math.abs(p-prev)/prev>0.3)throw new Error("bad price");
      got[s[0]]=1;cache[s[0]]={p:p,prev:prev,ts:Date.now()};save();
      items[idx]=tickHtml(s,p,prev);render();
    }).catch(function(){attempt(n+1)});
  }
  attempt(0);
}
function load(onlyMissing){render();
  var order=syms.map(function(s,i){return i}).sort(function(a,b){
    return (got[syms[a][0]]?1:0)-(got[syms[b][0]]?1:0);});
  var k=0;
  order.forEach(function(i){if(onlyMissing&&got[syms[i][0]])return;
    setTimeout(function(){one(i)},(k++)*150)});}
load(false);
[15000,35000,60000,90000].forEach(function(ms){setTimeout(function(){load(true)},ms)});
setInterval(function(){load(false)},120000);
})();
