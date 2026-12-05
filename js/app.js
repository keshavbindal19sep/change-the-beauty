const $=s=>document.querySelector(s);
const categories={
 makeup:[["Rose Lip","#c75a83","saturate(1.18) hue-rotate(-8deg)"],["Berry Lip","#7d294d","saturate(1.28) hue-rotate(12deg)"],["Peach Glow","#e99a83","sepia(.14) saturate(1.12)"],["Soft Blush","#e8a0ad","saturate(1.1)"],["Lavender Eyes","#9270b0","hue-rotate(9deg) saturate(1.12)"],["Golden Glow","#d6ae69","sepia(.2) saturate(1.15)"]],
 hair:[["Chocolate","#4b2c35","sepia(.12)"],["Honey Blonde","#c79a50","sepia(.32) saturate(1.18) brightness(1.04)"],["Wine Red","#762e4d","hue-rotate(-15deg) saturate(1.25)"],["Midnight","#25243b","brightness(.86) saturate(.85)"],["Chestnut","#86533c","sepia(.2) saturate(1.12)"],["Rose Brown","#a76a79","hue-rotate(-8deg) saturate(1.12)"]],
 outfits:[["Sky Princess","#8ecff0","hue-rotate(145deg) saturate(1.25)"],["Wine Glam","#702b49","none"],["Cloud White","#fff7fb","brightness(1.18) saturate(.62)"],["Lilac Dream","#b5a0d7","hue-rotate(38deg) saturate(1.08)"],["Rose Party","#e69ab9","hue-rotate(-22deg) saturate(1.2)"],["Mint Chic","#9bcdbd","hue-rotate(85deg) saturate(1.05)"]],
 nails:[["Sky Blue","#8ecff0","hue-rotate(145deg)"],["Wine Red","#702b49","hue-rotate(-15deg)"],["Pearl","#fff7fb","brightness(1.12)"],["Lilac","#b5a0d7","hue-rotate(35deg)"],["Rose","#e69ab9","hue-rotate(-22deg)"],["Mint","#9bcdbd","hue-rotate(85deg)"]],
 extras:[["Pearl Set","#f7e8ef","brightness(1.06)"],["Gold Shine","#d6ae69","sepia(.1)"],["Silver Star","#c5d5df","saturate(.75)"],["Wine Bag","#702b49","hue-rotate(-12deg)"],["Sky Shades","#8ecff0","hue-rotate(135deg)"],["Heart Clip","#e69ab9","hue-rotate(-18deg)"]]
};
const keys=Object.keys(categories);let activeTab="makeup",soundOn=true,musicOn=false,audio=null,musicTimer=null,musicStep=0;
const blank=()=>({makeup:null,hair:null,outfits:null,nails:null,extras:null});
let state=blank();
function audioContext(){audio??=new(window.AudioContext||window.webkitAudioContext)();if(audio.state==="suspended")audio.resume();return audio}
function tone(freq=660,duration=.09,volume=.025){if(!soundOn)return;try{const c=audioContext(),o=c.createOscillator(),g=c.createGain();o.type="sine";o.frequency.value=freq;g.gain.setValueAtTime(volume,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+duration);o.connect(g);g.connect(c.destination);o.start();o.stop(c.currentTime+duration)}catch(e){}}
function click(){tone(560,.06,.02);setTimeout(()=>tone(820,.07,.012),55)}
function musicStart(){if(musicTimer||!musicOn)return;const notes=[523.25,659.25,783.99,659.25,587.33,698.46,880,698.46];musicTimer=setInterval(()=>{if(!musicOn)return;const c=audioContext(),o=c.createOscillator(),g=c.createGain();o.type="sine";o.frequency.value=notes[musicStep++%notes.length];g.gain.setValueAtTime(.0001,c.currentTime);g.gain.linearRampToValueAtTime(.012,c.currentTime+.03);g.gain.exponentialRampToValueAtTime(.0001,c.currentTime+.28);o.connect(g);g.connect(c.destination);o.start();o.stop(c.currentTime+.3)},360)}
function musicStop(){musicOn=false;clearInterval(musicTimer);musicTimer=null;$("#music").textContent="♫ OFF"}
function toast(s){const el=$("#toast");el.textContent=s;el.classList.add("show");clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove("show"),1700)}
function saveState(){try{localStorage.setItem("ctb-look-state",JSON.stringify(state))}catch(e){toast("Could not save on this device")}}
function combinedFilter(){const selected=keys.map(k=>state[k]).filter(Boolean).map(x=>x[2]).filter(x=>x&&x!=="none");return [...selected,"drop-shadow(0 12px 16px #702b4920)"].join(" ")}
function refreshAvatar(){const ch=$("#character");ch.style.filter=combinedFilter();ch.dataset.makeover=keys.filter(k=>state[k]).join(" ");const chosen=keys.filter(k=>state[k]).map(k=>state[k][0]);$("#look").textContent=chosen.length?chosen.join(" • "):"New Look";$("#look").title=chosen.join(", ")}
function apply(tab,item){state[tab]=item;refreshAvatar();saveState();renderOptions();toast(item[0]+" selected")}
function renderOptions(){const box=$("#options");box.innerHTML="";categories[activeTab].forEach(item=>{const b=document.createElement("button"),sw=document.createElement("i");b.type="button";b.dataset.name=item[0];sw.className="swatch";sw.style.background=item[1];b.append(sw,document.createTextNode(item[0]));if(state[activeTab]?.[0]===item[0])b.classList.add("selected");b.addEventListener("click",()=>{click();apply(activeTab,item)});box.append(b)})}
function show(tab){activeTab=tab;$("#title").textContent=tab.toUpperCase();document.querySelectorAll("nav button").forEach(b=>b.classList.toggle("active",b.dataset.tab===tab));renderOptions()}
function restore(){try{const parsed=JSON.parse(localStorage.getItem("ctb-look-state")||"{}");keys.forEach(k=>{const saved=parsed[k];state[k]=saved&&categories[k].some(x=>x[0]===saved[0])?categories[k].find(x=>x[0]===saved[0]):null})}catch(e){state=blank()}refreshAvatar()}
document.querySelectorAll("nav button").forEach(b=>b.addEventListener("click",()=>{click();show(b.dataset.tab)}));
$("#music").addEventListener("click",()=>{click();if(musicOn)musicStop();else{musicOn=true;$("#music").textContent="♫ ON";musicStart()}});
$("#sound").addEventListener("click",()=>{soundOn=!soundOn;$("#sound").textContent=soundOn?"🔊":"🔇";if(soundOn)click()});
$("#surprise").addEventListener("click",()=>{click();const tab=keys[Math.floor(Math.random()*keys.length)],item=categories[tab][Math.floor(Math.random()*categories[tab].length)];show(tab);apply(tab,item)});
$("#reset").addEventListener("click",()=>{click();state=blank();refreshAvatar();saveState();show(activeTab);toast("Look reset")});
$("#save").addEventListener("click",()=>{click();saveState();toast("Your look is saved on this device")});
restore();show("makeup");
