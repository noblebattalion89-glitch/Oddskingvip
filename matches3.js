const L=[["Premier League",4328],["La Liga",4335],["Champions League",4480]];

function btn(p){
let done=localStorage.getItem("okv");
return "<button onclick=\"pick(this,'"+p+"')\" style='background:#FFD700;color:#000;border:0;border-radius:20px;padding:8px 12px;margin:4px;font-weight:bold'>"+p+"</button>";
}

function pick(el,p){
localStorage.setItem("okv",p);
document.querySelectorAll("#okvList button").forEach(b=>b.style.opacity=".45");
el.style.opacity="1";
el.style.background="#00c853";
showPick();
}

function check(){
let p=localStorage.getItem("okv");
if(!p)return;
document.querySelectorAll("#okvList button").forEach(b=>{
if(b.textContent===p){b.style.background="#00c853";}
});
showPick();
}

function showPick(){
let p=localStorage.getItem("okv");
let box=document.getElementById("okvList");
if(p&&box&&!document.getElementById("myPick")){
box.insertAdjacentHTML("afterbegin","<p id='myPick' style='text-align:center;color:#FFD700'><b>Your Pick: "+p+"</b></p>");
}
}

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
if(!ev.length)html+="<p style='margin:12px;text-align:center'>No match this week</p>";
ev.forEach(e=>{
let c=e.competitions[0].competitors;
let home=c.find(x=>x.homeAway==="home")||c[0];
let away=c.find(x=>x.homeAway==="away")||c[1];
let h=home.team.displayName,a=away.team.displayName;
html+="<div style='background:#111;border:1px solid #FFD700;border-radius:14px;padding:14px;margin:12px;color:#fff'>"
+"<div style='display:flex;justify-content:space-between;align-items:center;text-align:center'>"
+"<div style='flex:1'><img src='"+(home.team.logo||"")+"' width='50' height='50'><br><b>"+h+"</b></div>"
+"<b style='color:#FFD700'>VS</b>"
+"<div style='flex:1'><img src='"+(away.team.logo||"")+"' width='50' height='50'><br><b>"+a+"</b></div></div>"
+"<div style='text-align:center;opacity:.8;margin:8px'>"+e.date.slice(0,10)+" "+e.date.slice(11,16)+" UTC</div>"
+"<div style='text-align:center'><b>Make Today Pick:</b><br>"
+btn("Home Win")+btn("Draw")+btn("Away Win")+btn("Over 2.5")+btn("Under 2.5")
+"</div></div>";
});
}catch(e){
html+="<h3 style='text-align:center;color:#FFD700'>"+name+"</h3><p style='margin:12px;text-align:center'>"+name+" no load</p>";
}
}
box.innerHTML=html;
check();
}

load();
