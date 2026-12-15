/* ============ EDIT YOUR DETAILS HERE ============ */
var CONFIG={
  whatsapp:'923216178683',                 // country code + number, no + or spaces
  weddingDate:'2027-01-09T13:00:00+05:00', // used by the countdown
  musicVolume:.7,                          // 0 to 1
  shareText:'You are invited to Maria & Faizan\u2019s wedding, Saturday 9 January 2027 at 1pm, Al-Buraq Marquee, Sangla Hill.'
};
/* ================================================== */
(function(){
var $=function(s){return document.querySelector(s)};
var NUM=CONFIG.whatsapp;
/* keep every WhatsApp link on the configured number */
document.querySelectorAll('a[href^="https://wa.me/"]').forEach(function(a){a.href=a.href.replace('923216178683',NUM)});
/* fairy lights */
var S=$('#strings'),h='';
[[0,38],[1,26]].forEach(function(r){for(var i=0;i<=60;i++){var f=i/60,x=f*100,seg=(f*5)%1,y=r[0]*8+4+Math.sin(seg*Math.PI)*r[1];
  h+='<i style="left:'+x+'%;top:'+y+'px;animation-delay:'+(Math.random()*2.4).toFixed(2)+'s"></i>'}});
S.innerHTML=h;
/* roses along the arch */
var svg=$('#roses'),o='<defs><radialGradient id="g1"><stop offset="0" stop-color="#ff7a90"/><stop offset="1" stop-color="#8e1228"/></radialGradient><radialGradient id="g2"><stop offset="0" stop-color="#ffe3e6"/><stop offset="1" stop-color="#d98a9a"/></radialGradient><radialGradient id="g3"><stop offset="0" stop-color="#fbe9b8"/><stop offset="1" stop-color="#c99a4b"/></radialGradient></defs>';
var pts=[],i,t,N=26;
for(i=0;i<N;i++){t=i/(N-1);var x,y;
  if(t<.3){x=22;y=435-(t/.3)*255}else if(t<.7){var a=Math.PI*(1-(t-.3)/.4);x=150+128*Math.cos(a);y=170-150*Math.sin(a)}else{x=278;y=180+((t-.7)/.3)*255}
  pts.push([x,y,i])}
var sd=3;function rnd(){sd=(sd*9301+49297)%233280;return sd/233280}
pts.forEach(function(p){var n=2;for(var k=0;k<n;k++)o+='<ellipse cx="'+(p[0]+(rnd()-.5)*34)+'" cy="'+(p[1]+(rnd()-.5)*34)+'" rx="15" ry="6" fill="#4b1a1f" transform="rotate('+(rnd()*180)+' '+p[0]+' '+p[1]+')"/>'});
pts.forEach(function(p){var r=11+rnd()*10,g=['g1','g2','g1','g3'][p[2]%4],c=['#7a0e22','#c46a7c','#7a0e22','#a07a30'][p[2]%4];
  var x=p[0]+(rnd()-.5)*10,y=p[1]+(rnd()-.5)*10;
  o+='<g><circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="url(#'+g+')" stroke="'+c+'" stroke-width=".8"/><circle cx="'+(x+1)+'" cy="'+y+'" r="'+r*.62+'" fill="none" stroke="'+c+'" stroke-width=".8"/><path d="M'+(x-r*.4)+' '+y+'q'+r*.4+' '+(-r*.5)+' '+r*.8+' 0" fill="none" stroke="'+c+'" stroke-width=".8"/></g>'});
svg.innerHTML=o;
/* bokeh glow */
var cv=$('#fx'),cx=cv.getContext('2d'),W,H,B=[],dpr=Math.min(devicePixelRatio||1,2);
function size(){W=cv.width=innerWidth*dpr;H=cv.height=innerHeight*dpr}size();addEventListener('resize',size);
for(i=0;i<34;i++)B.push({x:Math.random(),y:Math.random(),r:2+Math.random()*(i%4?3:22),v:.02+Math.random()*.06,p:Math.random()*6,c:i%3?'255,214,130':'255,90,120'});
var anim=!matchMedia('(prefers-reduced-motion:reduce)').matches;
function draw(){cx.clearRect(0,0,W,H);B.forEach(function(b){b.y-=b.v/100;b.p+=.01;if(b.y<-.1){b.y=1.1;b.x=Math.random()}
  var x=(b.x+Math.sin(b.p)*.02)*W,y=b.y*H,r=b.r*dpr,g=cx.createRadialGradient(x,y,0,x,y,r*2.2),a=.25+.2*Math.sin(b.p*2);
  g.addColorStop(0,'rgba('+b.c+','+a+')');g.addColorStop(1,'rgba('+b.c+',0)');cx.fillStyle=g;cx.beginPath();cx.arc(x,y,r*2.2,0,6.3);cx.fill()});
  requestAnimationFrame(draw)}
if(anim)draw();
/* ---------- MUSIC: plays public/invitation/music.mp3 (replace the file to change the song) ---------- */
var audio=new Audio('music.mp3');audio.loop=true;audio.volume=0;var on=false,fade;
function fadeTo(v,ms,done){clearInterval(fade);var s=audio.volume,t0=Date.now();fade=setInterval(function(){var k=Math.min(1,(Date.now()-t0)/ms);audio.volume=s+(v-s)*k;if(k===1){clearInterval(fade);if(done)done()}},50)}
function icon(){var m=$('#mute');m.setAttribute('aria-label',on?'Mute music':'Play music');
  m.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 9v6h4l5 4V5L8 9z"/>'+(on?'<path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>':'<path d="M17 9l5 6M22 9l-5 6"/>')+'</svg>'}
function startAudio(){var p=audio.play();if(p&&p.catch)p.catch(function(){on=false;icon()});on=true;fadeTo(CONFIG.musicVolume,2500);icon()}
function stopAudio(){fadeTo(0,500,function(){audio.pause()});on=false;icon()}
icon();$('#mute').addEventListener('click',function(){on?stopAudio():startAudio()});
$('#open').addEventListener('click',function(){startAudio();$('#cover').classList.add('gone');document.body.classList.remove('locked');document.body.classList.add('opened');scrollTo(0,0)});
/* countdown */
var target=new Date(CONFIG.weddingDate).getTime();
function p2(n){return n<10?'0'+n:''+n}
function tick(){var d=target-Date.now();
  if(d<=0){['d','h','m','s'].forEach(function(k){$('#cd-'+k).textContent='0'});$('#cd-msg').textContent='The blessed day has arrived. Thank you for your duas.';return}
  $('#cd-d').textContent=Math.floor(d/864e5);$('#cd-h').textContent=p2(Math.floor(d%864e5/36e5));$('#cd-m').textContent=p2(Math.floor(d%36e5/6e4));$('#cd-s').textContent=p2(Math.floor(d%6e4/1e3));
  $('#cd-msg').textContent='Saturday, 9 January 2027 · 1:00 PM Pakistan time'}
tick();setInterval(tick,1000);
/* RSVP via WhatsApp */
function rsvp(){var n=($('#guest').value||'').trim()||'A guest',
  y='Assalamualaikum! '+n+' will attend Maria & Faizan\u2019s wedding on 9 January 2027, Insha\u2019Allah.',
  z='Assalamualaikum! '+n+' is sorry, we cannot attend Maria & Faizan\u2019s wedding on 9 January 2027. Our duas are with you.';
  $('#yes').href='https://wa.me/'+NUM+'?text='+encodeURIComponent(y);$('#no').href='https://wa.me/'+NUM+'?text='+encodeURIComponent(z)}
rsvp();$('#guest').addEventListener('input',rsvp);
/* share */
var link='';try{link=top.location.href}catch(e){link=location.href}
$('#share').href='https://wa.me/?text='+encodeURIComponent(CONFIG.shareText+' '+link);
$('#copy').addEventListener('click',function(){var b=this;try{navigator.clipboard.writeText(link).then(function(){b.textContent='Link copied'},function(){b.textContent='Copy not allowed here'})}catch(e){b.textContent='Copy not allowed here'}});
/* reveal */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.2});
document.querySelectorAll('.view').forEach(function(v){io.observe(v)});
})();
