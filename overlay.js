(() => {
const ID="msk-assistant-v5";
const prev=document.getElementById(ID); if(prev){prev.remove();return;}
const root=document.createElement("div");root.id=ID;
root.style.cssText="all:initial;position:fixed;inset:0;z-index:2147483647;font-family:Arial,sans-serif;color:white";
const style=document.createElement("style");style.textContent=`
#${ID},#${ID} *{box-sizing:border-box}
#${ID} .bg{position:absolute;inset:0;overflow:hidden;background:radial-gradient(ellipse at 10% 10%,#ff315955,transparent 34%),radial-gradient(ellipse at 90% 90%,#844cff66,transparent 35%),linear-gradient(135deg,#080b18,#19112e 55%,#080d1b)}
#${ID} .grid{position:absolute;inset:-40%;opacity:.12;transform:rotate(-16deg);background:repeating-linear-gradient(0deg,transparent 0 32px,#fff 33px 34px),repeating-linear-gradient(90deg,transparent 0 32px,#fff 33px 34px)}
#${ID} .ticker{position:absolute;white-space:nowrap;font-size:clamp(26px,4vw,55px);font-weight:1000;letter-spacing:3px;color:#ffffff17;transform:rotate(-12deg);animation:mskslide 14s linear infinite}
#${ID} .t1{top:7%;left:-10%}#${ID} .t2{bottom:7%;left:-15%;color:#ff53751b;animation-direction:reverse}
@keyframes mskslide{to{translate:150px 0}}
#${ID} .side{position:absolute;top:0;bottom:0;width:min(225px,19vw);display:flex;flex-direction:column;justify-content:space-evenly;gap:9px;padding:12px;pointer-events:none}
#${ID} .left{left:0}#${ID} .right{right:0;align-items:flex-end}
#${ID} .chip{max-width:100%;padding:10px 12px;border:1px solid #ffffff38;border-radius:11px;background:#ffffff18;box-shadow:0 8px 25px #0008;font-size:11px;line-height:1.35;font-weight:900;animation:wiggle 2.4s ease-in-out infinite alternate}
#${ID} .chip:nth-child(2n){color:#ffc0d0;border-color:#ff739a55;animation-delay:-1s}
@keyframes wiggle{to{transform:translate(3px,2px) rotate(1deg)}}
#${ID} .center{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:15px;overflow:auto}
#${ID} .panel{width:min(690px,94vw);max-height:94vh;overflow:auto;padding:clamp(18px,3vw,31px);border-radius:23px;border:1px solid #ffffff35;background:linear-gradient(145deg,#1b2441f7,#0b1022fa);box-shadow:0 30px 120px #000d,0 0 65px #ff47782b;backdrop-filter:blur(16px);animation:enter .5s ease both}
@keyframes enter{from{opacity:0;transform:translateY(25px) scale(.94)}to{opacity:1;transform:none}}
#${ID} .head{display:flex;justify-content:space-between;align-items:center;margin-bottom:18px}
#${ID} .brand{display:flex;align-items:center;gap:11px}.logo{width:44px;height:44px;border-radius:13px;display:grid;place-items:center;background:linear-gradient(135deg,#ff4778,#895aff);font-weight:1000}
#${ID} .brandname{font-weight:900;font-size:15px}.sub{font-size:10px;color:#9eabc9;margin-top:4px}
#${ID} button{cursor:pointer;font-family:inherit}
#${ID} .close{width:36px;height:36px;border:1px solid #536080;border-radius:10px;background:#27314d;color:white;font-size:22px}
#${ID} .tag{display:inline-block;padding:7px 10px;border-radius:25px;border:1px solid #ff668a66;background:#ff47781c;color:#ffa0b8;font-size:9px;font-weight:900;letter-spacing:1px}
#${ID} h1{font-size:clamp(28px,5vw,42px);line-height:1.04;letter-spacing:-1.5px;margin:15px 0 9px}
#${ID} .intro{color:#bbc5df;font-size:12px;line-height:1.65;margin:0 0 15px}
#${ID} .script{padding:17px 19px;border:1px solid #ffffff20;border-radius:15px;background:#ffffff09;color:#e7ebf8;font-size:12.5px;line-height:1.75}
#${ID} .script p{margin:0 0 11px}#${ID} .script p:last-child{margin:0}#${ID} strong{color:white}
#${ID} .punch{margin-top:14px;padding:15px 17px;border-left:4px solid #ff628b;border-radius:0 12px 12px 0;background:linear-gradient(90deg,#ff477820,#8a55ff12);font-size:16px;font-weight:900;line-height:1.5}
#${ID} .toolbar{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:17px}
#${ID} .hint{font-size:9px;color:#8c99b8}.actions{display:flex;gap:8px}
#${ID} .sound,#${ID} .done{border:0;border-radius:10px;padding:11px 13px;font-size:10px;font-weight:900}
#${ID} .sound{background:#293653;color:#e6edff;border:1px solid #566383}#${ID} .done{background:linear-gradient(135deg,#ff4778,#925aff);color:white}
@media(max-width:700px){#${ID} .side{width:12vw;padding:4px}#${ID} .chip{font-size:8px;padding:6px 5px;overflow-wrap:anywhere}#${ID} .center{padding:6px}#${ID} .panel{width:97vw;padding:16px}}
`;
root.appendChild(style);
const bg=document.createElement("div");bg.className="bg";bg.innerHTML=`
<div class="grid"></div><div class="ticker t1">ROAST MODE ACTIVATED • BHAI PLEASE • EXPECTATION OVERLOAD • </div><div class="ticker t2">404 AKAL NOT FOUND • FILE CONTENT ZERO • DOSTI SUPPORT • </div>
<aside class="side left"><div class="chip">⚠ BHAI, REQUEST KI QUALITY CHECK KARWA LE</div><div class="chip">SYSTEM ALERT: LOGIC OFFLINE</div><div class="chip">TERI DEMAND DEKH KAR CALCULATOR HANG</div><div class="chip">MEHNAT.EXE HAS STOPPED WORKING</div><div class="chip">FREE SERVICE KA UNLIMITED PLAN NAHI</div></aside>
<aside class="side right"><div class="chip">EXPECTATIONS: 100% / CONTRIBUTION: 0%</div><div class="chip">FILE SIZE: HAWA + CONFIDENCE</div><div class="chip">SHARAM STATUS: UNAVAILABLE</div><div class="chip">PLEASE INSERT COMMON SENSE</div><div class="chip">DOSTI HAI, CUSTOMER CARE NAHI</div></aside>`;
const center=document.createElement("div");center.className="center";
center.innerHTML=`
<section class="panel" role="dialog" aria-modal="true" aria-label="MSK Assistant Hinglish roast">
<div class="head"><div class="brand"><div class="logo">MSK</div><div><div class="brandname">MSK Assistant</div><div class="sub">Friendship Support • Official Roast Division</div></div></div><button class="close" aria-label="Close">×</button></div>
<div class="tag">⚠ FRIENDSHIP AUDIT COMPLETE</div><h1>Bhai, Tere Liye<br>Ek Special File Hai.</h1>
<p class="intro">Your request has been reviewed by our highly qualified department of dosti, drama aur free ki demands.</p>
<div class="script">
<p><strong>Dear Dost,</strong></p>
<p>Tu ne mujhse file maangi thi, toh maine socha ki is baar kuch aisa banaun jo teri expectations ke level ka ho. Kaafi research ki, dimaag lagaya, system ko scan kiya… aur finally samajh aaya ki tujhe exactly kya chahiye.</p>
<p>Is file mein woh sab kuch hai jo teri request deserve karti hai:</p>
<p>• Content: <strong>0%</strong><br>• Mehnat: <strong>0%</strong><br>• Useful information: <strong>Not Found</strong><br>• Teri expectations: <strong>100%</strong><br>• Sharam: <strong>404 — Not Found</strong></p>
<p>Haan bhai, mujhe yaad hai tune kabhi meri help ki thi, aur uske liye genuinely thanks. Lekin iska matlab yeh thodi hai ki tune meri dosti ka lifetime subscription le rakha hai — woh bhi unlimited file delivery ke saath!</p>
<p>Maine file ko itna carefully prepare kiya hai ki ismein ek bhi extra cheez nahi daali. Na faltu data, na unnecessary details — bilkul teri request ki logic ki tarah: <strong>empty but confident.</strong></p>
<p>Hamari technical team ne bhi content dhoondhne ki koshish ki. Lekin file itni khaali thi ki search bar ne khud resignation de diya.</p></div>
<div class="punch">Bhai, yeh empty file nahi hai… yeh teri expectations ka mirror hai. Ek baar khud ko bhi dekh le. 😂</div>
<p class="intro" style="margin:13px 0 0">Agli baar kuch maangne se pehle apni request ke saath thodi logic bhi attach kar dena. Woh bhi free mein nahi milti!</p>
<div class="toolbar"><span class="hint">Quirky sound • volume safely limited • pause anytime</span><div class="actions"><button class="sound">Ⅱ PAUSE SOUND</button><button class="done">OK BHAI, JAL GAYA 😂</button></div></div>
</section>`;
bg.appendChild(center);root.appendChild(bg);document.documentElement.appendChild(root);

let ctx=null,timer=null,playing=false;
const soundBtn=root.querySelector(".sound");
function weirdBeep(){
 try{
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
  ctx=ctx||new AC();if(ctx.state==="suspended")ctx.resume();
  const t=ctx.currentTime,g=ctx.createGain(),o=ctx.createOscillator(),lfo=ctx.createOscillator(),lg=ctx.createGain(),f=ctx.createBiquadFilter();
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.03,t+.025);g.gain.exponentialRampToValueAtTime(.0001,t+.42);g.connect(ctx.destination);
  o.type="triangle";o.frequency.setValueAtTime(520,t);o.frequency.exponentialRampToValueAtTime(180,t+.18);o.frequency.exponentialRampToValueAtTime(760,t+.34);
  lfo.type="sine";lfo.frequency.value=13;lg.gain.value=85;lfo.connect(lg);lg.connect(o.frequency);f.type="lowpass";f.frequency.value=1500;o.connect(f);f.connect(g);
  o.start(t);lfo.start(t);o.stop(t+.44);lfo.stop(t+.44);
 }catch(_){}
}
function start(){if(playing)return;playing=true;weirdBeep();timer=setInterval(weirdBeep,1450);soundBtn.textContent="Ⅱ PAUSE SOUND";}
function pause(){playing=false;if(timer)clearInterval(timer);timer=null;soundBtn.textContent="▶ RESUME SOUND";}
soundBtn.addEventListener("click",()=>playing?pause():start());
// Attempt autoplay after the toolbar click; browser audio policy may still require an in-page click.
start();
function close(){pause();if(ctx)ctx.close().catch(()=>{});root.remove();document.removeEventListener("keydown",key,true);}
function key(e){if(e.key==="Escape")close();}
root.querySelector(".close").addEventListener("click",close);root.querySelector(".done").addEventListener("click",close);root.addEventListener("click",e=>{if(e.target===bg)close();});document.addEventListener("keydown",key,true);
})();