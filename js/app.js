const $=s=>document.querySelector(s);
const categories={
 lipstick:[["Rose Lip","#c75a83"],["Berry Lip","#7d294d"],["Peach Lip","#e99a83"],["Classic Red","#b83250"],["Plum Gloss","#873b70"],["Coral Shine","#ef806f"]],
 blush:[["Soft Rose","#e8a0ad"],["Peach Blush","#edaa85"],["Berry Blush","#d8799a"],["Warm Coral","#e98c78"],["Lilac Tint","#b69acb"],["Natural Glow","#dca18e"]],
 eyeshadow:[["Lavender Eyes","#9270b0"],["Golden Glow","#d6ae69"],["Rose Shimmer","#c77c9b"],["Sky Mist","#77b9dc"],["Berry Smoke","#80506d"],["Soft Bronze","#a87956"]],
 hair:[["Long Chocolate","#4b2c35"],["Honey Blonde","#c79a50"],["Wine Waves","#762e4d"],["Midnight Bob","#25243b"],["Chestnut Bun","#86533c"],["Rose Brown","#a76a79"]],
 outfits:[["Sky Princess","#8ecff0"],["Wine Glam","#702b49"],["Cloud White","#fff7fb"],["Lilac Dream","#b5a0d7"],["Rose Party","#e69ab9"],["Mint Chic","#9bcdbd"]],
 nails:[["Sky Blue","#8ecff0"],["Wine Red","#702b49"],["Pearl","#fff7fb"],["Lilac","#b5a0d7"],["Rose","#e69ab9"],["Mint","#9bcdbd"]],
 extras:[["Pearl Set","#f7e8ef"],["Gold Crown","#d6ae69"],["Silver Star","#c5d5df"],["Wine Gems","#702b49"],["Sky Gems","#8ecff0"],["Pink Hearts","#e69ab9"]]
};
const keys=Object.keys(categories),blank=()=>Object.fromEntries(keys.map(k=>[k,null]));
let activeTab="makeup",soundOn=true,musicOn=false,audio=null,musicTimer=null,musicStep=0,state=blank(),svgRoot=null;
function tone(freq=660,duration=.09,volume=.025){if(!soundOn)return;try{audio??=new(window.AudioContext||window.webkitAudioContext)();if(audio.state==="suspended")audio.resume();const o=audio.createOscillator(),g=audio.createGain();o.type="sine";o.frequency.value=freq;g.gain.setValueAtTime(volume,audio.currentTime);g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+duration);o.connect(g);g.connect(audio.destination);o.start();o.stop(audio.currentTime+duration)}catch(e){}}
function click(){tone(560,.06,.02);setTimeout(()=>tone(820,.07,.012),55)}
function toast(s){const el=$("#toast");el.textContent=s;el.classList.add("show");clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove("show"),1600)}
function node(id){return svgRoot?.getElementById(id)}
function setFill(id,color){const el=node(id);if(el)el.setAttribute("fill",color)}
function setDisplay(id,on){const el=node(id);if(el)el.style.display=on?"":"none"}
function paint(){
 if(!svgRoot)return;
 const hair=state.hair?.[1]||"#4b2c35";["hairBackShape","hairCap","hairLeft","hairRight"].forEach(id=>setFill(id,hair));
 const hi=state.hair?.[0]||"";setDisplay("hairBun",hi.includes("Bun"));
 const left=node("hairLeft"),right=node("hairRight");
 const hairShapes={
 "Honey Blonde":["M132 147Q85 210 118 320Q139 365 166 365Q142 275 153 207Z","M287 139Q338 211 302 320Q281 365 254 365Q278 273 267 204Z"],
 "Wine Waves":["M132 147Q78 202 118 294Q95 340 142 366Q125 292 164 207Z","M287 139Q344 202 302 294Q325 340 278 366Q295 292 256 207Z"],
 "Midnight Bob":["M132 147Q95 218 126 280Q142 310 160 314Q140 250 153 207Z","M287 139Q330 211 294 280Q284 310 265 314Q282 250 267 204Z"],
 "Chestnut Bun":["M132 147Q90 220 126 311Q142 350 160 352Q140 279 153 207Z","M287 139Q330 211 294 312Q284 347 265 356Q282 273 267 204Z"],
 "Rose Brown":["M132 147Q90 230 120 330Q140 380 168 358Q138 280 153 207Z","M287 139Q330 211 300 330Q280 380 252 358Q282 273 267 204Z"]
 };
 const shapes=hairShapes[hi];if(shapes){left?.setAttribute("d",shapes[0]);right?.setAttribute("d",shapes[1])}
 if(!shapes){node("hairLeft")?.setAttribute("d","M132 147Q95 218 126 311Q142 350 160 352Q140 279 153 207Z");node("hairRight")?.setAttribute("d","M287 139Q330 211 294 312Q284 347 265 356Q282 273 267 204Z")}
 const dress=state.outfits?.[1]||"#702b49";setFill("dressShape",dress);
 const dressCuts={
 "Sky Princess":"M130 342Q151 315 177 315H243Q273 316 291 344L365 500Q210 535 55 500Z",
 "Wine Glam":"M130 342Q151 315 177 315H243Q273 316 291 344L320 500Q210 540 100 500Z",
 "Cloud White":"M130 342Q151 315 177 315H243Q273 316 291 344L350 500Q210 525 70 500Z",
 "Lilac Dream":"M130 342Q151 315 177 315H243Q273 316 291 344L385 500Q210 550 35 500Z",
 "Rose Party":"M130 342Q151 315 177 315H243Q273 316 291 344L330 500Q210 520 90 500Z",
 "Mint Chic":"M130 342Q151 315 177 315H243Q273 316 291 344L300 500Q210 520 120 500Z"
 };node("dressShape")?.setAttribute("d",dressCuts[state.outfits?.[0]]||dressCuts["Wine Glam"]);setFill("dressBodice",state.outfits?.[0]==="Cloud White"?"#eadde8":dress);setFill("dressDecor",dress);
 const lip=state.lipstick?.[1]||"#c83f68";setFill("lips",lip);
 const blush=state.blush?.[1]||"#ed8f9d";setFill("blushL",blush);setFill("blushR",blush);
 const nail=state.nails?.[1]||"#e69ab9";node("nailsLayer")?.querySelectorAll("rect").forEach(el=>el.setAttribute("fill",nail));
 const eye=state.eyeshadow?.[1]||"#b58acb";setFill("shadowL",eye);setFill("shadowR",eye);
 const outfitName=state.outfits?.[0]||"Wine Glam";
 ["dressBow","dressRuffles","dressGlitter","dressCape","dressBelt","dressSleeves"].forEach(id=>setDisplay(id,false));
 if(outfitName==="Sky Princess")setDisplay("dressBow",true);
 if(outfitName==="Wine Glam")setDisplay("dressGlitter",true);
 if(outfitName==="Cloud White")setDisplay("dressCape",true);
 if(outfitName==="Lilac Dream")setDisplay("dressRuffles",true);
 if(outfitName==="Rose Party")setDisplay("dressSleeves",true);
 if(outfitName==="Mint Chic")setDisplay("dressBelt",true);
 ["nailDots","nailStars","nailFrench"].forEach(id=>setDisplay(id,false));
 const nailStyle=state.nails?.[0]||"";
 if(nailStyle==="Pearl"||nailStyle==="Mint")setDisplay("nailDots",true);
 if(nailStyle==="Lilac"||nailStyle==="Rose")setDisplay("nailStars",true);
 if(nailStyle==="Wine Red"||nailStyle==="Sky Blue")setDisplay("nailFrench",true);

 const gem=state.extras?.[1]||"#d7a63b";["crownLayer","earringsLayer","necklaceLayer"].forEach(id=>{const g=node(id);g?.querySelectorAll("path,circle").forEach(el=>{if(id==="crownLayer"||el.getAttribute("stroke")==="#d7a63b"||el.getAttribute("stroke")==="#e7bd60")el.setAttribute("fill",gem)})});
 const extraName=state.extras?.[0]||"";
 setDisplay("extraPearls",extraName==="Pearl Set");setDisplay("extraStars",extraName==="Silver Star");
 setDisplay("extraHearts",extraName==="Pink Hearts");setDisplay("extraGemDrop",extraName==="Wine Gems"||extraName==="Sky Gems");
}
function updateLook(){const chosen=keys.filter(k=>state[k]).map(k=>state[k][0]);$("#look").textContent=chosen.length?chosen.join(" • "):"New Look";$("#look").title=chosen.join(", ")}
function save(){try{localStorage.setItem("ctb-look-state",JSON.stringify(state))}catch(e){toast("Save unavailable")}}
function apply(tab,item){state[tab]=item;paint();updateLook();save();renderOptions();toast(item[0]+" applied")}
function renderOptions(){const box=$("#options");box.innerHTML="";categories[activeTab].forEach(item=>{const b=document.createElement("button"),sw=document.createElement("i");b.type="button";sw.className="swatch";sw.style.background=item[1];b.append(sw,document.createTextNode(item[0]));b.classList.toggle("selected",state[activeTab]?.[0]===item[0]);b.onclick=()=>{click();apply(activeTab,item)};box.append(b)})}
function show(tab){activeTab=tab;$("#title").textContent=tab.toUpperCase();document.querySelectorAll("nav button").forEach(b=>b.classList.toggle("active",b.dataset.tab===tab));renderOptions()}
function restore(){try{const old=JSON.parse(localStorage.getItem("ctb-look-state")||"{}");for(const k of keys)state[k]=categories[k].find(x=>x[0]===old[k]?.[0])||null}catch{state=blank()}paint();updateLook()}
async function init(){try{const response=await fetch("character.svg");if(!response.ok)throw Error("Avatar missing");const xml=new DOMParser().parseFromString(await response.text(),"image/svg+xml");if(xml.querySelector("parsererror"))throw Error("Bad SVG");svgRoot=document.importNode(xml.documentElement,true);svgRoot.removeAttribute("xmlns");$("#character").replaceChildren(svgRoot);restore()}catch(e){toast("Avatar load error");console.error(e)}}
document.querySelectorAll("nav button").forEach(b=>b.addEventListener("click",()=>{click();show(b.dataset.tab)}));
$("#music").onclick=()=>{click();if(musicOn){clearInterval(musicTimer);musicTimer=null;musicOn=false;$("#music").textContent="♫ OFF"}else{musicOn=true;$("#music").textContent="♫ ON";const notes=[523,659,784,659,587,698,880,698];musicTimer=setInterval(()=>tone(notes[musicStep++%notes.length],.25,.008),350)}};
$("#sound").onclick=()=>{soundOn=!soundOn;$("#sound").textContent=soundOn?"🔊":"🔇";if(soundOn)click()};
$("#surprise").onclick=()=>{click();const tab=keys[Math.floor(Math.random()*keys.length)],item=categories[tab][Math.floor(Math.random()*categories[tab].length)];show(tab);apply(tab,item)};
$("#reset").onclick=()=>{click();state=blank();paint();updateLook();save();renderOptions();toast("Look reset")};
$("#save").onclick=()=>{click();save();toast("Look saved on this device")};
$("#finalLook").onclick=()=>{click();const chosen=keys.filter(k=>state[k]).map(k=>state[k][0]);$("#finalDetails").textContent=chosen.length?chosen.join(" • "):"Choose your favourite styles in the Beauty Studio.";$("#finalDialog").showModal()};
$("#closeFinal").onclick=()=>$("#finalDialog").close();
$("#finalPhoto").onclick=()=>{$("#finalDialog").close();$("#photo").click()};
$("#photo").onclick=()=>{click();try{const source=svgRoot.cloneNode(true);source.setAttribute("xmlns","http://www.w3.org/2000/svg");source.setAttribute("width","840");source.setAttribute("height","1120");const data=new XMLSerializer().serializeToString(source);const url=URL.createObjectURL(new Blob([data],{type:"image/svg+xml"}));const img=new Image();img.onload=()=>{const canvas=document.createElement("canvas");canvas.width=840;canvas.height=1120;const ctx=canvas.getContext("2d");ctx.fillStyle="#eaf8ff";ctx.fillRect(0,0,840,1120);ctx.drawImage(img,0,0,840,1120);URL.revokeObjectURL(url);canvas.toBlob(blob=>{if(!blob)return toast("Photo export failed");const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="change-the-beauty-look.png";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500);toast("Look photo saved")})};img.onerror=()=>{URL.revokeObjectURL(url);toast("Photo export failed")};img.src=url}catch(e){toast("Photo export unavailable")}};
show("makeup");init();
