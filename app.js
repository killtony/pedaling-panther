const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s))
const mapEl=$('#map'), world=$('#world'), drawer=$('#drawer'), lib=$('#library'),light=$('#light'), menu=$('#menu')
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))
const chapters=['All chapters','First rides in Asia','North America','South America','Africa','Oceania','Back across Asia']
const starts=[0,0,9,14,18,23,25,29]
const date=i=>new Date(posts[i].date+'T12:00').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})
const num=i=>String(i+1).padStart(2,'0')
const proj=([x,y])=>[800+4.33*(x-4)*(1-.1*(y/75)**2),422-5.5*y]
const pos=([x,y])=>'left:'+x/16+'%;top:'+y/8.2+'%'
const photos=[]
posts.forEach((p,i)=>{
 p.id=i;p.pt=proj(p.ll);p.ch=starts.findLastIndex(n=>i>=n)
 p.ims.forEach((url,j)=>photos.push({i,j,url}))
})
$('#bike').innerHTML=bike;$('#compass').innerHTML=compass
all('[data-icon]').forEach(el=>el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon)))
const polas=[[9,117,221,-7,'Alaska',1],[17,340,613,6,'Patagonia',0],[18,705,291,-6,'Egypt',0],[4,1136,106,5,'Nepal',0],[8,1488,321,7,'Japan',1],[24,1201,630,-6,'Australia',3]]
const drops=[0,4,8,9,13,17,18,22,23,24,28]
function decorate(){
 let svg='<defs><filter id="sketch" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence baseFrequency=".3" numOctaves="2" type="fractalNoise" result="grit"/><feDisplacementMap in="SourceGraphic" in2="grit" scale="2" xChannelSelector="R" yChannelSelector="G"/></filter></defs>'
 const art=(x,y,s,a)=>svg+='<g transform="translate('+x+' '+y+') scale('+s+')" stroke-width="1.8" filter="url(#sketch)">'+a+'</g>'
 art(108,481,1.02,whale);art(607,150,.8,sail);art(1030,523,.72,sail);art(1330,740,.58,whale)
 for(let [x,y,s] of [[236,385,.78],[565,185,.6],[565,634,.74],[1440,164,.83],[985,685,.55],[1040,389,.64],[80,355,.56]])art(x,y,s,birds)
 const label=(x,y,k,a,c='town',s=1)=>svg+=`<text class="${c}" transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${k.split('|').map((t,i)=>'<tspan x="0" dy="'+(i?27:0)+'">'+t+'</tspan>').join('')}</text>`
 for(const t of [[400,162,'NORTH|AMERICA',-8],[545,457,'SOUTH|AMERICA',8,.9],[866,137,'EUROPE',-6,.87],[1281,165,'ASIA',-8,1.24],[853,361,'AFRICA',-8],[1348,571,'AUSTRALIA',-9,.75]])label(...t.slice(0,4),'land',t[4])
 for(const t of [[147,411,'Pacific Ocean',-9],[552,333,'Atlantic|Ocean',-7],[1104,454,'Indian Ocean',-7]])label(...t,'ocean')
 function transfer(path,x,y,angle){
 svg+='<path class="trip" d="'+path+'"/>'
 if(x)svg+='<g class="air" transform="translate('+x+' '+y+') rotate('+angle+') scale(.92)">'+plane+'</g>'
 }
 transfer('M783 139 Q961 42 1112 265',1001,150,28)
 transfer('M1178 304Q1196 307 1197 330')
 transfer('M1224 318 Q1287 184 1357 231',1285,232,-37)
 transfer('M1374 226 Q1494 102 1610 71',1514,121,-26)
 transfer('M-10 71 Q108 20 178 85',76,49,-5)
 transfer('M310 289 Q316 306 327 294')
 transfer('M439 373 Q450 358 457 365')
 transfer('M504 723 C831 691 728 464 916 257',745,584,-61)
 transfer('M861 609 Q1192 863 1522 625',1102,726,13)
 transfer('M1484 677 Q1418 684 1395 630')
 transfer('M1348 491 Q1341 463 1326 469')
 transfer('M1245 456 Q1203 449 1232 415')
 transfer('M1207 330 Q1208 294 1162 298')
 for(const p of posts)for(const leg of p.path){
 if(leg.length<2)continue
 const d='M'+leg.map(pt=>proj(pt).map(a=>a.toFixed(2)).join(' ')).join(' L')
 svg+=`<path class="track" data-ch="${p.ch}" d="${d}"/><path class="road" data-ch="${p.ch}" d="${d}"/>`
 }
 for(const [x,y,k,a] of [[725,132,'London',-7],[258,76,'Anchorage',-7],[337,131,'Vancouver',-6],[343,228,'San Francisco',-5],[365,404,'Panama City',-7],[414,507,'Lima',-9],[568,712,'Ushuaia',-7],[965,256,'Cairo',-6],[975,337,'Khartoum',-6],[796,619,'Cape Town',-7],[1043,226,'Sost',-7],[1094,296,'Delhi',-7],[1392,193,'Tokyo',-6],[1171,422,'Singapore',-6],[1487,731,'New Zealand',-7]])label(x,y,k,a)
 let html=''
 for(const [i,x,y,a,name,j] of polas){
 const p=posts[i], [u,v]=p.pt
 svg+=`<path class="leader" data-ch="${p.ch}" d="M${x} ${y} Q${(u+x)*.5+28} ${(v+y)*.5+19} ${u} ${v}" fill="none" stroke="#583b29" stroke-width="1.7" stroke-dasharray="2 4"/>`
 html+=`<button class="snap" tabindex="-1" data-i="${i}" data-slide="${j}" data-ch="${p.ch}" style="${pos([x,y])};--ang:${a}deg" aria-label="Open ${name}"><img src="${p.ims[j]}" alt=""><span>${name}</span></button>`
 }
 $('#drawing').innerHTML=svg
 world.insertAdjacentHTML('beforeend',html+posts.map((p,i)=>`<button class="loc${drops.includes(i)?' pin':''}" data-i="${i}" data-ch="${p.ch}" style="${pos(p.pt)}" aria-label="${num(i)}. ${p.city} · ${p.head}">${drops.includes(i)?drop:'<i></i>'}<b>${p.city} · ${date(i).slice(-4)}</b><span class="pinlabel ${[0,1,2,3,6,7,9,12,13,14,15,20,22,23,24,26,27,28].includes(i)?'west':''}">${p.city}</span></button>`).join(''))
}
decorate()
let W,H,bw,bh,z=1,left=0,topY=0,min=1,anim=0,chapter=0,view=0,current=-1,slide=0,playing=false,timer,photoIndex=0,album=photos
const phone=()=>innerWidth<=790&&innerHeight>520
const portrait=()=>H/W>1.12&&H>570
const clamp=(x,l,h)=>Math.min(h,Math.max(l,x))
function resize(){
 W=mapEl.clientWidth;H=mapEl.clientHeight;bw=Math.max(W,H*1.58);bh=Math.max(H,W/2.28)
 min=Math.min(W/bw,H/bh)
 world.style.width=bw+'px';world.style.height=bh+'px'
 if(current>=0)focusStory(false)
 else if(chapter)frameChapter(false)
 else center(800,410,portrait()?min:1,false)
}
function paint(){
 world.style.setProperty("--stroke",Math.pow(z,-.74))
 world.classList.toggle("overview",z<.67);world.classList.toggle("deep",z>1.24)
 const dx=(bw*z-W)*.5,dy=(bh*z-H)*.5
 const side=current>=0&&!phone()?drawer.offsetWidth+12:0
 const down=current>=0&&phone()?drawer.offsetHeight:0
 left=dx<=0?-dx:clamp(left,-2*dx-side,0);topY=dy<=0?-dy:clamp(topY,-2*dy-down,0)
 const framed=portrait()&&z<=min*1.04&&current<0
 mapEl.classList.toggle('framed',framed)
 if(framed){
 const gap=(H-bh*z)*.5
 mapEl.style.setProperty('--gap',gap+'px')
 const size=Math.min(W*.263,(gap-(W>540?88:72))*(W>540?.72:.77),168)
 mapEl.style.setProperty('--titleY',Math.max(27,(gap-size*1.26)/2)+'px');world.style.setProperty('--photo',size/z+'px')
 world.style.setProperty('--photoGap',Math.min((gap-(W>540?83:70))/2,size*.72)/z+'px')
 }
 world.classList.toggle('busy',z<3.4)
 world.style.transform='translate3d('+left+'px,'+topY+'px,0) scale('+z+')'
 world.style.setProperty('--inv',Math.min(1.5,Math.pow(z,-.91)))
 world.classList.toggle('closer',z>1.24||z<.75||chapter>0)
 $('.tools button').disabled=z>=10;$('.tools button+button').disabled=z<=min+.001
}
function move(zz,x,y,tween=true){
 cancelAnimationFrame(anim);const s=performance.now(),a=z,b=left,c=topY
 const frame=now=>{
 const d=1-Math.pow(1-clamp((now-s)/510,0,1),3)
 z=a+(zz-a)*d;left=b+(x-b)*d;topY=c+(y-c)*d;paint()
 if(d<1)anim=requestAnimationFrame(frame)
 }
 if(!tween||matchMedia('(prefers-reduced-motion: reduce)').matches){z=zz;left=x;topY=y;paint()}else anim=requestAnimationFrame(frame)
}
function zoomBy(f,x=W/2,y=H/2,now=false){
 if(!now&&f===1.6&&z<.7)f=1/z
 const u=clamp(z*f,min,10)
 move(u,x-(x-left)*u/z,y-(y-topY)*u/z,!now)
}
function center(x,y,scale,tween=true,px=W/2,py=H/2){
 move(scale,px-x*bw/1600*scale,py-y*bh/820*scale,tween)
}
function focusStory(tween=true){
 const p=posts[current],s=([1,2,3,4,5,6,7,20,21,26,27,28].includes(current)?4.4:2.5)
 center(...p.pt,s,tween,phone()?W/2:(W-drawer.offsetWidth-22)/2,phone()?H*.246:H*.49)
}
function frameChapter(tween=true){
 if(!chapter){center(800,410,portrait()?min:1,tween);return}
 let a=posts.filter(p=>p.ch===chapter).flatMap(p=>[p.pt,...p.path.flat().map(proj)])
 if(chapter===1)a=a.slice(2)
 const xs=a.map(v=>v[0]),ys=a.map(v=>v[1]),x=Math.min(...xs),y=Math.min(...ys),w=Math.max(...xs)-x,h=Math.max(...ys)-y
 const s=clamp(Math.min((W-65)*1600/(w*bw),(H-196)*820/(h*bh)),Math.max(.76,min),4.4)
 center(x+w/2,y+h/2,s,tween,W/2,H*.47)
}
const touches=new Map()
let start,dragged=false
function gesture(){
 const [a,b]=Array.from(touches.values())
 const x=b?(a.x+b.x)/2:a.x,y=b?(a.y+b.y)/2:a.y
 return {x,y,d:b?Math.hypot(a.x-b.x,a.y-b.y):0,z,left,topY}
}
mapEl.onpointerdown=e=>{
 if(e.button!==0)return
 cancelAnimationFrame(anim)
 if(!touches.size)dragged=false
 touches.set(e.pointerId,{x:e.clientX,y:e.clientY-mapEl.getBoundingClientRect().top})
 start=gesture();mapEl.classList.add('drag')
}
mapEl.onpointermove=e=>{
 if(!touches.has(e.pointerId))return
 touches.set(e.pointerId,{x:e.clientX,y:e.clientY-mapEl.getBoundingClientRect().top})
 const {x,y,d}=gesture()
 if(!dragged&&Math.hypot(x-start.x,y-start.y)<5&&!d)return
 dragged=true
 if(!mapEl.hasPointerCapture(e.pointerId))mapEl.setPointerCapture(e.pointerId)
 const u=start.d?clamp(start.z*d/start.d,min,10):start.z
 move(u,x-(start.x-start.left)*u/start.z,y-(start.y-start.topY)*u/start.z,false)
}
window.onpointerup=window.onpointercancel=e=>{
 touches.delete(e.pointerId);if(touches.size)start=gesture();else mapEl.classList.remove('drag')
}
mapEl.onclick=e=>{
 if(dragged&&e.detail)return
 const b=e.target.closest('[data-i]')
 if(b){let i=+b.dataset.i;if(chapter&&posts[i].ch!==chapter)filterChapter(0,false);openStory(i);if(+b.dataset.slide)slideBy(+b.dataset.slide)}
 else if(current>=0)closeStory()
}
mapEl.addEventListener('wheel',e=>{e.preventDefault();zoomBy(Math.exp(-clamp(e.deltaY,-210,210)*.0026),e.clientX,e.clientY-mapEl.getBoundingClientRect().top,true)},{passive:false})
mapEl.ondblclick=e=>{if(!e.target.closest('button'))zoomBy(z<.7?1/z:1.6,e.clientX,e.clientY-mapEl.getBoundingClientRect().top)}
function toggleMenu(open=menu.hidden){
 menu.hidden=!open;$('.chapter').setAttribute('aria-expanded',String(open))
}
document.addEventListener('click',e=>{if(!e.target.closest('.chapter'))toggleMenu(false)})
function filterChapter(ch,fly=true){
 chapter=ch;$('#chosen').textContent=chapters[ch]
 menu.innerHTML=chapters.map((title,j)=>`<button class="${ch===j?'selected':''}" onclick="filterChapter(${j})">${j===ch?icon('check'):icon('map')}${title}<span>${j===0?29:starts[j+1]-starts[j]}</span></button>`).join('')
 all('[data-ch]').forEach(el=>el.classList.toggle('fade',!!ch&&+el.dataset.ch!==ch))
 all('.trip,.air').forEach(el=>el.style.opacity=ch?.15:1)
 toggleMenu(false)
 if(fly){closeStory(false);frameChapter()}
}
filterChapter(0,false)
function halt(){playing=false;clearTimeout(timer)}
function closeStory(reset=true){
 halt();current=-1;drawer.hidden=true;drawer.innerHTML=''
 all('.loc.active').forEach(el=>el.classList.remove('active'))
 if(reset)frameChapter()
}
function home(){
 showTab(0);closeStory(false);filterChapter(0,false);center(800,410,min)
}
function setTab(i){
 view=i;all('.nav').forEach((b,j)=>{b.classList.toggle('on',i===j);if(i===j)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')})
 lib.hidden=!i;mapEl.inert=!!i;$('#dock').inert=!!i;$('.tools').inert=!!i
}
function showTab(i){
 closeStory(false);setTab(i)
 if(i){$('.search input').value='';lib.scrollTop=0;listItems()}
 else frameChapter()
}
function about(){
 if(playing)pauseTour()
 $('#about').showModal()
}
const first=()=>starts[chapter],last=()=>chapter?starts[chapter+1]-1:posts.length-1
function playFromStart(){openStory(first(),true)}
function pauseTour(){
 halt();$('.tracktime')?.remove();let b=$('.pause')
 if(b){b.innerHTML=icon('play');b.setAttribute('aria-label','Resume journey')}
}
function togglePlay(){
 if(playing)pauseTour()
 else openStory(current===last()?first():current,true)
}
function openStory(i,play=false){
 if(i<first()||i>last())return
 const keyboard=document.activeElement?.matches(':focus-visible')
 halt();setTab(0);current=i;slide=0;playing=play
 const p=posts[i]
 drawer.hidden=false;drawer.innerHTML=`<div class="storymain">
 <div class="storyphoto"><button onclick="openPhoto(current,slide)" aria-label="Enlarge photo"><img class="cover" style="object-position:50% ${[4,12,18,20,21,23,24].includes(i)?23:45}%" src="${p.ims[0]}" alt="${p.city}, ${p.country} · from the original post"></button>
 <button class="square float x" onclick="closeStory()" aria-label="Close story">${icon('close')}</button>
 <div class="pagebuttons">${p.ims.length>1?'<button class="square float" onclick="slideBy(-1)" aria-label="Previous photo">'+icon('left')+'</button><button class="square float" onclick="slideBy(1)" aria-label="Next photo">'+icon('right')+'</button>':''}</div>
 <button class="counter" onclick="openPhoto(current,slide)">1 / ${p.ims.length} &nbsp;${icon('expand')}</button></div>
 <article class="copy"><div class="meta">Post ${num(i)} &nbsp;·&nbsp; ${date(i)}</div>
 <h2>${p.head}</h2><div class="where">${icon('pin')} ${p.city}, ${p.country}</div><p>${p.summary}</p>
 <a class="post" href="${p.url}" onclick="pauseTour()" target="_blank" rel="noopener">Read the original post ${icon('arrow')}</a></article></div>
 ${play?'<div class="tracktime"></div>':''}
 <div class="storyfoot"><button onclick="openStory(current-1)" ${i===first()?'disabled':''}>${icon('left')} Previous</button><button aria-label="${play?'Pause':'Play'} journey" class="pause" onclick="togglePlay()">${icon(play?'pause':'play')}</button><button onclick="${i===last()?'closeStory()':'openStory(current+1)'}">${i===last()?'Finish':'Next stop'} ${icon('right')}</button></div>`
 all('.loc').forEach((el,j)=>el.classList.toggle('active',i===j))
 focusStory()
 if(keyboard)$('#drawer .x').focus({preventScroll:true})
 if(play)timer=setTimeout(()=>{if(i<last())openStory(i+1,true);else pauseTour()},9000)
}
function slideBy(step){
 pauseTour();const p=posts[current];slide=(slide+step+p.ims.length)%p.ims.length
 $('.storyphoto img').src=p.ims[slide];$('.counter').innerHTML=(slide+1)+' / '+p.ims.length+' &nbsp;'+icon('expand')
}
function fromIndex(i){filterChapter(0,false);openStory(i)}
function listItems(){
 const q=$('.search input').value.toLowerCase().trim()
 const found=posts.filter(p=>!q||[p.city,p.country,p.head,p.summary,p.title,p.date,chapters[p.ch]].join(' ').toLowerCase().includes(q))
 const el=$('#items')
 album=photos.filter(a=>found.includes(posts[a.i]))
 $('#total').textContent=(view===1?found.length+' posts':album.length+' photographs')+'  ·  2016 – 2023'
 $('h1').textContent=view===1?'The travel journal':'Photos from the road'
 el.className=view===1?'list':'gallery'
 el.innerHTML=view===1?found.map(p=>`<button class="entry" onclick="fromIndex(${p.id})"><img loading="lazy" src="${p.ims[0]}" alt=""><div><div class="meta">${num(p.id)} · ${date(p.id)}</div><h3>${p.head}</h3><small>${p.city} · ${p.country}</small></div></button>`).join(''):album.map(({i,j,url})=>`<button onclick="openPhoto(${i},${j})"><img loading="lazy" src="${url}" alt="Photo ${j+1} from the ${posts[i].city} post">${posts[i].city}<small>${date(i).slice(-4)}</small></button>`).join('')
 if(!found.length)el.innerHTML='<p>No matches. Try a country or year.</p>'
}
function openPhoto(i,j){
 if(playing)pauseTour()
 if(!view)album=photos.filter(a=>a.i===i)
 photoIndex=album.findIndex(a=>a.i===i&&a.j===j)
 cyclePhoto(0);light.showModal()
}
function cyclePhoto(dir){
 photoIndex=(photoIndex+dir+album.length)%album.length
 const {i,j,url}=album[photoIndex],p=posts[i]
 $('#light img').src=url;$('#light img').alt='Photo '+(j+1)+' from '+p.head
 $('#caption').innerHTML=`<button onclick="light.close();if(view)fromIndex(${i})">${p.city} · ${date(i)} ${icon(view?'map':'journal')}</button> ${photoIndex+1} / ${album.length}`
 all('.galleryNav').forEach(el=>el.hidden=album.length<2)
 if(!view){slide=j;slideBy(0)}
}
let fx=0;light.ontouchstart=e=>fx=e.touches[0].clientX;light.ontouchend=e=>{let d=e.changedTouches[0].clientX-fx;if(Math.abs(d)>50)cyclePhoto(d<0?1:-1)}
document.onkeydown=e=>{
 if(e.target.tagName==='INPUT'||$('#about').open)return
 const k=e.key,d=k==='ArrowRight'?1:k==='ArrowLeft'?-1:0
 if(light.open){if(d)cyclePhoto(d);return}
 if(k==='Escape'){if(!menu.hidden)toggleMenu(false);else if(view)showTab(0);else if(current>=0)closeStory();return}
 if(view)return
 if(current>=0&&d){openStory(current+d);return}
 if(k==='+'||k==='=')zoomBy(1.5);if(k==='-')zoomBy(1/1.5)
 if(k.startsWith('Arrow')&&current<0){e.preventDefault();move(z,left-80*d,topY+(k==='ArrowUp'?80:k==='ArrowDown'?-80:0),false)}
}
window.addEventListener('resize',resize)
document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)pauseTour()})
resize();setTab(0)
