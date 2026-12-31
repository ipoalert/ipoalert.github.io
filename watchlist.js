/* IPO Alert Watchlist — sirf browser localStorage, koi login/server nahi.
   Daily update: naye IPO is array me jodein (slug, name, type, dates ISO, price). */
var IPO_WATCHLIST_DATA=[
 {slug:"conceptia-technologies",name:"Conceptia Technologies",type:"SME",price:"₹77–81",open:"2026-12-28",close:"2026-12-30",allotment:"2026-12-31",listing:"2027-01-04",page:"ipo-analysis-conceptia-technologies.html"},
 {slug:"shriram-food-industry",name:"Shriram Food Industry",type:"Mainboard",price:"₹52–57",open:"2026-12-28",close:"2026-12-30",allotment:"2026-12-31",listing:"2027-01-04",page:"ipo-analysis-shriram-food-industry.html"},
 {slug:"transline-technologies",name:"Transline Technologies",type:"Mainboard",price:"₹252–265",open:"2026-12-28",close:"2026-12-30",allotment:"2026-12-31",listing:"2027-01-04",page:"ipo-analysis-transline-technologies.html"},
 {slug:"oswal-cables",name:"Oswal Cables",type:"Mainboard",price:"₹100–106",open:"2026-12-28",close:"2026-12-30",allotment:"2026-12-31",listing:"2027-01-04",page:"ipo-analysis-oswal-cables.html"},
 {slug:"nexa-defence",name:"Nexa Defence",type:"SME",price:"₹119–125",open:"2027-01-07",close:"2027-01-11",allotment:"2027-01-12",listing:"2027-01-14",page:"nexa-defence-ipo.html"}
];
var WL_KEY='ipoalert-watchlist-v1';
function wlLoad(){try{return JSON.parse(localStorage.getItem(WL_KEY)||'[]')}catch(e){return[]}}
function wlSave(a){try{localStorage.setItem(WL_KEY,JSON.stringify(a))}catch(e){}}
function wlHas(slug){return wlLoad().indexOf(slug)>=0}
function wlToggle(slug){var a=wlLoad(),i=a.indexOf(slug);if(i>=0)a.splice(i,1);else a.push(slug);wlSave(a);wlPaint();return wlHas(slug)}
function wlPaint(){document.querySelectorAll('[data-watchlist]').forEach(function(b){
 var on=wlHas(b.getAttribute('data-watchlist'));
 b.textContent=on?'★ Watchlist me saved hai (hatane ke liye dabao)':'☆ Watchlist me Save karo';
 b.setAttribute('aria-pressed',on?'true':'false');});}
function wlDaysUntil(iso,today){var t=today?new Date(today):new Date();t.setHours(0,0,0,0);
 var d=new Date(iso+'T00:00:00');return Math.round((d-t)/86400000);}
function wlStatus(ipo,today){var t=today?new Date(today):new Date();t.setHours(0,0,0,0);
 function D(s){return new Date(s+'T00:00:00')}
 if(t<D(ipo.open))return{label:'Upcoming',next:'Open hone me '+wlDaysUntil(ipo.open,today)+' din bache'};
 if(t<=D(ipo.close))return{label:'Open hai',next:'Close hone me '+wlDaysUntil(ipo.close,today)+' din bache'};
 if(t<D(ipo.allotment))return{label:'Band ho gaya',next:'Allotment me '+wlDaysUntil(ipo.allotment,today)+' din bache'};
 if(t<D(ipo.listing))return{label:'Allotment ho gaya / aaj hai',next:'Listing me '+wlDaysUntil(ipo.listing,today)+' din bache'};
 if(t.getTime()===D(ipo.listing).getTime())return{label:'Listing aaj hai',next:'Aaj listing hai'};
 return{label:'List ho gaya',next:'Listing ho chuki hai'};}
function wlICS(ipo){function dt(s){return s.replace(/-/g,'')}
 function ev(date,title,desc){return ['BEGIN:VEVENT','UID:'+ipo.slug+'-'+date+'@ipoalert.in','DTSTAMP:20261231T000000Z',
  'DTSTART;VALUE=DATE:'+dt(date),'SUMMARY:'+title,'DESCRIPTION:'+desc+' https://ipoalert.in/'+ipo.page,
  'BEGIN:VALARM','TRIGGER:-PT9H','ACTION:DISPLAY','DESCRIPTION:'+title,'END:VALARM','END:VEVENT'].join('\r\n')}
 return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//IPO Alert//Watchlist//HI',
  ev(ipo.open,ipo.name+' IPO open hoga','IPO bidding shuru. Price band '+ipo.price+'.'),
  ev(ipo.close,ipo.name+' IPO close hoga','IPO bidding ka aakhri din.'),
  ev(ipo.allotment,ipo.name+' IPO allotment','Allotment status registrar/BSE/NSE par check karein.'),
  ev(ipo.listing,ipo.name+' IPO listing','Listing ka din.',''),
  'END:VCALENDAR'].join('\r\n');}
function wlDownloadICS(slug){var ipo=IPO_WATCHLIST_DATA.filter(function(x){return x.slug===slug})[0];if(!ipo)return;
 var blob=new Blob([wlICS(ipo)],{type:'text/calendar'});var a=document.createElement('a');
 a.href=URL.createObjectURL(blob);a.download=slug+'-ipo-reminder.ics';document.body.appendChild(a);a.click();a.remove();}
document.addEventListener('click',function(e){var b=e.target.closest?e.target.closest('[data-watchlist]'):null;
 if(b){wlToggle(b.getAttribute('data-watchlist'));if(window.wlRender)window.wlRender();}
 var c=e.target.closest?e.target.closest('[data-ics]'):null;if(c)wlDownloadICS(c.getAttribute('data-ics'));});
document.addEventListener('DOMContentLoaded',wlPaint);
