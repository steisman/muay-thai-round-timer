const $=id=>document.getElementById(id);
const [rounds,work,rest]=['rounds','work','rest'].map($);
let timer=null,remaining=0,deadline=0,round=1,mode='Ready',cfg,audio;const fields=[rounds,work,rest];
function draw(){let s=Math.max(0,Math.ceil(remaining/1000));$('clock').textContent=String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');$('phase').textContent=mode+(cfg&&mode!=='Done'?' · Round '+round+'/'+cfg.rounds:'')}
function beep(){if(!audio)return;const o=audio.createOscillator(),g=audio.createGain();o.connect(g);g.connect(audio.destination);g.gain.value=.08;o.start();o.stop(audio.currentTime+.18)}
function tick(){let changed=false;while(Date.now()>=deadline){changed=true;if(mode==='Work'&&round===cfg.rounds){beep();clearInterval(timer);timer=null;mode='Done';remaining=0;fields.forEach(x=>x.disabled=false);draw();return}if(mode==='Work'){mode='Rest';deadline+=cfg.rest*1000}else{round++;mode='Work';deadline+=cfg.work*1000}}if(changed)beep();remaining=deadline-Date.now();draw()}
$('start').onclick=()=>{if(timer)return;if(mode==='Ready'||mode==='Done'){if(!fields.every(x=>x.reportValidity()))return;cfg={rounds:+rounds.value,work:+work.value,rest:+rest.value};round=1;mode='Work';remaining=cfg.work*1000;fields.forEach(x=>x.disabled=true)}if(!audio&&window.AudioContext)audio=new AudioContext();audio?.resume().catch(()=>{});deadline=Date.now()+remaining;timer=setInterval(tick,100);draw()};
$('pause').onclick=()=>{if(timer){tick();clearInterval(timer);timer=null}};
$('reset').onclick=()=>{clearInterval(timer);timer=null;cfg=null;mode='Ready';remaining=(+work.value||0)*1000;fields.forEach(x=>x.disabled=false);draw()};$('reset').click();
