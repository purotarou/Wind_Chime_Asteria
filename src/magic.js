import * as T from 'three'
const C = (h) => new T.Color(h)
const QV =
  'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}'
// ground rings: up to 3 staggered dashed rings, soft core, faint fill
const RF = `varying vec2 vU;uniform float uT,uN;uniform vec3 uA,uB;
void main(){
  vec2 p=vU*2.-1.;float d=length(p),a=atan(p.y,p.x),g=0.;
  for(int i=0;i<3;i++){
    if(float(i)>=uN)break;
    float fi=float(i),q=clamp((uT-fi*.1)/.75,0.,1.),r=1.-pow(1.-q,3.),w=.02+.05*q;
    float dash=.6+.4*sin(a*(18.+6.*fi)+uT*4.*(1.-2.*mod(fi,2.)));
    g+=exp(-pow(abs(d-r)/w,2.))*(1.-q)*dash;
  }
  g+=exp(-d*d*6.)*(1.-smoothstep(0.,.35,uT))*.8+.12*(1.-d)*(1.-uT);
  g*=1.-smoothstep(.85,1.,d);
  vec3 c=mix(mix(uB,uA,d),vec3(1.),clamp(g-.5,0.,1.));
  gl_FragColor=vec4(c*1.2,clamp(g,0.,1.));
}`
// wind crescent: white-hot outer edge, aqua body fading to transparent, swept head with comet tail
const CF = `varying vec2 vU;uniform float uT,uDir;
void main(){
  float u=uDir>0.?vU.x:1.-vU.x,age=uT*1.5-u;
  float s=smoothstep(0.,.08,age)*exp(-max(age,0.)*2.2)*(1.-uT*uT);
  float e=exp(-pow((1.-vU.y)/.06,2.)),body=pow(vU.y,1.6);
  vec3 aqua=mix(vec3(0.,.5,.95),vec3(.45,1.,.95),vU.y);
  gl_FragColor=vec4(mix(aqua,vec3(1.7),e),clamp((body*.7+e)*s,0.,1.));
}`
// point sprites: drag, gravity, flutter, twinkle, four-point star + glow
const PV = `attribute vec3 aV;attribute vec2 aS;uniform float uT,uG,uF,uD,uP;uniform vec3 uA,uB;varying vec3 vC;varying float vF;
void main(){
  float t=uT*uD;
  vec3 p=position+aV*(1.-exp(-3.*t))/3.;
  p.y-=uG*t*t*.5;
  p+=uF*.3*vec3(sin(t*5.+aS.x*40.),cos(t*3.+aS.x*20.)*.5,cos(t*4.5+aS.x*30.));
  vec4 mv=modelViewMatrix*vec4(p,1.);
  vF=smoothstep(0.,.06,uT)*pow(1.-uT,1.5)*(.65+.35*sin(t*16.+aS.x*60.));
  vC=mix(uA,uB,fract(aS.x*7.));
  gl_PointSize=clamp(aS.y*uP/max(.2,-mv.z)*(.6+.4*(1.-uT)),1.,112.);
  gl_Position=projectionMatrix*mv;
}`
const PF = `varying vec3 vC;varying float vF;
void main(){
  vec2 c=gl_PointCoord*2.-1.;
  float s=max(exp(-abs(c.x*c.y)*40.)*(1.-length(c)*.9),0.)+exp(-dot(c,c)*12.);
  gl_FragColor=vec4(mix(vC,vec3(1.),.5*exp(-dot(c,c)*10.)),clamp(s*vF,0.,1.));
}`
const mk = (vs, fs, U, u) => {
  const o = { uT: U }
  for (const k in u) o[k] = { value: u[k] }
  return new T.ShaderMaterial({
    uniforms: o,
    vertexShader: vs,
    fragmentShader: fs,
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    side: T.DoubleSide,
  })
}
const quad = (U, size, u) => {
  const m = new T.Mesh(new T.PlaneGeometry(size, size).rotateX(-Math.PI / 2), mk(QV, RF, U, u))
  m.position.y = -0.02
  return m
}
function pts(n, U, o, f) {
  const P = new Float32Array(n * 3),
    V = new Float32Array(n * 3),
    S = new Float32Array(n * 2),
    g = new T.BufferGeometry()
  for (let i = 0; i < n; i++) {
    const r = f(i)
    P.set(r[0], i * 3)
    V.set(r[1], i * 3)
    S[i * 2] = Math.random()
    S[i * 2 + 1] = r[2]
  }
  g.setAttribute('position', new T.BufferAttribute(P, 3))
  g.setAttribute('aV', new T.BufferAttribute(V, 3))
  g.setAttribute('aS', new T.BufferAttribute(S, 2))
  const p = new T.Points(g, mk(PV, PF, U, { uG: 0, uF: 0, uD: 1, uP: 700, ...o }))
  p.frustumCulled = false
  return p
}
// tapered crescent strip: v=0 inner (pointed ends), v=1 outer edge
function crescent(span, R, W, N) {
  const P = [],
    UV = [],
    I = []
  for (let i = 0; i <= N; i++) {
    const u = i / N,
      a = (u - 0.5) * 2 * span,
      s = Math.sin(Math.PI * u),
      w = W * Math.pow(s, 0.7)
    for (let v = 0; v < 2; v++) {
      const r = R - w * (1 - v)
      P.push(Math.sin(a) * r, 0.25 * s, Math.cos(a) * r)
      UV.push(u, v)
    }
    if (i < N) {
      const k = i * 2
      I.push(k, k + 1, k + 2, k + 1, k + 3, k + 2)
    }
  }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(P, 3))
  g.setAttribute('uv', new T.Float32BufferAttribute(UV, 2))
  g.setIndex(I)
  return g
}
export function magic(scene) {
  const fx = [],
    rnd = Math.random
  // Reuse the same GPU buffers and material programs on consecutive casts.
  // One slot per simultaneous effect, keyed by the geometry and lifetime.
  function spawn(key, d, pos, y, fn) {
    let item = fx.find((e) => e.key === key && !e.o.visible)
    if (!item) {
      const u = { value: 0 },
        o = fn(u)
      item = { key, u, o, d, t: 0 }
      scene.add(o)
      fx.push(item)
    }
    item.o.position.copy(pos).y += y
    item.o.visible = true
    item.u.value = item.t = 0
    return item.o
  }
  return {
    cut(pos, yaw, index) {
      const k = ((index % 3) + 3) % 3,
        roll = [-0.4, 0.45, 0.95][k],
        dir = k === 1 ? -1 : 1
      const slash = spawn(k, 0.4, pos, [1, 1.1, 0.9][k], (U) => {
        const g = new T.Group(),
          c = new T.Group(),
          mesh = new T.Mesh(crescent(1.1, 3.6, 1.3, 40), mk(QV, CF, U, { uDir: dir }))
        const sh = pts(16, U, { uA: C(0xffffff), uB: C(0x9ff4ff), uD: 0.4 }, () => {
          const a = (rnd() - 0.5) * 2.0,
            r = 3.1 + rnd() * 0.5,
            s = 1.5 + rnd() * 2.5
          return [
            [Math.sin(a) * r, (rnd() - 0.5) * 0.3, Math.cos(a) * r],
            [Math.sin(a) * s, (rnd() - 0.3) * 1.5, Math.cos(a) * s],
            0.06 + rnd() * 0.06,
          ]
        })
        c.rotation.z = roll
        c.add(mesh, sh)
        if (k === 2) {
          const cross = new T.Mesh(crescent(1.24, 3.3, 0.86, 42), mk(QV, CF, U, { uDir: -dir }))
          cross.rotation.z = -roll
          g.add(cross)
        }
        g.add(c)
        return g
      })
      slash.rotation.y = yaw
    },
    shatter(pos) {
      spawn('shatter', 0.72, pos, 1.23, (U) => {
        const g = new T.Group()
        g.add(
          pts(32, U, { uA: C(0xffcb4c), uB: C(0x9cfaff), uD: 0.72, uG: 4.2 }, () => {
            const a = rnd() * 6.28,
              b = rnd() * 2.75
            return [
              [0, 0, 0],
              [Math.sin(a) * 6 * Math.sin(b), Math.cos(b) * 6 + 2, Math.cos(a) * 6 * Math.sin(b)],
              0.15 + rnd() * 0.26,
            ]
          })
        )
        for (const sign of [-1, 1]) {
          const arc = quad(U, 4.4, { uN: 1, uA: C(0xffe8a7), uB: C(0xb4f7ff) })
          arc.rotation.z = sign * 0.66
          g.add(arc)
        }
        return g
      })
    },
    nova(pos) {
      spawn('nova', 1.6, pos, 0.05, (U) => {
        const g = new T.Group()
        const orbit = new T.Mesh(crescent(Math.PI, 4.85, 1.3, 72), mk(QV, CF, U, { uDir: 1 }))
        orbit.position.y = 1.31
        orbit.rotation.z = 0.21
        const orbit2 = new T.Mesh(orbit.geometry, mk(QV, CF, U, { uDir: -1 }))
        orbit2.position.y = 1.33
        orbit2.rotation.z = -0.21
        g.add(orbit, orbit2)
        g.add(quad(U, 14, { uN: 3, uA: C(0x8fe8ff), uB: C(0xc79bff) }))
        g.add(
          pts(46, U, { uA: C(0xc8f8ff), uB: C(0xffd8f4), uG: -0.4, uF: 1, uD: 1.6 }, () => {
            const a = rnd() * 6.283,
              s = Math.pow(rnd(), 0.6) * 18
            return [
              [0, 0.1, 0],
              [Math.cos(a) * s, 0.6 + rnd() * 1.6, Math.sin(a) * s],
              0.22 + rnd() * 0.2,
            ]
          })
        )
        return g
      })
    },
    strike(pos, r) {
      spawn('strike' + r, 0.55, pos, 0.05, (U) => {
        const g = new T.Group()
        g.add(quad(U, r * 2, { uN: 2, uA: C(0xff2638), uB: C(0x8a0a2a) }))
        g.add(
          pts(24, U, { uA: C(0xff6a4a), uB: C(0xff1e48), uG: 6, uD: 0.55 }, () => {
            const a = rnd() * 6.283,
              e = rnd() * 1.2,
              s = r * (2 + rnd() * 4)
            return [
              [0, 0.3, 0],
              [Math.cos(a) * Math.cos(e) * s, Math.sin(e) * s * 1.2, Math.sin(a) * Math.cos(e) * s],
              0.1 + rnd() * 0.08,
            ]
          })
        )
        g.add(
          pts(1, U, { uA: C(0xffffff), uB: C(0xff5060), uD: 0.55 }, () => [
            [0, 0.5, 0],
            [0, 0, 0],
            r * 1.6,
          ])
        )
        return g
      })
    },
    tick(dt) {
      for (let i = fx.length; i--; ) {
        const e = fx[i]
        if (!e.o.visible) continue
        e.t += dt
        e.u.value = Math.min(e.t / e.d, 1)
        if (e.t >= e.d) e.o.visible = false
      }
    },
  }
}
