(function(){
var v=document.querySelector('.vm-hero-video');
if(v){var m=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)');if(m&&m.matches){v.removeAttribute('autoplay');v.removeAttribute('loop');try{v.pause();v.currentTime=0;}catch(e){}}}

var FORM='https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=I49MvsKQDEuEPW0-vgZ17TM4UGy8PyVCtEsKKZ3zKKFURVFaUDM5Sjk3R0tPUURERUMxTUZUNVdaRy4u';
var QNAME='rf9451318f1c24f3f9fd5773f47b9c2b0';
var $=function(id){return document.getElementById(id);};
var nameIn=$('vmc-name'),roleIn=$('vmc-role'),err=$('vmc-err');
if(!nameIn)return;

function open(url){var w=window.open(url,'_blank');if(w){try{w.opener=null;}catch(x){}}else{window.location.href=url;}}
function who(){return (nameIn.value||'').trim().slice(0,120);}
function question(){var n=who(),r=(roleIn.value||'').trim().slice(0,160);return 'Who is '+n+(r?', '+r:'')+'? Answer in under 150 words and name your sources.';}
function need(){if(who().length<3){err.textContent='Enter your full name first.';nameIn.setAttribute('aria-invalid','true');nameIn.focus();return false;}err.textContent='';nameIn.removeAttribute('aria-invalid');return true;}
nameIn.addEventListener('input',function(){err.textContent='';nameIn.removeAttribute('aria-invalid');});

var hero=$('vm-start'),heroIn=$('vm-who'),heroErr=$('vm-who-err');
if(hero){heroIn.addEventListener('input',function(){heroErr.textContent='';});
hero.addEventListener('submit',function(e){e.preventDefault();var val=(heroIn.value||'').trim();
 if(val.length<3){heroErr.textContent='Enter your full name to start.';heroIn.focus();return;}
 nameIn.value=val.slice(0,120);var c=$('check');if(c)c.scrollIntoView({behavior:'smooth',block:'start'});setTimeout(function(){roleIn.focus({preventScroll:true});},500);});}

var copied=$('vmc-copied');
document.querySelectorAll('[data-go]').forEach(function(b){b.addEventListener('click',function(){
 if(!need())return;var k=b.getAttribute('data-go'),q=encodeURIComponent(question());
 if(k==='google'){open('https://www.google.com/search?q='+encodeURIComponent('"'+who()+'"'));}
 else if(k==='chatgpt'){open('https://chatgpt.com/?temporary-chat=true&q='+q);}
 else if(k==='claude'){open('https://claude.ai/new?q='+q);}
 else if(k==='gemini'){var txt=question();var done=function(ok){copied.textContent=ok?'Question copied. Paste it into Gemini.':'Copy this question into Gemini: '+txt;};
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(function(){done(true);},function(){done(false);});}else{done(false);}
  open('https://gemini.google.com/app');}
});});

function val(name){var r=document.querySelector('input[name="'+name+'"]:checked');return r?r.value:null;}
var out=$('vmc-out'),pend=$('vmc-pending');
function render(){
 var g1=val('g1'),g2=val('g2'),g3=val('g3');
 if(g1===null||g2===null||g3===null){out.hidden=true;pend.hidden=false;return;}
 var gp=Math.round((+g1+ +g2+ +g3)/7*100);
 var ai=['a1','a2','a3'].map(val).filter(function(x){return x!==null&&x!=='x';}).map(Number);
 var ap=ai.length?Math.round(ai.reduce(function(a,b){return a+b;},0)/(ai.length*2)*100):null;
 var total=ap===null?gp:Math.round((gp+ap)/2);
 $('vmc-score').textContent=total;
 $('vmc-band').textContent=total>=75?'Strong: people can find you, and the answers about you hold up':total>=45?'Mixed: some of what people find is not you, or not right':'At risk: people looking you up mostly find other people or wrong facts';
 $('vmc-g').style.width=gp+'%';$('vmc-gv').textContent=gp+'%';
 $('vmc-a').style.width=(ap===null?0:ap)+'%';$('vmc-av').textContent=ap===null?'not checked':ap+'%';
 var tips=[];
 if(+g1<2||g2==='0')tips.push('Other people with your name take much of your first page. Your own pages need to reach it.');
 if(g3==='0')tips.push('No page you control is on your first page. A page of your own gives Google and AI assistants a source they trust.');
 if(ai.some(function(x){return x<2;}))tips.push('At least one AI assistant gets you wrong, partly wrong, or does not know you. Your correct record needs to be stated where these assistants look.');
 if(ap===null)tips.push('Check the AI assistants too. More people now ask them before they call.');
 if(!tips.length)tips.push('You are in good shape today. Answers change month to month, so monthly monitoring keeps it that way.');
 var ul=$('vmc-tips');ul.textContent='';tips.forEach(function(t){var li=document.createElement('li');li.textContent=t;ul.appendChild(li);});
 $('vmc-req').href=FORM+'&'+QNAME+'='+encodeURIComponent(who());
 pend.hidden=true;out.hidden=false;
}
document.querySelectorAll('#vmc input[type=radio]').forEach(function(r){r.addEventListener('change',render);});
nameIn.addEventListener('input',function(){if(!out.hidden)$('vmc-req').href=FORM+'&'+QNAME+'='+encodeURIComponent(who());});
})();
