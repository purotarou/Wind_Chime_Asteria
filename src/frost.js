import { T, R, pi, tau, sin, cos } from './art.js'

const DUR = 1.25,
  U = { uT: { value: 0 }, uA: { value: 1 } },
  mk = (vertexShader, fragmentShader, o = {}) =>
    new T.ShaderMaterial({
      uniforms: U,
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
      ...o,
    }),
  ADD = { blending: T.AdditiveBlending },
  cl = (x) => Math.min(1, Math.max(0, x)),
  ss = (a, b, x) => ((x = cl((x - a) / (b - a))), x * x * (3 - 2 * x)),
  eo = (x) => 1 - (1 - x) ** 3,
  ob = (x) => 1 + 2.7 * (x - 1) ** 3 + 1.7 * (x - 1) ** 2

// ground sigil: warm core flash, shockwave, six-fold snowflake, gold rings + hexagon
const QV =
  'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}'
const QF = `varying vec2 vU;uniform float uT,uA;
void main(){
  vec2 P=vU*2.-1.;float r=length(P)/.913,a=atan(P.y,P.x),S=1.0472,u=uT;
  float af=abs(mod(a,S)-S*.5),w=.012,g=0.;
  vec2 q=r*vec2(cos(af),sin(af)),dir=vec2(.54,.84);
  g+=exp(-pow(q.y/w,2.))*step(q.x,.8);
  for(int i=0;i<3;i++){float x0=.3+.16*float(i);vec2 rel=q-vec2(x0,0.);
    g+=exp(-pow(length(rel-dir*clamp(dot(rel,dir),0.,.22-.05*float(i)))/w,2.));}
  float gR=exp(-pow(abs(r-1.)/.01,2.))+.6*exp(-pow(abs(r-.86)/.008,2.))*(.5+.5*sin(a*36.))+exp(-pow(abs(q.x-.2)/.008,2.))*.8;
  float m=1.-smoothstep(u*3.-.1,u*3.+.1,r),fd=1.-smoothstep(.55,1.,u);
  float f=exp(-r*r*7.)*(1.-smoothstep(0.,.22,u))*1.6,sw=exp(-pow(abs(r-u*2.4)/.07,2.))*(1.-smoothstep(0.,.5,u));
  float al=clamp(((g+gR)*m+.07*(1.-r)*m)*fd+f+sw*.6,0.,1.)*(1.-smoothstep(1.,1.1,r));
  vec3 c=mix(vec3(.45,.9,1.),vec3(1.),.5*clamp(g,0.,1.));
  c=mix(c,vec3(1.,.82,.4),clamp(gR,0.,1.));c=mix(c,vec3(1.,.8,.5),clamp(f,0.,1.));
  gl_FragColor=vec4(c*1.2,al*uA);
}`
// crystals: flat-shaded facets from screen derivatives, sapphire to cyan, fresnel rim, gold root
const CV =
  'varying vec3 vP;varying float vH;void main(){vec4 m=modelViewMatrix*instanceMatrix*vec4(position,1.);vP=m.xyz;vH=position.y;gl_Position=projectionMatrix*m;}'
const CF = `varying vec3 vP;varying float vH;uniform float uA;
void main(){
  vec3 n=normalize(cross(dFdx(vP),dFdy(vP)));
  float f=1.-abs(dot(n,normalize(-vP))),l=dot(n,normalize(vec3(.4,.7,.6)))*.5+.5;
  vec3 c=mix(vec3(.04,.3,.85),vec3(.45,.95,1.),vH*.8+l*.4);
  c+=vec3(.8,.95,1.)*pow(f,3.)+vec3(1.,.8,.4)*(1.-smoothstep(0.,.12,vH))*.6+pow(l,8.)*.4;
  gl_FragColor=vec4(c,(.3+.5*f)*uA);
}`
// petals: rim-lit translucent ellipses, white or gold at the root, frosty cyan tips
const PV =
  'varying vec2 vU;varying vec3 vC;varying float vH;void main(){vU=uv;vC=instanceColor;vH=position.y*.5;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}'
const PF = `varying vec2 vU;varying vec3 vC;varying float vH;uniform float uA;
void main(){float e=length(vU-.5)*2.;
  gl_FragColor=vec4(mix(vC,vec3(.5,.92,1.),smoothstep(.1,1.,vH))*1.3,(.18+.6*pow(e,3.))*(1.-vH*.4)*uA);}`
// sparkles: rising four-point stars, white and gold
const SV = `attribute vec3 aV;attribute vec2 aS;uniform float uT;varying vec3 vC;varying float vF;
void main(){
  float t=uT*1.25;vec3 p=position+aV*(1.-exp(-2.5*t))/2.5;p.x+=sin(t*6.+aS.x*40.)*.1;
  vec4 m=modelViewMatrix*vec4(p,1.);
  vF=smoothstep(0.,.08,uT)*(1.-smoothstep(.5,1.,uT))*(.6+.4*sin(t*18.+aS.x*60.));
  vC=mix(vec3(1.),vec3(1.,.82,.4),step(.5,fract(aS.x*7.)));
  gl_PointSize=clamp(aS.y*800./max(.2,-m.z),1.,96.);gl_Position=projectionMatrix*m;
}`
const SF = `varying vec3 vC;varying float vF;
void main(){vec2 c=gl_PointCoord*2.-1.;
  float s=max(exp(-abs(c.x*c.y)*40.)*(1.-length(c)*.9),0.)+exp(-dot(c,c)*12.);
  gl_FragColor=vec4(vC,clamp(s*vF,0.,1.));}`

export function frost(scene) {
  const g = new T.Group(),
    d = new T.Object3D(),
    cr = [{ a: 0, r: 0, h: 3.8, w: 0.6, tl: 0, d: 0 }],
    pt = []
  ;[
    [7, 1.2, 2.6, 0.42],
    [10, 2.4, 1.7, 0.34],
    [12, 3.6, 1, 0.26],
  ].forEach(([n, r, h, w], k) => {
    for (let i = 0; i < n; i++)
      cr.push({
        a: (i / n + k * 0.07) * tau + R(-0.1, 0.1),
        r: r + R(-0.2, 0.2),
        h: h * R(0.8, 1.2),
        w: w * R(0.85, 1.15),
        tl: 0.12 + 0.1 * k + R(0, 0.1),
        d: 0.04 + k * 0.05 + R(0, 0.04),
      })
  })
  for (let i = 0; i < 8; i++) pt.push({ a: (i / 8) * tau, r: 0.5, l: 2.2, p: 0.3 })
  for (let i = 0; i < 12; i++) pt.push({ a: ((i + 0.5) / 12) * tau, r: 1.3, l: 3, p: 0.7 })
  const sig = new T.Mesh(new T.PlaneGeometry(9.2, 9.2).rotateX(-pi / 2), mk(QV, QF, ADD)),
    cm = new T.InstancedMesh(
      new T.LatheGeometry(
        [new T.Vector2(0, 0), new T.Vector2(1, 0), new T.Vector2(1, 0.7), new T.Vector2(0, 1)],
        6
      ),
      mk(CV, CF),
      cr.length
    ),
    pm = new T.InstancedMesh(
      new T.CircleGeometry(1, 10).scale(0.3, 1, 1).translate(0, 1, 0),
      mk(PV, PF, ADD),
      pt.length
    ),
    N = 64,
    P = new Float32Array(N * 3),
    V = new Float32Array(N * 3),
    S = new Float32Array(N * 2),
    sg = new T.BufferGeometry()
  sig.position.y = 0.04
  pt.forEach((_, i) => pm.setColorAt(i, new T.Color(i % 4 ? 0xffffff : 0xffd27a)))
  for (let i = 0; i < N; i++) {
    const a = R(0, tau),
      r = Math.sqrt(R(0, 1)) * 4
    P.set([sin(a) * r, 0.1, cos(a) * r], i * 3)
    V.set([sin(a) * R(0, 0.8), R(1.5, 4), cos(a) * R(0, 0.8)], i * 3)
    S.set([R(0, 1), R(0.08, 0.2)], i * 2)
  }
  sg.setAttribute('position', new T.BufferAttribute(P, 3))
  sg.setAttribute('aV', new T.BufferAttribute(V, 3))
  sg.setAttribute('aS', new T.BufferAttribute(S, 2))
  const sp = new T.Points(sg, mk(SV, SF, ADD))
  ;[sig, cm, pm, sp].forEach((o, i) => ((o.renderOrder = i), (o.frustumCulled = false), g.add(o)))
  g.visible = false
  scene.add(g)
  let t = DUR
  return {
    cast(p) {
      g.position.copy(p)
      t = 0
      g.visible = true
    },
    tick(dt) {
      if (!g.visible) return
      t += dt
      const u = Math.min(t / DUR, 1),
        k = 1 - ss(0.68, 1, u)
      U.uT.value = u
      U.uA.value = 1 - ss(0.72, 1, u)
      cr.forEach((c, i) => {
        const e = ob(cl((u - 0.05 - c.d) / 0.26)),
          w = c.w * e * (0.5 + 0.5 * k)
        d.position.set(sin(c.a) * c.r, 0, cos(c.a) * c.r)
        d.rotation.set(c.tl * e, c.a, 0, 'YXZ')
        d.scale.set(w, c.h * e * k, w)
        d.updateMatrix()
        cm.setMatrixAt(i, d.matrix)
      })
      pt.forEach((c, i) => {
        const s = (c.l / 2) * eo(cl((u - 0.02) / 0.3))
        d.position.set(sin(c.a) * c.r, 0.05, cos(c.a) * c.r)
        d.rotation.set(0.15 + (c.p - 0.15) * eo(cl(u / 0.45)) + 0.5 * ss(0.55, 1, u), c.a, 0, 'YXZ')
        d.scale.setScalar(s)
        d.updateMatrix()
        pm.setMatrixAt(i, d.matrix)
      })
      cm.instanceMatrix.needsUpdate = pm.instanceMatrix.needsUpdate = true
      if (t >= DUR) g.visible = false
    },
  }
}
