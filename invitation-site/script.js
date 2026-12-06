(function(){
try{if('scrollRestoration' in history)history.scrollRestoration='manual'}catch(e){}
window.scrollTo(0,0);addEventListener('pageshow',function(){window.scrollTo(0,0)});addEventListener('scroll',function(){if(document.body.classList.contains('locked'))window.scrollTo(0,0)});
var $=function(i){return document.getElementById(i)},body=document.body,wrap=$('wrap'),c=$('scratch'),x=c.getContext('2d');
var revealed=false,ready=false,sur=false,drawing=false,moves=0;
/* envelope */
$('seal').addEventListener('click',function(){startMusic();
 $('envbox').classList.add('open');$('env').classList.add('open');
 setTimeout(function(){window.scrollTo(0,0);body.classList.add('shown');body.classList.remove('locked');paint();fit()},700);
});
/* fit names */
function fit(){var n=$('names');n.style.fontSize='';var s=parseFloat(getComputedStyle(n).fontSize);while($('nm').offsetWidth>n.clientWidth&&s>10){s-=1;n.style.fontSize=s+'px'}}
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
/* scratch */
var brush=new Image(),base0=0;brush.onload=function(){paint()};brush.src="assets/scratch-brush.webp";
function cleared(){var d=x.getImageData(0,0,c.width,c.height).data,n=0,t=0;for(var i=3;i<d.length;i+=64){t++;if(d[i]<128)n++}return n/t}
function paint(){
 if(revealed||!brush.complete||!brush.naturalWidth)return;var r=c.getBoundingClientRect(),d=window.devicePixelRatio||1;if(!r.width)return;
 c.width=r.width*d;c.height=r.height*d;x.setTransform(d,0,0,d,0,0);x.globalCompositeOperation='source-over';x.clearRect(0,0,r.width,r.height);
 x.drawImage(brush,0,0,r.width,r.height);
 try{base0=cleared()}catch(e){base0=0}
}
paint();
function pos(e){var r=c.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]}
function scratch(e){if(!drawing||revealed)return;var p=pos(e);x.globalCompositeOperation='destination-out';x.beginPath();x.arc(p[0],p[1],17,0,7);x.fill();if(++moves%8===0)check()}
var fallbackChecks=0;
function check(){try{if((cleared()-base0)/(1-base0)>.6)reveal()}catch(e){if(++fallbackChecks>14)reveal()}}
function reveal(){if(revealed)return;revealed=true;c.classList.add('gone');wrap.classList.add('done');confetti();setTimeout(function(){ready=true;wrap.classList.add('ready')},1400)}
c.addEventListener('pointerdown',function(e){drawing=true;c.setPointerCapture(e.pointerId);scratch(e)});
c.addEventListener('pointermove',scratch);
c.addEventListener('pointerup',function(){drawing=false;check()});
c.addEventListener('pointercancel',function(){drawing=false});
/* surprise: photo strip */
wrap.addEventListener('click',function(){if(!ready||sur)return;sur=true;wrap.classList.add('surprise');$('strip').classList.add('out');setTimeout(function(){body.classList.add('end')},3600)});
/* confetti */
function confetti(){
 var f=$('fx'),g=f.getContext('2d');f.width=innerWidth;f.height=innerHeight;
 var cols=['#e9cf95','#b8893e','#f3dca4','#fff8ef','#c9a15a'],ps=[];
 for(var i=0;i<110;i++)ps.push({x:innerWidth/2+(Math.random()-.5)*80,y:innerHeight*.45,vx:(Math.random()-.5)*12,vy:-Math.random()*13-3,w:5+Math.random()*6,h:3+Math.random()*4,r:Math.random()*6,vr:(Math.random()-.5)*.3,c:cols[i%5]});
 var t=0;(function loop(){g.clearRect(0,0,f.width,f.height);t++;
  ps.forEach(function(p){p.vy+=.28;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;g.save();g.translate(p.x,p.y);g.rotate(p.r);g.fillStyle=p.c;g.globalAlpha=Math.max(0,1-t/170);g.fillRect(-p.w/2,-p.h/2,p.w,p.h);g.restore()});
  if(t<170)requestAnimationFrame(loop);else g.clearRect(0,0,f.width,f.height)})();
}
/* countdown */
var target=new Date(2027,7,7,0,0,0).getTime(),mode=0,fmt=function(n){return n.toLocaleString('en-US')};
var modes=[function(ms){return[Math.ceil(ms/864e5),'more sleeps until \u201cI do\u201d \ud83c\udf19']},function(ms){return[Math.floor(ms/6048e5),'weeks until \u201cI do\u201d \ud83d\udc8d']},function(ms){return[Math.floor(ms/36e5),'hours until \u201cI do\u201d \u23f3']},function(ms){return[Math.floor(ms/6e4),'minutes until \u201cI do\u201d \u2728']}];
function tick(){var ms=Math.max(0,target-Date.now()),s=Math.floor(ms/1000),d=Math.floor(s/86400),r=modes[mode](ms);
 $('cd-d').textContent=d;$('cd-h').textContent=Math.floor(s%86400/3600);$('cd-m').textContent=Math.floor(s%3600/60);$('cd-s').textContent=s%60;
 $('nn').textContent=fmt(r[0]);$('nt').textContent=r[1]}
$('nbox').addEventListener('click',function(){mode=(mode+1)%modes.length;tick()});
function fitCd(){var n=$('cdn'),sp=$('cdnm');n.style.fontSize='';var s=parseFloat(getComputedStyle(n).fontSize),w=n.parentNode.clientWidth*.9;while(sp.offsetWidth>w&&s>10){s-=1;n.style.fontSize=s+'px'}}
tick();setInterval(tick,1000);fitCd();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fitCd);
/* calendar */
$('calbtn').addEventListener('click',function(){var m=$('calmenu'),o=m.hasAttribute('hidden');if(o)m.removeAttribute('hidden');else m.setAttribute('hidden','');this.setAttribute('aria-expanded',o)});
/* music */
var bgm=$('bgm'),snd=$('snd'),want=false;
function icon(){$('sndx').style.display=want?'none':'block';snd.setAttribute('aria-pressed',want)}
function startMusic(){try{bgm.volume=0;var pr=bgm.play();want=true;snd.hidden=false;icon();
 if(pr&&pr.catch)pr.catch(function(){want=false;icon()});
 var v=0,iv=setInterval(function(){v=Math.min(.55,v+.03);bgm.volume=v;if(v>=.55)clearInterval(iv)},120)}catch(e){}}
snd.addEventListener('click',function(){if(want){bgm.pause();want=false}else{bgm.volume=.55;bgm.play().catch(function(){});want=true}icon()});
document.addEventListener('visibilitychange',function(){if(document.hidden){bgm.pause()}else if(want){bgm.play().catch(function(){})}});
addEventListener('resize',fitCd);
addEventListener('resize',function(){fit();paint()});
})();
