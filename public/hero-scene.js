/* Home hero: SH monogram wrapped in a glass ribbon, rendered in one WebGL scene.
   - 60 fps on the GPU (quality adapts on slow devices)
   - ribbon passes behind AND in front of the letters
   - intro: ribbon draws itself in, a light sweeps across the letters
   - light follows the pointer; scrolling turns the monogram and opens the ribbon
   - respects prefers-reduced-motion (one still frame) and pauses when off screen */
(() => {
  const canvas = document.querySelector('#knot');
  if (!canvas) return;
  const art = canvas.closest('.art') || canvas.parentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let gl = null;
  try { gl = canvas.getContext('webgl', { alpha: true, antialias: true, depth: true, premultipliedAlpha: false, powerPreference: 'high-performance' }); } catch {}

  /* ---------- No WebGL: static tinted monogram ---------- */
  function fallback() {
    const replacement = canvas.cloneNode(false);
    canvas.replaceWith(replacement);
    const img = new Image();
    img.onload = () => {
      const ctx = replacement.getContext('2d');
      if (!ctx) return;
      const paint = () => {
        const r = replacement.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
        replacement.width = r.width * d; replacement.height = r.height * d; ctx.setTransform(d, 0, 0, d, 0, 0);
        const w = Math.min(r.width * .75, r.height * .85), h = w * img.height / img.width, x = (r.width - w) / 2, y = (r.height - h) / 2;
        const tile = document.createElement('canvas'); tile.width = img.width; tile.height = img.height;
        const ink = tile.getContext('2d'); ink.drawImage(img, 0, 0); ink.globalCompositeOperation = 'source-in';
        const sheen = ink.createLinearGradient(0, 0, tile.width, tile.height);
        sheen.addColorStop(0, '#f6e6ff'); sheen.addColorStop(.4, '#b9a4eb'); sheen.addColorStop(.7, '#eee1ff'); sheen.addColorStop(1, '#8a70c7');
        ink.fillStyle = sheen; ink.fillRect(0, 0, tile.width, tile.height);
        ctx.shadowColor = '#49338355'; ctx.shadowBlur = 22; ctx.shadowOffsetY = 14;
        ctx.drawImage(tile, x, y, w, h);
      };
      new ResizeObserver(paint).observe(replacement); paint();
    };
    img.src = '/mark.png';
  }
  if (!gl) return fallback();

  /* ---------- Shared camera: eye at z = 3.35 looking down -z ---------- */
  const FULL_VERT = 'attribute vec2 position;void main(){gl_Position=vec4(position,0.,1.);}';

  /* Monogram: ray-marched extrusion of a signed-distance texture */
  const MONO_FRAG = `
  precision highp float;
  uniform vec2 resolution;uniform float clock,intro,scroll,fit;uniform vec2 tilt,light;uniform sampler2D field;
  mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
  vec3 local(vec3 p){
    p.xy=rot(.035*sin(clock*.26))*p.xy;
    p.yz=rot(.14*sin(clock*.31)+tilt.y-scroll*.18)*p.yz;
    p.xz=rot(.28*sin(clock*.23)+tilt.x+scroll*.95)*p.xz;
    return p;
  }
  float silhouette(vec2 p){vec2 uv=p*.5+.5;float outside=length(max(abs(p)-vec2(.98),0.));return (texture2D(field,clamp(uv,0.,1.)).r-.5)*.15625+outside;}
  float shape(vec3 p){float b=.023;vec2 q=vec2(silhouette(p.xy)+b,abs(p.z)-.085+b);return min(max(q.x,q.y),0.)+length(max(q,0.))-b;}
  vec3 normalAt(vec3 p){vec2 e=vec2(.0035,0.);return normalize(vec3(shape(p+e.xyy)-shape(p-e.xyy),shape(p+e.yxy)-shape(p-e.yxy),shape(p+e.yyx)-shape(p-e.yyx)));}
  float panel(vec3 r,vec3 dir,float w,float pw){return pow(max(dot(r,normalize(dir)),0.),pw)*w;}
  vec3 shade(vec3 p,vec3 rd){
    vec3 n=normalAt(p),v=normalize(-local(rd));
    n=normalize(n+vec3(p.x*.15,p.y*.12,0.)*smoothstep(.65,.98,abs(n.z)));
    vec3 r=reflect(-v,n);
    float horizon=smoothstep(-.55,.65,r.y);
    vec3 env=mix(vec3(.19,.16,.24),vec3(.93,.9,.92),horizon);
    env+=vec3(1.,.95,.88)*panel(r,vec3(-.8,.8,1.),1.3,24.);
    env+=vec3(.8,.8,1.)*panel(r,vec3(.9,.35,.65),1.,45.);
    env+=vec3(1.,.92,.84)*panel(r,vec3(-.3,-.7,.8),.7,30.);
    env+=vec3(1.,.96,.92)*panel(r,vec3(light*1.3,1.),1.25,38.);            /* light that follows the pointer */
    float band=exp(-((r.y+.14)*8.)*((r.y+.14)*8.))*smoothstep(-.9,.8,r.x);env+=vec3(.46,.40,.53)*band;
    float strip=exp(-abs(r.x*.65+r.y*.76-.18)*14.)*smoothstep(.15,.8,r.z);env+=vec3(.85,.81,1.)*strip;
    float diffuse=max(dot(n,normalize(vec3(-.6,.8,1.))),0.);
    float fres=pow(1.-max(dot(n,v),0.),3.);
    vec3 film=.5+.5*cos(6.2831*(fres*1.15+p.x*.18+vec3(0.,.33,.67)));       /* thin-film sheen on the rims */
    vec3 metal=mix(vec3(.93,.89,.94),vec3(1.,.88,.80),fres);
    vec3 col=(env*metal+vec3(.045,.04,.05)*diffuse)*vec3(.62,.72,1.22);
    col+=film*fres*.42;
    float ink=1.-smoothstep(.001,.009,-silhouette(p.xy));
    col=mix(col,vec3(.08,.11,.27),ink*.82);
    float sweepPos=mix(-2.2,2.2,clamp(intro*1.15-.1,0.,1.));                 /* intro light sweep */
    float sweep=exp(-pow((p.x*.85+p.y*.55-sweepPos)*3.2,2.))*(1.-smoothstep(.9,1.,intro));
    col+=vec3(1.,.96,.98)*sweep*.85;
    col=col/(1.+col*.45);
    return pow(max(col,0.),vec3(.83));
  }
  void main(){
    float m=min(resolution.x,resolution.y);
    vec2 uv=(2.*gl_FragCoord.xy-resolution.xy)/m;
    float grow=.93+.07*(1.-pow(1.-clamp(intro*1.4,0.,1.),3.));
    uv/=fit*grow;
    vec3 ro=vec3(0.,0.,3.35),rd=normalize(vec3(uv*.59,-2.7));
    float qb=dot(ro,rd),qh=qb*qb-dot(ro,ro)+1.35;
    if(qh<=0.){gl_FragColor=vec4(0.);return;}
    float t=max(0.,-qb-sqrt(qh)),tEnd=-qb+sqrt(qh);
    float dm=1e3;vec3 pm=vec3(0.);bool hit=false;vec3 p=vec3(0.);
    for(int i=0;i<72;i++){
      p=local(ro+rd*t);float d=shape(p);
      if(d<dm){dm=d;pm=p;}
      if(d<.0012){hit=true;break;}
      t+=max(d*.85,.0006);if(t>tEnd)break;
    }
    float aa=3.2/(m*fit);                                                     /* soft, anti-aliased edges */
    float cover=hit?1.:1.-smoothstep(0.,aa,dm);
    if(cover<=.002){gl_FragColor=vec4(0.);return;}
    vec3 col=shade(hit?p:pm,rd);
    gl_FragColor=vec4(col,cover*smoothstep(0.,.35,intro));
  }`;

  /* Ribbon: a twisted glass band built on the GPU from (t, u) pairs */
  const RIB_VERT = `
  attribute vec2 tu;
  uniform vec2 resolution,tilt;uniform float phase,fit,scroll;
  varying vec3 vN,vP;varying float vT,vU;
  mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
  vec3 rib(float t,float u){
    float c=cos(t),s=sin(t),wv=.035*sin(t*3.+phase*1.3);
    vec3 center=vec3(1.64*c,.46*s+.31*c+wv,.58*s);
    vec3 tg=normalize(vec3(-1.64*s,.46*c-.31*s+.105*cos(t*3.+phase*1.3),.58*c));
    vec3 side=normalize(cross(tg,vec3(0.,0.,1.))),bin=normalize(cross(tg,side));
    float tw=t+.55*sin(2.*t+phase*.6)+.25+scroll*1.1;
    float wd=(.175+.045*sin(2.*t-.7))*(1.+scroll*.35);
    vec3 p=center*(1.+scroll*.28)+u*wd*(side*cos(tw)+bin*sin(tw));
    p.xz=rot(.10*sin(phase*.35)+tilt.x*.6+scroll*.35)*p.xz;
    p.xy=rot(.07*sin(phase*.45))*p.xy;
    p.yz=rot(tilt.y*.6)*p.yz;
    return p*.95;
  }
  void main(){
    vec3 p=rib(tu.x,tu.y);
    vec3 dt=rib(tu.x+.004,tu.y)-rib(tu.x-.004,tu.y),du=rib(tu.x,tu.y+.05)-rib(tu.x,tu.y-.05);
    vN=normalize(cross(dt,du));vP=p;vT=tu.x;vU=tu.y;
    float m=min(resolution.x,resolution.y),depth=3.35-p.z;
    vec2 uv=p.xy*(2.7/.59)/depth*fit;
    gl_Position=vec4(uv*m/resolution,(depth-3.35)/1.6,1.);
  }`;
  const RIB_FRAG = `
  precision highp float;
  uniform float side,reveal,fade;uniform vec2 light;
  varying vec3 vN,vP;varying float vT,vU;
  void main(){
    if(vP.z*side<0.)discard;                         /* back pass: z<0, front pass: z>=0 */
    float prog=vT/6.2831853,head=reveal*1.06;
    if(prog>head)discard;
    vec3 n=normalize(vN),v=normalize(vec3(0.,0.,3.35)-vP);
    if(dot(n,v)<0.)n=-n;
    float fres=pow(1.-max(dot(n,v),0.),2.4);
    vec3 l=normalize(vec3(light*1.4,1.1)),h=normalize(l+v);
    float spec=pow(max(dot(n,h),0.),160.)*.5+pow(max(dot(n,normalize(normalize(vec3(-.7,.8,1.))+v)),0.),40.)*.35;
    float diff=.55+.45*max(dot(n,l),0.);
    float tone=.5+.5*sin(vT*1.4+.6);
    vec3 base=mix(vec3(.97,.72,.42),vec3(.84,.50,.62),tone);             /* champagne gold -> rose */
    vec3 film=.5+.5*cos(6.2831*(fres*1.3+prog*1.1+vU*.12+vec3(0.,.14,.32)));
    float edge=smoothstep(.8,1.,abs(vU));
    vec3 col=base*diff*mix(.78,1.08,fres)+film*fres*.32+vec3(1.,.9,.78)*spec+edge*vec3(.22,.18,.16);   /* deeper tint face-on, bright rims */
    float tip=smoothstep(head-.05,head,prog)*(1.-step(1.,reveal));          /* glowing drawing tip */
    col+=tip*vec3(1.,.92,.85)*.7;
    float a=(.72+.22*fres+.2*edge+spec*.4)*fade*(1.-smoothstep(head-.012,head,prog)*.6);
    gl_FragColor=vec4(min(col,1.),clamp(a,0.,1.));
  }`;

  function compile(vs, fs) {
    const mk = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s)); return s; };
    const p = gl.createProgram(); gl.attachShader(p, mk(gl.VERTEX_SHADER, vs)); gl.attachShader(p, mk(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p));
    return p;
  }
  let mono, rib;
  try { mono = compile(FULL_VERT, MONO_FRAG); rib = compile(RIB_VERT, RIB_FRAG); }
  catch (e) { console.warn('3D hero unavailable', e); return fallback(); }
  const U = (p, names) => Object.fromEntries(names.map(n => [n, gl.getUniformLocation(p, n)]));
  const mu = U(mono, ['resolution', 'clock', 'intro', 'scroll', 'fit', 'tilt', 'light', 'field']);
  const ru = U(rib, ['resolution', 'tilt', 'phase', 'fit', 'scroll', 'side', 'reveal', 'fade', 'light']);

  /* Geometry */
  const tri = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, tri); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const N = 260, M = 12, verts = [], idx = [];
  for (let i = 0; i <= N; i++) for (let j = 0; j <= M; j++) verts.push(i / N * Math.PI * 2, -1 + 2 * j / M);
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const a = i * (M + 1) + j, b = a + M + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); }
  const vbuf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vbuf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.STATIC_DRAW);
  const ibuf = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibuf); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);
  const monoPos = gl.getAttribLocation(mono, 'position'), ribTu = gl.getAttribLocation(rib, 'tu');

  /* State */
  const info = gl.getExtension('WEBGL_debug_renderer_info');
  const software = !!(info && /swiftshader|llvmpipe|software/i.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)));
  let quality = software ? 1 : Math.min(Math.max(devicePixelRatio || 1, 1), 1.75);
  let ready = false, visible = true, frame = 0, t0 = 0, last = 0, slow = 0, samples = 0;
  const pointer = { tx: 0, ty: 0, x: 0, y: 0, lx: -.35, ly: .55, ltx: -.35, lty: .55 };
  let scrollTarget = 0, scroll = 0;
  const ease = x => 1 - Math.pow(1 - Math.min(Math.max(x, 0), 1), 3);

  function resize() {
    const r = canvas.getBoundingClientRect();
    canvas.width = Math.max(1, Math.round(r.width * quality)); canvas.height = Math.max(1, Math.round(r.height * quality));
    gl.viewport(0, 0, canvas.width, canvas.height);
    if (ready && (reduced.matches || !frame)) draw(performance.now());
  }
  function readScroll() { const h = art.offsetTop + art.offsetHeight; scrollTarget = h ? Math.min(Math.max(scrollY / h, 0), 1) : 0; }

  function draw(now) {
    const still = reduced.matches;
    const time = still ? 0 : (now - t0) / 1000;
    const k = still ? 1 : .08;
    pointer.x += (pointer.tx - pointer.x) * k; pointer.y += (pointer.ty - pointer.y) * k;
    pointer.lx += (pointer.ltx - pointer.lx) * k; pointer.ly += (pointer.lty - pointer.ly) * k;
    scroll += ((still ? 0 : scrollTarget) - scroll) * (still ? 1 : .12);
    const reveal = still ? 1 : ease(time / 1.9), intro = still ? 1 : Math.min(Math.max((time - .15) / 1.5, 0), 1);
    const W = canvas.width, H = canvas.height, m = Math.min(W, H), aspect = W / m;
    const fit = Math.min(1, aspect / 2.75), monoFit = Math.max(fit, .82) * (1 - scroll * .08);   /* the ribbon needs ~2.6 units each side */
    const ribFit = fit;

    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    const ribbonPass = side => {
      gl.useProgram(rib);
      gl.bindBuffer(gl.ARRAY_BUFFER, vbuf); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibuf);
      gl.enableVertexAttribArray(ribTu); gl.vertexAttribPointer(ribTu, 2, gl.FLOAT, false, 0, 0);
      gl.uniform2f(ru.resolution, W, H); gl.uniform2f(ru.tilt, pointer.x, pointer.y);
      gl.uniform1f(ru.phase, time * .35); gl.uniform1f(ru.fit, ribFit); gl.uniform1f(ru.scroll, scroll);
      gl.uniform1f(ru.side, side); gl.uniform1f(ru.reveal, reveal); gl.uniform1f(ru.fade, 1 - scroll * .55);
      gl.uniform2f(ru.light, pointer.lx, pointer.ly);
      gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LESS); gl.depthMask(true);
      gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0);
      gl.disableVertexAttribArray(ribTu);
    };

    ribbonPass(-1);                                   /* ribbon behind the letters */
    gl.disable(gl.DEPTH_TEST);
    gl.useProgram(mono);                              /* letters */
    gl.bindBuffer(gl.ARRAY_BUFFER, tri); gl.enableVertexAttribArray(monoPos); gl.vertexAttribPointer(monoPos, 2, gl.FLOAT, false, 0, 0);
    gl.uniform2f(mu.resolution, W, H); gl.uniform1f(mu.clock, time); gl.uniform1f(mu.intro, intro);
    gl.uniform1f(mu.scroll, scroll); gl.uniform1f(mu.fit, monoFit);
    gl.uniform2f(mu.tilt, pointer.x, pointer.y); gl.uniform2f(mu.light, pointer.lx, pointer.ly); gl.uniform1i(mu.field, 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.disableVertexAttribArray(monoPos);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    ribbonPass(1);                                    /* ribbon in front of the letters */
  }

  function loop(now) {
    frame = 0;
    if (!ready || !visible || document.hidden || reduced.matches) return;
    if (!t0) t0 = now;
    const gap = last ? now - last : 16;
    if (software && gap < 66) { frame = requestAnimationFrame(loop); return; }
    last = now;
    /* Adaptive quality: if frames run slow, render fewer pixels */
    if (now - t0 > 2500 && quality > .8) { samples++; if (gap > 26) slow++; if (samples >= 45) { if (slow > 22) { quality = Math.max(.8, quality - .3); resize(); } samples = slow = 0; } }
    draw(now);
    frame = requestAnimationFrame(loop);
  }
  function resume() {
    if (!ready) return;
    if (reduced.matches) { draw(performance.now()); return; }
    if (!frame && visible && !document.hidden) { last = 0; frame = requestAnimationFrame(loop); }
  }

  const img = new Image();
  img.onload = () => {
    const tex = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    ready = true; readScroll(); resize(); resume();
  };
  img.onerror = fallback;
  img.src = '/monogram-sdf.png';

  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(e => { visible = e[0].isIntersecting; if (visible) resume(); }, { threshold: 0 }).observe(canvas);
  addEventListener('scroll', readScroll, { passive: true });
  addEventListener('pointermove', e => {
    const r = canvas.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
    pointer.ltx = Math.max(-1.2, Math.min(1.2, px * 2)); pointer.lty = Math.max(-1, Math.min(1, -py * 2));
    if (px > -.6 && px < .6 && py > -.7 && py < .7) { pointer.tx = px * .22; pointer.ty = py * .16; } else { pointer.tx = pointer.ty = 0; }
  }, { passive: true });
  art.addEventListener('pointerleave', () => { pointer.tx = pointer.ty = 0; });
  document.addEventListener('visibilitychange', resume);
  reduced.addEventListener('change', resume);
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); ready = false; cancelAnimationFrame(frame); frame = 0; });
})();
