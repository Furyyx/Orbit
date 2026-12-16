'use strict';
const $=id=>document.getElementById(id);
const studio=$('studio'), face=$('screen'), watch=$('watch'), app=$('app'), nav=$('nav'), panel=$('panel'), wave=$('wave');
const shapes={
  sliders:'<path d="M3 7h3m4 0h11M3 17h10m4 0h4"/><circle cx="8" cy="7" r="2.4"/><circle cx="15" cy="17" r="2.4"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.3"/>',
  expand:'<path d="M8 4H4v4m12-4h4v4M4 16v4h4m12-4v4h-4"/>',
  closeFocus:'<path d="M4 8h4V4m8 0v4h4M4 16h4v4m8 0v-4h4"/>',
  face:'<path d="m7.3 6 1-4h7.4l1 4m-9.4 12 1 4h7.4l1-4"/><circle cx="12" cy="12" r="7.5"/><path d="M12 8v4l2.6 1.6"/>',
  activity:'<path d="M1.5 12h5l3.7-9 4.1 18 3.2-9h5"/>',
  spark:'<path d="M10 4c-1.3 6.4-2.8 7.7-8.5 9 5.7 1.3 7.2 2.6 8.5 9 1.3-6.4 2.8-7.7 8.5-9-5.7-1.3-7.2-2.6-8.5-9ZM19 1v6m-3-3h6"/>',
  star:'<g fill="url(#aurora)" stroke="none"><path d="M10.2 3.8q.42-1.25.84 0c1.2 6.1 2.85 7.9 8.8 9.1q1.25.42 0 .84c-6 1.3-7.6 3.1-8.8 9.1q-.42 1.25-.84 0c-1.2-6-2.9-7.8-8.8-9.1q-1.25-.42 0-.84c5.9-1.2 7.6-3 8.8-9.1Z"/><path d="M19 0q.8 4.3 4.8 5-4 .8-4.8 5-.9-4.2-4.9-5Q18.1 4.3 19 0"/></g>',
  weather:'<path d="M6 19h11.5a4.5 4.5 0 1 0-.5-9 6.3 6.3 0 0 0-12.3 1.6A3.8 3.8 0 0 0 6 19Z"/>',
  sun:'<circle cx="12" cy="12" r="5.7" fill="currentColor" stroke="none"/><path d="M12 1v2.5m0 17V23M1 12h2.5m17 0H23M4.2 4.2 6 6m12 12 1.8 1.8M4.2 19.8 6 18m12-12 1.8-1.8" stroke-width="2.2"/>',
  partly:'<g transform="translate(0 0) scale(.78)" color="#ffcc5c"><path d="M12 1v2m-8 1 1.6 1.6M1 12h2m1 8 1.6-1.6m12.8-12.8L20 4" stroke-width="2.4"/><circle cx="12" cy="12" r="6.1" fill="currentColor" stroke="none"/></g><path fill="#e5eeff" stroke="none" d="M8.8 21h11a4.1 4.1 0 1 0-.45-8.2 5.65 5.65 0 0 0-11.2 1 3.65 3.65 0 0 0 .65 7.2Z"/>',
  timer:'<circle cx="12" cy="14" r="8"/><path d="M10 2h4m-2 0v3m6.5 3L20 6m-8 8 3-3.5"/>',
  heart:'<path fill="currentColor" stroke="none" d="M12 21.2C9.5 19.5.8 13.4.8 7.85.8 1.73 8 .17 12 5.64 16 .17 23.2 1.73 23.2 7.85 23.2 13.4 14.5 19.5 12 21.2Z"/>',
  steps:'<g fill="currentColor" stroke="none" transform="rotate(23 12 12)"><path d="M3.1 13.9C1.5 10.3 1.8 5.5 4.8 4.6c2.9-.9 5.5 2.7 5 6-.3 1.5-.4 2.3-.3 3.4zm.4 1.85 5.9.1c.45 2.7-.6 4.8-2.8 4.8-2.2 0-3.2-2.2-3.1-4.9M20.9 10.5C22.5 6.9 22.2 2.1 19.2 1.2c-2.9-.9-5.5 2.7-5 6 .3 1.5.4 2.3.3 3.4zm-.4 1.85-5.9.1c-.45 2.7.6 4.8 2.8 4.8 2.2 0 3.2-2.2 3.1-4.9"/></g>',
  battery:'<rect x="1" y="6" width="19.5" height="12" rx="3" stroke-width="1.6"/><path d="M23 10.5v3" stroke-width="1.8"/><rect x="3.4" y="8.4" width="12" height="7.2" rx="1.4" fill="currentColor" stroke="none"/>',
  play:'<path d="M7 4v16l13-8Z" fill="currentColor"/>',
  pause:'<path d="M8.3 5v14m7.4-14v14" stroke-width="4"/>',
  plus:'<path d="M5 12h14M12 5v14"/>',minus:'<path d="M5 12h14"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>',check:'<path d="m4 13 5 5L20 6"/>',
  moon:'<path d="M20.9 14.7A9 9 0 0 1 9.3 3.1a9.1 9.1 0 1 0 11.6 11.6Z"/>',
  mic:'<rect x="8.9" y="2" width="6.2" height="13" rx="3.1"/><path d="M5.3 11.5a6.7 6.7 0 0 0 13.4 0M12 18.5V22"/>',
  wind:'<path d="M3 8h11a3 3 0 1 0-3-3M2 12h17a3 3 0 1 1-3 3M4 16h5a3 3 0 1 1-3 3"/>',
  drop:'<path d="M12 2Q5 11 5 14a7 7 0 0 0 14 0Q19 11 12 2Z"/>',
  fire:'<path d="M13 1c1.2 5-3.5 6.1.9 11.4 1.6-1 2.1-3.3 2-5C25 14 20 23 12 23c-7 0-12-6-6-15 .3 4.4 1.7 5 1.7 5C6 7 11 6 13 1Z" fill="currentColor" stroke="none"/>'
};
const icon=(name,size=22)=>`<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${shapes[name]}</svg>`;
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
const views=[['face','face','Face'],['activity','activity','Activity'],['ai','spark','Orbit AI'],['weather','weather','Weather'],['timer','timer','Timer']];
nav.innerHTML=views.map(([k,i,t])=>`<button data-go="${k}">${icon(i)}<span>${t}</span></button>`).join('');
const palettes={
  Aurora:['#6aecff','#ac7cff',['#00adb9','#16f4eb','#16c8ff','#4874ff','#883eff','#c080ff','#c74cfa']],
  Ember:['#ffb16e','#fb7695',['#fe5644','#ff984b','#ffda67','#ff693b','#fd4861','#ec478e','#e854ed']],
  Lagoon:['#6cffe0','#72d4ff',['#2cbc78','#adf982','#47fd9c','#00ebc2','#00b8cf','#429eff','#4969ec']],
  Bloom:['#e9a5ff','#ff8aa5',['#6777ff','#ada5ff','#a479ff','#e34fee','#fc73c9','#ff8fa2','#e73b81']]
};
function loadValue(key,fallback){try{return JSON.parse(localStorage.getItem('orbit-'+key))??fallback}catch{return fallback}}
function save(key,data){try{localStorage.setItem('orbit-'+key,JSON.stringify(data))}catch{}}
const prefs={palette:'Aurora',style:'Digital',hour:'24h',unit:'°C',motion:!matchMedia('(prefers-reduced-motion: reduce)').matches,...loadValue('prefs',{})};
let page='face',answer=null,dimmed=false,focused=false;
const sample={steps:6842,goal:10000,bpm:72,kcal:328,move:36,temp:24,battery:82};
const pad=n=>String(n).padStart(2,'0'), number=n=>n.toLocaleString('en-US');
const temp=(n=sample.temp)=>Math.round(prefs.unit==='°C'?n:n*1.8+32)+'°';
const hour=d=>prefs.hour==='24h'?pad(d.getHours()):pad(d.getHours()%12||12);
const meridiem=d=>prefs.hour==='12h'?(d.getHours()>=12?' PM':' AM'):'';
const timeString=d=>hour(d)+':'+pad(d.getMinutes())+meridiem(d);
const short=(d,kind)=>d.toLocaleDateString('en-US',{[kind]:'short'});
function resize(){
  let w=innerWidth,h=innerHeight;
  const small=w<670,land=h<535&&w>h*1.35;
  let size=focused?Math.min(w*.889,h*.9,850):land?Math.min(w*.56,h*.87):Math.min(w*(small?.876:.797),h*(small?.64:.685),606);
  watch.style.setProperty('--scale',size/500);
  studio.classList.toggle('land',land);
}
window.addEventListener('resize',resize);
resize();
function paintPreferences(){
  const [c,p]=palettes[prefs.palette];
  document.documentElement.style.setProperty('--cyan',c);
  document.documentElement.style.setProperty('--purple',p);
  studio.classList.toggle('still',!prefs.motion);
  let ticks='';
  for(let i=0;i<60;i++){
    const primary=i%5===0;
    ticks+=`<path d="M223 3v${primary?10:5}" transform="rotate(${6*i} 223 223)" stroke="${primary?'#929ba9':'#687584'}" opacity="${primary?.74:.59}" stroke-width="${primary?2.25:1.25}" stroke-linecap="round"/>`;
  }
  $('dial').innerHTML=`<svg viewBox="0 0 446 446" width="446" height="446">
  <defs><linearGradient id="aurora" x1="0" y1="0" x2="1" y2=".6"><stop stop-color="${c}"/><stop offset="1" stop-color="${p}"/></linearGradient></defs>
  ${ticks}<g class="second"><circle cx="223" cy="7" r="5.3" fill="${c}"/></g></svg>`;
}
/* A layered light field with two twisting ribbons. Coordinates stay in watch pixels. */
const ctx=wave.getContext('2d'),glow=document.createElement('canvas'),gctx=glow.getContext('2d');
wave.width=wave.height=892;glow.width=446;glow.height=158;
ctx.scale(2,2);
let frame=0,last=0;
function drawWave(t){
  const ai=page==='ai',analog=page==='face'&&prefs.style==='Analog';
  const W=446,H=158;
  ctx.clearRect(0,0,W,W);
  ctx.save();
  if(ai){ctx.translate(223,answer?101:113);ctx.scale(.64,.63);ctx.translate(-223,0)}
  else if(analog){ctx.translate(0,228);ctx.globalAlpha=.31}
  else ctx.translate(0,234);
  const colors=palettes[prefs.palette][2];
  const grad=ctx.createLinearGradient(0,0,W,0);
  const haze=gctx.createLinearGradient(0,0,W,0);
  colors.forEach((c,i)=>{grad.addColorStop(i/6,c);haze.addColorStop(i/6,c)});
  gctx.clearRect(0,0,W,H);gctx.save();gctx.translate(0,H/2);gctx.strokeStyle=haze;gctx.lineWidth=6;
  ctx.strokeStyle=grad;ctx.globalCompositeOperation='lighter';
  const amount=ai?1.08:.91;
  const p=Math.sin(t*.73)*.028,q=Math.cos(t*.86)*.042;
  const base=[];
  for(let j=0;j<=112;j++){
    const x=j/112;
    const a=Math.sin(6.283*(x*1.81-.148+p)),b=Math.sin(6.283*(x*1.53+.015-q));
    const env=.44+.56*Math.sin(x*3.14159);
    const a1=-a*(40+6*Math.cos(t*.67))*env+Math.sin(6.283*x*3.3+t*.61)*4;
    const a2=b*(32+6*Math.sin(t*.87))*env+Math.sin(6.283*(x*2.75+.22)+t*.63)*8;
    const b1=-Math.sin(6.283*(x*1.32-.03+q))*(23+8*Math.sin(t*.98))*env+4;
    const b2=Math.sin(6.283*(x*1.98+.19-p))*(29+4*Math.cos(t))*env+2;
    base.push([x*W,a1,a2,18*Math.cos(6.283*(x*1.96-.08)+t*.68),b1,b2,12*Math.sin(x*11-t*.67)]);
  }
  let strands=[];
  for(let band=0;band<2;band++){
    let count=band===0?44:27;
    for(let k=0;k<=count;k++){
      const f=k/count,m=band*3+1,s=Math.sin(f*Math.PI);
      const line=new Path2D();
      for(let j=0;j<base.length;j++){
        let pt=base[j],y=(pt[m]*(1-f)+pt[m+1]*f+pt[m+2]*s)*amount;
        line.lineTo(pt[0],y);
      }
      if(k%4===0){gctx.globalAlpha=band?.12:.2;gctx.stroke(line)}
      const bright=(1-s)**3;
      strands.push([line,(band?.14:.21)+bright*(band?.29:.47),.55+bright*.53]);
    }
  }
  gctx.restore();
  const alpha=ctx.globalAlpha;
  ctx.globalAlpha=alpha*.84;ctx.filter='blur(20px)';ctx.drawImage(glow,0,-H/2);ctx.filter='none';
  ctx.globalAlpha=alpha*.36;ctx.drawImage(glow,0,-H/2);
  strands.forEach(([path,opacity,width])=>{ctx.lineWidth=width;ctx.globalAlpha=opacity*alpha;ctx.stroke(path)});
  ctx.restore();
}
function setWave(){
  cancelAnimationFrame(frame);
  wave.hidden=dimmed||!(page==='face'||page==='ai');
  if(wave.hidden)return;
  function animate(ts){
    if(ts-last>=(page==='ai'?32:52)){last=ts;drawWave(ts*.001*(page==='ai'?2.1:.64))}
    frame=requestAnimationFrame(animate);
  }
  drawWave(0);
  if(prefs.motion&&!document.hidden)frame=requestAnimationFrame(animate);
}
document.addEventListener('visibilitychange',setWave);
function digital(){
  return `<div class="face-date"><span id="day"></span><span class="meridiem" id="am"></span><span class="battery">${icon('battery')}${sample.battery}%</span></div>
  <div class="readout" role="timer" id="clock"><span class="pair" id="hh"></span><span class="colon"></span><span class="pair" id="mm"></span></div>
  <button class="wave-button" aria-label="Open Orbit AI" data-go="ai"></button>
  <div class="metrics">
  <button class="heart" aria-label="Heart rate, ${sample.bpm} beats per minute" data-go="heart">${icon('heart')}<strong>${sample.bpm}</strong></button>
  <div class="mdivider"></div>
  <button class="steps" aria-label="${number(sample.steps)} steps" data-go="activity">${icon('steps')}<strong>${number(sample.steps)}</strong></button>
  <div class="mdivider"></div>
  <button class="sun" aria-label="Weather, partly cloudy, ${temp()} ${prefs.unit[1]}" data-go="weather">${icon('partly')}<strong>${temp()}</strong></button>
  </div>
  ${askButton()}`;
}
const askButton=()=>`<button data-go="ai" class="ask">${icon('star')}Ask Orbit</button>`;
function analog(){
  return `<div class="analog">
  <span class="mark twelve">12</span><span class="mark three">3</span><span class="mark nine">9</span>
  <div id="day"></div>
  <button data-go="activity" class="analog-steps">${icon('steps',23)} ${number(sample.steps)}</button>
  <svg id="hands" width="446" height="446" aria-hidden="true"><g stroke-linecap="round">
  <path id="hour-hand" stroke="#f3f7ff" stroke-width="15" d="M223 232V105"/>
  <path id="minute-hand" stroke="#c3cbd7" stroke-width="9" d="M223 232V44"/>
  <path id="second-hand" stroke="var(--cyan)" stroke-width="3" d="M223 260V28"/>
  <circle fill="var(--cyan)" cx="223" cy="223" r="10"/><circle cx="223" cy="223" r="4" fill="#0a1016"/></g></svg>
  ${askButton()}</div>`;
}
function clockTick(){
  const d=new Date();
  const seconds=d.getSeconds();
  const dot=face.querySelector('.second');
  if(dot)dot.style.transform='rotate('+6*seconds+'deg)';
  if($('day'))$('day').innerHTML=`<span class="weekday">${short(d,'weekday')}</span> ${d.getDate()} ${short(d,'month')}`;
  if($('hh')){
    $('hh').textContent=hour(d);$('mm').textContent=pad(d.getMinutes());$('am').textContent=meridiem(d);
    $('clock').setAttribute('aria-label',timeString(d));
  }
  if($('hands')){
    [['hour',(d.getHours()%12+d.getMinutes()/60)*30],['minute',(d.getMinutes()+seconds/60)*6],['second',seconds*6]].forEach(([key,angle])=>$(key+'-hand').setAttribute('transform',`rotate(${angle} 223 223)`));
  }
  if($('top-time'))$('top-time').textContent=timeString(d);
}
const title=(name,ico,style='')=>`<div class="watch-title ${style}">${icon(ico,25)} ${name}</div>`;
function activity(){
  const stats=[
    ['steps',sample.steps,sample.goal,'steps','#53eac0'],
    ['fire',sample.kcal,500,'kcal','#ff7665'],
    ['timer',sample.move,45,'active min','#77afff']
  ];
  const rings=stats.map(([i,v,g,k,c],n)=>{
    const r=80-n*15;
    return `<circle r="${r}" cx="87.5" cy="87.5" fill="none" stroke="${c}" stroke-width="11" opacity=".18"/>
      <circle r="${r}" cx="87.5" cy="87.5" fill="none" stroke="${c}" stroke-width="11" pathLength="100" stroke-dasharray="${v/g*100} 100" stroke-linecap="round"/>`;
  }).join('');
  return title('Activity','activity')+`<div class="content">
    <div class="activity-body">
      <div class="rings"><svg width="175" height="175" aria-hidden="true">${rings}</svg>
        <div class="percent" aria-label="Step goal completion">${Math.round(sample.steps/sample.goal*100)}<small>%</small></div>
      </div>
      <div class="stats">${stats.map(([i,v,g,k,c])=>`<section><span style="color:${c}">${icon(i,23)}</span><div><b>${number(v)}</b><small>of ${number(g)} ${k}</small></div></section>`).join('')}</div>
    </div>
    <div class="activity-actions"><button class="stat-link" data-go="heart">${icon('heart',19)}${sample.bpm} bpm</button><button data-ask="Plan my walk" class="soft">${icon('star',21)}Plan walk</button></div>
    <span class="sample">Sample activity</span>
  </div>`;
}
function heartView(){
  const data=[67,72,70,78,81,78,80,75,76,82,86,89,91,89,94,87,76,72,70,68,70,78,72,79,82,81,77,76,72,70,74,72];
  const line=data.map((v,i)=>(i?'L':'M')+(i*305/(data.length-1)).toFixed(1)+' '+(80-(v-65)*2.5)).join(' ');
  return title('Heart rate','heart','heart-title')+`<div class="content heart-view">
   <div class="heart-main"><b>${sample.bpm}</b><small>bpm</small></div>
   <svg class="pulsechart" viewBox="0 0 305 86" role="img" aria-label="Sample heart rate over one hour, 67 to 94 beats per minute">
     <defs><linearGradient id="pulse" x2="0" y2="1"><stop stop-color="#ff4467" stop-opacity=".46"/><stop offset="1" stop-color="#ff4467" stop-opacity="0"/></linearGradient></defs>
     <path d="${line} V86H0Z" fill="url(#pulse)"/><path d="${line}" fill="none" stroke="#ff647b" stroke-linecap="round" stroke-linejoin="round" stroke-width="3"/><circle cx="305" cy="62.5" r="5" fill="#ff647b"/>
   </svg>
   <div class="chartline"><span>1 hr ago</span><span>Now</span></div>
   <button class="soft" data-go="activity">${icon('activity')}Activity</button><span class="sample">Sample heart rate</span>
  </div>`;
}
function weather(){
  const now=new Date();
  const forecast=[24,25,26,25,23].map((v,i)=>{
    let d=new Date(now.getTime()+i*3600000);
    return `<div><small>${!i?'Now':prefs.hour==='24h'?hour(d)+':00':Number(hour(d))+meridiem(d)}</small>${icon(['partly','sun','sun','partly','weather'][i],28)}<b>${temp(v)}</b></div>`;
  }).join('');
  return title('Weather','partly')+`<div class="content">
    <div class="temp-now">${icon('partly',60)}<b>${temp()}</b></div>
    <button class="units" aria-label="Switch temperature unit" data-action="units">${prefs.unit}</button>
    <span class="weather-sub">Partly cloudy</span>
    <div class="forecast">${forecast}</div>
    <div class="weather-foot">${icon('wind',19)}12 km/h ${icon('drop',18)} 48%</div>
    <span class="sample">Sample forecast</span>
  </div>`;
}
const freshTimer=(total=300)=>({total,left:total,state:'ready',end:0});
let timer=loadValue('timer',freshTimer());
const bound=n=>Math.min(86399,Math.max(1,Math.round(n)));
function remaining(){return timer.state==='running'?Math.max(0,Math.ceil((timer.end-Date.now())/1000)):timer.left}
function durationText(n){
  n=Math.ceil(n);
  return (n>=3600?pad(Math.floor(n/3600))+':':'')+pad(Math.floor(n%3600/60))+':'+pad(n%60);
}
function saveTimer(){save('timer',timer);nav.querySelector('[data-go=timer]').classList.toggle('running',timer.state==='running')}
function timerAction(action,duration){
  if(action==='begin'){
    timer=freshTimer(bound(duration));action='start';
  }
  if(action==='start'){
    if(timer.state==='done')timer=freshTimer(timer.total);
    timer.end=Date.now()+timer.left*1000;timer.state='running';
  }else if(action==='pause'){
    timer.left=remaining();timer.state='paused';
  }else if(action==='reset'){timer=freshTimer(timer.total)}
  else if(action==='set'){timer=freshTimer(bound(duration))}
  saveTimer();show('timer');
}
function timerView(){
  const state=timer.state,ready=state==='ready',done=state==='done',run=state==='running',n=remaining();
  return title(done?'Time’s up':'Timer','timer')+`<div class="content timer-body">
    <div class="duration">
    ${ready?`<button data-action="less" aria-label="Subtract one minute" ${timer.total<=1?'disabled':''}>${icon('minus',24)}</button>`:''}
    <output role="timer" id="count" class="${n>=3600?'long':''}">${durationText(n)}</output>
    ${ready?`<button data-action="more" aria-label="Add one minute" ${timer.total>=86399?'disabled':''}>${icon('plus',24)}</button>`:''}
    </div>
    ${ready?`<div class="presets">${[1,5,10,20].map(n=>`<button data-set="${n*60}" class="${timer.total===n*60?'picked':''}">${n}m</button>`).join('')}</div>`:
    `<div class="progress"><span id="remaining" style="width:${100*n/timer.total}%"></span></div>
     <div class="timer-status">${run?'Running':done?'Finished':'Paused'} · ${durationText(timer.total)}</div>`}
    <div class="timer-control">
      ${!ready?`<button class="soft" data-action="reset">${done?'Done':'Reset'}</button>`:''}
      <button class="solid" data-action="${run?'pause':'start'}">${icon(run?'pause':'play',20)}${run?'Pause':done?'Repeat':ready?'Start':'Resume'}</button>
    </div>
    ${ready?'<span class="sample">Keep this tab open</span>':''}
  </div>`;
}
function timerTick(){
  if(timer.state!=='running')return;
  const n=remaining();
  if(n===0){
    timer.left=0;timer.state='done';saveTimer();
    if(panel.open)panel.close();
    show('timer');
    $('live').textContent='Time is up';
    if(navigator.vibrate&&navigator.userActivation?.hasBeenActive)navigator.vibrate([150,100,150]);
  }else if($('count')){
    $('count').textContent=durationText(n);$('count').classList.toggle('long',n>=3600);
    $('remaining').style.width=100*n/timer.total+'%';
  }
}
let recognizer=null,voiceMode='',draft='';
function aiView(){
  const heading=title('Orbit AI','star');
  if(voiceMode)return heading+`<div class="voice"><h2>${voiceMode==='permission'?'Use voice input?':voiceMode==='listening'?'Listening…':'Voice unavailable'}</h2>
    <p>${voiceMode==='permission'?'Your browser may send audio to its speech service for transcription.':voiceMode==='listening'?'Ask about your day or set a timer.':'Try typing your question instead.'}</p>
    ${voiceMode==='permission'?'<button class="solid" data-action="listen">Use microphone</button>':''}
    <button class="soft" data-go="ai">${voiceMode==='listening'?'Cancel':'Type instead'}</button></div>`;
  if(answer){
    const {label,body,cta,attr,sampleData}=answer;
    return heading+`<div class="ai-answer"><h2>${label}</h2><p>${body}</p>
    ${sampleData?'<span class="sample">Based on sample data</span>':''}
    ${cta?`<button class="solid" ${attr}>${cta}</button>`:''}
    <button class="again soft" data-go="ai">${icon('star',19)}Ask again</button></div>`;
  }
  return heading+`<div class="ai-body">
    <h2>How can I help?</h2>
    <form id="askform">
      <input aria-label="Ask Orbit" placeholder="Ask Orbit…" id="query" required maxlength="100" autocomplete="off" enterkeyhint="send">
      ${speechAPI?'<button type="button" id="mic" data-action="voice" aria-label="Use voice input">'+icon('mic',23)+'</button>':''}
      <button class="solid" type="submit">Ask</button>
    </form>
    <div class="ai-suggestions">${['Daily brief','Steps left?',timer.state==='running'?'Time left?':'5 min timer'].map(q=>`<button data-ask="${q}">${q}</button>`).join('')}</div>
    <span class="sample">On-device assistant</span></div>`;
}
const speechAPI=window.SpeechRecognition||window.webkitSpeechRecognition;
function listen(){
  voiceMode='listening';render();
  try{
    const r=recognizer=new speechAPI();
    r.lang=navigator.language||'en-US';r.continuous=false;r.interimResults=false;
    r.onresult=e=>{
      if(recognizer!==r)return;
      recognizer=null;voiceMode='';draft=e.results[0][0].transcript;render();
      $('query').focus();
    };
    r.onerror=r.onend=()=>{if(recognizer===r){recognizer=null;voiceMode='error';render()}};
    r.start();
  }catch{recognizer=null;voiceMode='error';render()}
}
function ask(raw){
  const q=raw.toLowerCase().trim();if(!q)return;
  const now=new Date(),left=sample.goal-sample.steps,walk=Math.ceil(left/100);
  let intent=OrbitIntent.predict(q),seconds=OrbitIntent.duration(q);
  const respond=(label,body,cta='',attr='',sampleData=false)=>{
    answer={label,body,cta,attr,sampleData};
    show('ai',true);$('live').textContent=label+'. '+body;
  };
  if(/\b(?:what can you do|who are you|can you help|how do you work)\b/.test(q))intent='help';
  if(/\b(?:my day|day going|day looking|briefing|summari[sz]e today)\b/.test(q))intent='brief';
  if(/\b(?:how long|how much longer|minutes|plan|time|finish|help)\b/.test(q)&&/\b(?:walk|step goal|my steps|10k)\b/.test(q)&&seconds===null)intent='walk';
  if(/\b(?:song|music|call|send|email|recipe|alarm|stock|news|tomorrow|yesterday|joke|turn on music|message)\b/.test(q))intent='unknown';
  const timerCommand=/\b(timer|countdown|count down|start|set|time me)\b/.test(q)||/^(?:\d|one|two|three|four|five|ten|thirty|a minute)/.test(q);
  if(seconds!==null&&(timerCommand||/^\d/.test(q))&&!/\b(alarm|remind|message|song|music|call|email)\b/.test(q)){
    if(seconds<1||seconds>86399)return respond('Choose a duration','Set a timer from 1 second to 23 hours and 59 minutes.','Open timer','data-go="timer"');
    if(['running','paused'].includes(timer.state))return respond('Replace timer?',durationText(remaining())+' left. Start a new '+durationText(seconds)+' timer?','Replace','data-begin="'+seconds+'"');
    return timerAction('begin',seconds);
  }
  if(/^(?:open|launch|show me|show|go to) (?:the |my )?(?:weather|activity|timer|heart rate|watch face|settings)$/.test(q)){
    if(q.endsWith('settings'))return openPanel('custom');
    return show(q.endsWith('heart rate')?'heart':q.split(' ').pop());
  }
  const go=k=>'data-go="'+k+'"';
  const stepsLeft=number(left),stepCount=number(sample.steps);
  switch(intent){
    case 'brief':return respond('Daily brief',`${temp()} and partly cloudy. You’ve walked ${stepCount} steps, with ${stepsLeft} to go.`,'Plan a walk','data-ask="Plan my walk"',true);
    case 'steps':return respond(stepsLeft+' steps left',`You’ve walked ${stepCount} of ${number(sample.goal)} steps. That’s ${Math.round(100*sample.steps/sample.goal)}% of your goal.`,'Plan a walk','data-ask="Plan my walk"',true);
    case 'walk':return respond('A '+walk+'-minute walk',`For ${stepsLeft} more steps, allow about ${walk} minutes at 100 steps per minute.`,'Set '+walk+' min timer','data-ask="Start '+walk+' minute timer"',true);
    case 'activity':return respond('Activity',`${sample.move} of 45 active minutes, ${sample.kcal} kcal and ${stepCount} steps today.`,'View rings',go('activity'),true);
    case 'distance':return respond('About '+(sample.steps*.00075).toFixed(1)+' km',`That’s ${stepCount} steps at an assumed step length of 75 cm.`,'View activity',go('activity'),true);
    case 'calories':return respond(sample.kcal+' active kcal',`You have ${500-sample.kcal} kcal left to reach the 500 kcal activity goal.`,'View activity',go('activity'),true);
    case 'heart':return respond('Heart rate',`${sample.bpm} bpm now. Your range over the last hour was 67–94 bpm.`,'See trend',go('heart'),true);
    case 'battery':return respond(sample.battery+'% battery','Try the dimmed display to see the essentials.','Dim screen','data-action="dim"',true);
    case 'weather':return respond(temp()+' · Partly cloudy',/rain|umbrella/.test(q)?'No rain appears in the next five hours of this forecast.':`Expect ${temp(23)} to ${temp(26)} over the next five hours, with light winds.`,'View weather',go('weather'),true);
    case 'wind':return respond('Wind & humidity','Wind is 12 km/h and relative humidity is 48%.','View weather',go('weather'),true);
    case 'time':return respond(timeString(now),'Local time on this device.','Watch face',go('face'));
    case 'date':return respond('Today',now.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'}),'Watch face',go('face'));
    case 'timer':return respond('Set a timer','Choose a duration or ask for a timer in seconds, minutes or hours.','Open timer',go('timer'));
    case 'remaining':return respond(timer.state==='ready'?'No active timer':durationText(remaining())+' left',timer.state==='ready'?'Choose a duration to start a countdown.':'Timer is '+timer.state+'.','Open timer',go('timer'));
    case 'pause':return timer.state==='running'?timerAction('pause'):show('timer');
    case 'resume':return timer.state==='paused'?timerAction('start'):show('timer');
    case 'reset':return respond('Reset timer?','This clears your current countdown.','Reset','data-action="reset"');
    case 'settings':return openPanel('custom');
    case 'home':return show('face');
    case 'help':return respond('I’m Orbit','Ask about steps, pulse, weather, time or battery. Try “Set a 2 minute timer”.','Daily brief','data-ask="Daily brief"');
    default:return respond('Try a watch question','I can check activity, weather, battery and time, or set a timer.','Daily brief','data-ask="Daily brief"');
  }
}
function render(){
  face.dataset.page=page;face.dataset.style=prefs.style;face.dataset.dim=String(dimmed);
  const label=views.find(([key])=>key===page)?.[2]||'Heart rate';
  app.setAttribute('aria-label',label);
  app.innerHTML=({face:prefs.style==='Digital'?digital:analog,activity,heart:heartView,weather,timer:timerView,ai:aiView})[page]();
  if(page==='ai'&&!voiceMode&&!answer&&draft){$('query').value=draft;draft=''}
  app.inert=dimmed;$('wake').hidden=!dimmed;
  if(!prefs.motion)app.classList.remove('entry');
  else{app.classList.remove('entry');void app.offsetWidth;app.classList.add('entry')}
  nav.querySelectorAll('button').forEach(b=>{
    if(b.dataset.go===(page==='heart'?'activity':page))b.setAttribute('aria-current','page');
    else b.removeAttribute('aria-current');
  });
  clockTick();setWave();
}
function show(which,keep=false){
  if(recognizer){const r=recognizer;recognizer=null;r.abort()}
  if(panel.open)panel.close();
  $('live').textContent='';
  voiceMode='';draft='';if(!keep)answer=null;
  page=which;dimmed=false;render();
}
function changePage(dir){
  const i=views.findIndex(([key])=>key===(page==='heart'?'activity':page));
  show(views[(i+dir+views.length)%views.length][0]);
}
function focusMode(){
  focused=!focused;studio.classList.toggle('focus-mode',focused);
  $('expand').innerHTML=icon(focused?'closeFocus':'expand');
  $('expand').setAttribute('aria-label',focused?'Exit focus mode':'Focus mode');
  $('expand').title=focused?'Exit focus mode (Esc)':'Focus mode (F)';resize();
}
function dim(){
  show('face');dimmed=true;render();
}
function openPanel(kind){
  const custom=kind==='custom';
  const toggle=(key,values)=>`<div class="toggle">${values.map(v=>`<button data-pref="${key}" data-value="${v}" aria-pressed="${prefs[key]===v}">${v}</button>`).join('')}</div>`;
  panel.innerHTML=`<div class="panel-head"><h2 id="panel-title">${custom?'Customize':'Using Orbit'}</h2><button data-action="close" aria-label="Close">${icon('close',21)}</button></div>
  ${custom?`
  <div class="choices"><div>Accent <span>${prefs.palette}</span></div>
    <div class="swatches">${Object.entries(palettes).map(([k,[a,b]])=>`<button data-pref="palette" data-value="${k}" title="${k}" aria-label="${k}" aria-pressed="${prefs.palette===k}" style="--start:${a};--end:${b}">${prefs.palette===k?icon('check',18):''}</button>`).join('')}</div>
  </div>
  <div class="setting">Face ${toggle('style',['Digital','Analog'])}</div>
  <div class="setting">Time ${toggle('hour',['12h','24h'])}</div>
  <div class="setting">Temperature ${toggle('unit',['°C','°F'])}</div>
  <div class="setting">Wave motion <button class="switch" data-pref="motion" aria-checked="${prefs.motion}" role="switch" aria-label="Wave motion"></button></div>
  <button data-action="dim" class="dim-btn">${icon('moon',18)}Preview dimmed face</button>
  <button data-action="close" class="done-btn">Done</button>`:
  `<div class="about"><h3>Explore the watch</h3><p>Tap a reading for details. Swipe sideways or use the arrow keys to switch apps. Press the crown to go home and the lower button to ask Orbit.</p>
  <h3>Try Orbit AI</h3><p>A small on-device model matches questions to watch actions. Try “Plan my walk” or “Start a 30 second timer”. Typed questions stay in this browser.</p>
  <h3>What’s live?</h3><p>Time, date and countdowns use this device. Keep the tab open for timer alerts. The fitness, heart rate, weather and battery readings are samples.</p></div><button class="done-btn" data-go="ai">${icon('spark',18)}Try Orbit AI</button>`}`;
  if(!panel.open)panel.showModal();
  $('customize').setAttribute('aria-expanded',String(custom));
}
panel.onclose=()=>$('customize').setAttribute('aria-expanded','false');
panel.onclick=e=>{if(e.target===panel){const r=panel.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close()}};
$('customize').onclick=()=>{if(page!=='face'||dimmed)show('face');openPanel('custom')};
$('info').onclick=()=>openPanel('about');
$('expand').onclick=focusMode;
$('wake').onclick=()=>show('face');
document.querySelector('.crown').onclick=()=>show('face');
document.querySelector('.key').onclick=()=>show('ai');
let lastWheel=0;
document.querySelector('.crown').onwheel=e=>{e.preventDefault();if(Date.now()-lastWheel>280){changePage(Math.sign(e.deltaY));lastWheel=Date.now()}};
app.addEventListener('submit',e=>{e.preventDefault();ask($('query').value)});
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  let {go,action,pref,value,set,begin}=b.dataset;
  if(go)return show(go);
  if(b.dataset.ask)return ask(b.dataset.ask);
  if(set)return timerAction('set',+set);
  if(begin)return timerAction('begin',+begin);
  if(pref){
    prefs[pref]=pref==='motion'?!prefs.motion:value;
    save('prefs',prefs);paintPreferences();render();openPanel('custom');
    panel.querySelector(`[data-pref="${pref}"]`+(value?`[data-value="${value}"]`:''))?.focus({preventScroll:true});
    return;
  }
  switch(action){
    case 'close':return panel.close();
    case 'dim':return dim();
    case 'voice':voiceMode='permission';return render();
    case 'listen':return listen();
    case 'units':prefs.unit=prefs.unit==='°C'?'°F':'°C';save('prefs',prefs);return render();
    case 'start':case 'reset':case 'pause':return timerAction(action);
    case 'more':return timerAction('set',timer.total+60);
    case 'less':return timerAction('set',timer.total-60);
  }
});
document.addEventListener('keydown',e=>{
  if(panel.open||e.ctrlKey||e.altKey||e.metaKey)return;
  if(e.target.tagName==='INPUT'){if(e.key==='Escape')e.target.blur();return}
  if(e.key==='ArrowLeft')changePage(-1);
  if(e.key==='ArrowRight')changePage(1);
  if(e.key.toLowerCase()==='f')focusMode();
  if(e.key==='Escape'){if(focused)focusMode();else show('face')}
  if(e.key==='Home')show('face');
});
let startPoint=null,preventTap=false;
face.addEventListener('pointerdown',e=>{
  if(e.target.closest('input'))return;
  startPoint=[e.clientX,e.clientY];preventTap=false;
});
window.addEventListener('pointerup',e=>{
  if(!startPoint)return;
  const [x,y]=startPoint;startPoint=null;
  if(Math.abs(e.clientX-x)>42&&Math.abs(e.clientY-y)<Math.abs(e.clientX-x)*.65){
    changePage(e.clientX<x?1:-1);preventTap=true;setTimeout(()=>preventTap=false,250);
  }
});
face.addEventListener('click',e=>{if(preventTap){e.preventDefault();e.stopImmediatePropagation();preventTap=false}},true);
window.addEventListener('pointercancel',()=>startPoint=null);
paintPreferences();render();saveTimer();timerTick();
setInterval(clockTick,1000);setInterval(timerTick,200);
