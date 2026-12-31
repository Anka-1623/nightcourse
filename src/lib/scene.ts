/* One cloud of ASCII characters that takes four shapes: moon, chain, padlock, coin.
   Plain WebGL2, no 3D library. Each character is a point with a position, a normal,
   a glyph and an ink. Scrolling blends shape k into shape k+1. */

/** Read on every frame, so the values can come from springs. */
export type SceneView = { tiltX(): number; tiltY(): number; yaw(): number; grow(): number };

type SceneOptions = {
  /** Holds one `.step` per shape. Their positions drive the blend. */
  story: HTMLElement;
  canvas: HTMLCanvasElement;
  /** No idle motion, for prefers-reduced-motion. */
  still: boolean;
  view: SceneView;
  onLost(): void;
  onRestored(): void;
};

type Point = number[];

/** Starts the scene. Returns its cleanup, or null when WebGL2 is unavailable. */
export function createScene({
  story,
  canvas: cv,
  still,
  view,
  onLost,
  onRestored,
}: SceneOptions): (() => void) | null {
  const context = cv.getContext('webgl2', {
    alpha: true,
    antialias: false,
    premultipliedAlpha: true,
  });
  if (!context) return null;
  const gl = context;
  const css = getComputedStyle(document.body);
  const MONO = css.getPropertyValue('--font-mono') || 'monospace',
    SANS = css.getPropertyValue('--font-sans') || 'sans-serif';
  const CH = '.,:;-=+*oxO#%@0123456789abcdef|/',
    HEX = 14,
    HASH = 11;
  const NONE = 0,
    LINK = 1,
    DUST = 2,
    RAMPED = -1;

  /* ----- shapes: rows of [x,y,z, nx,ny,nz, glyph, ink(0 low,1 high), kind] ----- */
  const DX = 0.033,
    DY = 0.05,
    rnd = (() => {
      let s = 9;
      return () => (s = (s * 16807) % 2147483647) / 2147483647;
    })();
  function sphere() {
    const o: Point[] = [],
      R = 64;
    for (let r = 0; r < R; r++) {
      const la = Math.PI * ((r + 0.5) / R - 0.5),
        c = Math.cos(la),
        n = Math.max(3, Math.round(((2 * Math.PI * c) / DX) * 1.02));
      for (let k = 0; k < n; k++) {
        const lo = (k / n) * 2 * Math.PI,
          x = c * Math.sin(lo),
          y = Math.sin(la),
          z = c * Math.cos(lo);
        o.push([x, y, z, x, y, z, RAMPED, 1, NONE]);
      }
    }
    return o;
  }
  /* box faces on a character grid; pick(face,u,v,edge) returns [glyph,ink] or null for a hole */
  function box(
    o: Point[],
    cx: number,
    cy: number,
    cz: number,
    w: number,
    h: number,
    d: number,
    pick: (face: string, u: number, v: number, edge: boolean) => [number, number] | null,
  ) {
    const face = (
      f: string,
      U: number,
      V: number,
      at: (u: number, v: number) => number[],
      n: number[],
    ) => {
      const nu = Math.round(U / DX),
        nv = Math.round(V / DY);
      for (let i = 0; i <= nu; i++)
        for (let j = 0; j <= nv; j++) {
          const u = (i / nu - 0.5) * U,
            v = (j / nv - 0.5) * V,
            g = pick(f, u, v, i === 0 || j === 0 || i === nu || j === nv);
          if (g) {
            const p = at(u, v);
            o.push([cx + p[0], cy + p[1], cz + p[2], ...n, g[0], g[1], NONE]);
          }
        }
    };
    face('f', w, h, (u, v) => [u, v, d / 2], [0, 0, 1]);
    face('b', w, h, (u, v) => [u, v, -d / 2], [0, 0, -1]);
    face('r', d, h, (u, v) => [w / 2, v, u], [1, 0, 0]);
    face('l', d, h, (u, v) => [-w / 2, v, u], [-1, 0, 0]);
    face('t', w, d, (u, v) => [u, h / 2, v], [0, 1, 0]);
    face('d', w, d, (u, v) => [u, -h / 2, v], [0, -1, 0]);
  }
  function chain() {
    const o: Point[] = [],
      s = 0.66,
      gap = 1.06;
    for (const k of [-1, 0, 1])
      box(o, k * gap, 0, 0, s, s, s, (f, u, v, e) =>
        e ? [HASH, 1] : [HEX + ((rnd() * 16) | 0), 0],
      );
    for (const k of [-0.5, 0.5])
      for (let i = 0; i < 9; i++)
        for (const y of [-0.05, 0, 0.05])
          o.push([k * gap + (i / 8 - 0.5) * (gap - s), y, 0, 0, 0, 0, 5, 1, LINK]);
    return o;
  }
  function lock() {
    const o: Point[] = [],
      W = 1.36,
      H = 1.02,
      D = 0.46,
      cy = -0.42;
    const hole = (u: number, v: number, g: number) =>
      Math.hypot(u, v - 0.1) < 0.15 + g || (Math.abs(u) < 0.06 + g && v < 0.1 && v > -0.27 - g);
    box(o, 0, cy, 0, W, H, D, (f, u, v, e) => {
      if (e) return [HASH, 1];
      if (f === 'f' || f === 'b') {
        if (hole(u, v, 0)) return null;
        if (hole(u, v, 0.06)) return [13, 1];
        return [HASH, 0];
      }
      return [HASH, 0];
    });
    const R = 0.44,
      r = 0.105,
      y0 = 0.3,
      tube = (px: number, py: number, ax: number, ay: number) => {
        for (let k = 0; k < 18; k++) {
          const a = (k / 18) * 2 * Math.PI,
            c = Math.cos(a),
            s = Math.sin(a);
          o.push([px + ax * r * c, py + ay * r * c, r * s, ax * c, ay * c, s, RAMPED, 1, NONE]);
        }
      };
    for (let i = 0; i <= 34; i++) {
      const a = (i / 34) * Math.PI;
      tube(R * Math.cos(a), y0 + R * Math.sin(a), Math.cos(a), Math.sin(a));
    }
    for (let y = cy + H / 2; y < y0; y += 0.04) for (const s of [-1, 1]) tube(s * R, y, s, 0);
    return o;
  }
  function coin() {
    const o: Point[] = [],
      t = 0.09,
      C = 124,
      c2 = document.createElement('canvas');
    c2.width = C;
    c2.height = C;
    const x2 = c2.getContext('2d', { willReadFrequently: true })!;
    x2.fillStyle = '#fff';
    x2.textAlign = 'center';
    x2.textBaseline = 'middle';
    x2.font = `600 38px ${SANS}`;
    x2.fillText('NIGHT', C / 2, C / 2 + 2);
    const px = x2.getImageData(0, 0, C, C).data,
      on = (x: number, y: number) =>
        px[
          (Math.min(C - 1, Math.max(0, ((0.5 - y / 2) * C) | 0)) * C +
            Math.min(C - 1, Math.max(0, ((x / 2 + 0.5) * C) | 0))) *
            4 +
            3
        ] > 110;
    for (const s of [1, -1])
      for (let y = -1; y <= 1; y += 0.04)
        for (let x = -1; x <= 1; x += 0.027) {
          const d = Math.hypot(x, y);
          if (d > 0.985) continue;
          const w = on(x, y),
            rim = d > 0.9 || (d > 0.8 && d < 0.835);
          o.push([s * x, y, s * t, 0, 0, s, w ? 13 : rim ? HASH : 0, w || rim ? 1 : 0, NONE]);
        }
    for (let k = 0; k < 190; k++)
      for (let j = -2; j <= 2; j++) {
        const a = (k / 190) * 2 * Math.PI,
          x = Math.cos(a),
          y = Math.sin(a);
        o.push([x, y, (j * t) / 2, x, y, 0, 30, 1, NONE]);
      }
    for (let k = 0; k < 620; k++) {
      const a = rnd() * 2 * Math.PI,
        r = 1.1 + 0.3 * rnd() * rnd(),
        y = (rnd() - 0.5) * 0.5;
      o.push([
        r * Math.sin(a),
        y,
        r * Math.cos(a),
        0,
        0,
        0,
        [0, 0, 2, 6, 7][(rnd() * 5) | 0],
        1,
        DUST,
      ]);
    }
    return o;
  }
  let N = 0,
    bufs: WebGLBuffer[] = [];
  function build() {
    const S = [sphere(), chain(), lock(), coin()];
    N = Math.max(...S.map((s) => s.length));
    bufs.forEach((b) => gl.deleteBuffer(b));
    bufs = S.map((s) => {
      for (let i = s.length - 1; i > 0; i--) {
        const j = (rnd() * (i + 1)) | 0;
        [s[i], s[j]] = [s[j], s[i]];
      }
      const a = new Float32Array(N * 9);
      for (let i = 0; i < N; i++) a.set(s[i % s.length], i * 9);
      const b = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.bufferData(gl.ARRAY_BUFFER, a, gl.STATIC_DRAW);
      return b;
    });
  }

  const VS = `#version 300 es
  precision highp float;
  layout(location=0) in vec3 pA; layout(location=1) in vec3 nA; layout(location=2) in vec3 dA;
  layout(location=3) in vec3 pB; layout(location=4) in vec3 nB; layout(location=5) in vec3 dB;
  uniform float t,time,spin,size,moonA,still; uniform vec2 rot,scale,off; uniform vec3 sun;
  flat out float glyph; flat out float ink; flat out float a;
  float h1(float n){ return fract(sin(n*127.1+3.7)*43758.5453); }
  mat3 ry(float a){ float c=cos(a),s=sin(a); return mat3(c,0,-s, 0,1,0, s,0,c); }
  mat3 rx(float a){ float c=cos(a),s=sin(a); return mat3(1,0,0, 0,c,s, 0,-s,c); }
  void place(vec3 p, vec3 n, vec3 d, float moon, out vec3 P, out vec3 M, out vec3 D){
    P=p; M=n; D=d;
    if(moon>.5){ P=ry(spin)*p; M=P; }
    if(d.z>1.5){ P=ry(time*.25)*p; P.y+=.03*sin(time*1.3+p.x*9.); }
  }
  void look(vec3 n, vec3 p, vec3 d, float moon, out float g, out float k){
    float b=dot(n,sun); g=d.x; k=d.y;
    if(g<-.5){
      float q=0.;
      if(moon>.5){ float lo=atan(p.x,p.z); q=sin(lo*3.+sin(p.y*5.)*1.6)*cos(p.y*4.+sin(lo*2.)*1.3)+.5*sin(lo*7.+p.y*9.); }
      if(b>0. || moon<.5) g=clamp(floor(pow(max(b,0.),.55)*12.5-(q>.35?q*4.5:0.)),0.,13.);
      else { k=0.; g=q>.35?11.:q>-.2?6.:2.; }
    }
  }
  void main(){
    float id=float(gl_VertexID), s=h1(id), e=smoothstep(s*.45,s*.45+.55,t);
    vec3 P0,M0,D0,P1,M1,D1; place(pA,nA,dA,moonA,P0,M0,D0); place(pB,nB,dB,0.,P1,M1,D1);
    mat3 R=rx(rot.x)*ry(rot.y);
    vec3 p=mix(P0,P1,e), n=mix(M0,M1,e);
    float fly=sin(3.14159*e)*(1.-still);
    vec3 dir=vec3(h1(id+.3)-.5,h1(id+.6)-.5,h1(id+.9)-.5);
    p+=dir*fly*1.5; p=ry(fly*.9*(s-.3))*p;
    p=R*p; n=R*n;
    float g,k;
    if(e<.5) look(n,pA,D0,moonA,g,k); else look(n,pB,D1,0.,g,k);
    if(fly>.15) g=floor(h1(id+floor(time*14.))*31.);
    float z=5.-p.z, w=5./z, solid=step(.1,length(n));
    float face=solid*(1.-smoothstep(.02,.3,fly));
    a=mix(1.,smoothstep(.03,.34,n.z),face);
    glyph=g; ink=k;
    gl_Position=vec4(p.xy*w*scale+off,(z-5.)/4.,1.);
    if(a<.05) gl_Position=vec4(2.,2.,2.,1.);
    gl_PointSize=size*w;
  }`;
  const FS = `#version 300 es
  precision highp float;
  uniform sampler2D atlas; uniform vec3 edge; uniform float H;
  flat in float glyph; flat in float ink; flat in float a; out vec4 c;
  void main(){
    float g=floor(glyph+.5); vec2 uv=(vec2(mod(g,8.),floor(g/8.))+gl_PointCoord)/vec2(8.,4.);
    float m=texture(atlas,uv).a*a; if(m<.22) discard;
    /* the ink follows the section behind this exact pixel */
    float y=H-gl_FragCoord.y;
    vec3 hi=vec3(1), lo=vec3(0,0,.996);
    if(y>edge.z) lo=vec3(1); else if(y>edge.y) {} else if(y>edge.x) hi=vec3(.039);
    c=vec4(mix(lo,hi,ink)*m,m);
  }`;
  const sh = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS))
      throw new Error(gl.getShaderInfoLog(s) ?? 'shader');
    return s;
  };
  let U: Record<string, WebGLUniformLocation | null>, program: WebGLProgram, texture: WebGLTexture;
  function init() {
    const pr = (program = gl.createProgram());
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS))
      throw new Error(gl.getProgramInfoLog(pr) ?? 'program');
    gl.useProgram(pr);
    U = Object.fromEntries(
      [
        't',
        'time',
        'spin',
        'size',
        'moonA',
        'still',
        'rot',
        'scale',
        'off',
        'sun',
        'edge',
        'H',
      ].map((k) => [k, gl.getUniformLocation(pr, k)]),
    );
    for (let i = 0; i < 6; i++) gl.enableVertexAttribArray(i);
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    bufs = [];
    atlas();
    build();
  }
  function atlas() {
    const c = document.createElement('canvas'),
      q = 64;
    c.width = q * 8;
    c.height = q * 4;
    const x = c.getContext('2d')!;
    x.fillStyle = '#fff';
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.font = `700 56px ${MONO}`;
    [...CH].forEach((g, i) => x.fillText(g, ((i % 8) + 0.5) * q, ((i >> 3) + 0.54) * q));
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
    gl.generateMipmap(gl.TEXTURE_2D);
  }
  try {
    init();
  } catch (e) {
    console.warn('3D scene off:', e);
    return null;
  }
  let lost = false,
    dead = false,
    raf = 0;
  /* the first atlas may have used fallback fonts; redraw it once ours are in */
  Promise.all([document.fonts.load(`700 56px ${MONO}`), document.fonts.load(`600 38px ${SANS}`)])
    .then(() => {
      if (!lost && !dead) {
        atlas();
        build();
      }
    })
    .catch(() => {});
  const lose = (e: Event) => {
    e.preventDefault();
    lost = true;
    onLost();
  };
  const restore = () => {
    init();
    lost = false;
    onRestored();
  };
  cv.addEventListener('webglcontextlost', lose);
  cv.addEventListener('webglcontextrestored', restore);

  /* resting pose per shape: tilt x, tilt y, scale */
  const POSE = [
    [0.18, 0, 1],
    [0.42, -0.5, 0.7],
    [0.14, -0.5, 1],
    [0.2, 0.42, 0.86],
  ];
  const steps = [...story.querySelectorAll('.step')],
    ease = (x: number) => x * x * (3 - 2 * x),
    clamp = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));
  /* the same widths as in the styles: is there room for the shape next to the words? */
  const beside = matchMedia('(min-width: 861px), (min-aspect-ratio: 3/2)');
  let T = 0,
    clock = 0,
    last = 0;
  function frame(now: number) {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000 || 0);
    last = now;
    if (lost || document.hidden) return;
    const box = cv.getBoundingClientRect(),
      W = box.width,
      H = box.height;
    if (!W || box.bottom < 0 || story.getBoundingClientRect().bottom < box.top) return;
    if (!still) clock += dt;
    const dpr = Math.min(2, devicePixelRatio || 1),
      w = Math.round(W * dpr),
      h = Math.round(H * dpr);
    if (cv.width !== w || cv.height !== h) {
      cv.width = w;
      cv.height = h;
      gl.viewport(0, 0, w, h);
    }
    const tops = steps.map((s) => s.getBoundingClientRect().top - box.top);
    let goal = 0;
    for (let i = 1; i < steps.length; i++) goal += ease(clamp((1 - tops[i] / H - 0.3) / 0.6, 0, 1));
    if (still) goal = Math.round(goal);
    T += (goal - T) * (still ? 1 : 1 - Math.exp(-dt * 9));
    if (Math.abs(goal - T) < 0.0005) T = goal;
    const k = Math.min(2, Math.floor(T)),
      t = T - k,
      m = ease(clamp(t, 0, 1));
    const pose = POSE[k].map((v, i) => v + (POSE[k + 1][i] - v) * m),
      wide = beside.matches;
    const R =
      (wide
        ? Math.min(H * 0.42, W * 0.235)
        : Math.min(H * (0.22 + 0.06 * Math.min(1, T)), W * (0.36 + 0.03 * Math.min(1, T)))) *
      pose[2] *
      view.grow();
    const sway = still ? 0 : Math.sin(clock * 0.5) * 0.22 * Math.min(1, T);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    for (const [b, o] of [
      [k, 0],
      [k + 1, 3],
    ]) {
      gl.bindBuffer(gl.ARRAY_BUFFER, bufs[b]);
      for (let i = 0; i < 3; i++) gl.vertexAttribPointer(o + i, 3, gl.FLOAT, false, 36, i * 12);
    }
    const ph = 0.95 + 0.25 * Math.sin(clock * 0.15),
      sx = Math.sin(ph) + view.tiltY() * 0.9,
      sy = 0.25 - view.tiltX() * 0.9,
      sz = Math.cos(ph) + 0.12,
      sl = Math.hypot(sx, sy, sz);
    gl.uniform1f(U.t, t);
    gl.uniform1f(U.time, clock);
    gl.uniform1f(U.spin, clock * 0.12);
    gl.uniform1f(U.moonA, k === 0 ? 1 : 0);
    gl.uniform1f(U.still, still ? 1 : 0);
    gl.uniform1f(U.size, DY * R * 1.32 * dpr);
    gl.uniform2f(U.rot, pose[0] + view.tiltX(), pose[1] + sway + view.tiltY() + view.yaw());
    gl.uniform2f(U.scale, (2 * R) / W, (2 * R) / H);
    gl.uniform2f(U.off, wide ? 0.47 : 0, wide ? 0 : 0.55 - 0.27 * Math.min(1, T));
    gl.uniform3f(U.sun, sx / sl, sy / sl, sz / sl);
    gl.uniform3f(U.edge, tops[1] * dpr, tops[2] * dpr, tops[3] * dpr);
    gl.uniform1f(U.H, h);
    gl.drawArrays(gl.POINTS, 0, N);
  }
  raf = requestAnimationFrame(frame);
  return () => {
    dead = true;
    cancelAnimationFrame(raf);
    cv.removeEventListener('webglcontextlost', lose);
    cv.removeEventListener('webglcontextrestored', restore);
    bufs.forEach((b) => gl.deleteBuffer(b));
    gl.deleteTexture(texture);
    gl.deleteProgram(program);
  };
}
