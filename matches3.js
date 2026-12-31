var nav=document.querySelector("nav")||document.body;
var b=document.createElement("button");b.textContent="Matches";
b.style.cssText="background:none;border:0;color:inherit;font:inherit";
nav.appendChild(b);
var d=document.createElement("div");d.id="okvPage";d.style.display="none";
d.innerHTML="<h2 style='text-align:center'>⚽ Matches</h2><div id='okvList'></div>";
document.body.appendChild(d);
b.onclick=function(){
 document.querySelectorAll("main,section,.page").forEach(x=>x.style.display="none");
 var old=document.getElementById("matchesPage");if(old)old.style.display="none";
 d.style.display="block";window.scrollTo(0,0);load();
};
const L=[["Premier League",4328],["La Liga",4335],["Champions League",4480]];
const KEY="okv_pick";
let pick=JSON.parse(localStorage.getItem(KEY)||"null");
function result(p,hs,as){
 if(hs==null||as==null)return "Pending ⏳";hs=+hs;as=+as;let w=false;
 if(p.pick=="Home Win")w=hs>as;
 if(p.pick=="Draw")w=hs==as;
 if(p.pick=="Away Win")w=as>hs;
 if(p.pick=="Over 2.5")w=(hs+as)>2;
 if(p.pick=="Under 2.5")w=(hs+as)<3;
 return w?"Win ✅":"Lost ❌";
}
async function check(){
 if(!pick)return;
 try{
  let r=await fetch("https://www.thesportsdb.com/api/v1/json/123/lookupevent.php?id="+pick.id);
  let j=await r.json();let e=j.events&&j.events[0];
  if(e){pick.status=result(pick,e.intHomeScore,e.intAwayScore);
   if(e.intHomeScore!=null)pick.score=e.intHomeScore+" - "+e.intAwayScore;
   localStorage.setItem(KEY,JSON.stringify(pick));}
 }catch(e){}
 showPick();
}
function showPick(){
 document.querySelectorAll(".okv-today").forEach(x=>x.remove());
 if(!pick)return;
 let txt=pick.home+" vs "+pick.away+" • "+pick.pick+" • "+pick.status+(pick.score?" • "+pick.score:"");
 let x=document.createElement("div");x.className="okv-today";
 x.style.cssText="background:#111827;color:#fff;padding:14px;border-radius:14px;margin:12px;font-weight:bold;text-align:center";
 x.textContent="👑 TODAY PICK: "+txt;d.prepend(x);
 document.querySelectorAll("*").forEach(el=>{
  if(el.children.length==0&&el.textContent.trim()=="Over 2.5 Goals")el.textContent=txt;
 });
}
window.okvPick=function(id,home,away,p){
 pick={id:id,home:home,away:away,pick:p,status:"Pending ⏳"};
 localStorage.setItem(KEY,JSON.stringify(pick));showPick();
 alert("Today Pick saved 👑\n"+home+" vs "+away+"\n"+p+" • Pending ⏳");
};
async function load(){
let box=document.getElementById("okvList");
if(!box)return;
box.innerHTML="<p style='text-align:center'>Loading matches...</p>";
let codes={"Premier League":"eng.1","La Liga":"esp.1","Champions League":"uefa.champions"};
let fmt=d=>d.toISOString().slice(0,10).replaceAll("-","");
let now=new Date(),end=new Date(Date.now()+7*864e5);
let html="";
for(let [name,id] of L){
try{
let r=await fetch("https://site.api.espn.com/apis/site/v2/sports/soccer/"+codes[name]+"/scoreboard?dates="+fmt(now)+"-"+fmt(end));
let d=await r.json();
html+="<h3 style='text-align:center;color:#FFD700;margin:18px 0 8px'>"+name+"</h3>";
let ev=(d.events||[]).slice(0,10);
if(!ev.length)html+="<p style='margin:12px'>No match this week</p>";
ev.forEach(e=>{
let c=e.competitions[0].competitors;
let h=c[0].team.displayName,a=c[1].team.displayName;
html+="<div style='background:#111;border:1px solid #FFD700;border-radius:14px;padding:14px;margin:12px'>"
+"<div style='display:flex;justify-content:space-between;align-items:center;text-align:center'>"
+"<div style='flex:1'><img src='"+(c[0].team.logo||"")+"' width='45'><br>"+h+"</div><b>VS</b>"
+"<div style='flex:1'><img src='"+(c[1].team.logo||"")+"' width='45'><br>"+a+"</div></div>"
+"<div style='text-align:center;opacity:.8;margin:6px'>"+e.date.slice(0,10)+" "+e.date.slice(11,16)+"</div>"
+"<div style='text-align:center'><b>Make Today Pick:</b><br>"
+btn("Home Win")+btn("Draw")+btn("Away Win")+btn("Over 2.5")+btn("Under 2.5")
+"</div></div>";
});
}catch(e){html+="<p style='margin:12px'>"+name+" no load</p>";}
}
box.innerHTML=html;check();
}
load();
