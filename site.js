const GAMES=[["topplesaur.webp","Topplesaur","Wobble, stack, don't topple"],["gulpfield.webp","Gulpfield","A picnic that bites back"],["whirldrop.webp","Whirldrop","Mind the gap"],["angloris.webp","Angloris","What a catch"],["hanowl.webp","Hanowl","Build it up"],["bentobble.webp","Bentobble","A tidy little bento puzzle"],["nebula-weave.webp","Nebula Weave","Weave through the stars"],["pairfuse.svg","Pairfuse","Fuse the pairs, chase the score"]];
const grid=document.getElementById('cover-grid');
if(grid){grid.innerHTML=GAMES.map(([f,n,t])=>`<figure class="cover"><img src="assets/covers/${f}" alt="${n} game cover" loading="lazy"><figcaption><strong>${n}</strong><span>${t}</span></figcaption></figure>`).join('');}
const track=document.getElementById('marquee-track');
if(track){const items=GAMES.map(([f,n])=>`<span class="m-item"><img src="assets/covers/${f}" alt="">${n}</span>`).join('');track.innerHTML=items+items;}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.01,rootMargin:"0px 0px -5% 0px"});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

const wall=document.getElementById('wall');
if(wall){wall.innerHTML=Array.from({length:32},(_,i)=>{const g=GAMES[i%GAMES.length];return `<img src="assets/covers/${g[0]}" alt="" loading="lazy">`;}).join('');}
const bar=document.getElementById('progress');
addEventListener('scroll',()=>{const h=document.documentElement;bar.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%';},{passive:true});
const fine=matchMedia('(pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
if(fine){
  const hv=document.querySelector('.hero-visual'),phone=document.querySelector('.phone');
  if(hv&&phone){hv.addEventListener('mousemove',e=>{const r=hv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;phone.style.transform=`rotate(2deg) rotateY(${x*10}deg) rotateX(${-y*8}deg)`;});hv.addEventListener('mouseleave',()=>phone.style.transform='rotate(2deg)');}
  document.querySelectorAll('.cover').forEach(card=>{card.addEventListener('mousemove',e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.transform=`translateY(-8px) rotateY(${x*9}deg) rotateX(${-y*9}deg)`;});card.addEventListener('mouseleave',()=>card.style.transform='');});
}
