/* Frontal orthographic projection. The window and the hold-down shoes
   share the model's pitch and scale. Smoke uses volume-rendered particles. */
(function(host){
  'use strict';
  const {sin,cos,PI,exp,min,max,pow,hypot}=Math;
  const TAU=2*PI,scale=224, center=-44, jetY=center+1.566*scale;
  const sat=x=>min(1,max(0,x));
  const ease=(a,b,t)=>{const u=sat((t-a)/(b-a));return u*u*(3-2*u)};
  const rand=i=>{const q=sin(i*473.927+1.364)*45371.348;return q-Math.floor(q)};
  function light(c,x,y,w,h,col,op){
    if(op<.003)return;
    c.save();c.translate(x,y);c.scale(w,h);
    const g=c.createRadialGradient(0,0,0,0,0,1);
    for(const [k,v] of [[0,1],[.22,.69],[.51,.27],[.78,.057],[1,0]])g.addColorStop(k,'rgba('+col+','+op*v+')');
    c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore();
  }
  function mark(c,id,logo){
    c.fillStyle='#f8f8f0'; c.strokeStyle='#f8f8f0'; c.lineCap='round';
    if(logo){
      c.imageSmoothingQuality="high";
      const w=logo.naturalWidth||logo.width,h=logo.naturalHeight||logo.height;
      if(w>0&&h>0){const s=min(308/w,259/h,344/hypot(w,h));c.drawImage(logo,-w*s/2,-h*s/2,w*s,h*s)}
      return;
    }
    c.save();c.rotate(.17);c.fillStyle='#c2ff42';
    for(let i=0;i<4;i++){c.rotate(PI/4);c.fillRect(-12,-99,24,198)}
    c.restore()
  }
  function windowMark(c,id,logo,flip,tilt,heat){
    c.save();
    c.translate(0,-scale*(.199*cos(.111)-.624*sin(.111)));
    c.beginPath();c.arc(0,0,scale*.313,0,PI*2);c.clip();
    light(c,0,2,69,69,'62,104,121',.14+.09*heat);
    c.save();
    c.globalAlpha*=flip;
    if(logo&&logo.lightWindow){
      const glass=c.createRadialGradient(-12,-27,15,0,0,70);
      glass.addColorStop(0,'#ffffff');glass.addColorStop(.8,'#fafbf8');
      glass.addColorStop(1,'#bccdd1');
      c.fillStyle=glass;c.fillRect(-75,-75,150,150)
    }
    const k=(logo ? .377 : .407)*(.91+.09*flip);
    c.scale(k,k*cos(.111));
    c.shadowBlur=4;c.shadowColor='rgba(179,235,255,.18)';
    mark(c,id,logo);
    c.restore();
    const gloss=c.createLinearGradient(-38,-54,16,42);
    gloss.addColorStop(0,'rgba(226,240,255,.096)');
    gloss.addColorStop(.28,'rgba(226,240,255,.032)');
    gloss.addColorStop(.29,'rgba(226,240,255,0)');
    gloss.addColorStop(1,'rgba(182,238,249,.03)');
    c.fillStyle=gloss;c.fillRect(-75,-75,150,150);
    light(c,-42+tilt*7,-44,31,9,'216,246,255',.19);
    c.restore()
  }
  function puff(c,v,i,x,y,w,h,ang,opacity,flip=1){
    if(!v||opacity<.002||w<=0||h<=0)return;
    const k=(v.naturalWidth||v.width)/4;
    c.save();c.translate(x,y);c.rotate(ang);c.scale(flip,1);
    c.globalAlpha*=sat(opacity);
    c.drawImage(v,(i%4)*k,Math.floor(i/4)*k,k,k,-w*.5,-h*.5,w,h);c.restore()
  }
  // Buoyant venting from the base. Each parcel rolls away from the core
  // while momentum falls and drag dissipates its density.
  function steam(c,v,t,front,boost,strength){
    if(!v||strength<=0)return;
    const count=front?10:13;
    for(let i=0;i<count*2;i++){
      const sign=i%2?1:-1, j=i+(front?19:56);
      const ix=Math.floor(i/2);
      const k=rand(j*7),h=rand(j*9),m=rand(j*3),phase=t/(2.76+1.34*k)+ix/count+h*.17;
      const age=phase-Math.floor(phase);
      const grow=1-exp(-2.72*age);
      const x=sign*((front?17:24)+grow*(308+145*h)+sin(phase*10.4+ix)*19*age);
      const y=(front?313:302)-grow*(27+21*h)-age*age*(front?112+93*k:176+136*k)+age*38*sin(ix+phase*6.28);
      const w=(front?105:140)+age*(232+156*m);
      const angle=sign*(-age*(.8+1.3*h)+.6*rand(5*j)-.31);
      const alpha=strength*(front?.55:.66)*ease(0,.12,age)*(1-ease(.22,.96,age))*(.63+.37*m);
      puff(c,v,ix%4===0?9+(j%3):j%9,x,y,w,w*(.6+.34*k),angle,alpha*(1+.18*boost),sign);
    }
  }
  function pulse(c,v,s,front){
    if(s<.17||s>3.86||!v)return;
    for(let i=0;i<36;i++){
      const dir=i%2?-1:1, k=i+(front?143:416);
      const f=rand(k),d=rand(k*3),m=rand(k*7),h=rand(k*11);
      const delay=.2+.8*m*m, elapsed=s-delay;
      if(elapsed<0)continue;
      const age=sat(elapsed/(1.46+1.28*f));
      const amount=1-exp(-elapsed*(1.54+f*.95));
      const x=dir*(19+amount*(338+248*d)+sin(f*13+elapsed*2)*27);
      const y=317+35*f-(43+h*108)*amount-(front?155:251)*age*age-(.62-h)*sin(2*elapsed)*64;
      const size=123+amount*(204+190*f)+120*age;
      const a=ease(0,.17,elapsed)*(1-ease(.15,.95,age))*(front?.68:.84)*(1-ease(420,583,Math.abs(x))*.8);
      puff(c,v,(k*7)%12,x,y,size,size*(.68+.21*d),dir*(h*.65-age*1.6),a,dir);
    }
  }
  function plume(c,t,s,heat,rise){
    if(heat<.004)return;
    const y=jetY-rise;
    const ext=min(660,114+rise);
    const w=77*(1+.016*cos(t*90));
    const flicker=.965+.035*sin(91*t)*sin(49*t);
    c.save();c.globalCompositeOperation='lighter';c.globalAlpha=heat;
    light(c,0,y+30,241,207,'255,150,60',.51);
    light(c,0,y+77,137,261,'255,201,107',.83*flicker);
    for(let layer=0;layer<3;layer++){
      const b=w*(1-.18*layer),H=ext*(1-.19*layer)*flicker;
      const grad=c.createLinearGradient(0,y-18,0,y+H);
      grad.addColorStop(0,['#f88937b1','#daefff','#fff'][layer]);
      grad.addColorStop(.25,['#ff771d8c','#ffbe55d8','#fffce9'][layer]);
      grad.addColorStop(.63,['#ff722a38','#ffa32764','#ffe7a7bf'][layer]);
      grad.addColorStop(1,'#ff912300');
      c.beginPath();c.moveTo(-b,y-17);
      for(let j=1;j<=44;j++){
        const f=j/44,r=1-f*.82+sin(f*17)*.085+(rand(j+t)*.19-.095)*f;
        c.lineTo(-b*r,y+f*H);
      }
      for(let j=44;j>0;j--){
        const f=j/44,r=1-f*.82+sin(f*17)*.085+(rand(j-t)*.19-.095)*f;
        c.lineTo(b*r,y+f*H)
      }
      c.lineTo(b,y-17);c.closePath();c.fillStyle=grad;c.fill()
    }
    light(c,0,y+3,103,34,'183,222,255',.85);
    c.restore();
  }
  function fly(c,assets,opts){
    const fixed=!!opts.reduced,t=fixed?1.31:opts.clock,s=fixed?-1:opts.s;
    const hot=fixed?0:opts.hot||0;
    const elapsed=max(0,s-.43);
    const climb=925*elapsed*elapsed;
    const heat=ease(.10,.51,s)*(1-ease(1.45,1.96,s));
    const plumeLight=ease(.13,.5,s)*(1-ease(.72,1.62,s));
    const reset=ease(2.94,3.98,s);
    const waiting=1-ease(.47,1.13,s)+reset;
    const rise=climb>1490&&s>2.76 ? 0 : climb;
    const opacity=s<2.76?1-ease(1210,1430,climb):reset;
    const deck=assets.base,ship=assets.rocket,v=assets.vapor;
    const ignite=(.8+.12*sin(78*t)+.06*cos(113*t))*plumeLight;
    c.save();
    light(c,0,17,501,551,'77,94,105',.12);
    light(c,0,402,570,125,'93,111,118',.125);
    light(c,0,424,464,61,'0,0,0',.95);
    light(c,0,422,369,46,'0,0,0',.95);
    light(c,-124,432,122,41,'191,227,234',.052);
    light(c,100,431,125,35,'172,225,129',.068);
    steam(c,v,t,false,hot,waiting);
    pulse(c,v,s,false);
    if(deck)c.drawImage(deck,-1.6*scale,center+1.3*scale,3.2*scale,scale);
    // Faint working lights are fixed to the two front pad lamps.
    for(const sign of [-1,1]){
      light(c,sign*111,366,36,6,'194,255,66',.38+.14*hot);
      light(c,sign*211,346,45,7,'189,212,230',.13)
    }
    light(c,0,jetY-4,332,209,'254,124,27',ignite*.65);
    light(c,0,jetY-3,195,77,'255,208,122',ignite);
    light(c,0,jetY-3,198,98,'204,245,183',.046*waiting+hot*.12);
    if(opacity>0&&ship){
      c.save();c.globalAlpha=opacity;
      c.translate(sin(146*t)*.92*heat,center-rise+sin(t*118)*.58*heat);
      c.drawImage(ship,-scale,-1.75*scale,2*scale,3.5*scale);
      windowMark(c,opts.id,opts.logo,opts.flip??1,opts.tilt||0,heat);
      c.restore()
    }
    plume(c,t,s,heat,rise);
    steam(c,v,t,true,hot,waiting);
    pulse(c,v,s,true);
    if(plumeLight>0){
      c.save();c.globalCompositeOperation='lighter';
      light(c,0,302,325,136,'255,154,56',ignite*.69);
      light(c,0,293,151,108,'255,226,172',ignite*.93);
      light(c,0,357,230,33,'255,144,61',ignite*.19);
      c.restore()
    }
    c.restore()
  }
  host.KodFlight={fly}
})(typeof window==='undefined'?globalThis:window)
;
(() => {
  'use strict';
  const by = id => document.getElementById(id);
  const control = by('download'), launch=by('launch'), fig=by('art');
  const media=matchMedia('(prefers-reduced-motion: reduce)');
  const canvas=document.querySelector('canvas'), ctx=canvas.getContext('2d');
  let activeDownload=null, revision=0, logo=null, timer=0, frameId=0;
  let time=0, last=0, start=-10, visible=true, hover=false, heat=0;
  let assets;
  function fit(){
    if(!ctx || fig.hidden)return;
    const px=Math.min(1800,Math.max(1,Math.round(fig.getBoundingClientRect().width*1.5*Math.min(devicePixelRatio||1,2.4))));
    if(px!==canvas.width){canvas.width=px;canvas.height=Math.round(px*16/15)}
    refresh()
  }
  function refresh(){
    if(ctx&&assets&&activeDownload&&!fig.hidden&&visible&&!document.hidden&&!frameId)frameId=requestAnimationFrame(draw)
  }
  function draw(now){
    frameId=0;
    if(!visible||!activeDownload||document.hidden||fig.hidden)return;
    if(last && !media.matches && now-last < (time-start<4.2 ? 12 : 30)){refresh();return}
    const dt=last?Math.min(.1,(now-last)/1000):0;
    last=now;time+=dt;
    heat+=((hover?1:0)-heat)*(1-Math.exp(-dt*7));
    ctx.setTransform(canvas.width/1500,0,0,canvas.height/1600,canvas.width*.5,canvas.height*.5);
    ctx.clearRect(-752,-802,1504,1604);
    window.KodFlight.fly(ctx,assets,{clock:time,s:time-start,hot:heat,logo,reduced:media.matches});
    fig.classList.add('loaded');
    if(time-start>3.97)launch.disabled=false;
    if(!media.matches)refresh()
  }
  function updateMotion(){
    start=-10;last=0;
    launch.hidden=media.matches||!assets||!activeDownload||fig.hidden;
    launch.disabled=false;
    refresh();
  }
  function liftoff(){
    if(!activeDownload||media.matches||!assets||fig.hidden||time-start<3.97)return;
    start=time;launch.disabled=true;refresh()
  }
  launch.addEventListener('click',()=>{
    if(!activeDownload)return;
    liftoff();
    by('feedback').textContent='Testflygning utan hämtning.';
  });
  control.addEventListener('click',()=>{
    if(!activeDownload)return;
    liftoff();
    control.classList.add('launched');
    by('feedback').textContent='Hämtning begärd.';
    clearTimeout(timer);
    timer=setTimeout(()=>{control.classList.remove('launched');by('feedback').textContent=''},3700)
  });
  for(const button of [control,launch]){
    button.addEventListener('pointerenter',()=>{hover=true});
    button.addEventListener('pointerleave',()=>{hover=false});
  }
  document.addEventListener('visibilitychange',()=>{last=0;refresh()});
  window.addEventListener('resize',fit,{passive:true});
  media.addEventListener?.('change',updateMotion);
  if('ResizeObserver'in window)new ResizeObserver(fit).observe(fig);
  if('IntersectionObserver'in window)new IntersectionObserver(records=>{
    visible=records[0].isIntersecting;last=0;refresh()
  }).observe(fig);
  const load=url=>new Promise((resolve,reject)=>{
    const image=new Image();
    image.onload=()=>resolve(image);image.onerror=reject;image.src=url;
  });
  const scene=Promise.all([
    load('/leverans-platform.webp'),load('/leverans-ship.webp'),load('/leverans-vapor.webp').catch(()=>null)
  ]).then(([base,rocket,vapor])=>({base,rocket,vapor})).catch(()=>null);
  function logoURL(meta){
    const type=meta.iconType||'image/svg+xml';
    if(!['image/svg+xml','image/png','image/webp','image/jpeg'].includes(type))return null;
    let data=meta.icon;
    if(typeof data!=='string'||!data.length||data.length>1500000)return null;
    // The original package used a square app icon. Keep its foreground
    // and let the glass show through. Never inject an SVG into the page.
    if(type==='image/svg+xml'&&!meta.iconType){
      let text=atob(data);
      text=text.replace(/<rect\b[^>]*fill="#0D0B0C"\s*\/>/i,'');
      if(!/<svg\b[^>]*\bwidth=/i.test(text))text=text.replace(/<svg\b/,'<svg width="800" height="800"');
      data=btoa(text);
    }
    return 'data:'+type+';base64,'+data
  }
  async function getLogo(meta){
    try{
      const url=logoURL(meta);
      if(!url)return null;
      const image=await load(url);
      const w=image.naturalWidth,h=image.naturalHeight;
      if(!(w&&h))return null;
      const surface=document.createElement('canvas'),scale=800/Math.max(w,h);
      const W=surface.width=Math.max(1,Math.round(w*scale));
      const H=surface.height=Math.max(1,Math.round(h*scale));
      const g=surface.getContext('2d',{willReadFrequently:true});
      g.drawImage(image,0,0,W,H);
      const p=g.getImageData(0,0,W,H).data;
      let minX=W,minY=H,maxX=-1,maxY=-1,area=0,brightness=0,white=0;
      for(let y=0;y<H;y++)for(let x=0;x<W;x++){
        const i=4*(x+y*W),a=p[i+3];
        if(a<10)continue;
        minX=Math.min(minX,x);minY=Math.min(minY,y);
        maxX=Math.max(maxX,x);maxY=Math.max(maxY,y);
        brightness+=(.21*p[i]+.72*p[i+1]+.07*p[i+2])*a;area+=a;
        if(Math.min(p[i],p[i+1],p[i+2])>247)white+=a
      }
      if(!area)return null;
      const cut=document.createElement('canvas');
      cut.width=maxX-minX+1;cut.height=maxY-minY+1;
      cut.getContext('2d').drawImage(surface,-minX,-minY);
      const opaque=area>.98*255*cut.width*cut.height;
      cut.lightWindow=opaque?white/area>.55:brightness/area<123;
      return cut
    }catch{return null}
  }
  async function art(meta,rev){
    const [stage,mark]=await Promise.all([scene,getLogo(meta)]);
    if(rev!==revision||!activeDownload)return;
    if(!stage||!ctx){fig.hidden=true;return}
    assets=stage;logo=mark;
    fig.hidden=false;
    updateMotion();fit();
  }
  function message(title,detail){
    by('notice').textContent=title;
    by('detail').textContent=detail;
    by('state').hidden=false
  }
  function invalid(){
    message('Kontrollera länken','Öppna hela länken du fick från Kod&Co. Ta med allt efter tecknet #. Hör av dig om du behöver en ny länk.')
  }
  function clear(){
    if(activeDownload)URL.revokeObjectURL(activeDownload);
    if(frameId)cancelAnimationFrame(frameId);
    frameId=0;clearTimeout(timer);timer=0;
    activeDownload=null;assets=null;logo=null;hover=false;heat=0;time=0;last=0;start=-10;
    control.removeAttribute('href');
    control.removeAttribute('download');
    control.classList.remove('launched');
    by('ready').hidden=fig.hidden=launch.hidden=by('instructions').hidden=true;
    fig.classList.remove('loaded');
    if(ctx){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,canvas.width,canvas.height)}
    for(const id of ['name','client','size','category','intro','guide','outro','feedback'])by(id).textContent='';
  }
  function size(bytes){
    let n=bytes,u=0;
    while(n>=1000&&u<3){n/=1000;u++}
    return n.toLocaleString('sv-SE',{maximumFractionDigits:n>=10?0:1})+' '+['byte','kB','MB','GB'][u]
  }
  function show(meta,data){
    const filename=meta.filename;
    if(typeof filename!=='string'||!filename.trim()||/^[.]|[\x00-\x1f\x7f/\\<>:"|?*\u202a-\u202e\u2066-\u2069]/.test(filename)||!data.length)throw Error();
    const zip=/\.zip$/i.test(filename);
    if(zip&&(data[0]!==80||data[1]!==75))throw Error();
    const ext=filename.match(/\.([a-z0-9]{1,10})$/i)?.[1]?.toUpperCase()||'Fil';
    by('client').textContent=meta.client||'Kod&Co.';
    by('category').textContent=meta.category||(zip&&meta.start?'Webbapp':ext);
    const stem=filename.replace(/\.[^.]+$/,'');
    by('name').textContent=meta.title&&meta.title!==stem&&meta.title!==filename ? meta.title+' · '+filename:filename;
    by('size').textContent=size(data.length);
    if(meta.instruction){
      by('intro').textContent=meta.instruction;
      by('instructions').hidden=false
    }
    if(zip&&meta.start){
      by('intro').textContent=(meta.instruction?meta.instruction+'\n':'')+'Packa upp ZIP-filen på en dator och öppna ';
      by('guide').textContent=meta.start;
      by('outro').textContent=' för att komma igång.';
      by('instructions').hidden=false
    }
    activeDownload=URL.createObjectURL(new Blob([data],{type:zip?'application/zip':'application/octet-stream'}));
    control.href=activeDownload;
    control.download=filename;
    by('state').hidden=true;
    by('ready').hidden=false;
    fig.hidden=false;
  }
  async function openPackage(){
    const current=++revision;
    clear();
    const token=location.hash.slice(1);
    if(!/^[a-zA-Z0-9_-]{21}[AQgw]$/.test(token))return invalid();
    if(!window.crypto?.subtle)return message('Öppna länken i en webbläsare','Använd en ny version av Safari, Chrome, Firefox eller Edge för att hämta filen.');
    message('Öppnar leveransen…','');
    try{
      // The URL fragment is local to the browser. Fetch only the opaque package ID.
      const bytes=Uint8Array.from(atob(token.replace(/-/g,'+').replace(/_/g,'/')+'=='),c=>c.charCodeAt(0));
      const digest=new Uint8Array(await crypto.subtle.digest('SHA-256',bytes));
      if(current!==revision)return;
      const id=Array.from(digest.subarray(0,16),b=>b.toString(16).padStart(2,'0')).join('');
      const res=await fetch('/leverans-'+id+'.bin',{cache:'no-store',credentials:'same-origin',redirect:'error',referrerPolicy:'no-referrer'});
      if(current!==revision)return;
      if(res.status===404)return invalid();
      if(!res.ok)throw Error();
      const sealed=new Uint8Array(await res.arrayBuffer());
      const key=await crypto.subtle.importKey('raw',bytes,'AES-GCM',false,['decrypt']);
      const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:sealed.subarray(0,12)},key,sealed.subarray(12));
      if(current!==revision)return;
      const length=new DataView(plain).getUint32(0);
      if(length>2*1024*1024||length+4>=plain.byteLength)throw Error();
      const meta=JSON.parse(new TextDecoder().decode(new Uint8Array(plain,4,length)));
      show(meta,new Uint8Array(plain,4+length));
      // Graphics are optional. A failed image must never block the file.
      art(meta,current).catch(()=>{});
    }catch{
      if(current!==revision)return;
      clear();
      message('Det gick inte att öppna filen','Prova att ladda om sidan med hela länken. Kontakta oss om det fortfarande inte fungerar.')
    }
  }
  window.addEventListener('hashchange',openPackage);
  openPackage();
})();
