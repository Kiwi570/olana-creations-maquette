/* Toque d'équitation dessinée en temps réel (effet « toque-tournante » du plan) :
   un dôme à six quartiers, sa visière et son bouton, vus de trois quarts, éclairés comme du lycra satiné.
   WebGL quand il existe (un seul quad, tout est calculé par pixel) ; sinon le même calcul en JavaScript sur un
   canvas 2D, rendu une fois par changement (pas de rotation continue). Les motifs viennent du catalogue réel :
   uni, 4 quartiers, 6 quartiers, rayures, saturne, flex star (étoiles). */

const MOTIFS = { uni: 0, '4-quartiers': 1, '6-quartiers': 2, rayures: 3, saturne: 4, 'flex-star': 5 };
const hex = (h) => { const n = parseInt(h.replace('#', ''), 16); return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };

/* Étoiles posées sur le dôme : longitude (rad, 0 = devant), hauteur (0 = bord, 1 = sommet), taille, rotation. */
const ETOILES = [[0, .38, .2, .3], [-.75, .55, .15, 1.1], [.8, .5, .16, 2], [-.3, .78, .12, .7], [.4, .82, .11, 2.6], [1.5, .28, .17, .2], [-1.45, .3, .16, 1.7],
  [2.3, .6, .15, .9], [-2.2, .62, .15, 2.2], [3.1, .35, .18, .4], [1.1, .15, .1, 1.3], [-1.05, .12, .1, .5], [2.7, .1, .11, 1.9], [-2.75, .12, .1, 1.2]];

const GLSL = `precision highp float;
uniform vec2 uRes; uniform float uYaw, uPitch, uMotif, uVis, uPx;
uniform vec3 uC1, uC2, uCs, uFond;
uniform vec4 uEt[14];
const float K = 1.3;
const float PI = 3.14159265;
mat3 rotY(float a){ float c=cos(a), s=sin(a); return mat3(c,0.,-s, 0.,1.,0., s,0.,c); }
mat3 rotX(float a){ float c=cos(a), s=sin(a); return mat3(1.,0.,0., 0.,c,s, 0.,-s,c); }
float etoile(vec2 p, float r, float a){
  float an = atan(p.y, p.x) + a; float l = length(p);
  float k = 0.5 + 0.5*cos(5.0*an);
  float rr = mix(r*0.45, r, pow(k, 1.6));
  return rr - l;
}
vec3 motif(vec3 q, float lat){
  float phi = atan(q.x, q.z);
  float m = uMotif; vec3 c = uC1;
  if (m > 0.5 && m < 1.5) { float s = floor((phi + PI + PI/4.0) / (PI/2.0)); c = mod(s, 2.0) < 0.5 ? uC1 : uC2; }
  else if (m > 1.5 && m < 2.5) { float s = floor((phi + PI + PI/6.0) / (PI/3.0)); c = mod(s, 2.0) < 0.5 ? uC1 : uC2; }
  else if (m > 2.5 && m < 3.5) { float s = floor((phi + PI + PI/10.0) / (PI/5.0)); c = mod(s, 2.0) < 0.5 ? uC1 : uC2; }
  else if (m > 3.5 && m < 4.5) { float s = floor(lat * 5.0); c = mod(s, 2.0) < 0.5 ? uC1 : uC2; }
  else if (m > 4.5) {
    for (int i = 0; i < 14; i++) {
      vec4 e = uEt[i];
      float dp = phi - e.x; dp = mod(dp + PI, 2.0*PI) - PI;
      vec2 p = vec2(dp * cos(lat*PI*0.5) , (lat - e.y) * 1.35);
      float d = etoile(p, e.z, e.w);
      if (d > 0.0) { c = mix(c, uCs, smoothstep(0.0, uPx*1.6, d)); }
    }
  }
  return c;
}
void main(){
  vec2 uv = (gl_FragCoord.xy - 0.5*uRes) / (0.5*uRes.y);
  mat3 R = rotX(uPitch) * rotY(uYaw);
  mat3 Ri = rotY(-uYaw) * rotX(-uPitch);
  vec3 ro = Ri * vec3(uv*1.5 + vec2(0.0, 0.5), 4.0); vec3 rd = Ri * vec3(0.,0.,-1.);
  vec3 o = vec3(ro.x, ro.y/K, ro.z), d = vec3(rd.x, rd.y/K, rd.z);
  float a = dot(d,d), b = dot(o,d), cc = dot(o,o) - 1.0, disc = b*b - a*cc;
  float tD = 1e9; vec3 pD;
  if (disc > 0.0) { float t = (-b - sqrt(disc))/a; vec3 p = ro + rd*t; if (p.y >= 0.0) { tD = t; pD = p; } }
  /* Visière : plan légèrement sous le bord, devant (|phi| < 64°). */
  float tV = 1e9; vec3 pV;
  if (uVis > 0.5) {
    float yv = -0.012; float t = (yv - ro.y) / rd.y; vec3 p = ro + rd*t;
    float rho = length(p.xz); float ph = atan(p.x, p.z);
    float L = (uVis > 1.5 ? 0.24 : 0.38) * max(0.0, cos(ph*1.45));
    if (t > 0.0 && rho > 0.86 && rho < 1.0 + L && abs(ph) < 1.05) { tV = t; pV = p; }
  }
  /* Bouton du sommet. */
  vec3 top = vec3(0., K - 0.02, 0.); float tB = 1e9;
  { vec3 oc = ro - top; float bb = dot(oc, rd); float c2 = dot(oc,oc) - 0.0064; float h = bb*bb - c2; if (h > 0.0) tB = -bb - sqrt(h); }
  vec3 L = normalize(vec3(-0.45, 0.75, 0.6));
  vec3 col; float alpha = 1.0; vec3 n;
  if (tD < tV && tD < tB) {
    vec3 p = pD; float lat = clamp(p.y / K, 0.0, 1.0);
    col = motif(p, lat);
    n = normalize(vec3(p.x, p.y/(K*K), p.z));
    /* Coutures des six quartiers. */
    float phi = atan(p.x, p.z);
    float sd = abs(mod(phi + PI/6.0, PI/3.0) - PI/6.0) * cos(lat*PI*0.5);
    col *= 1.0 - 0.28 * (1.0 - smoothstep(0.0, uPx*2.2, sd)) * (1.0 - lat*0.6);
    alpha = smoothstep(0.0, uPx*3.0, disc);
  } else if (tV < tB) {
    col = uC1 * 0.92; n = normalize(vec3(0.0, 1.0, 0.25));
    vec3 p = pV; float rho = length(p.xz); float ph = atan(p.x, p.z);
    float Lv = (uVis > 1.5 ? 0.24 : 0.38) * max(0.0, cos(ph*1.45));
    col *= 0.86 + 0.14 * smoothstep(1.0 + Lv - 0.04, 1.0 + Lv, rho);
  } else if (tB < 1e8) {
    col = uC1 * 0.85; n = normalize((ro + rd*tB) - top);
  } else { gl_FragColor = vec4(0.0); return; }
  vec3 nv = R * n;
  vec3 Lv = normalize(vec3(-0.5, 0.7, 0.75));
  float dif = max(dot(nv, Lv), 0.0);
  vec3 h = normalize(Lv + vec3(0.,0.,1.));
  float spec = pow(max(dot(nv, h), 0.0), 28.0);
  float fres = pow(1.0 - max(nv.z, 0.0), 2.0);
  vec3 lin = pow(col, vec3(2.2));
  vec3 res = lin * (0.28 + 0.85*dif) + vec3(0.22)*spec - lin*0.25*fres;
  res = pow(max(res, 0.0), vec3(1.0/2.2));
  gl_FragColor = vec4(res * alpha, alpha);
}`;

export function creerToque(canvas, etatInitial = {}) {
  const etat = { motif: 'top-star', c1: '#FE0000', c2: '#FFFF01', cs: '#FFFFFF', visiere: 1, yaw: -0.5, pitch: 0.34, ...etatInitial };
  let gl = null, prog = null, loc = {}, rendre = null;
  const dpr = Math.min(window.devicePixelRatio || 1, 1);
  const sansWebgl = /[?&]sanswebgl\b/.test(location.search);
  try { if (!sansWebgl) gl = canvas.getContext('webgl', { premultipliedAlpha: true, antialias: false, alpha: true }); } catch { gl = null; }

  function taille() {
    const r = canvas.getBoundingClientRect();
    const w = Math.max(80, Math.round(r.width * (gl ? dpr : 0.9))), h = Math.max(80, Math.round(r.height * (gl ? dpr : 0.9)));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
  }

  if (gl) {
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
    try {
      prog = gl.createProgram();
      gl.attachShader(prog, sh(gl.VERTEX_SHADER, 'attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }'));
      gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, GLSL));
      gl.linkProgram(prog); gl.useProgram(prog);
      const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const ap = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(ap); gl.vertexAttribPointer(ap, 2, gl.FLOAT, false, 0, 0);
      for (const u of ['uRes', 'uYaw', 'uPitch', 'uMotif', 'uVis', 'uPx', 'uC1', 'uC2', 'uCs', 'uEt']) loc[u] = gl.getUniformLocation(prog, u);
      gl.uniform4fv(loc.uEt, new Float32Array(ETOILES.flat()));
      rendre = () => {
        taille();
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.uniform2f(loc.uRes, canvas.width, canvas.height);
        gl.uniform1f(loc.uYaw, etat.yaw); gl.uniform1f(loc.uPitch, etat.pitch);
        gl.uniform1f(loc.uMotif, MOTIFS[etat.motif] ?? 0); gl.uniform1f(loc.uVis, etat.visiere);
        gl.uniform1f(loc.uPx, 2.6 / canvas.height);
        gl.uniform3fv(loc.uC1, hex(etat.c1)); gl.uniform3fv(loc.uC2, hex(etat.c2)); gl.uniform3fv(loc.uCs, hex(etat.cs));
        gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      };
    } catch (e) { gl = null; }
  }
  if (!gl) rendre = rendre2d(canvas, etat, taille);

  let attente = 0;
  const demander = () => { if (!attente) attente = requestAnimationFrame(() => { attente = 0; rendre(); }); };
  const ro = new ResizeObserver(demander); ro.observe(canvas);
  rendre();
  return {
    etat, webgl: !!gl,
    regler(o) { Object.assign(etat, o); demander(); },
    tourner(yaw) { etat.yaw = yaw; if (gl) rendre(); else demander(); },
    rendre,
  };
}

/* Repli sans WebGL : même dessin, calculé pixel par pixel en JavaScript (une fois par changement). */
function rendre2d(canvas, etat, taille) {
  const ctx = canvas.getContext('2d');
  const K = 1.3, PI = Math.PI;
  return () => {
    taille();
    const W = canvas.width, H = canvas.height, img = ctx.createImageData(W, H), px = img.data;
    const c1 = hex(etat.c1), c2 = hex(etat.c2), cs = hex(etat.cs), m = MOTIFS[etat.motif] ?? 0;
    const cy = Math.cos(etat.yaw), sy = Math.sin(etat.yaw), cp = Math.cos(etat.pitch), sp = Math.sin(etat.pitch);
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
      const ux = (i - W / 2) / (H / 2) * 1.5, uy = ((H - j) - H / 2) / (H / 2) * 1.5 + 0.5;
      /* Rayon en espace objet : inverse de rotX(pitch)·rotY(yaw). */
      let ox = ux, oy = uy * cp + 4 * sp, oz = -uy * sp + 4 * cp, dx = 0, dy = -sp, dz = -cp;
      [ox, oz] = [ox * cy - oz * sy, ox * sy + oz * cy]; [dx, dz] = [dx * cy - dz * sy, dx * sy + dz * cy];
      const a = dx * dx + (dy / K) ** 2 + dz * dz, b = ox * dx + (oy / K) * (dy / K) + oz * dz, c = ox * ox + (oy / K) ** 2 + oz * oz - 1, disc = b * b - a * c;
      let col = null, nx = 0, ny = 1, nz = 0;
      if (disc > 0) {
        const t = (-b - Math.sqrt(disc)) / a, x = ox + dx * t, y = oy + dy * t, z = oz + dz * t;
        if (y >= 0) {
          const lat = Math.min(1, y / K), phi = Math.atan2(x, z);
          const par = (n, off) => Math.floor((phi + PI + off) / (2 * PI / n)) % 2 === 0;
          col = m === 1 ? (par(4, PI / 4) ? c1 : c2) : m === 2 ? (par(6, PI / 6) ? c1 : c2) : m === 3 ? (par(10, PI / 10) ? c1 : c2) : m === 4 ? (Math.floor(lat * 5) % 2 === 0 ? c1 : c2) : c1;
          if (m === 5) for (const e of ETOILES) {
            let dp = phi - e[0]; dp = ((dp + PI) % (2 * PI) + 2 * PI) % (2 * PI) - PI;
            const qx = dp * Math.cos(lat * PI / 2), qy = (lat - e[1]) * 1.35, an = Math.atan2(qy, qx) + e[3], k = .5 + .5 * Math.cos(5 * an);
            if (Math.hypot(qx, qy) < e[2] * .45 + (e[2] * .55) * k ** 1.6) col = cs;
          }
          const sd = Math.abs(((phi + PI / 6) % (PI / 3) + PI / 3) % (PI / 3) - PI / 6) * Math.cos(lat * PI / 2);
          if (sd < 0.012) col = col.map((v) => v * 0.75);
          nx = x; ny = y / (K * K); nz = z;
        }
      }
      if (!col && etat.visiere) {
        const t = (-0.012 - oy) / dy, x = ox + dx * t, z = oz + dz * t, rho = Math.hypot(x, z), ph = Math.atan2(x, z);
        const Lv = (etat.visiere > 1.5 ? .24 : .38) * Math.max(0, Math.cos(ph * 1.45));
        if (t > 0 && rho > .86 && rho < 1 + Lv && Math.abs(ph) < 1.05) { col = c1.map((v) => v * .85); nx = 0; ny = 1; nz = .25; }
      }
      if (!col) continue;
      /* Normale vers l'espace de vue, éclairage simple. */
      const l = Math.hypot(nx, ny, nz); nx /= l; ny /= l; nz /= l;
      let vx = nx * cy + nz * sy, vz = -nx * sy + nz * cy, vy = ny;
      [vy, vz] = [vy * cp - vz * sp, vy * sp + vz * cp];
      const dif = Math.max(0, vx * -.5 + vy * .7 + vz * .75) / 1.13, spec = Math.max(0, vx * -.27 + vy * .38 + vz * .88) ** 28;
      const o = (j * W + i) * 4;
      for (let k = 0; k < 3; k++) px[o + k] = Math.min(255, 255 * Math.pow(Math.pow(col[k], 2.2) * (.28 + .85 * dif) + .22 * spec, 1 / 2.2));
      px[o + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
  };
}
