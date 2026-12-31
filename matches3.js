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
 let box=document.getElementById("okvList");box.innerHTML="Loading matches...";
 let html="";
 for(let [name,id] of L){
  try{
   let r=await fetch("https://www.thesportsdb.com/api/v1/json/123/eventsnextleague.php?id="+id);
   let j=await r.json();let ev=(j.events||[]).slice(0,10);
   html+="<h3 style='margin:18px 12px 8px'>"+name+"</h3>";
   if(!ev.length)html+="<p style='margin:12px'>No upcoming match</p>";
   ev.forEach(e=>{
    let h=e.strHomeTeam,a=e.strAwayTeam;
    let btn=p=>"<button onclick=\"okvPick('"+e.idEvent+"','"+h.replace(/'/g,"")+"','"+a.replace(/'/g,"")+"','"+p+"')\" style='margin:3px;padding:8px;border:0;border-radius:8px;background:#f59e0b;font-weight:bold'>"+p+"</button>";
    html+="<div style='background:#1f2937;color:#fff;padding:12px;border-radius:12px;margin:8px 12px'>"
    +"<div style='display:flex;justify-content:space-between;align-items:center;text-align:center'>"
    +"<div style='flex:1'><img src='"+(e.strHomeTeamBadge||"")+"' width='45'><br>"+h+"</div><b>VS</b>"
    +"<div style='flex:1'><img src='"+(e.strAwayTeamBadge||"")+"' width='45'><br>"+a+"</div></div>"
    +"<div style='text-align:center;opacity:.8;margin:6px'>"+e.dateEvent+" "+(e.strTime||"")+"</div>"
    +"<div style='text-align:center'><b>Make Today Pick:</b><br>"
    +btn("Home Win")+btn("Draw")+btn("Away Win")+btn("Over 2.5")+btn("Under 2.5")
    +"</div></div>";
   });
  }catch(e){html+="<p style='margin:12px'>"+name+" no load</p>";}
 }
 box.innerHTML=html;check();
}
check();
