const menu=document.querySelector('.menu'), nav=document.querySelector('#navigation');
function setMenu(open){
 menu?.setAttribute('aria-expanded',String(open));
 menu?.setAttribute('aria-label',open?'Close navigation':'Open navigation');
 nav?.classList.toggle('open',open);
 if(!open)nav?.querySelectorAll('details[open]').forEach(d=>d.open=false);
}
menu?.addEventListener('click',()=>setMenu(menu.getAttribute('aria-expanded')!=='true'));
nav?.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
matchMedia('(max-width: 960px)').addEventListener('change',()=>setMenu(false));
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape')return;
 const open=nav?.querySelector('details[open]');
 if(open){open.open=false;open.querySelector('summary')?.focus()}
 else if(menu?.getAttribute('aria-expanded')==='true'){setMenu(false);menu.focus()}
});
document.addEventListener('click',e=>{
 if(!e.target.closest('.nav'))setMenu(false);
 else nav?.querySelectorAll('details[open]').forEach(d=>{if(!d.contains(e.target))d.open=false});
});
window.addEventListener('scroll',()=>{document.querySelector('header').classList.toggle('scrolled',scrollY>15);const t=document.querySelector('.to-top');if(t)t.classList.toggle('show',scrollY>innerHeight*1.2)},{passive:true});
const form=document.querySelector('#enquiry');
if(form){
 const selected=new URLSearchParams(location.search).get('service');
 if(selected){
  const aliases={'Web Application Development':'Web Application','Mobile Application Development':'Mobile Application'};
  const s=form.elements.service, value=aliases[selected]||selected;
  if([...s.options].some(o=>o.value===value))s.value=value;
 }
 form.addEventListener('submit',async e=>{
  e.preventDefault();if(!form.reportValidity())return;
  const button=form.querySelector('button'), status=document.querySelector('#form-status');
  button.disabled=true;status.textContent='Sending your enquiry…';
  try{const res=await fetch('/api/enquiry',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(form)))});
   const data=await res.json();if(!res.ok)throw Error(data.error||'Submission failed.');
   status.textContent=data.queued?'Your enquiry has been received and is queued for email delivery.':'Your enquiry has been emailed successfully. Thank you.';form.reset();
  }catch(err){status.textContent=err.message||'Could not send your enquiry. Please try again.'}
  finally{button.disabled=false}
 });
}
// Review and demo-request forms: post as JSON; repeated names (checkboxes) become lists.
document.querySelectorAll('form.api-form').forEach(f=>{
 f.addEventListener('submit',async e=>{
  e.preventDefault();if(!f.reportValidity())return;
  const button=f.querySelector('button[type=submit]'), status=f.querySelector('[role=status]'), data={};
  for(const [k,v] of new FormData(f)){if(k in data)data[k]=[].concat(data[k],v);else data[k]=v}
  if(f.querySelector('input[type=checkbox][name=modules]')&&!('modules' in data))data.modules=[];
  button.disabled=true;status.textContent=f.dataset.sending;
  try{const res=await fetch(f.dataset.endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
   const out=await res.json();if(!res.ok)throw Error(out.error||'Submission failed.');
   status.textContent=f.dataset.done;f.reset();
  }catch(err){status.textContent=err.message||'Could not send the form. Please try again.'}
  finally{button.disabled=false}
 });
});
const canvas=document.querySelector('#knot');
if(canvas){
 canvas.setAttribute('aria-label','Animated three-dimensional Stefens & Hawks monogram');
 const art=canvas.closest('.art');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let gl;
 try{gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false,powerPreference:'high-performance'});}catch{}
 function fallback(){
  const replacement=canvas.cloneNode(false);canvas.replaceWith(replacement);
  const img=new Image();img.onload=()=>{
   const ctx=replacement.getContext('2d');if(!ctx)return;
   function paint(){const r=replacement.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);replacement.width=r.width*d;replacement.height=r.height*d;ctx.setTransform(d,0,0,d,0,0);
    const w=Math.min(r.width*.75,r.height*.85),h=w*img.height/img.width,x=(r.width-w)/2,y=(r.height-h)/2;
    ctx.shadowColor='#49338355';ctx.shadowBlur=22;ctx.shadowOffsetY=14;
    const tile=document.createElement('canvas');tile.width=img.width;tile.height=img.height;
    const ink=tile.getContext('2d');ink.drawImage(img,0,0);ink.globalCompositeOperation='source-in';
    const sheen=ink.createLinearGradient(0,0,tile.width,tile.height);sheen.addColorStop(0,'#f6e6ff');sheen.addColorStop(.4,'#b9a4eb');sheen.addColorStop(.7,'#eee1ff');sheen.addColorStop(1,'#8a70c7');ink.fillStyle=sheen;ink.fillRect(0,0,tile.width,tile.height);
    ctx.drawImage(tile,x,y,w,h);ctx.shadowColor='transparent';
   }new ResizeObserver(paint).observe(replacement);paint();
  };img.src='/mark.png';
 }
 if(!gl){fallback();}else{
  const vert='attribute vec2 position; void main(){gl_Position=vec4(position,0.,1.);}';
  const frag=`
   precision highp float;
   uniform vec2 resolution;
   uniform float clock;
   uniform vec2 tilt;
   uniform sampler2D field;
   mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
   vec3 local(vec3 p){
    p.xy=rot(.035*sin(clock*.26))*p.xy;
    p.yz=rot(.16*sin(clock*.31)+tilt.y)*p.yz;
    p.xz=rot(.30*sin(clock*.23)+tilt.x)*p.xz;
    return p;
   }
   float silhouette(vec2 p){
    vec2 uv=p*.5+.5;
    float outside=length(max(abs(p)-vec2(.98),0.));
    return (texture2D(field,clamp(uv,0.,1.)).r-.5)*.15625+outside;
   }
   float shape(vec3 p){
    float b=.023;
    vec2 q=vec2(silhouette(p.xy)+b,abs(p.z)-.085+b);
    return min(max(q.x,q.y),0.)+length(max(q,0.))-b;
   }
   vec3 normalAt(vec3 p){
    vec2 e=vec2(.0035,0.);
    return normalize(vec3(shape(p+e.xyy)-shape(p-e.xyy),
      shape(p+e.yxy)-shape(p-e.yxy),shape(p+e.yyx)-shape(p-e.yyx)));
   }
   float panel(vec3 r,vec3 dir,float width,float power){
    return pow(max(dot(r,normalize(dir)),0.),power)*width;
   }
   void main(){
    vec2 uv=(2.*gl_FragCoord.xy-resolution.xy)/min(resolution.x,resolution.y);
    vec3 ro=vec3(0.,0.,3.35),rd=normalize(vec3(uv*.59,-2.7));
    vec3 p=vec3(0.);float qb=dot(ro,rd),qh=qb*qb-dot(ro,ro)+1.35;float t=0.;float d=1.;bool hit=false; if(qh>0.){t=max(0.,-qb-sqrt(qh));
    for(int i=0;i<64;i++){
     p=local(ro+rd*t);d=shape(p);
     if(d<.0012){hit=true;break;}
     t+=max(d*.85,.0006);if(t> -qb+sqrt(qh))break;
    }
    } if(hit){
     vec3 n=normalAt(p),v=normalize(-local(rd)); n=normalize(n+vec3(p.x*.15,p.y*.12,0.)*smoothstep(.65,.98,abs(n.z)));
     vec3 r=reflect(-v,n);
     float horizon=smoothstep(-.55,.65,r.y);
     vec3 env=mix(vec3(.20,.17,.24),vec3(.91,.88,.88),horizon);
     env+=vec3(1.,.94,.87)*panel(r,vec3(-.8,.8,1.),1.35,24.);
     env+=vec3(.78,.78,1.)*panel(r,vec3(.9,.35,.65),1.05,45.);
     env+=vec3(1.,.91,.83)*panel(r,vec3(-.3,-.7,.8),.75,30.);
     float band=exp(-((r.y+.14)*8.)*((r.y+.14)*8.))*smoothstep(-.9,.8,r.x);
     env+=vec3(.46,.40,.53)*band; float strip=exp(-abs(r.x*.65+r.y*.76-.18)*14.)*smoothstep(.15,.8,r.z); env+=vec3(.85,.81,1.)*strip;
     float diffuse=max(dot(n,normalize(vec3(-.6,.8,1.))),0.);
     float fres=pow(1.-max(dot(n,v),0.),4.);
     vec3 metal=mix(vec3(.93,.89,.92),vec3(1.,.88,.78),fres);
     vec3 col=(env*metal+vec3(.045,.04,.05)*diffuse)*vec3(.62,.72,1.22);
     float ink=1.-smoothstep(.001,.009,-silhouette(p.xy));
     col=mix(col,vec3(.08,.12,.28),ink*.86);
     col=col/(1.+col*.45);
     gl_FragColor=vec4(pow(max(col,0.),vec3(.83)),1.);
    }else{
     gl_FragColor=vec4(0.);
    }
   }
  `;
  function shader(type,source){const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s;}
  let program;
  try{
   program=gl.createProgram();gl.attachShader(program,shader(gl.VERTEX_SHADER,vert));gl.attachShader(program,shader(gl.FRAGMENT_SHADER,frag));gl.linkProgram(program);
   if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
  }catch(e){console.warn('3D monogram unavailable',e);fallback();program=null;}
  if(program){
   gl.useProgram(program);
   const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
   const pos=gl.getAttribLocation(program,'position');gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0);
   const res=gl.getUniformLocation(program,'resolution'),clock=gl.getUniformLocation(program,'clock'),tilt=gl.getUniformLocation(program,'tilt');
   const tex=gl.createTexture(),img=new Image();const debug=gl.getExtension("WEBGL_debug_renderer_info"),software=debug&&/swiftshader|llvmpipe|software/i.test(gl.getParameter(debug.UNMASKED_RENDERER_WEBGL));let visible=true,ready=false,frame=0,last=0,start=0,tx=0,ty=0,x=0,y=0;
   function resize(){const r=canvas.getBoundingClientRect(),d=Math.min(Math.max(devicePixelRatio||1,1.2),software?1.2:1.6);canvas.width=Math.max(1,Math.round(r.width*d));canvas.height=Math.max(1,Math.round(r.height*d));gl.viewport(0,0,canvas.width,canvas.height);if(ready)render(0);}
   function render(t){
    if(!ready)return;
    x+=(tx-x)*.055;y+=(ty-y)*.055;
    gl.uniform2f(res,canvas.width,canvas.height);gl.uniform1f(clock,reduced.matches?0:t);gl.uniform2f(tilt,x,y);
    gl.drawArrays(gl.TRIANGLES,0,3);
   }
   function loop(t){frame=0;if(!visible||document.hidden||reduced.matches||!ready)return;
    if(!start)start=t;if(t-last>(software?100:48)){render((t-start)/1000);last=t;}frame=requestAnimationFrame(loop);
   }
   function resume(){if(!frame&&ready&&visible&&!document.hidden&&!reduced.matches)frame=requestAnimationFrame(loop);else if(ready&&reduced.matches)render(0);}
   img.onload=()=>{
    gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    ready=true;resize();resume();
   };img.onerror=()=>fallback();img.src='/monogram-sdf.png';
   new ResizeObserver(resize).observe(canvas);
   new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)resume();},{threshold:0}).observe(canvas);
   (art||canvas).addEventListener('pointermove',e=>{const r=canvas.getBoundingClientRect();tx=((e.clientX-r.left)/r.width-.5)*.20;ty=((e.clientY-r.top)/r.height-.5)*.16;});
   (art||canvas).addEventListener('pointerleave',()=>{tx=0;ty=0;});
   document.addEventListener('visibilitychange',resume);reduced.addEventListener('change',resume);
  }
 }
}

const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:0,rootMargin:"0px 0px 45% 0px"});
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.querySelectorAll('.section,.service-list article').forEach(e=>{if(e.getBoundingClientRect().top>innerHeight*1.45){e.classList.add('reveal');observer.observe(e)}});
document.querySelectorAll('.category').forEach(button=>button.addEventListener('click',()=>{
 document.querySelectorAll('.category').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
 const title=document.querySelector('.back-title');if(title)title.textContent=button.dataset.category;
}));

const screenLinks=[...document.querySelectorAll('.screen-device')];
if(screenLinks.length && typeof HTMLDialogElement!=='undefined'){
 const dialog=document.createElement('dialog');dialog.className='screen-dialog';
 dialog.innerHTML='<header><strong></strong><button type="button" aria-label="Close preview">Close ×</button></header><img alt="">';
 document.body.append(dialog);
 const image=dialog.querySelector('img'),title=dialog.querySelector('strong');
 dialog.querySelector('button').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
 screenLinks.forEach(link=>link.addEventListener('click',e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  e.preventDefault();title.textContent='TendNest · '+link.dataset.screen;image.src=link.href;image.alt=link.querySelector('img').alt;dialog.showModal();
 }));
}

/* Studio ribbon behind the SH monogram */
{
 const hero=document.querySelector('.art:has(#knot)');
 if(hero){
  const ribbon=document.createElement('canvas');ribbon.className='ribbon';ribbon.setAttribute('aria-hidden','true');hero.prepend(ribbon);
  const ctx=ribbon.getContext('2d'),motion=matchMedia('(prefers-reduced-motion: reduce)');
  let w=0,h=0,visible=true,frame=0,last=0,start=0;
  const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]];
  const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const norm=a=>{const d=Math.hypot(...a)||1;return a.map(v=>v/d)};
  const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
  const light=norm([-.5,.8,1]),half=norm([-.35,.6,1]);
  function point(t,u,phase){
   const c=Math.cos(t),s=Math.sin(t),wave=.035*Math.sin(t*3+phase);
   const center=[1.64*c,.46*s+.31*c+wave,.58*s];
   const tangent=norm([-1.64*s,.46*c-.31*s+.105*Math.cos(t*3+phase),.58*c]);
   const side=norm(cross(tangent,[0,0,1])),bin=norm(cross(tangent,side));
   const twist=t+ .55*Math.sin(2*t+phase*.35)+.25;
   const width=.175+.045*Math.sin(2*t-.7);
   let p=center.map((v,i)=>v+u*width*(side[i]*Math.cos(twist)+bin[i]*Math.sin(twist)));
   const a=.07*Math.sin(phase*.45),b=.10*Math.sin(phase*.35);
   let x=p[0]*Math.cos(b)+p[2]*Math.sin(b),z=-p[0]*Math.sin(b)+p[2]*Math.cos(b);
   return [x*Math.cos(a)-p[1]*Math.sin(a),x*Math.sin(a)+p[1]*Math.cos(a),z];
  }
  function draw(time){
   if(!ctx||!w||!h)return;
   ctx.clearRect(0,0,w,h);
   const phase=motion.matches?0:time*.00022,scale=Math.min(w*.26,h*.65);
   const project=p=>{const f=3.8/(3.8-p[2]);return [w*.5+p[0]*scale*f,h*.51-p[1]*scale*f,p[2]]};
   const faces=[],N=w<650?100:160,M=w<650?6:10;
   for(let i=0;i<N;i++)for(let j=0;j<M;j++){
    const t=i/N*Math.PI*2,tn=(i+1)/N*Math.PI*2,u=-1+j/M*2,un=-1+(j+1)/M*2;
    const p=[point(t,u,phase),point(tn,u,phase),point(tn,un,phase),point(t,un,phase)];
    let n=norm(cross(sub(p[1],p[0]),sub(p[3],p[0])));if(n[2]<0)n=n.map(v=>-v);
    const diffuse=Math.max(0,dot(n,light)),spec=Math.pow(Math.max(0,dot(n,half)),18);
    const fres=Math.pow(1-Math.max(0,n[2]),2),hue=.5+.5*Math.sin(t*1.4+u*.5+.6);
    const base=[174+40*hue,141+33*hue,151-38*hue];
    const edge=(j===0||j===M-1)?16:0;
    const color=base.map(v=>Math.min(255,Math.round(v*(.68+.33*diffuse)+65*spec+23*fres+edge)));
    faces.push({p:p.map(project),z:p.reduce((a,v)=>a+v[2],0)/4,color});
   }
   faces.sort((a,b)=>a.z-b.z);
   for(const f of faces){ctx.beginPath();ctx.moveTo(f.p[0][0],f.p[0][1]);for(let i=1;i<4;i++)ctx.lineTo(f.p[i][0],f.p[i][1]);ctx.closePath();
    const c='rgb('+f.color.join(',')+')';ctx.fillStyle=c;ctx.strokeStyle=c;ctx.lineWidth=1.15;ctx.fill();ctx.stroke();}
  }
  function resize(){const r=hero.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,1.5);w=r.width;h=r.height;ribbon.width=w*d;ribbon.height=h*d;ctx.setTransform(d,0,0,d,0,0);draw(0);}
  function loop(t){frame=0;if(!visible||document.hidden||motion.matches)return;if(!start)start=t;if(t-last>(w<650?80:60)){draw(t-start);last=t;}frame=requestAnimationFrame(loop);}
  function resume(){if(motion.matches)draw(0);else if(visible&&!document.hidden&&!frame)frame=requestAnimationFrame(loop);}
  new ResizeObserver(resize).observe(hero);
  new IntersectionObserver(e=>{visible=e[0].isIntersecting;if(visible)resume();}).observe(hero);
  motion.addEventListener('change',resume);document.addEventListener('visibilitychange',resume);resize();resume();
 }
}

/* Editorial details */
{
 document.querySelectorAll('.hero h1 br').forEach(br=>br.replaceWith(document.createTextNode(' ')));
 const intro=document.querySelector('.page-intro h1');
 if(intro){
  const words=intro.textContent.trim().split(/\s+/);
  if(words.length>2){const last=words.pop(),accent=document.createElement('span');accent.className='ink-accent';accent.textContent=last;intro.textContent=words.join(' ')+' ';intro.append(accent);}
 }
}
