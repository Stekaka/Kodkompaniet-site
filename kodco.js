/* orbit.js */
/* Kod&Co. The artwork and the offline film use the same timeline. */
(function(root) {
'use strict';
const clamp=(a,b,x)=>Math.max(a,Math.min(x,b));
const unit=x=>clamp(0,1,x),mix=(a,b,t)=>a+(b-a)*t;
const ease=(a,b,x)=>{let t=unit((x-a)/(b-a));return t*t*(3-2*t)};
const smooth=(a,b,x)=>ease(a,b,x);
const photo=i=>'assets/ship/'+String(i).padStart(3,'0')+'.webp';
const steps=[
 {name:'Strategi',caption:'Riktning',text:['Vilka vill du nå? Vi börjar med','en skiss på vägen från första','besök till bokning eller köp.']},
 {name:'Design',caption:'Form',text:['Du får klicka dig genom en','prototyp och känna hur bilder,','typografi och rörelse samspelar.']},
 {name:'Utveckling',caption:'Teknik',text:['Vi bygger sidan för både mobil','och dator. Sedan testar vi varje','länk, formulär och animation.']},
 {name:'Lansering',caption:'Drift',text:['Vi kopplar in din domän och','publicerar. Du får en genomgång','så att du kan uppdatera själv.']}
];
const stops=[.209,.402,.586,.795];
const lime='c2ff42',paper='f4f4ef',ink='080a0c',silver='bcbfbd';
let seed=357;
const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
const specks=Array.from({length:524},()=>[rand(),rand(),rand(),rand()]);
function draw(w,h,p,t,mx=0,my=0,proof=false,playing=false,still=false){
 const cmds=[],add=(...args)=>{cmds.push(args)};
 const compact=h<500&&w/h>1.3,tall=!compact&&(w<710||w/h<.98),ph=w<800;
 const pad=clamp(20,90,.042*w),xmid=w*.5,ymid=h*.5,s=Math.min(w,h);
 const fadeIn=ease(0,.172,p),exit=ease(.803,.94,p);
 const first=1-ease(.012,.139,p),intro=1-ease(.004,.078,p),process=ease(.123,.19,p)*(1-ease(.835,.912,p));
 const index=p<.305?0:p<.49?1:p<.694?2:3;
 const launch=ease(.83,.984,p),zoom=ease(.749,.844,p);
 const accel=unit((p-.842)/.137),leave=accel*accel;
 const px=mx*w*.012,py=my*h*.012;
 const text=(x,y,b,weight,space,align,color,alpha,str)=>{if(alpha>.001)add('F',x,y,b,weight,space*b,align,color,alpha,str)};
 const line=(x,y,u,v,size,color,a)=>{if(a>.001)add('L',x,y,u,v,size,color,a)};
 const circle=(x,y,r,c,a)=>{if(a>.001)add('O',x,y,r,c,a)};
 const ellipse=(x,y,u,v,ang,stroke,c,a)=>{if(a>.001)add('E',x,y,u,v,ang,stroke,c,a)};
 const img=(path,x,y,b,d,a=1)=>{if(a>.001)add('I',path,x,y,b,d,a)};
 const glow=(x,y,rad,c,a)=>{if(a>.001)add('H',x,y,rad,c,a)};
 const plus=(x,y,r,c,a)=>{
   line(x-r,y,x+r,y,.8,c,a);line(x,y-r,x,y+r,.8,c,a);
   circle(x,y,1.05,c,a);glow(x,y,r*1.6,c,a*.28);
 };
 add('R',0,0,w,h,0,ink,1);
 let earthW=Math.max(1.05*w,h*1.57),earthH=earthW*820/2400;
 let ey=h*(tall?.614:.637)-earthH*.22+fadeIn*.46*h;
 img('assets/horizon.webp',xmid-earthW*(tall?.611:.50)+px*.22,ey+py*.21,earthW,earthH,1-fadeIn);
 const boost=Math.sin(launch*Math.PI);
 let shipX=mix(.50,tall?.5:.668,fadeIn)*w+px;
 let shipY=h*mix(tall?.487:.535,tall?.35:.49,fadeIn)+py+Math.sin(2.16*t+.45)*.008*h;
 const angle=mix((tall?.636:clamp(.373,.636,(w/h)*.417))+mx*.043,tall?.081:.202,fadeIn)+.105*Math.sin(6.28*p)-.19*zoom+.018*Math.sin(t*1.52);
 let size=mix(Math.min(h*(tall?.142:.157),w*(tall?.247:.171)),Math.min(h*(tall?.076:.106),w*.171),fadeIn);
 size+=h*.043*zoom;
 shipY+=h*.032*zoom-h*1.11*leave;shipX-=w*.085*leave;
 glow(shipX,shipY,.57*s,'124a3f',.17+process*.11);
 glow(shipX+s*.15,shipY-s*.16,.45*s,'657823',.094+boost*.16);
 for(let i=0;i<Math.min(specks.length,Math.floor(w*h/2360)+110);i++){
   const [u,v,a,b]=specks[i],speed=1.5+4*b;
   const x=(u*w-px*a+1.12*w+p*.08*w)%(1.12*w)-.06*w;
   const y=((v*h+t*speed+py*b+p*h*1.41*(.35+b)+leave*h*2+2*h)%(1.08*h))-.04*h;
   const light=(.17+a*.72)*(.78+.22*Math.sin((a+.15)*t*2+i))*(.25+.75*ease(ey+.195*earthH,ey+.03*earthH,y));
   const r=.34+.65*a*b;
   if(boost>.01)line(x,y,x+boost*9*b,y+boost*(28+b*106),r*.85,paper,light*.86);
   else if(i%37===0&&a>.27)plus(x,y,2.1+3.1*b,paper,light);
   else circle(x,y,r,paper,light);
 }
 if(!tall){
   const f=.17*(1-fadeIn);
   ellipse(xmid,h*.46,w*.588,h*.316,-.24,.75,'c2dcc9',f);
   const an=5.365+t*.013;
   let dx=Math.cos(an)*w*.588,dy=Math.sin(an)*h*.316;
   const x=xmid+dx*.971+dy*.238,y=h*.46+dy*.971-dx*.238;
   circle(x,y,2.4,lime,first*.89);glow(x,y,13,lime,first*.43);
 }
 if(first>.001){
   let font=Math.min(w*.241,h*(tall?.282:.464));
   const y=(tall?.242:.352)*h+.336*font-fadeIn*h*.41-py*.5;
   add('S');add('T',xmid-px*.5,y);add('Z',1+.365*fadeIn,1+.365*fadeIn);
   text(-.106*font,0,font,660,-.055,'center',paper,first,'Kod&Co');
   circle(font*1.795,-.084*font,.083*font,lime,first);
   add('U');
 }
 if(process>.001){
   const orbit=Math.min(w*(tall?.424:.21),h*.39),u=shipX,v=shipY;
   ellipse(u,v,orbit,orbit,0,.7,'bbd6bd',.153*process);
   ellipse(u,v,orbit*1.29,orbit*.36,-.63-.43*p,.6,'bbd6bd',.22*process);
   for(let i=0;i<72;i++){
     let a=i*Math.PI/36+p*.73,b=i%9===0?8:3;
     let x=Math.cos(a),y=Math.sin(a);
     line(u+x*(orbit-b),v+y*(orbit-b),u+x*orbit,v+y*orbit,.7,'cce0d4',.43*process);
   }
   for(let i=0;i<4;i++){
     let a=i*Math.PI/2+1.19*p;
     plus(u+orbit*Math.cos(a),v+orbit*Math.sin(a),3,lime,.78*process);
   }
 }
 const frame=still?0:100*unit((p-.091)/.71);
 const motion=frame/100,split=ease(0,.34,motion)*(1-ease(.68,1,motion)),engine=ease(.09,.42,motion)*(1-ease(.64,.93,motion));
 const burn=1-ease(.008,.139,p)+ease(.754,.833,p);
 add('S');add('T',shipX,shipY);add('A',angle);
 // Exhaust is in the motor's coordinate system for the whole rotation.
 const nozzle=(1.535+1.55*engine)*size;
 const jet=size*(2.43+.097*Math.sin(25*t)+1.62*zoom)*burn*(tall&&p>.71?.224+.776*launch:1);
 if(burn>.004){
   glow(0,nozzle+size*.06,size*1.11,'75ff54',burn*.36);
   img('assets/ion.webp',-.81*size,nozzle-.053*size,1.62*size,jet,burn);
   for(let i=0;i<34;i++){
     let [a,b,c,d]=specks[i],life=(t*(.33+.63*a)+d)%1;
     const x=(b-.5)*size*(.84+life*.59),y=nozzle+life*jet*1.62;
     line(x,y,x+(b-.5)*life*3,y+1+life*size*.05,.48+c,lime,burn*(1-life)*.83);
   }
 }
 add('B',photo(Math.floor(frame)),photo(Math.ceil(frame)),frame%1,-2*size,-3.5*size,4*size,7*size,1);
 if(burn>.004){
   glow(0,nozzle+.075*size,size*.59,'b3ff4f',burn*.95);
   glow(0,nozzle+.102*size,size*.34,'feffce',burn);
   add('S');add('T',0,nozzle+.053*size);add('Z',1,.14);
   glow(0,0,.72*size,'e5ffbd',burn);add('U');
 }
 if(process>.001){
   const off=[1.11+split*1.35,.2+split*.08,-.9-.76*split,-1.47-1.55*engine][index];
   glow(0,-off*size,size*1.06,lime,.105*process);
 }
 add('U');
 if(process>.001){
   const x=tall?pad:pad+.016*w;
   const y=tall?h*.71:h*.502;
   const fs=tall?Math.min(w*.124,h*.067):Math.min(w*.079,h*.165);
   const body=tall?clamp(12,21,Math.min(w*.045,h*.022)):clamp(compact?12:15,27,Math.min(w*.0166,h*.036));
   const mono=compact?10:clamp(11,14,w*.0098);
   text(x,y-fs*1.055,mono,0,.028,'left',lime,process,'0'+(index+1)+'   /   04');
   for(let i=0;i<4;i++){
     const l=[0,.305,.49,.694][i],r=[.305,.49,.694,1][i];
     const alpha=process*ease(l,l+.02,p)*(1-ease(r-.02,r,p));
     const dy=(1-ease(l-.012,l+.043,p)-ease(r-.04,r+.01,p))*fs*.49;
     if(alpha<.001)continue;
     add('S');add('C',0,y-fs*.9,w,fs*1.135);
     text(x-.047*fs,y+dy,fs,550,-.066,'left',paper,alpha,steps[i].name+'.');
     add('U');
     
     steps[i].text.forEach((s,j)=>text(x,y+dy*.56+body*(1.85+1.27*j),body,410,-.025,'left','c6ccc8',alpha,s));
     if(!tall&&!compact){
       let y2=shipY-[1.07+1.35*split,.28,-1-.73*split,-1.42-1.55*engine][i]*size;
       let x2=shipX+Math.tan(angle)*(shipY-y2)+[.36,.62,.48,.41][i]*size;
       const end=w-pad;
       line(x2,y2,end,y2,.7,paper,.38*alpha);
       circle(x2,y2,3.8,lime,alpha);glow(x2,y2,13,lime,.38*alpha);
       text(end,y2-12,mono,0,.046,'right',paper,.89*alpha,steps[i].caption.toUpperCase());
     }
   }
 }
 const flash=ease(.902,1,p);
 if(flash>0){glow(shipX,h*.47,1.26*Math.max(w,h),'c3ff71',.4*flash);add('R',0,0,w,h,0,paper,flash)}
 const titleSize=compact?clamp(12,17,.0215*w):ph?clamp(15,20,.046*w):clamp(17,44,.0215*w);
 const bottom=compact?18:clamp(26,79,.061*h);
 const ctaR=ph?23:compact?24:clamp(28,48,.027*w);
 const by=h-bottom-ctaR;
 if(intro>.001){
   let leftY=h-bottom-titleSize*1.196;
   text(pad,leftY,titleSize,550,-.039,'left',paper,intro,'Webbdesign och utveckling');
   text(pad,leftY+titleSize*1.092,titleSize,550,-.039,'left',silver,intro,'från Göteborg.');
 }
 const head=1-ease(.874,.976,p);
 const meta={cmds,frame,first,intro,process,index,head,tall,ph,by,ctaR,pad,bottom};
 if(proof)chrome(w,h,t,p,playing,meta);
 return meta;
}
function chrome(w,h,t,p,playing,m){
 let {cmds,ph,head,index,intro,process,by,ctaR,pad,bottom}=m;
 const cmd=(...args)=>cmds.push(args);
 const line=(x,y,u,v,b,c,a)=>cmd('L',x,y,u,v,b,c,a);
 const txt=(x,y,s,b,space,align,color,a,str)=>cmd('F',x,y,s,b,s*space,align,color,a,str);
 const hh=h<500?58:ph?76:clamp(82,119,w*.073),cy=hh*.5,ss=ph?22:27;
 const brand=(x,y,s)=>{
  for(let i=0;i<4;i++){let a=Math.PI*i/4+.17,u=Math.cos(a)*s*.5,v=Math.sin(a)*s*.5;line(x-u,y-v,x+u,y+v,s*.14,lime,head)}
 };
 brand(pad+ss*.5,cy,ss);
 txt(pad+ss+8,cy+.32*ss,ss,660,-.06,'left',paper,head,'Kod&Co.');
 if(!ph){
   const offsets=[-117,-22,54,132];
   ['Så jobbar vi','Projekt','Priser','Kontakt'].forEach((v,i)=>txt(w*.5+offsets[i],cy+5,15,550,-.018,'center',paper,head,v));
 }
 const bw=ph?111:172,bh=ph?40:48,right=w-pad-(ph?47:0),tx=right-25,ty=cy;
 cmd('R',right-bw,cy-bh*.5,bw,bh,bh*.5,lime,head);
 txt(right-bw*.5-10,cy+(ph?4:5),ph?13:15,550,-.021,'center',ink,head,ph?'Hör av dig':'Starta ett projekt');
 line(tx-5,ty+5,tx+5,ty-5,1.5,ink,head);line(tx-4,ty-5,tx+5,ty-5,1.5,ink,head);line(tx+5,ty-5,tx+5,ty+4,1.5,ink,head);
 if(ph){for(let j of [-3,3])line(w-pad-24,cy+j,w-pad,cy+j,1.6,paper,head)}
 if(!ph&&h>500&&intro>.001){
   txt(w*.5,h-bottom-26,13,410,-.01,'center',paper,intro,'Scrolla');
   const y=h-bottom-5+Math.sin(t*3)*2;
   line(w*.5,y-12,w*.5,y+5,1.2,paper,intro);line(w*.5,y+5,w*.5-5,y,1.2,paper,intro);line(w*.5,y+5,w*.5+5,y,1.2,paper,intro);
 }
 const r=ctaR,x=w-pad-r;if(playing&&m.tall&&p>.085)by=h*.575;
 const controls=playing?head:intro;
 if(controls>.001){
   if(!ph&&!m.tall)txt(x-r-17,by+5,16,550,-.03,'right',paper,controls,playing?'Pausa':'Spela intro');
   cmd('E',x,by,r-.7,r-.7,0,1,'ccccbe',controls*.83);
   if(playing){for(let j of [-3,3])line(x+j,by-6,x+j,by+6,3,paper,controls)}
   else cmd('P',x-.138*r,by-.214*r,x+.225*r,by,x-.138*r,by+.214*r,paper,controls);
 }
 if(process>.001){
   const len=m.tall?w-2*pad:h<500?.64*w:Math.min(.44*w,670),y=h-(m.tall?21:bottom),gap=ph?5:12;
   for(let i=0;i<4;i++){
     let x=pad+len*i/4,c=i===index?lime:silver;
     line(x,y,x+len/4-gap,y,i===index?2:1,c,process*(i===index?1:.42));
     txt(x,y-12,m.tall||h<500?11:14,550,-.02,'left',c,process,steps[i].name);
   }
 }
}
root.kodOrbit={draw,photo,steps,stops,ease,unit};
})(typeof window==='undefined'?globalThis:window);

;
/* motion.js */
(() => {
 'use strict';
 const find=s=>document.querySelector(s),mast=find('.mast'),nav=find('#menu'),menu=find('.hamburger');
 const stage=find('.stage'),flight=find('.flight'),canvas=find('#space'),play=find('.play'),down=find('.down'),stepNav=find('.step-nav');
 const steps=Array.from(stepNav.querySelectorAll('button')),reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const {draw,photo,stops,ease,unit}=window.kodOrbit;
 let running=false,resume=false,since=0,duration=17000,from=0;
 function setMenu(v) {
   menu.setAttribute('aria-expanded',String(v));
   menu.setAttribute('aria-label',v?'Stäng meny':'Öppna meny');
   mast.classList.toggle('open',v);
   if(v) stopPlay();
 }
 menu.addEventListener('click',e=>{
   const open=menu.getAttribute('aria-expanded')!=='true';
   setMenu(open);
   if(open&&e.detail===0)nav.querySelector('a').focus({preventScroll:true});
 });
 document.addEventListener('click',e=>{if(!menu.contains(e.target))setMenu(false)});
 mast.addEventListener('focusout',e=>{if(e.relatedTarget&&!mast.contains(e.relatedTarget))setMenu(false)});
 const ctx=canvas.getContext('2d',{alpha:false});
 if(!ctx||!window.requestAnimationFrame)return;
 const cache=new Map(),preloads=new Map(),backoff=new Map();
 const inset=document.createElement('canvas'),blend=inset.getContext('2d');
 const urls=window.kodAsset||(v=>v),sky='assets/horizon.webp',fire='assets/ion.webp';
 const dpr=()=>Math.min(window.devicePixelRatio||1,2,Math.sqrt(2950000/(w*h)));
 let w,h,scale,travel,origin,offsetX=0,offsetY=0,mx=0,my=0,visible=true,ready=false,wanted=0,aim=0,pos=0,prev=0,id=0;
 const hero=photo(0);
 function add(path,priority=false){
   if(cache.has(path))return Promise.resolve(cache.get(path));
   if(preloads.has(path))return preloads.get(path);
   if((backoff.get(path)||0)>performance.now())return Promise.resolve(null);
   const img=new Image();
   img.decoding='async';img.fetchPriority=priority?'high':'low';
   const task=new Promise(resolve=>{
     img.onload=async()=>{
       try{await img.decode()}catch{}
       if(!img.naturalWidth)return img.onerror();
       cache.set(path,img);preloads.delete(path);
       if(cache.size>21){
         let d=-1,drop;
         for(const name of cache.keys())if(name!==hero&&name!==sky&&name!==fire){
           let diff=Math.abs(Number(name.slice(-8,-5))-wanted);
           if(diff>d){d=diff;drop=name}
         }
         if(drop)cache.delete(drop);
       }
       resolve(img);requestDraw();
     };
     img.onerror=()=>{preloads.delete(path);backoff.set(path,performance.now()+8000);resolve(null)};
     img.src=urls(path);
   });
   preloads.set(path,task);
   return task;
 }
 function warm(frame){
   const f=Math.round(frame),direction=f<wanted?-1:1;
   wanted=f;
   for(const step of [0,1,-1,2,3,-2,4,5,-3,6,7]){
     const n=f+step*direction;
     if(n<0||n>100||cache.has(photo(n))||preloads.has(photo(n)))continue;
     if(preloads.size>=(step===0?7:4))break;
     add(photo(n),Math.abs(step)<=1);
   }
 }
 function paintImage(name,x,y,width,height){
   const image=cache.get(name);if(image)ctx.drawImage(image,x,y,width,height);
 }
 function ship(left,right,t,x,y,b,d) {
   const a=cache.get(left),c=cache.get(right);
   if(a&&c&&a!==c&&t>.025&&t<.975){
     const u=Math.ceil(scale*b),v=Math.ceil(scale*d);
     if(inset.width<u||inset.height<v){
       inset.width=Math.ceil(u*1.12);inset.height=Math.ceil(v*1.12);
     }
     blend.globalCompositeOperation='copy';blend.globalAlpha=1-t;blend.drawImage(a,0,0,u,v);
     blend.globalCompositeOperation='lighter';blend.globalAlpha=t;blend.drawImage(c,0,0,u,v);
     ctx.drawImage(inset,0,0,u,v,x,y,b,d);
     return;
   }
   let image=t>.5?c||a:a||c;
   if(!image){
     for(let i=0;i<101&&!image;i++)image=cache.get(photo(wanted-i))||cache.get(photo(wanted+i));
   }
   if(image)ctx.drawImage(image,x,y,b,d);
 }
 const measurements=new Map();
 function text(x,y,size,weight,tracking,align,c,a,str){
   ctx.globalAlpha=a;ctx.fillStyle='#'+c;ctx.font=(weight||460)+' '+size+'px '+(weight?'Geist,Arial,sans-serif':'GeistMono,monospace');
   ctx.textAlign='left';ctx.textBaseline='alphabetic';ctx.fontKerning='none';
   const key=ctx.font+' '+str;
   let widths=measurements.get(key);
   if(!widths){if(measurements.size>80)measurements.clear();widths=[...str].map(q=>ctx.measureText(q).width);measurements.set(key,widths)}
   let width=(widths.length-1)*tracking;
   for(const b of widths)width+=b;
   if(align==='center')x-=width/2;
   if(align==='right')x-=width;
   let i=0;
   for(const q of str){if(q!==' ')ctx.fillText(q,x,y);x+=widths[i++]+tracking}
 }
 function paint(cmds){
   ctx.setTransform(scale,0,0,scale,0,0);
   for(const c of cmds){
     let [op,x,y,r,s,k,b,color,a]=c;
     if(op==='S'){ctx.save();continue}
     if(op==='U'){ctx.restore();continue}
     if(op==='T'){ctx.translate(x,y);continue}
     if(op==='A'){ctx.rotate(x);continue}
     if(op==='Z'){ctx.scale(x,y);continue}
     if(op==='C'){ctx.beginPath();ctx.rect(x,y,r,s);ctx.clip();continue}
     if(op==='F'){text(...c.slice(1));continue}
     ctx.globalAlpha=c[c.length-1];
     if(op==='B'){ship(x,y,r,s,k,b,color);continue}
     if(op==='I'){paintImage(x,y,r,s,k);continue}
     if(op==='H'||op==='G'){
       if(r<=0)continue;
       if(op==='H')ctx.globalCompositeOperation='screen';
       const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'#'+s);g.addColorStop(1,'#'+s+'00');
       ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);
       if(op==='H')ctx.globalCompositeOperation='source-over';continue;
     }
     if(op==='R'){ctx.fillStyle='#'+b;ctx.fillRect(x,y,r,s);continue}
     ctx.beginPath();
     if(op==='L'||op==='E'){
       ctx.strokeStyle='#'+c[c.length-2];ctx.lineWidth=op==='L'?k:b;
       if(op==='L'){ctx.moveTo(x,y);ctx.lineTo(r,s)}else ctx.ellipse(x,y,r,s,k,0,2*Math.PI);
       ctx.stroke();continue;
     }
     ctx.fillStyle='#'+c[c.length-2];
     if(op==='O')ctx.arc(x,y,r,0,2*Math.PI);
     if(op==='P'){ctx.moveTo(x,y);ctx.lineTo(r,s);ctx.lineTo(k,b)}
     ctx.fill();
   }
 }
 function opacity(node,n){
   node.style.opacity=n.toFixed(3);
   const hide=n<.075;
   if(hide!==node.inert){node.inert=hide;node.style.visibility=hide?'hidden':''}
 }
 function show(t){
   const state=draw(w,h,pos,t,mx,my);
   warm(state.frame);
   paint(state.cmds);
   stage.classList.toggle('tall',state.tall);
   opacity(down,state.intro);
   opacity(mast,state.head);
   opacity(stepNav,state.process);
   opacity(play,running||resume?state.head:state.intro);
   play.classList.toggle('tracking',pos>.085);
   steps.forEach((v,i)=>{
     if(i===state.index)v.setAttribute('aria-current','step');
     else v.removeAttribute('aria-current');
   });
 }
 function measure(){
   w=stage.clientWidth;h=stage.clientHeight;if(!w||!h)return;
   scale=dpr();canvas.width=Math.ceil(w*scale);canvas.height=Math.ceil(h*scale);
   travel=Math.max(flight.offsetHeight-h,1);
   origin=flight.getBoundingClientRect().top+scrollY;
   pos=aim=unit((scrollY-origin)/travel);
   requestDraw();
 }
 function requestDraw(){
   if(id||!visible||!ready||document.hidden)return;
   id=requestAnimationFrame(loop);
 }
 function loop(now){
   id=0;
   if(!visible||!ready||document.hidden)return;
   const dt=Math.max(.001,Math.min(.08,(now-prev)/1000));
   prev=now;
   if(running){
     const elapsed=now-since;
     const progress=from+elapsed/duration;
     if(progress<1){
       pos=aim=unit(progress);window.scrollTo(0,origin+travel*pos);
     }else{
       pos=aim=1;const next=ease(0,790,elapsed-(1-from)*duration);
       window.scrollTo(0,origin+travel+next*(find('#projekt').getBoundingClientRect().top+scrollY-origin-travel));
       if(next>=1){stopPlay();find('#projekt').focus({preventScroll:true})}
     }
   }else{
     pos+=(aim-pos)*(1-Math.exp(-dt*15.3));
     if(Math.abs(aim-pos)<.00014)pos=aim;
   }
   mx+=(offsetX-mx)*(1-Math.exp(-dt*5.2));my+=(offsetY-my)*(1-Math.exp(-dt*5.2));
   show(now/1000);requestDraw();
 }
 function updatePlay(){
   play.classList.toggle('running',running);
   let txt=running?'Pausa':resume?'Fortsätt':'Spela intro';
   play.firstElementChild.textContent=txt;
   play.setAttribute('aria-label',running?'Pausa intro':resume?'Fortsätt intro':txt);
   play.setAttribute('aria-pressed',String(running));
 }
 function stopPlay(pause=false){
   if(!running&&!resume)return;
   running=false;resume=pause;updatePlay();
 }
 play.addEventListener('click',()=>{
   if(running){stopPlay(true);return}
   from=resume?pos:aim;since=performance.now();running=true;resume=false;updatePlay();requestDraw();
 });
 const jump=(node,progress)=>{
   stopPlay();
   if(progress===0||progress===undefined){
     node.scrollIntoView({behavior:reduce.matches?'instant':'smooth',block:'start'});
   }else{
     window.scrollTo({top:origin+travel*progress,behavior:reduce.matches?'instant':'smooth'});
   }
 };
 steps.forEach((node,i)=>node.addEventListener('click',()=>jump(null,stops[i])));
 document.addEventListener('click',e=>{
   const a=e.target.closest('a[href^="#"]');
   if(!a||e.defaultPrevented||a.hasAttribute('data-brief')||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;
   const hash=a.getAttribute('href'),target=document.getElementById(hash.slice(1));
   if(!target)return;
   e.preventDefault();setMenu(false);
   if(hash!==location.hash){try{history.pushState(null,'',hash)}catch{}}
   jump(target,hash==='#process'&&ready?stops[0]:undefined);
   if(hash==='#projekt'||hash==='#priser'||hash==='#kontakt')target.focus({preventScroll:true});
 });
 window.addEventListener('scroll',()=>{
   if(!ready)return;
   if(!running)aim=unit((scrollY-origin)/travel);
   if(mast.classList.contains('open'))setMenu(false);
   requestDraw();
 },{passive:true});
 for(const type of ['wheel','touchstart','pointerdown'])window.addEventListener(type,e=>{
   if(type==='wheel'||!play.contains(e.target))stopPlay();
 },{passive:true});
 document.addEventListener('keydown',e=>{
   if(e.key==='Escape'){
     if(mast.classList.contains('open')){setMenu(false);menu.focus()}
     stopPlay();
   }
   if(e.key==='Tab'&&running)stopPlay();
   if(['ArrowDown','ArrowUp','PageDown','PageUp','Home','End',' '].includes(e.key)&&!play.contains(e.target))stopPlay();
 });
 stage.addEventListener('pointermove',e=>{
   if(e.pointerType!=='mouse')return;
   offsetX=unit(e.clientX/w)*2-1;offsetY=unit(e.clientY/h)*2-1;
 });
 stage.addEventListener('pointerleave',()=>{offsetX=offsetY=0});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stopPlay(true);else requestDraw()});
 window.addEventListener('resize',()=>{if(ready)measure();setMenu(false)});
 if('IntersectionObserver'in window)new IntersectionObserver(([entry])=>{
   visible=entry.isIntersecting;if(visible)requestDraw();
 }).observe(stage);
 function start(){
   if(reduce.matches){
     ready=false;stopPlay();flight.classList.remove('active-flight');
     mast.style.opacity='';mast.style.visibility='';mast.inert=false;
     return;
   }
   const fonts=document.fonts?Promise.allSettled([document.fonts.load('660 100px Geist'),document.fonts.load('550 40px Geist'),document.fonts.load('460 12px GeistMono')]):Promise.resolve();
   Promise.all([add(hero,true),add(sky,true),add(fire,true),fonts]).then(([ship])=>{
     if(!ship||reduce.matches)return;
     const anchor=location.hash.slice(1),target=document.getElementById(anchor);
     const initialTarget=target&&Math.abs(target.getBoundingClientRect().top)<8;
     const after=flight.getBoundingClientRect().bottom<=0,oldBottom=flight.getBoundingClientRect().bottom;
     ready=true;flight.classList.add('active-flight');measure();
     if(initialTarget)window.scrollTo(0,anchor==='process'?origin+travel*stops[0]:scrollY+target.getBoundingClientRect().top);
     else if(after)window.scrollBy(0,flight.getBoundingClientRect().bottom-oldBottom);
     pos=aim=unit((scrollY-origin)/travel);
     measurements.clear();show(performance.now()/1000);
   });
 }
 reduce.addEventListener('change',start);start();
})();

(() => {
 if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const once=new IntersectionObserver(entries=>{
   for(const e of entries)if(e.isIntersecting){
     e.target.classList.add('revealed');once.unobserve(e.target);
   }
 },{rootMargin:'0px 0px -9% 0px'});
 document.querySelectorAll('.kw,.kc-rates,.kc-contact').forEach(section=>once.observe(section));
})();

;
/* try.js */
(() => {
  'use strict';
  const root = document.getElementById('kod-try');
  if (!root) return;
  const get = selector => root.querySelector(selector);
  const all = selector => [...root.querySelectorAll(selector)];
  const currency = new Intl.NumberFormat('sv-SE');
  const price = n => currency.format(n) + ' kr';

  // Varje storlek får en egen rad som behåller tangentbordsfokus vid ändrat antal.
  const bag = new Map();
  const add = get('.kt-add');
  const cart = get('.kt-cart');
  const list = get('.kt-cart ul');
  const summary = get('.kt-cart strong');
  const status = get('.kt-run [role=status]');
  function updateBag(size, quantity) {
    let line = bag.get(size);
    if (!line) {
      const row = get('#kt-row').content.firstElementChild.cloneNode(true);
      row.querySelector('.kt-item').textContent = 'R‑01 · EU ' + size;
      line = {row, quantity: 0};
      const actions = {more: 'Öka antal', less: 'Minska antal', remove: 'Ta bort'};
      row.querySelectorAll('button').forEach(button => {
        const action = button.dataset.do;
        button.setAttribute('aria-label', actions[action] + ', storlek ' + size);
        button.addEventListener('click', () => {
          updateBag(size, action === 'remove' ? 0 : line.quantity + (action === 'more' ? 1 : -1));
        });
      });
      list.append(row);
      bag.set(size, line);
    }
    const {row} = line;
    if (quantity > 0) {
      line.quantity = quantity;
      row.querySelector('.kt-count span').textContent = quantity;
      row.querySelector('[data-do=less]').disabled = quantity === 1;
    } else {
      const target = row.nextElementSibling || row.previousElementSibling;
      row.remove();
      bag.delete(size);
      (target ? target.querySelector('[data-do=remove]') : add).focus({preventScroll: true});
    }
    const count = [...bag.values()].reduce((sum, item) => sum + item.quantity, 0);
    cart.hidden = !count;
    get('.kt-icon small').hidden = !count;
    get('.kt-icon small').textContent = count;
    summary.textContent = price(1895 * count);
    status.textContent = count
      ? 'Provvarukorg, ' + count + ' par totalt, ' + summary.textContent + '.'
      : 'Provvarukorgen är tom.';
  }
  add.addEventListener('click', () => {
    const size = get('input[name=kt-size]:checked').value;
    updateBag(size, (bag.get(size)?.quantity || 0) + 1);
  });

  // Datumfältets värde avser en kalenderdag. UTC-dagar håller även över sommartidsbyte.
  const arrival = get('#kt-arrival');
  const dateError = get('#kt-date-error');
  const day = 86400000;
  const localDate = new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Europe/Stockholm', year: 'numeric', month: '2-digit', day: '2-digit'
  });
  const writtenDate = new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'UTC', day: 'numeric', month: 'short', year: 'numeric'
  });
  const today = () => localDate.format(new Date());
  let nights = 2;
  function showStay() {
    arrival.min = today();
    const departure = arrival.valueAsNumber + nights * day;
    const valid = arrival.validity.valid && Number.isFinite(new Date(departure).getTime());
    arrival.setAttribute('aria-invalid', String(!valid));
    dateError.hidden = valid;
    get('.kt-house .kt-count span').textContent = nights;
    get('[data-night="-1"]').disabled = nights <= 1;
    get('#kt-departure').textContent = valid ? writtenDate.format(departure) : '—';
    get('#kt-stay-summary').textContent = 'Totalt för ' + nights + (nights === 1 ? ' natt' : ' nätter');
    get('#kt-total').textContent = valid ? price(3200 * nights) : '—';
  }
  function prepareStay() {
    const now = today();
    if (!arrival.value || arrival.value < now) {
      const start = Date.parse(now + 'T00:00:00Z');
      const untilFriday = (5 - new Date(start).getUTCDay() + 7) % 7 || 7;
      arrival.valueAsNumber = start + untilFriday * day;
    }
    showStay();
  }
  arrival.addEventListener('input', showStay);
  arrival.addEventListener('change', showStay);
  all('[data-night]').forEach(button => button.addEventListener('click', () => {
    nights = Math.max(1, nights + Number(button.dataset.night));
    showStay();
  }));

  const menus = {
    3: {base: 695, wine: 395, zero: 245, none: 0},
    5: {base: 995, wine: 595, zero: 345, none: 0}
  };
  const pairings = {
    none: '',
    wine: 'Vinpaket med ett glas till varje rätt.',
    zero: 'Alkoholfritt med must, te och egenpressad juice.'
  };
  function serve() {
    const courses = get('input[name=kt-course]:checked').value;
    const drink = get('input[name=kt-drink]:checked').value;
    const prices = menus[courses];
    all('[data-extra]').forEach(item => {item.hidden = courses !== '5';});
    all('input[name=kt-drink]').forEach(input => {
      const cost = prices[input.value];
      input.parentElement.querySelector('small').textContent = (cost ? '+' : '') + price(cost);
    });
    get('.kt-pairing').hidden = !pairings[drink];
    get('.kt-pairing').textContent = pairings[drink];
    get('.kt-food .kt-line strong').textContent = price(prices.base + prices[drink]);
  }
  get('.kt-food').addEventListener('change', serve);

  const panels = [get('.kt-run'), get('.kt-house'), get('.kt-food')];
  window.kodTry = index => {
    panels.forEach((panel, i) => {panel.hidden = index !== i;});
    root.hidden = !Number.isInteger(index) || !panels[index];
    if (index === 1) prepareStay();
    if (index === 2) serve();
  };
})();

;
/* work.js */
(() => {
  const section = document.querySelector('#projekt');
  if (!section) return;
  const get = selector => section.querySelector(selector);
  const all = selector => Array.from(section.querySelectorAll(selector));
  const buttons = all('.kw-index button'), panes = all('.kw-pane');
  const viewer = get('.kw-dialog'), detail = get('.kw-detail'), hit = get('.kw-zoom');
  const open = get('.kw-open'), count = get('.kw-count');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const easing = 'cubic-bezier(.22,1,.32,1)';
  const wrap = i => (i + buttons.length) % buttons.length;
  const name = i => buttons[i].querySelector('b').textContent;
  let active = 0, transition, touch, suppressUntil = 0;
  function select(index, direction = Math.sign(index - active)) {
    if (active === index) return;
    if (transition) {transition.onfinish = null; transition.cancel(); transition = null;}
    const old = panes[active], next = panes[index], button = buttons[index];
    panes.forEach(p => {p.hidden = p !== old && p !== next; p.style.zIndex = '';});
    buttons[active].setAttribute('aria-pressed','false');
    button.setAttribute('aria-pressed','true');
    active = index;
    open.querySelector('span').textContent = button.dataset.action;
    hit.setAttribute('aria-label', button.dataset.action + ' – ' + name(index));
    const label = document.createElement('span');
    label.textContent = name(index);
    count.replaceChildren('Koncept 0' + (index + 1) + ' / 0' + panes.length + ' ', label);
    if (!next.animate || reduce.matches) {old.hidden = true; return;}
    next.style.zIndex = '1';
    transition = next.animate([
      {clipPath:direction > 0 ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)', transform:'scale(1.055)'},
      {clipPath:'inset(0 0 0 0)', transform:'none'}
    ],{duration:570,easing});
    transition.onfinish = () => {old.hidden = true; next.style.zIndex = '';transition = null;};
  }
  buttons.forEach((v,i) => {
    v.addEventListener('click',()=>select(i));
    v.addEventListener('keydown',e=>{
      const step = {ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1,Home:-i,End:buttons.length-1-i};
      if (!Object.hasOwn(step,e.key)) return;
      e.preventDefault();
      select(wrap(i+step[e.key]),Math.sign(step[e.key]));
      buttons[active].focus({preventScroll:true});
    });
  });
  const cycle = direction => select(wrap(active + direction), direction);
  all('.kw-arrows button').forEach((v,i)=>v.addEventListener('click',()=>cycle(i ? 1 : -1)));
  hit.addEventListener('touchstart',e=>{
    suppressUntil = 0;
    touch = e.touches.length === 1 ? e.touches[0] : null;
  },{passive:true});
  hit.addEventListener('touchcancel',()=>{touch = null;},{passive:true});
  hit.addEventListener('touchend', e=>{
    if (!touch || !e.changedTouches.length) return;
    const dx=e.changedTouches[0].clientX-touch.clientX, dy=e.changedTouches[0].clientY-touch.clientY;
    touch=null;
    if (Math.abs(dx)<38 || Math.abs(dx)<1.4*Math.abs(dy)) return;
    suppressUntil=performance.now()+500;
    cycle(dx<0 ? 1 : -1);
  },{passive:true});
  function launch() {
    if (viewer.open) return;
    get('#kw-case').textContent = name(active);
    detail.dataset.current = String(active);
    const art = new Image();
    art.alt = '';
    art.src = panes[active].querySelector('image').getAttribute('href');
    detail.replaceChildren(art);
    window.kodTry(active);
    viewer.showModal();
    viewer.scrollTop = 0;
  }
  hit.addEventListener('click',e=>{if(!e.detail || performance.now()>=suppressUntil)launch()});
  open.addEventListener('click',launch);
  get('.kw-dismiss').addEventListener('click',()=>viewer.close());
  viewer.addEventListener('click',e=>{
    if (e.target!==viewer) return;
    const r=viewer.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)viewer.close();
  });
  viewer.addEventListener('close',()=>{detail.replaceChildren();window.kodTry(-1)});
})();

;
/* closing.js */
(() => {
  const dialog = document.getElementById('kc-brief');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  const get = id => dialog.querySelector('#kc-' + id);
  const api = document.documentElement.dataset.contactApi === 'true';
  const form = get('project');
  const topicOptions = [...form.querySelectorAll('input[name="kc-scope"]')];
  const fields = get('fields');
  const message = get('message');
  const fullName = get('name');
  const email = get('email');
  const feedback = get('feedback');
  const button = get('send');
  const mail = get('mail');
  const compose = get('compose');
  const copyInfo = get('copy-info');
  const draft = get('draft');
  const close = dialog.querySelector('.kc-close');
  let sent = false;
  let sending = false;
  const starter = {
    'Rådgivning': 'Jag vill gärna boka ett första samtal om en webbplats.',
    'Mallbaserad': 'Jag vill veta mer om en mallbaserad webbplats.',
    'Flexpaket': 'Jag vill veta mer om ert Flexpaket.',
    'Skräddarsydd': 'Jag vill veta mer om en skräddarsydd webbplats.'
  };

  document.querySelectorAll('[data-kc-year]').forEach(year => {
    year.textContent = new Date().getFullYear();
  });
  get('details').hidden = !api;
  button.hidden = !api;
  fullName.disabled = email.disabled = !api;
  get('optional').hidden = message.required = api;
  mail.hidden = api;

  function updateDraft() {
    const topic = topicOptions.find(option => option.checked).value;
    const project = [starter[topic], message.value.trim()].filter(Boolean).join('\n\n');
    const text = ['Hej Kod&Co!', project, fullName.value.trim(), email.value.trim()]
      .filter(Boolean).join('\n\n').replace(/\r?\n/g, '\r\n');
    const query = new URLSearchParams({ subject: 'Projektförfrågan – ' + topic, body: text });
    compose.href = 'mailto:hej@kodco.se?' + query.toString().replace(/\+/g, '%20');
    draft.value = text;
    copyInfo.textContent = '';
    draft.hidden = true;
    return project;
  }

  document.addEventListener('click', event => {
    const trigger = event.target.closest('[data-brief]');
    if (!trigger || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (dialog.open) return;
    if (sent) {
      sent = false;
      feedback.textContent = '';
      form.hidden = false;
    }
    if (!sending) {
      const match = topicOptions.find(option => option.value === trigger.dataset.brief);
      if (match) match.checked = true;
      updateDraft();
    }
    dialog.showModal();
    dialog.scrollTop = 0;
  });
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
  form.addEventListener('input', event => {
    event.target.setCustomValidity('');
    updateDraft();
  });
  get('copy').addEventListener('click', async () => {
    updateDraft();
    try {
      await navigator.clipboard.writeText(draft.value);
      copyInfo.textContent = 'Texten är kopierad.';
    } catch {
      copyInfo.textContent = 'Kopiera den markerade texten och mejla den till hej@kodco.se.';
      draft.hidden = false;
      draft.focus();
      draft.select();
    }
  });

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!api || sending || sent) return;
    for (const field of [fullName, message]) {
      field.setCustomValidity(field.value.trim() ? '' : 'Skriv något i fältet.');
    }
    if (!form.reportValidity()) return;

    const data = {
      name: fullName.value.trim(),
      email: email.value.trim(),
      company: '',
      phone: '',
      message: updateDraft()
    };
    sending = fields.disabled = true;
    form.setAttribute('aria-busy', 'true');
    mail.hidden = true;
    button.textContent = 'Skickar…';
    feedback.textContent = '';
    feedback.removeAttribute('data-error');
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch('/api/send-email/', {
        method: 'POST',
        mode: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        signal: controller.signal
      });
      if (!response.ok || (await response.json()).success !== true) throw new Error();
      feedback.textContent = 'Tack! Din förfrågan har skickats. Vi hör av oss till ' + data.email + '.';
      form.reset();
      form.hidden = sent = true;
      if (dialog.open) close.focus();
    } catch {
      feedback.textContent = 'Vi kunde inte bekräfta att din förfrågan skickades. Försök igen eller mejla oss direkt.';
      feedback.setAttribute('data-error', '');
      mail.hidden = false;
      if (dialog.open) feedback.scrollIntoView({ block: 'nearest' });
    } finally {
      clearTimeout(timeout);
      sending = fields.disabled = false;
      form.removeAttribute('aria-busy');
      button.textContent = 'Skicka förfrågan';
    }
  });
})();
