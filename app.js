var TIP="Over 2.5 Goals @ 1.85";
var VIP_CODES="Booking Code: COMING SOON<br><br>Admin go update code here.";
function hash(s){var h=5381;for(var i=0;i<s.length;i++){h=((h<<5)+h+s.charCodeAt(i))>>>0}return h.toString(36).toUpperCase()}
var taps=0;
document.getElementById("logo").onclick=function(){taps++;setTimeout(function(){taps=0},3000);if(taps>=5){taps=0;var p=prompt("Admin password");if(p==="OddsKing2026"){showPage("admin")}else if(p){alert("Wrong password")}}};
var myDevice=localStorage.getItem("deviceId");
if(!myDevice){myDevice="OKD-"+Math.random().toString(36).slice(2,8).toUpperCase();localStorage.setItem("deviceId",myDevice)}
document.getElementById("deviceId").innerText=myDevice;
function buy(plan){var t="Hello OddsKing VIP, I want buy "+plan+". My Device ID na "+myDevice+". I go send payment screenshot.";alert(plan+" - Foday Kromah - MTN +231888815433 - Orange +231777142512 - BNB +231880709432 - USDT TRC20 TZ29jXatkNRCauGQzUhaLGEik8wRBiKSDm");window.open("https://wa.me/231880709432?text="+encodeURIComponent(t),"_blank")}
function makeCode(d,dev){var e=(Date.now()+d*86400000).toString(36).toUpperCase();return "OK-"+d+"-"+e+"-"+hash("OKVIP"+e+d+dev).slice(0,6)}
function genCode(){var d=+document.getElementById("plan").value;var dev=document.getElementById("custDevice").value.trim().toUpperCase();if(!dev){alert("Enter Device ID");return}document.getElementById("genOut").innerText="Code: "+makeCode(d,dev)}
function msg(t){document.getElementById("actMsg").innerText=t}
function activate(){var a=document.getElementById("actCode").value.trim().toUpperCase().split("-");if(a.length!=4){msg("Invalid code");return}var exp=parseInt(a[2],36);if(hash("OKVIP"+a[2]+a[1]+myDevice).slice(0,6)!==a[3]){msg("Invalid code for this phone");return}if(Date.now()>exp){msg("Code expired");return}localStorage.setItem("vipExp",exp);msg("VIP activated");checkVIP()}
function checkVIP(){var exp=+localStorage.getItem("vipExp");if(exp&&Date.now()<exp){var d=new Date(exp).toLocaleDateString();document.getElementById("vipStatus").innerText="VIP: Active until "+d;document.getElementById("accStatus").innerText="VIP active until "+d;document.getElementById("pick").innerText=TIP;document.getElementById("codeBox").innerHTML=VIP_CODES;document.getElementById("unlockBtn").style.display="none"}}
checkVIP();
