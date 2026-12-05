const $=s=>document.querySelector(s);
const categories={
 makeup:[["Rose Lip","#c75a83","hue-rotate(-18deg) saturate(1.5)"],["Berry Lip","#7d294d","hue-rotate(18deg) saturate(1.6)"],["Peach Glow","#e99a83","sepia(.3) saturate(1.25)"],["Soft Blush","#e8a0ad","hue-rotate(-8deg) saturate(1.4)"],["Lavender Eyes","#9270b0","hue-rotate(38deg) saturate(1.35)"],["Golden Glow","#d6ae69","sepia(.35) saturate(1.3)"]],
 hair:[["Chocolate","#4b2c35","sepia(.1) saturate(.8)"],["Honey Blonde","#c79a50","sepia(.8) saturate(1.7) brightness(1.1)"],["Wine Red","#762e4d","hue-rotate(-35deg) saturate(1.5)"],["Midnight","#25243b","brightness(.65) saturate(.8)"],["Chestnut","#86533c","sepia(.4) saturate(1.3)"],["Rose Brown","#a76a79","hue-rotate(-15deg) saturate(1.4)"]],
 outfits:[["Sky Princess","#8ecff0","hue-rotate(150deg) saturate(1.5)"],["Wine Glam","#702b49","none"],["Cloud White","#fff7fb","brightness(1.55) saturate(.25)"],["Lilac Dream","#b5a0d7","hue-rotate(55deg) saturate(1.3)"],["Rose Party","#e69ab9","hue-rotate(-28deg) saturate(1.5)"],["Mint Chic","#9bcdbd","hue-rotate(100deg) saturate(1.35)"]],
 nails:[["Sky Blue","#8ecff0","hue-rotate(145deg)"],["Wine Red","#702b49","hue-rotate(-15deg)"],["Pearl","#fff7fb","brightness(1.2)"],["Lilac","#b5a0d7","hue-rotate(35deg)"],["Rose","#e69ab9","hue-rotate(-22deg)"],["Mint","#9bcdbd","hue-rotate(85deg)"]],
 extras:[["Pearl Set","#f7e8ef","brightness(1.15)"],["Gold Shine","#d6ae69","sepia(.55)"],["Silver Star","#c5d5df","saturate(.5)"],["Wine Accessories","#702b49","hue-rotate(-12deg)"],["Sky Gems","#8ecff0","hue-rotate(135deg)"],["Pink Hearts","#e69ab9","hue-rotate(-18deg)"]]
};
const keys=Object.keys(categories),blank=()=>Object.fromEntries(keys.map(k=>[k,null]));
let activeTab="makeup",soundOn=true,musicOn=false,audio=null,musicTimer=null,musicStep=0,state=blank(),svgRoot=null;
const layerMap={hair:["hairBack","hairFront"],outfits:["dressLayer"],makeup:["makeupLayer"],extras:["crownLayer","earringsLayer","necklaceLayer"],nails:["nailsLayer"]};
function tone(freq=660,duration=.09,volume=.025){if(!soundOn)return;try{audio??=new(window.AudioContext||window.webkitAudioContext)();if(audio.state==="suspended")audio.resume();const o=audio.createOscillator(),g=audio.createGain();o.type="sine";o.frequency.value=freq;g.gain.setValueAtTime(volume,audio.currentTime);g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+duration);o.connect(g);g.connect(audio.destination);o.start();o.stop(audio.currentTime+duration)}catch(e){}}
function click(){tone(560,.06,.02);setTimeout(()=>tone(820,.07,.012),55)}
function musicStop(){musicOn=false;clearInterval(musicTimer);musicTimer=null;$("#music").textContent="♫ OFF"}
function musicStart(){if(musicTimer||!musicOn)return;const notes=[523,659,784,659,587,698,880,698];musicTimer=setInterval(()=>tone(notes[musicStep++%notes.length],.25,.008),350)}
function toast(s){const el=$("#toast");el.textContent=s;el.classList.add("show");clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove("show"),1600)}
function paintLayers(){if(!svgRoot)return;for(const key of keys){const chosen=state[key],ids=layerMap[key];ids.forEach(id=>{const el=svgRoot.getElementById(id);if(el)el.style.filter=chosen&&chosen[2]!=="none"?chosen[2]:"none"})}const nails=svgRoot.getElementById("nailsLayer");if(nails)nails.style.opacity=state.nails?"1":"0"}
function updateLook(){const chosen=keys.filter(k=>state[k]).map(k=>state[k][0]);$("#look").textContent=chosen.length?chosen.join(" • "):"New Look";$("#look").title=chosen.join(", ")}
function save(){localStorage.setItem("ctb-look-state",JSON.stringify(state))}
function apply(tab,item){state[tab]=item;paintLayers();updateLook();save();renderOptions();toast(item[0]+" applied")}
function renderOptions(){const box=$("#options");box.innerHTML="";categories[activeTab].forEach(item=>{const b=document.createElement("button"),sw=document.createElement("i");b.type="button";sw.className="swatch";sw.style.background=item[1];b.append(sw,document.createTextNode(item[0]));b.classList.toggle("selected",state[activeTab]?.[0]===item[0]);b.onclick=()=>{click();apply(activeTab,item)};box.append(b)})}
function show(tab){activeTab=tab;$("#title").textContent=tab.toUpperCase();document.querySelectorAll("nav button").forEach(b=>b.classList.toggle("active",b.dataset.tab===tab));renderOptions()}
function restore(){try{const old=JSON.parse(localStorage.getItem("ctb-look-state")||"{}");for(const k of keys)state[k]=categories[k].find(x=>x[0]===old[k]?.[0])||null}catch{state=blank()}paintLayers();updateLook()}
async function init(){try{const response=await fetch("character.svg");if(!response.ok)throw Error("Character file missing");const xml=new DOMParser().parseFromString(await response.text(),"image/svg+xml");if(xml.querySelector("parsererror"))throw Error("Character SVG could not load");svgRoot=document.importNode(xml.documentElement,true);svgRoot.removeAttribute("xmlns");$("#character").replaceChildren(svgRoot);const ns="http://www.w3.org/2000/svg",nails=document.createElementNS(ns,"g");nails.setAttribute("id","nailsLayer");nails.innerHTML='<path d="M105 443q-9 -5 -12 6l-2 15q8 8 15 0zM315 443q9 -5 12 6l2 15q-8 8 -15 0z" fill="#e69ab9" stroke="#fff" stroke-width="2"/>';svgRoot.append(nails);restore()}catch(e){toast("Avatar could not load. Check connection.");console.error(e)}}
document.querySelectorAll("nav button").forEach(b=>b.addEventListener("click",()=>{click();show(b.dataset.tab)}));
$("#music").onclick=()=>{click();if(musicOn)musicStop();else{musicOn=true;$("#music").textContent="♫ ON";musicStart()}};
$("#sound").onclick=()=>{soundOn=!soundOn;$("#sound").textContent=soundOn?"🔊":"🔇";if(soundOn)click()};
$("#surprise").onclick=()=>{click();const tab=keys[Math.floor(Math.random()*keys.length)],item=categories[tab][Math.floor(Math.random()*categories[tab].length)];show(tab);apply(tab,item)};
$("#reset").onclick=()=>{click();state=blank();paintLayers();updateLook();save();renderOptions();toast("Look reset")};
$("#save").onclick=()=>{click();save();toast("Look saved on this device")};
show("makeup");init();
