(function(){
'use strict';
function onScroll(fn){let t=false;window.addEventListener('scroll',()=>{if(!t){requestAnimationFrame(()=>{fn();t=false});t=true}},{passive:true});fn()}

/* ═══ PETALS ═══ */
const cv=document.getElementById('petals-canvas'),cx=cv.getContext('2d');let petals=[];
const PC=26,COL=['rgba(255,133,161,.5)','rgba(159,122,234,.4)','rgba(246,173,85,.35)','rgba(255,192,203,.4)','rgba(183,148,244,.35)','rgba(255,255,255,.25)'];
function resize(){cv.width=innerWidth;cv.height=innerHeight}
class P{constructor(){this.r(true)}
r(i){this.x=Math.random()*cv.width;this.y=i?Math.random()*cv.height:-30;this.sz=5+Math.random()*10;this.sy=.25+Math.random()*.5;this.sx=-.15+Math.random()*.3;this.ro=Math.random()*Math.PI*2;this.rs=-.008+Math.random()*.016;this.c=COL[Math.floor(Math.random()*COL.length)];this.wa=.6+Math.random()*1.8;this.wf=.008+Math.random()*.015;this.ph=Math.random()*Math.PI*2;this.op=.4+Math.random()*.5}
u(t){this.y+=this.sy;this.x+=this.sx+Math.sin(t*this.wf+this.ph)*this.wa*.3;this.ro+=this.rs;this.op=this.y<50?this.y/50*.6:this.y>cv.height-50?(cv.height-this.y)/50*.6:.4+Math.sin(t*.01+this.ph)*.2;if(this.y>cv.height+30)this.r(false)}
d(){cx.save();cx.translate(this.x,this.y);cx.rotate(this.ro);cx.globalAlpha=this.op;cx.fillStyle=this.c;cx.beginPath();cx.moveTo(0,-this.sz);cx.bezierCurveTo(this.sz*.7,-this.sz*.5,this.sz*.9,this.sz*.4,0,this.sz);cx.bezierCurveTo(-this.sz*.9,this.sz*.4,-this.sz*.7,-this.sz*.5,0,-this.sz);cx.fill();cx.globalAlpha=this.op*.3;cx.fillStyle='#fff';cx.beginPath();cx.ellipse(this.sz*.15,-this.sz*.2,this.sz*.2,this.sz*.35,0,0,Math.PI*2);cx.fill();cx.restore()}}
function init(){resize();petals=[];for(let i=0;i<PC;i++)petals.push(new P)}
let fr=0;function anim(){cx.clearRect(0,0,cv.width,cv.height);fr++;petals.forEach(p=>{p.u(fr);p.d()});requestAnimationFrame(anim)}
addEventListener('resize',resize,{passive:true});init();anim();

/* ═══ HERO ═══ */
document.getElementById('hero').classList.add('is-loaded');

/* ═══ SCROLL REVEAL ═══ */
const ro=new IntersectionObserver(e=>{e.forEach(en=>{if(en.isIntersecting){en.target.classList.add('is-visible');ro.unobserve(en.target)}})},{threshold:.12,rootMargin:'0px 0px -30px 0px'});
document.querySelectorAll('[data-reveal],.quote-card').forEach(el=>ro.observe(el));

/* ═══ PARALLAX ═══ */
const hBg=document.querySelector('.hero__bg'),hEl=document.getElementById('hero');
onScroll(()=>{const y=scrollY;if(y<hEl.offsetHeight*1.5)hBg.style.transform=`scale(${1.08+y*.00005}) translateY(${y*.3}px)`});

/* ═══ 3D CARD TILT ═══ */
document.querySelectorAll('.quote-card').forEach(c=>{
c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`translateY(-8px) scale(1.03) perspective(600px) rotateX(${-y*8}deg) rotateY(${x*8}deg)`});
c.addEventListener('mouseleave',()=>{c.style.transform=''})});

/* ═══ FEATURED QUOTE ═══ */
const Q=[
{t:'"The only way to do great work is to love what you do."',a:'— Steve Jobs'},
{bn:'"আমার মাথা নত করে দাও হে তোমার চরণধুলার তলে।"',tr:'Bow my head down to the dust beneath your feet.',a:'— রবীন্দ্রনাথ ঠাকুর (Tagore)'},
{t:'"Wherever you go, go with all your heart."',a:'— Confucius'},
{bn:'"থামো, হৃদয়ে একটু থামো — দেখো পৃথিবী কত সুন্দর।"',tr:'Pause, heart, pause a moment — see how beautiful the world is.',a:'— জীবনানন্দ দাশ (Jibanananda Das)'},
{t:'"Everything you can imagine is real."',a:'— Pablo Picasso'},
{bn:'"মানুষ মরে গেলে পচে যায়, বেঁচে থাকলে বদলায়।"',tr:'When people die they rot; while alive, they change.',a:'— শরৎচন্দ্র চট্টোপাধ্যায় (Sarat Chandra)'},
{t:'"Simplicity is the ultimate sophistication."',a:'— Leonardo da Vinci'},
{bn:'"দুর্গম গিরি কান্তার মরু দুস্তর পারাবার, লঙ্ঘিতে হবে রাত্রি নিশীথে যাত্রীরা হুঁশিয়ার।"',tr:'Rugged mountains, harsh deserts, vast oceans — be vigilant, travelers of the night.',a:'— কাজী নজরুল ইসলাম (Nazrul)'},
{t:'"The earth has music for those who listen."',a:'— Shakespeare'},
{bn:'"চিত্ত যেথা ভয়শূন্য, উচ্চ যেথা শির।"',tr:'Where the mind is without fear and the head is held high.',a:'— রবীন্দ্রনাথ ঠাকুর (Tagore)'},
{t:'"Not all those who wander are lost."',a:'— J.R.R. Tolkien'},
{bn:'"আমি বাংলায় গান গাই, আমি বাংলার গান গাই।"',tr:'I sing in Bengali, I sing the songs of Bengal.',a:'— প্রতুল মুখোপাধ্যায় (Pratul Mukhopadhyay)'}];
let qi=0;const qT=document.getElementById('featured-quote-text'),qA=document.getElementById('featured-quote-author'),qW=document.getElementById('featured-quote');
document.getElementById('generate-btn').addEventListener('click',()=>{
  qW.classList.add('is-changing');
  setTimeout(()=>{
    qi=(qi+1)%Q.length;const q=Q[qi];
    if(q.bn){
      qT.innerHTML=`<span class="quote-bengali-featured">${q.bn}</span><span class="quote-translation-featured">${q.tr}</span>`;
    }else{qT.textContent=q.t;}
    qA.textContent=q.a;
    qW.classList.remove('is-changing');
  },400);
});

/* ═══ FORM ═══ */
const fm=document.getElementById('quote-form'),pl=document.getElementById('planted-message');
fm.addEventListener('submit',e=>{e.preventDefault();const uq=document.getElementById('user-quote').value.trim();if(!uq)return;const ua=document.getElementById('user-author').value.trim()||'Anonymous';fm.style.opacity='0';fm.style.transform='translateY(-10px)';setTimeout(()=>{fm.hidden=true;pl.hidden=false;Q.push({t:`"${uq}"`,a:`— ${ua}`})},400)});

/* ═══ BG COLOR ═══ */
onScroll(()=>{const f=scrollY/(document.body.scrollHeight-innerHeight);document.body.style.backgroundColor=f<.5?lerp('#BEE3F8','#FFF9F0',f*2):lerp('#FFF9F0','#1A202C',(f-.5)*2)});
function lerp(a,b,t){const ah=parseInt(a.slice(1),16),bh=parseInt(b.slice(1),16);const ar=ah>>16,ag=(ah>>8)&0xff,ab=ah&0xff,br=bh>>16,bg=(bh>>8)&0xff,bb=bh&0xff;return`rgb(${Math.round(ar+(br-ar)*t)},${Math.round(ag+(bg-ag)*t)},${Math.round(ab+(bb-ab)*t)})`}

/* ═══ CURSOR SPARKLES ═══ */
document.addEventListener('mousemove',e=>{if(Math.random()>.82){const s=document.createElement('div');const colors=['#FF85A1','#9F7AEA','#F6AD55','#FFC1CC','#D6BCFA'];s.style.cssText=`position:fixed;left:${e.clientX}px;top:${e.clientY}px;width:${3+Math.random()*4}px;height:${3+Math.random()*4}px;border-radius:50%;pointer-events:none;z-index:10000;background:${colors[Math.floor(Math.random()*colors.length)]};opacity:.8;transition:all .9s ease;`;document.body.appendChild(s);requestAnimationFrame(()=>{s.style.transform=`translate(${-25+Math.random()*50}px,${-35+Math.random()*20}px) scale(0)`;s.style.opacity='0'});setTimeout(()=>s.remove(),1000)}});

/* ═══ PARALLAX FLOWERS ═══ */
const flowers3d=document.querySelectorAll('.flower-3d--hero-tl,.flower-3d--hero-br');
onScroll(()=>{const y=scrollY;flowers3d.forEach((f,i)=>{f.style.transform=`scale(${f.style.getPropertyValue('--scale')||.9}) translateY(${y*(i?.2:.15)}px) rotate(${y*.02}deg)`})});
})();
