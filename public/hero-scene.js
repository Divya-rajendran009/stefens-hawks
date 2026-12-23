/* Home hero: SH monogram wrapped in a glass ribbon and a thread of light, rendered in one WebGL scene.
   - Never clipped: the canvas reaches past its box, the scene is sized from its measured outline,
     and every layer fades out softly before the canvas edge
   - Ribbon and thread pass behind AND in front of the letters; gold dust drifts through the scene
   - Intro: thread and ribbon draw themselves in, the letters rise under a sweep of light
   - Light follows the pointer; scrolling turns the letters and unwinds the ribbon
   - 60 fps on the GPU, adaptive quality, pauses off screen, one still frame for reduced motion */
(() => {
  const canvas = document.querySelector('#knot');
  if (!canvas) return;
  const art = canvas.closest('.art') || canvas.parentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const OVERSCAN = 1.32;   /* canvas height / box height (matches top:-16%;height:132% in polish.css) */
  let gl = null;
  try { gl = canvas.getContext('webgl', { alpha: true, antialias: true, depth: true, premultipliedAlpha: true, powerPreference: 'high-performance' }); } catch {}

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
        const box = r.height / OVERSCAN, w = Math.min(r.width * .75, box * .85), h = w * img.height / img.width, x = (r.width - w) / 2, y = (r.height - h) / 2;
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
  const deriv = gl.getExtension('OES_standard_derivatives');

  /* ---------- Shared GLSL: camera (eye at z = 3.35 looking down -z), scene motion, soft canvas edges ---------- */
  const COMMON = `
  uniform vec2 resolution,tilt;uniform float fit,scroll,phase;uniform vec2 edge;
  mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
  vec3 sceneTurn(vec3 p,float ph){
    p.xz=rot(.10*sin(ph*.35)+tilt.x*.6+scroll*.35)*p.xz;
    p.yz=rot(tilt.y*.6-scroll*.2)*p.yz;
    return p;
  }
  vec4 project(vec3 p){
    float m=min(resolution.x,resolution.y),depth=3.35-p.z;
    return vec4(p.xy*(2.7/.59)/depth*fit*m/resolution,-p.z/2.5,1.);
  }`;
  const EDGE = `
  float edgeFade(){vec2 d=min(gl_FragCoord.xy,resolution-gl_FragCoord.xy);return smoothstep(0.,edge.x,d.x)*smoothstep(0.,edge.y,d.y);}`;

  const FULL_VERT = 'attribute vec2 position;void main(){gl_Position=vec4(position,0.,1.);}';

  /* Monogram: ray-marched extrusion of a signed-distance texture, with a soft cast shadow */
  const MONO_FRAG = `
  precision highp float;
  uniform vec2 resolution,edge;uniform float clock,intro,scroll,fit;uniform vec2 tilt,light;uniform sampler2D field;
  mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
  ${EDGE}
  float turnY(){return .28*sin(clock*.23)+tilt.x+scroll*.95;}
  vec3 local(vec3 p){
    p.xy=rot(.035*sin(clock*.26))*p.xy;
    p.yz=rot(.14*sin(clock*.31)+tilt.y-scroll*.18)*p.yz;
    p.xz=rot(turnY())*p.xz;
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
    float diag=p.x*.85+p.y*.55;
    float sweep=exp(-pow((diag-mix(-2.2,2.2,clamp(intro*1.15-.1,0.,1.)))*3.2,2.))*(1.-smoothstep(.9,1.,intro));   /* intro light sweep */
    float glint=exp(-pow((diag-mix(-2.6,2.6,fract(clock/9.)))*2.4,2.))*smoothstep(1.,1.6,clock*intro)*.32;           /* slow recurring glint */
    col+=vec3(1.,.96,.98)*(sweep*.85+glint);
    col=col/(1.+col*.45);
    return pow(max(col,0.),vec3(.83));
  }
  void main(){
    float m=min(resolution.x,resolution.y);
    vec2 uv=(2.*gl_FragCoord.xy-resolution.xy)/m;
    float rise=1.-pow(1.-clamp(intro*1.25,0.,1.),3.);
    uv/=fit*(.93+.07*rise);
    uv.y+=(1.-rise)*.07;
    float fade=edgeFade();
    /* soft shadow the letters cast down and to the right */
    vec2 q=uv*.732;q.x/=max(abs(cos(turnY())),.3);
    float sh=(1.-smoothstep(-.06,.078,silhouette(q+vec2(-.025,.13))))*.075*smoothstep(.2,1.,intro)*(1.-scroll*.6);
    vec4 shadow=vec4(vec3(.30,.20,.32)*sh,sh);
    vec3 ro=vec3(0.,0.,3.35),rd=normalize(vec3(uv*.59,-2.7));
    float qb=dot(ro,rd),qh=qb*qb-dot(ro,ro)+1.35;
    if(qh<=0.){gl_FragColor=shadow*fade;return;}
    float t=max(0.,-qb-sqrt(qh)),tEnd=-qb+sqrt(qh);
    float dm=1e3;vec3 pm=vec3(0.);bool hit=false;vec3 p=vec3(0.);
    for(int i=0;i<72;i++){
      p=local(ro+rd*t);float d=shape(p);
      if(d<dm){dm=d;pm=p;}
      if(d<.0012){hit=true;break;}
      t+=max(d*.85,.0006);if(t>tEnd)break;
    }
    float aa=3.2/(m*fit);                                                     /* soft, anti-aliased edges */
    float cover=(hit?1.:1.-smoothstep(0.,aa,dm))*smoothstep(0.,.35,intro);
    vec4 letter=cover>.002?vec4(shade(hit?p:pm,rd)*cover,cover):vec4(0.);
    gl_FragColor=(letter+shadow*(1.-letter.a))*fade;                         /* premultiplied */
  }`;

  /* Bands: the glass ribbon and the thread of light, built on the GPU from (t, u) pairs */
  const BAND_VERT = `
  attribute vec2 tu;
  uniform vec4 shapeA,shapeB,shapeC;uniform float thread;
  varying vec3 vN,vP;varying float vT,vU;
  ${COMMON}
  vec3 band(float t,float u){
    float ph=phase*shapeC.x,c=cos(t),s=sin(t),wv=shapeB.w*sin(3.*t+ph*1.3);
    vec3 center=vec3(shapeA.x*c,shapeA.y*s+shapeA.z*c+wv,shapeA.w*s);
    vec3 tg=normalize(vec3(-shapeA.x*s,shapeA.y*c-shapeA.z*s+3.*shapeB.w*cos(3.*t+ph*1.3),shapeA.w*c));
    vec3 side=normalize(vec3(tg.y,-tg.x,0.)),bin=normalize(cross(tg,side));
    float tw=(t+shapeB.z*sin(2.*t+ph*.6)+.25+scroll*1.6)*(1.-thread);
    float wd=(shapeB.x+shapeB.y*sin(2.*t-.7))*(1.+scroll*.25);
    vec3 p=center*(1.+scroll*shapeC.w)+u*wd*(side*cos(tw)+bin*sin(tw));
    p.xy=rot(shapeC.y+.07*sin(ph*.45))*p.xy;
    return sceneTurn(p,ph)*shapeC.z;
  }
  void main(){
    vec3 p=band(tu.x,tu.y);
    vec3 dt=band(tu.x+.004,tu.y)-band(tu.x-.004,tu.y),du=band(tu.x,tu.y+.05)-band(tu.x,tu.y-.05);
    vN=normalize(cross(dt,du));vP=p;vT=tu.x;vU=tu.y;
    gl_Position=project(p);
  }`;
  const BAND_FRAG = `${deriv ? '#extension GL_OES_standard_derivatives : enable\n#define HAS_D' : ''}
  precision highp float;
  uniform vec2 resolution,edge,light;uniform float side,reveal,fade,thread,clock;
  varying vec3 vN,vP;varying float vT,vU;
  ${EDGE}
  vec3 env(vec3 r){
    vec3 e=mix(vec3(.34,.24,.36),vec3(1.,.97,.95),smoothstep(-.6,.7,r.y));          /* plum floor, bright sky */
    e+=vec3(1.,.95,.9)*pow(max(dot(r,normalize(vec3(light*1.3,1.))),0.),30.)*1.2;
    e+=vec3(1.,.93,.88)*pow(max(dot(r,normalize(vec3(-.8,.8,1.))),0.),18.)*.6;
    return e;
  }
  void main(){
    if(vP.z*side<0.)discard;                         /* back pass: z<0, front pass: z>=0 */
    float prog=vT/6.2831853,head=reveal*1.06;
    if(prog>head)discard;
    float tip=smoothstep(head-.05,head,prog)*(1.-step(1.,reveal));
    float k=fade*edgeFade()*(1.-smoothstep(head-.012,head,prog)*.6);
    vec3 v=normalize(vec3(0.,0.,3.35)-vP),n=normalize(vN);
    if(dot(n,v)<0.)n=-n;
    vec3 l=normalize(vec3(light*1.4,1.1)),h=normalize(l+v);
    float spec=pow(max(dot(n,h),0.),160.)*.5+pow(max(dot(n,normalize(normalize(vec3(-.7,.8,1.))+v)),0.),40.)*.3;
    float flow=exp(-pow((fract(prog-clock*.045)-.5)*8.,2.));                   /* light travelling along the band */
    if(thread>.5){                                   /* thread of light: bright core, soft halo */
      float core=exp(-pow(vU*4.2,2.)),halo=exp(-pow(vU*1.6,2.))*.22;
      vec3 c=mix(vec3(.96,.74,.46),vec3(.66,.52,.92),.5+.5*sin(vT*1.7+clock*.4));
      float a=(core*.9+halo)*(.75+.25*flow)+tip*core*.6;
      vec3 col=c*a+vec3(1.,.95,.9)*(core*flow*.35+tip*core*.5);
      gl_FragColor=vec4(col,a)*k;return;
    }
    float ndv=max(dot(n,v),0.),fres=pow(1.-ndv,2.);
    float tone=.5+.5*sin(vT*1.3+.6);
    vec3 tint=mix(vec3(.97,.73,.45),vec3(.86,.48,.60),tone);                    /* champagne -> rose */
    tint=mix(tint,vec3(.72,.62,.93),.28*(.5+.5*sin(vT*2.1-1.)));                /* touch of lilac */
    vec3 film=.5+.5*cos(6.2831*(fres*1.2+prog*1.1+vU*.1+vec3(0.,.33,.67)));
    float au=abs(vU);
#ifdef HAS_D
    float w=max(fwidth(vU),.004);
#else
    float w=.05;
#endif
    float rim=smoothstep(1.-w*2.6,1.-w*.6,au);                                 /* crisp darker outer edge */
    float inner=1.-smoothstep(w*.4,w*1.8,abs(au-.84));                         /* bright inner edge line */
    float body=.36+.5*fres;                                                    /* glass: clear face-on, dense at grazing angles */
    vec3 col=tint*body*(.78+.22*max(dot(n,l),0.))+env(reflect(-v,n))*fres*.38+film*fres*.18
            +vec3(1.,.96,.9)*(spec+inner*.5*(.6+.4*fres)+flow*.12+tip*.7);
    float a=body+inner*.3+spec*.35+flow*.05;
    col=mix(col,vec3(.40,.25,.38)*.85,rim*.6);a=mix(a,.85,rim*.6);
    a=clamp(a,0.,1.);
    gl_FragColor=vec4(min(col,vec3(1.2)),a)*k;
  }`;

  /* Gold dust: soft points drifting around the monogram */
  const DUST_VERT = `
  attribute vec4 seed;
  uniform float clock,dpr,intro;varying float vZ,vA,vMix;
  ${COMMON}
  void main(){
    float ang=seed.x+clock*(.04+.06*seed.w),r=.95+.6*seed.y;
    vec3 p=vec3(cos(ang)*r*1.05,seed.z*.62+.05*sin(clock*.5+seed.w*6.)+scroll*.5*(.5+seed.w),sin(ang)*r*.55);
    p=sceneTurn(p,phase)*.95;
    vZ=p.z;vMix=fract(seed.w*7.31);
    vA=(.5+.5*sin(clock*(.8+seed.w*1.6)+seed.x*7.))*smoothstep(.0,1.,intro*1.4-seed.w*.4);
    gl_Position=project(p);
    gl_PointSize=(2.4+4.6*seed.w*seed.w)*dpr*fit*3.35/(3.35-p.z);
  }`;
  const DUST_FRAG = `
  precision highp float;
  uniform vec2 resolution,edge;uniform float side,fade;varying float vZ,vA,vMix;
  ${EDGE}
  void main(){
    if(vZ*side<0.)discard;
    float d=length(gl_PointCoord-.5),a=smoothstep(.5,0.,d);a*=a*vA*.95*fade*edgeFade();
    vec3 c=mix(vec3(.92,.70,.44),vec3(.62,.50,.88),step(.72,vMix));
    gl_FragColor=vec4(mix(c,vec3(1.,.97,.92),smoothstep(.22,0.,d)*.6)*a,a);
  }`;

  function compile(vs, fs) {
    const mk = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s)); return s; };
    const p = gl.createProgram(); gl.attachShader(p, mk(gl.VERTEX_SHADER, vs)); gl.attachShader(p, mk(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p));
    return p;
  }
  let mono, bandP, dustP;
  try { mono = compile(FULL_VERT, MONO_FRAG); bandP = compile(BAND_VERT, BAND_FRAG); dustP = compile(DUST_VERT, DUST_FRAG); }
  catch (e) { console.warn('3D hero unavailable', e); return fallback(); }
  const U = (p, names) => Object.fromEntries(names.map(n => [n, gl.getUniformLocation(p, n)]));
  const mu = U(mono, ['resolution', 'edge', 'clock', 'intro', 'scroll', 'fit', 'tilt', 'light', 'field']);
  const bu = U(bandP, ['resolution', 'edge', 'tilt', 'phase', 'fit', 'scroll', 'side', 'reveal', 'fade', 'light', 'clock', 'thread', 'shapeA', 'shapeB', 'shapeC']);
  const du = U(dustP, ['resolution', 'edge', 'tilt', 'phase', 'fit', 'scroll', 'side', 'fade', 'clock', 'dpr', 'intro']);

  /* Band shapes: A = loop radii (x, y·sin, y·cos, z), B = width, width swing, twist, wobble,
     C = speed, plane tilt, scale, how far scrolling opens it */
  const RIBBON = { A: [1.64, .46, .31, .58], B: [.17, .04, .55, .035], C: [1, 0, .95, .14], thread: 0 };
  const THREAD = { A: [1.72, .26, -.40, .70], B: [.05, 0, 0, .025], C: [-.8, .08, .96, .22], thread: 1 };

  /* Geometry */
  const tri = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, tri); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  function grid(N, M) {
    const verts = [], idx = [];
    for (let i = 0; i <= N; i++) for (let j = 0; j <= M; j++) verts.push(i / N * Math.PI * 2, -1 + 2 * j / M);
    for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const a = i * (M + 1) + j, b = a + M + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); }
    const v = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, v); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.STATIC_DRAW);
    const i = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, i); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);
    return { v, i, n: idx.length };
  }
  const ribbonMesh = grid(300, 12), threadMesh = grid(360, 4);
  const DUST = 84, seeds = [];
  let rs = 7;
  const rand = () => (rs = (rs * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < DUST; i++) seeds.push(rand() * Math.PI * 2, rand(), rand() * 2 - 1, rand());
  const dustBuf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, dustBuf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(seeds), gl.STATIC_DRAW);
  const monoPos = gl.getAttribLocation(mono, 'position'), bandTu = gl.getAttribLocation(bandP, 'tu'), dustSeed = gl.getAttribLocation(dustP, 'seed');

  /* ---------- Measuring the scene so it always fits (mirrors band() in BAND_VERT) ---------- */
  function bandPoint(S, t, u, phase, scroll, tx, ty) {
    const ph = phase * S.C[0], c = Math.cos(t), s = Math.sin(t), A = S.A, B = S.B;
    const wv = B[3] * Math.sin(3 * t + ph * 1.3);
    let gx = -A[0] * s, gy = A[1] * c - A[2] * s + 3 * B[3] * Math.cos(3 * t + ph * 1.3), gz = A[3] * c;
    let gl2 = Math.hypot(gx, gy, gz); gx /= gl2; gy /= gl2; gz /= gl2;
    let sx = gy, sy = -gx, sl = Math.hypot(sx, sy); sx /= sl; sy /= sl;
    let bx = gy * 0 - gz * sy, by = gz * sx - gx * 0, bz = gx * sy - gy * sx, bl = Math.hypot(bx, by, bz); bx /= bl; by /= bl; bz /= bl;
    const tw = (t + B[2] * Math.sin(2 * t + ph * .6) + .25 + scroll * 1.6) * (1 - S.thread);
    const wd = (B[0] + B[1] * Math.sin(2 * t - .7)) * (1 + scroll * .25), k = 1 + scroll * S.C[3];
    const ct = Math.cos(tw), st = Math.sin(tw);
    let x = A[0] * c * k + u * wd * (sx * ct + bx * st), y = (A[1] * s + A[2] * c + wv) * k + u * wd * (sy * ct + by * st), z = A[3] * s * k + u * wd * bz * st;
    let a = S.C[1] + .07 * Math.sin(ph * .45), ca = Math.cos(a), sa = Math.sin(a);
    [x, y] = [ca * x + sa * y, -sa * x + ca * y];
    a = .10 * Math.sin(ph * .35) + tx * .6 + scroll * .35; ca = Math.cos(a); sa = Math.sin(a);
    [x, z] = [ca * x + sa * z, -sa * x + ca * z];
    a = ty * .6 - scroll * .2; ca = Math.cos(a); sa = Math.sin(a);
    [y, z] = [ca * y + sa * z, -sa * y + ca * z];
    const sc = S.C[2], d = 3.35 - z * sc, f = 2.7 / .59 / d * sc;
    return [Math.abs(x * f), Math.abs(y * f)];
  }
  function bandExtent(phases, tilts, scroll, steps) {
    let ex = 0, ey = 0;
    for (const S of [RIBBON, THREAD]) for (const ph of phases) for (const [tx, ty] of tilts)
      for (let i = 0; i < steps; i++) for (const u of [-1, 1]) {
        const [x, y] = bandPoint(S, i / steps * Math.PI * 2, u * (S.thread ? .45 : 1), ph, scroll, tx, ty);
        if (x > ex) ex = x; if (y > ey) ey = y;
      }
    return [ex, ey];
  }
  const REST_PHASES = Array.from({ length: 20 }, (_, i) => i * 3.1);
  const TILTS = [[.13, .11], [-.13, .11], [.13, -.11], [-.13, -.11]];
  const restBand = bandExtent(REST_PHASES, TILTS, 0, 72);
  let letterExtent = [1.25, 1];                       /* replaced once the letter texture is measured */

  /* ---------- State ---------- */
  const info = gl.getExtension('WEBGL_debug_renderer_info');
  const software = !!(info && /swiftshader|llvmpipe|software/i.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)));
  let quality = software ? 1 : Math.min(Math.max(devicePixelRatio || 1, 1), 1.75);
  let ready = false, visible = true, frame = 0, t0 = 0, last = 0, slow = 0, samples = 0, base = 0;
  const gaps = [];
  const pointer = { tx: 0, ty: 0, x: 0, y: 0, lx: -.35, ly: .55, ltx: -.35, lty: .55 };
  let scrollTarget = 0, scroll = 0, layout = null, ribFit = 0, monoFit = 0;
  const ease = x => 1 - Math.pow(1 - Math.min(Math.max(x, 0), 1), 3);
  const clamp01 = x => Math.min(Math.max(x, 0), 1);

  function measure() {
    const W = canvas.width, H = canvas.height, m = Math.min(W, H), boxH = H / OVERSCAN, half = m / 2;
    const allowX = W / 2 * .93, allowRibY = boxH / 2 * 1.04, allowMonoY = boxH / 2 * .97;
    const rest = Math.min(allowX / (restBand[0] * half), allowRibY / (restBand[1] * half));
    const cap = W / boxH < 2.2 ? 1.42 : 1.22;            /* narrow screens: letters larger relative to the ribbon */
    const mono = Math.min(allowMonoY / (letterExtent[1] * half), allowX / (letterExtent[0] * half), rest * cap);
    layout = { W, H, half, allowX, allowRibY, rest, mono, cap, edge: [Math.max(W * .035, 6), Math.max(H * .085, 10)] };
    if (!ribFit) { ribFit = rest; monoFit = mono; }
  }
  function resize() {
    const r = canvas.getBoundingClientRect();
    canvas.width = Math.max(1, Math.round(r.width * quality)); canvas.height = Math.max(1, Math.round(r.height * quality));
    gl.viewport(0, 0, canvas.width, canvas.height);
    ribFit = 0; measure();
    if (ready && (reduced.matches || !frame)) draw(performance.now());
  }
  function readScroll() { const h = art.offsetTop + art.offsetHeight; scrollTarget = h ? clamp01(scrollY / h) : 0; }

  function draw(now) {
    const still = reduced.matches;
    const time = still ? 14 : (now - t0) / 1000;       /* the still frame shows a settled, glinting pose */
    const k = still ? 1 : .07;
    pointer.x += (pointer.tx - pointer.x) * k; pointer.y += (pointer.ty - pointer.y) * k;
    pointer.lx += (pointer.ltx - pointer.lx) * k; pointer.ly += (pointer.lty - pointer.ly) * k;
    scroll += ((still ? 0 : scrollTarget) - scroll) * (still ? 1 : .1);
    const phase = time * .35;
    const intro = still ? 1 : clamp01((time - .35) / 1.6);
    const ribbonReveal = still ? 1 : ease((time - .1) / 2.1), threadReveal = still ? 1 : ease((time - .45) / 2.3);

    /* keep everything inside the canvas: shrink only when scrolling or the pointer pushes the scene out */
    const L = layout;
    let target = L.rest, monoTarget = L.mono;
    if (scroll > .002) {
      const [ex, ey] = bandExtent([phase], [[pointer.x, pointer.y]], scroll, 48);
      target = Math.min(target, L.allowX / (ex * L.half), L.allowRibY * (1 + scroll * .3) / (ey * L.half));
      monoTarget = Math.min(monoTarget, target * L.cap);
    }
    const kf = still ? 1 : .12;
    ribFit += (target - ribFit) * kf; monoFit += (monoTarget * (1 - scroll * .08) - monoFit) * kf;
    const fade = 1 - scroll * .5;

    const W = L.W, H = L.H;
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);   /* premultiplied alpha: clean glass, no grey fringes */

    const shared = (u) => {
      gl.uniform2f(u.resolution, W, H); gl.uniform2f(u.edge, L.edge[0], L.edge[1]);
      gl.uniform2f(u.tilt, pointer.x, pointer.y); gl.uniform1f(u.phase, phase);
      gl.uniform1f(u.fit, ribFit); gl.uniform1f(u.scroll, scroll); gl.uniform1f(u.fade, fade); gl.uniform1f(u.clock, time);
    };
    const bandPass = (S, mesh, reveal, side, depthFunc, writeDepth, dim) => {
      gl.useProgram(bandP); shared(bu); gl.uniform1f(bu.fade, fade * dim);
      gl.uniform4fv(bu.shapeA, S.A); gl.uniform4fv(bu.shapeB, S.B); gl.uniform4fv(bu.shapeC, S.C); gl.uniform1f(bu.thread, S.thread);
      gl.uniform1f(bu.side, side); gl.uniform1f(bu.reveal, reveal); gl.uniform2f(bu.light, pointer.lx, pointer.ly);
      gl.bindBuffer(gl.ARRAY_BUFFER, mesh.v); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, mesh.i);
      gl.enableVertexAttribArray(bandTu); gl.vertexAttribPointer(bandTu, 2, gl.FLOAT, false, 0, 0);
      gl.enable(gl.DEPTH_TEST); gl.depthFunc(depthFunc); gl.depthMask(writeDepth);
      gl.drawElements(gl.TRIANGLES, mesh.n, gl.UNSIGNED_SHORT, 0);
      gl.disableVertexAttribArray(bandTu);
    };
    const dustPass = side => {
      gl.useProgram(dustP); shared(du);
      gl.uniform1f(du.side, side); gl.uniform1f(du.dpr, quality); gl.uniform1f(du.intro, intro);
      gl.bindBuffer(gl.ARRAY_BUFFER, dustBuf); gl.enableVertexAttribArray(dustSeed); gl.vertexAttribPointer(dustSeed, 4, gl.FLOAT, false, 0, 0);
      gl.disable(gl.DEPTH_TEST);
      gl.drawArrays(gl.POINTS, 0, DUST);
      gl.disableVertexAttribArray(dustSeed);
    };

    /* ribbon first; the thread in front of it draws over it, behind it shows dimmed, as through glass */
    const bands = side => {
      bandPass(RIBBON, ribbonMesh, ribbonReveal, side, gl.LEQUAL, true, 1);
      bandPass(THREAD, threadMesh, threadReveal, side, gl.LEQUAL, false, 1);
      bandPass(THREAD, threadMesh, threadReveal, side, gl.GREATER, false, .4);
      gl.depthMask(true);
    };
    /* behind the letters */
    dustPass(-1);
    bands(-1);
    /* letters and their shadow */
    gl.disable(gl.DEPTH_TEST);
    gl.useProgram(mono);
    gl.bindBuffer(gl.ARRAY_BUFFER, tri); gl.enableVertexAttribArray(monoPos); gl.vertexAttribPointer(monoPos, 2, gl.FLOAT, false, 0, 0);
    gl.uniform2f(mu.resolution, W, H); gl.uniform2f(mu.edge, L.edge[0], L.edge[1]);
    gl.uniform1f(mu.clock, time); gl.uniform1f(mu.intro, intro); gl.uniform1f(mu.scroll, scroll); gl.uniform1f(mu.fit, monoFit);
    gl.uniform2f(mu.tilt, pointer.x, pointer.y); gl.uniform2f(mu.light, pointer.lx, pointer.ly); gl.uniform1i(mu.field, 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.disableVertexAttribArray(monoPos);
    /* in front of the letters */
    gl.clear(gl.DEPTH_BUFFER_BIT);
    bands(1);
    dustPass(1);
  }

  function loop(now) {
    frame = 0;
    if (!ready || !visible || document.hidden || reduced.matches) return;
    if (!t0) t0 = now;
    const gap = last ? now - last : 16;
    if (software && gap < 66) { frame = requestAnimationFrame(loop); return; }
    last = now;
    /* Adaptive quality: learn the display's own frame interval (60, 120 or a 30 fps power-saving cap),
       then render fewer pixels only if frames keep missing it. Throttled gaps (hidden pane, tab switch) are ignored. */
    if (gap < 250) {
      if (!base) { if (now - t0 > 400) { gaps.push(gap); if (gaps.length >= 40) { gaps.sort((a, b) => a - b); base = Math.max(gaps[12], 6); } } }
      else if (quality > .8) { samples++; if (gap > base * 1.7) slow++; if (samples >= 45) { if (slow > 22) { quality = Math.max(.8, quality - .3); resize(); } samples = slow = 0; } }
    }
    draw(now);
    frame = requestAnimationFrame(loop);
  }
  function resume() {
    if (!ready) return;
    if (reduced.matches) { draw(performance.now()); return; }
    if (!frame && visible && !document.hidden) { last = 0; samples = slow = 0; frame = requestAnimationFrame(loop); }
  }

  /* Measure the letters from their distance texture (inside = red below 50%) */
  function measureLetters(img) {
    try {
      const c = document.createElement('canvas'), w = c.width = img.naturalWidth, h = c.height = img.naturalHeight, x = c.getContext('2d');
      x.drawImage(img, 0, 0);
      const d = x.getImageData(0, 0, w, h).data;
      let mx = 0, my = 0;
      for (let j = 0; j < h; j += 2) for (let i = 0; i < w; i += 2) if (d[(j * w + i) * 4] < 128) {
        mx = Math.max(mx, Math.abs(i / w * 2 - 1)); my = Math.max(my, Math.abs(1 - j / h * 2));
      }
      if (mx && my) letterExtent = [(mx + .02) * 1.366 * 1.06, (my + .02) * 1.366 * 1.06];   /* + extrusion, bevel and sway */
    } catch {}
  }

  const img = new Image();
  img.onload = () => {
    measureLetters(img);
    const tex = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    ready = true; readScroll(); resize(); resume();
    art.classList.add('scene-ready');
  };
  img.onerror = fallback;
  img.src = '/monogram-sdf.png';

  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(e => { visible = e[0].isIntersecting; if (visible) resume(); }, { threshold: 0 }).observe(canvas);
  addEventListener('scroll', readScroll, { passive: true });
  addEventListener('pointermove', e => {
    const r = art.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
    pointer.ltx = Math.max(-1.2, Math.min(1.2, px * 2)); pointer.lty = Math.max(-1, Math.min(1, -py * 2));
    if (px > -.6 && px < .6 && py > -.7 && py < .7) { pointer.tx = px * .22; pointer.ty = py * .16; } else { pointer.tx = pointer.ty = 0; }
  }, { passive: true });
  art.addEventListener('pointerleave', () => { pointer.tx = pointer.ty = 0; });
  document.addEventListener('visibilitychange', resume);
  reduced.addEventListener('change', resume);
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); ready = false; cancelAnimationFrame(frame); frame = 0; });
})();
