(function(){
'use strict';
document.documentElement.classList.add('js');
var RM=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var $=function(id){return document.getElementById(id);};
var FORM='https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=I49MvsKQDEuEPW0-vgZ17TM4UGy8PyVCtEsKKZ3zKKFURVFaUDM5Sjk3R0tPUURERUMxTUZUNVdaRy4u';
var QNAME='rf9451318f1c24f3f9fd5773f47b9c2b0';

/* ---------- Instrument ---------- */
function Instrument(el){
  this.el=el;this.arc=el.querySelector('.arc');this.glow=el.querySelector('.glow');
  this.num=el.querySelector('.num');this.band=el.querySelector('.band');this.title=el.querySelector('title');
  this.segs=[].slice.call(el.querySelectorAll('.seg'));this.cv=el.querySelector('canvas');
  this.value=+el.getAttribute('data-score')||0;this.raf=0;this.parts=null;
  this.initTilt();this.initParticles();
}
Instrument.prototype.setArc=function(v){
  var d=Math.max(0,Math.min(100,v));
  [this.arc,this.glow].forEach(function(c){if(c)c.setAttribute('stroke-dasharray',d+' '+(100-d));});
};
Instrument.prototype.setSegs=function(arr){
  this.segs.forEach(function(s){var k=+s.getAttribute('data-k');var f=Math.max(0,Math.min(1,arr[k]||0));var ln=(92*f).toFixed(1);s.setAttribute('stroke-dasharray',ln+' '+(400-ln));});
};
Instrument.prototype.set=function(score,segs,label,animate,ms){
  var self=this;ms=ms||1600;cancelAnimationFrame(this.raf);this.el.classList.remove('settled');
  if(label!=null&&this.band)this.band.textContent=label;
  if(this.title)this.title.textContent=(this.el.closest('.hero')?'Sample visibility score ':'Visibility score ')+score+' out of 100'+(label?', '+label:'');
  if(segs)this.setSegs(segs);
  if(!animate||RM){this.num.textContent=score;this.setArc(score);this.value=score;this.el.classList.add('settled');return;}
  var from=0,t0=performance.now();this.setArc(0);this.num.textContent='0';
  var ease=function(x){return 1-Math.pow(1-x,3);};
  var step=function(now){var p=Math.min(1,(now-t0)/ms),v=from+(score-from)*ease(p);self.num.textContent=Math.round(v);self.setArc(v);
    if(p<1){self.raf=requestAnimationFrame(step);}else{self.value=score;self.el.classList.add('settled');}};
  this.raf=requestAnimationFrame(step);
};
Instrument.prototype.initTilt=function(){
  var tilt=this.el.querySelector('.vi-tilt');if(!tilt||RM||!window.matchMedia('(hover:hover)').matches)return;
  this.el.addEventListener('pointermove',function(e){var r=tilt.getBoundingClientRect();var x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;tilt.style.setProperty('--ry',(x*14).toFixed(2)+'deg');tilt.style.setProperty('--rx',(12-y*12).toFixed(2)+'deg');});
  this.el.addEventListener('pointerleave',function(){tilt.style.setProperty('--ry','0deg');tilt.style.setProperty('--rx','12deg');});
};
Instrument.prototype.initParticles=function(){
  var cv=this.cv;if(!cv||RM||!cv.getContext)return;var ctx=cv.getContext('2d');var self=this,vis=false,raf=0;
  var N=window.innerWidth<700?28:56,P=[];for(var i=0;i<N;i++){P.push({a:Math.random()*Math.PI*2,r:.36+Math.random()*.16,s:(Math.random()*.0016+.0006)*(Math.random()<.5?-1:1),z:Math.random()*1.4+.4,o:Math.random()*.6+.25});}
  function size(){var d=Math.min(window.devicePixelRatio||1,2),w=cv.clientWidth,h=cv.clientHeight;cv.width=w*d;cv.height=h*d;ctx.setTransform(d,0,0,d,0,0);}
  function draw(){var w=cv.clientWidth,h=cv.clientHeight,c=w/2;ctx.clearRect(0,0,w,h);
    for(var i=0;i<P.length;i++){var p=P[i];p.a+=p.s;var x=c+Math.cos(p.a)*p.r*w,y=c+Math.sin(p.a)*p.r*w*.94;ctx.globalAlpha=p.o*(.6+.4*Math.sin(p.a*3));ctx.fillStyle='#f1dc9c';ctx.beginPath();ctx.arc(x,y,p.z,0,6.283);ctx.fill();}
    ctx.globalAlpha=1;if(vis)raf=requestAnimationFrame(draw);}
  size();window.addEventListener('resize',size);
  if('IntersectionObserver' in window){new IntersectionObserver(function(es){vis=es[0].isIntersecting;cancelAnimationFrame(raf);if(vis)raf=requestAnimationFrame(draw);}).observe(cv);}else{vis=true;raf=requestAnimationFrame(draw);}
};

var insts={};
[].forEach.call(document.querySelectorAll('.vi'),function(el){insts[el.id]=new Instrument(el);});

/* Hero instrument: sample counts up once when visible */
var hero=insts['vi-hero'];
if(hero){
  var heroSegs=(hero.el.getAttribute('data-segs')||'').split(',').map(Number);
  hero.setSegs([0,0,0,0]);hero.setArc(0);hero.num.textContent='0';
  var go=function(){hero.setSegs(heroSegs);hero.set(hero.value||78,null,null,true,2000);};
  if(RM){hero.setSegs(heroSegs);hero.set(78,null,null,false);}
  else if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){if(es[0].isIntersecting){io.disconnect();setTimeout(go,250);}},{threshold:.35});io.observe(hero.el);}
  else go();
}
[].forEach.call(document.querySelectorAll('.vi-legend'),function(ul){
  var inst=insts[ul.getAttribute('data-for')];var note=$(ul.getAttribute('data-for')+'-note');
  var btns=[].slice.call(ul.querySelectorAll('button'));
  btns.forEach(function(b){b.addEventListener('click',function(){
    var on=b.getAttribute('aria-pressed')!=='true';btns.forEach(function(x){x.setAttribute('aria-pressed','false');});
    for(var k=0;k<4;k++)inst.el.classList.remove('dim-'+k);
    if(on){b.setAttribute('aria-pressed','true');inst.el.classList.add('dim-'+b.getAttribute('data-seg'));note.textContent=b.getAttribute('data-note');}
    else{note.textContent='Select a ring to see what it measures.';}
  });});
});

/* ---------- Networks ---------- */
[].forEach.call(document.querySelectorAll('.net'),function(net){
  var nodes=[].slice.call(net.querySelectorAll('.node'));var h=net.querySelector('.net-panel h3'),p=net.querySelector('.net-panel p');
  nodes.forEach(function(n){n.addEventListener('click',function(){nodes.forEach(function(x){x.setAttribute('aria-pressed','false');});n.setAttribute('aria-pressed','true');h.textContent=n.getAttribute('data-title');p.textContent=n.getAttribute('data-desc');});});
});

/* ---------- Tabs ---------- */
[].forEach.call(document.querySelectorAll('[data-tabs]'),function(w){
  var tabs=[].slice.call(w.querySelectorAll('[role=tab]'));
  function sel(t,focus){tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;var p=$(x.getAttribute('aria-controls'));if(p)p.hidden=!on;});if(focus)t.focus();}
  tabs.forEach(function(t,i){t.addEventListener('click',function(){sel(t);});t.addEventListener('keydown',function(e){var j=null;if(e.key==='ArrowRight')j=(i+1)%tabs.length;else if(e.key==='ArrowLeft')j=(i-1+tabs.length)%tabs.length;else if(e.key==='Home')j=0;else if(e.key==='End')j=tabs.length-1;if(j!==null){e.preventDefault();sel(tabs[j],true);}});});
});

/* ---------- Scroll reveal ---------- */
var rises=document.querySelectorAll('.vm .rise');
if(RM||!('IntersectionObserver' in window)){[].forEach.call(rises,function(r){r.classList.add('in');});}
else{var ro=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');ro.unobserve(e.target);}});},{rootMargin:'0px 0px -8% 0px'});[].forEach.call(rises,function(r){ro.observe(r);});}

/* ---------- Self check ---------- */
var nameIn=$('vmc-name'),roleIn=$('vmc-role'),err=$('vmc-err');
if(!nameIn)return;
function open(url){var w=window.open(url,'_blank');if(w){try{w.opener=null;}catch(x){}}else{window.location.href=url;}}
function who(){return (nameIn.value||'').trim().slice(0,120);}
function question(){var n=who(),r=(roleIn.value||'').trim().slice(0,160);return 'Who is '+n+(r?', '+r:'')+'? Answer in under 150 words and name your sources.';}
function need(){if(who().length<3){err.textContent='Enter your full name first.';nameIn.setAttribute('aria-invalid','true');nameIn.focus();return false;}err.textContent='';nameIn.removeAttribute('aria-invalid');return true;}
nameIn.addEventListener('input',function(){err.textContent='';nameIn.removeAttribute('aria-invalid');var r=$('vmc-req');if(r)r.href=FORM+'&'+QNAME+'='+encodeURIComponent(who());});
var heroF=$('vm-start'),heroIn=$('vm-who'),heroErr=$('vm-who-err');
if(heroF){heroIn.addEventListener('input',function(){heroErr.textContent='';});
 heroF.addEventListener('submit',function(e){e.preventDefault();var v=(heroIn.value||'').trim();
  if(v.length<3){heroErr.textContent='Enter your full name to start.';heroIn.focus();return;}
  nameIn.value=v.slice(0,120);var r=$('vmc-req');if(r)r.href=FORM+'&'+QNAME+'='+encodeURIComponent(who());
  var c=$('check');if(c)c.scrollIntoView({behavior:RM?'auto':'smooth',block:'start'});setTimeout(function(){roleIn.focus({preventScroll:true});},RM?0:600);});}
var copied=$('vmc-copied');
[].forEach.call(document.querySelectorAll('[data-go]'),function(b){b.addEventListener('click',function(){
 if(!need())return;var k=b.getAttribute('data-go'),q=encodeURIComponent(question());
 if(k==='google'){open('https://www.google.com/search?q='+encodeURIComponent('"'+who()+'"'));}
 else if(k==='chatgpt'){open('https://chatgpt.com/?temporary-chat=true&q='+q);}
 else if(k==='claude'){open('https://claude.ai/new?q='+q);}
 else if(k==='gemini'){var txt=question();var done=function(ok){copied.textContent=ok?'Question copied. Paste it into Gemini.':'Copy this question into Gemini: '+txt;};
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(function(){done(true);},function(){done(false);});}else{done(false);}
  open('https://gemini.google.com/app');}
});});

function val(n){var r=document.querySelector('input[name="'+n+'"]:checked');return r?r.value:null;}
function li(t){var x=document.createElement('li');x.textContent=t;return x;}
function compute(){
 var g1=val('g1'),g2=val('g2'),g3=val('g3');if(g1===null||g2===null||g3===null)return null;
 var gp=Math.round((+g1+ +g2+ +g3)/7*100);
 var names=['ChatGPT','Claude','Gemini'],ai={};
 ['a1','a2','a3'].forEach(function(k,i){ai[names[i]]=val(k);});
 var done=names.filter(function(n){return ai[n]!==null&&ai[n]!=='x';});
 var ap=done.length?Math.round(done.reduce(function(s,n){return s+ +ai[n];},0)/(done.length*2)*100):null;
 var total=ap===null?gp:Math.round((gp+ap)/2);
 var band=total>=75?'Strong presence':total>=45?'Developing presence':'Limited presence';
 var st=[],tips=[];
 if(g2==='2')st.push('The first Google result for your name is about you.');
 if(+g1>=2)st.push('Most of your first page of Google is about you.');
 if(g3==='2')st.push('A page you control appears on your first page.');
 done.forEach(function(n){if(ai[n]==='2')st.push(n+' describes you correctly.');});
 if(!st.length)st.push('You have taken the first step: you now know where you stand.');
 if(+g1<2||g2==='0')tips.push('Your name needs more results that are clearly about you, led by a page you control.');
 if(g3==='0')tips.push('A personal professional website gives Google and AI one accurate source to rely on.');
 done.forEach(function(n){if(+ai[n]<2)tips.push(n+' needs accurate, consistent sources about your career to draw on.');});
 if(ap===null)tips.push('Check at least one AI assistant to complete your picture.');
 if(!tips.length)tips.push('Your presence is in good shape. Monthly monitoring keeps it that way as results change.');
 var site=g3==='2'?1:0, ident=(+g1)/3;
 return {gp:gp,ap:ap,total:total,band:band,st:st,tips:tips,ai:ai,segs:[gp/100,ap===null?0:ap/100,site,ident]};
}
var showBtn=$('vmc-show'),pend=$('vmc-pending'),rv=$('rv'),rvi=insts['vi-rv'],timers=[],revealed=false;
function fill(r){
 var s=$('rv-strengths');s.innerHTML='';r.st.forEach(function(x){s.appendChild(li(x));});
 var tp=$('vmc-tips');tp.innerHTML='';r.tips.forEach(function(x){tp.appendChild(li(x));});
 $('vmc-g').style.width=r.gp+'%';$('vmc-gv').textContent=r.gp;
 $('vmc-a').style.width=(r.ap===null?0:r.ap)+'%';$('vmc-av').textContent=r.ap===null?'n/a':r.ap;
 $('rv-name').textContent=who()||'Your name';
 var n=rv.querySelectorAll('[data-node]');[].forEach.call(n,function(li){var k=li.getAttribute('data-node'),sm=li.querySelector('small');
  if(k==='google'){li.className='';sm.textContent='Checked';return;}
  var v=r.ai[k==='chatgpt'?'ChatGPT':k==='claude'?'Claude':'Gemini'];
  if(v===null||v==='x'){li.className='nochk';sm.textContent='Not checked';}else{li.className='';sm.textContent='Checked';}});
 $('vmc-req').href=FORM+'&'+QNAME+'='+encodeURIComponent(who());
}
function scenes(r,play){
 timers.forEach(clearTimeout);timers=[];
 var els=[].slice.call(rv.querySelectorAll('[data-s]'));
 if(!play||RM){els.forEach(function(e){e.classList.add('on');});rvi.set(r.total,r.segs,r.band,false);return;}
 els.forEach(function(e){e.classList.remove('on');});rvi.set(0,[0,0,0,0],'',false);rvi.el.classList.remove('settled');
 var at=[0,700,1500,2300,4100,4900];
 at.forEach(function(ms,i){timers.push(setTimeout(function(){
  els.forEach(function(e){if(+e.getAttribute('data-s')===i+1)e.classList.add('on');});
  if(i===3){rvi.set(r.total,r.segs,r.band,true,1700);}
 },ms));});
}
function update(){
 var r=compute();
 if(!r){showBtn.disabled=true;pend.hidden=false;return;}
 showBtn.disabled=false;pend.hidden=true;
 if(revealed){fill(r);scenes(r,false);}
}
showBtn.addEventListener('click',function(){var r=compute();if(!r)return;if(who().length<3){need();return;}revealed=true;rv.hidden=false;fill(r);rv.scrollIntoView({behavior:RM?'auto':'smooth',block:'start'});scenes(r,true);});
$('rv-skip').addEventListener('click',function(){var r=compute();if(r)scenes(r,false);});
$('rv-replay').addEventListener('click',function(){var r=compute();if(r)scenes(r,true);});
[].forEach.call(document.querySelectorAll('#vmc input[type=radio]'),function(x){x.addEventListener('change',update);});
})();
(function(){var r=document.getElementById('rid');if(!r)return;var h=(location.hash||'').slice(1);if(/^VM-\d{8}-\d{6}$/.test(h))r.textContent=h;})();
