import { T, C, tau, sin, cos, group, glow, halo, R } from './art.js'
import { height } from './land.js'
export const dusk = { value: 0 }
export const amber = { value: 0 }
export const nightSky = `
 float starHash(vec2 q){
 vec3 p=fract(vec3(q.xyx)*vec3(.1031,.103,.0973));
 p+=dot(p,p.yzx+33.33);
 return fract((p.x+p.y)*p.z);
 }
 float stars(vec2 p,float k){
 vec2 grid=p*k;
 vec2 id=floor(grid),v=fract(grid)-.5;
 float n=starHash(id);
 v+=vec2(fract(n*35.),fract(n*712.))*.56-.28;
 float a=length(v);
 return (1.-smoothstep(0.,.078,a))*step(.85,n)*(.58+.42*sin(n*78.+time*1.97));
 }
 vec3 night(vec3 c,vec3 d,float a){
 float h=max(0.,d.y);
 vec2 uv=vec2(a*6.28318,asin(clamp(d.y,-1.,1.)));
 vec3 shade=mix(vec3(.143,.162,.428),vec3(.017,.039,.184),smoothstep(.0,.31,h));
 shade=mix(shade,vec3(.004,.008,.049),smoothstep(.16,.75,h));
 shade+=vec3(.06,.09,.21)*smoothstep(.35,.96,c.r);
 float ribbon=.216+.12*sin(uv.x*3.+time*.13)+.053*cos(uv.x*6.-time*.09);
 float v=uv.y-ribbon;
 float m=.51+.14*cos(uv.x*71.+time*.38)+.17*cos(uv.x*17.-time*.26)+.07*sin(uv.x*154.+3.*v);
 vec3 aurora=mix(vec3(.017,.58,.54),vec3(.33,.076,.61),smoothstep(-.1,.23,v));
 shade+=aurora*smoothstep(-.035,.02,v)*exp(-max(0.,v)*6.)*m;
 float s=stars(uv,61.)*.7+stars(uv+1.873,119.)*.4;
 shade+=vec3(.89,.95,1.)*s*smoothstep(.1,.32,h);
 float moon=distance(d,normalize(vec3(.316,.267,-1.)));
 shade+=vec3(.98,.915,.76)*(1.-smoothstep(.049,.051,moon)) + vec3(.19,.24,.37)*exp(-moon*9.);
 return shade;
 }
`
export const afterglow = `
 vec3 warmSky(vec3 day, vec3 dir) {
   float h=smoothstep(-.07,.58,dir.y);
   float w=clamp(.83*day.r+.12*day.g-.051,0.,1.);
   vec3 back=mix(vec3(1.,.482,.182),vec3(.248,.13,.419),smoothstep(-.01,.31,dir.y));
   back=mix(back,vec3(.045,.061,.269),smoothstep(.26,.72,dir.y));
   vec3 cloud=mix(vec3(1.,.61,.278),vec3(.724,.229,.299),h);
   vec3 magenta=mix(back,mix(vec3(.61,.195,.248),cloud,smoothstep(.28,.86,w)),smoothstep(.08,.57,w));
   float ring=distance(dir,normalize(vec3(-.696,.184,-1.)));
   magenta+=vec3(1.,.445,.087)*exp(-ring*4.4)+vec3(1.,.743,.365)*exp(-ring*17.);
   magenta+=vec3(1.,.95,.76)*(1.-smoothstep(.063,.064,ring));
   return magenta;
 }
`
export function heavens(scene, sun, ambient, windows) {
  const noon = C('#9cd8ff'),
    blue = C('#626da6'),
    daySun = C('#ffedc6'),
    nightSun = C('#bcc2ff')
  const lights = group(scene),
    flickers = []
  for (const [x, z] of [
    [-2.26, 26],
    [7.23, 10],
    [-19, -16],
    [2, -42],
    [10, 42],
    [-44, 24],
  ]) {
    const y = height(x, z) + 1.75
    const sprite = glow(lights, 0xffba5d, x + 0.63, y, z + 0.13, 2.75)
    flickers.push(sprite)
  }
  for (const p of windows) glow(lights, 0xffba53, ...p, 1.89)
  for (let i = -3; i <= 3; i++) {
    const h = Math.max(6, height(4, -52) + 9 - Math.abs(i) * 2.2),
      r = i ? 1.85 : 3
    for (let j = -2; j <= 2; j++) {
      const a = (tau * j) / 8
      glow(
        lights,
        0xffc479,
        4 + i * 3.45 + sin(a) * r,
        3 + h * 0.8,
        -54 - Math.abs(i) * 1.23 + cos(a) * r,
        3.74
      )
    }
  }
  const stars = group(scene)
  for (let i = 0; i < 12; i++) {
    const g = group(stars),
      a = (i * tau) / 12
    const p = glow(g, 0x75eeff, cos(a) * 11.85, sin(a) * 11.85, 0.5, 5)
    p.material.opacity = 0.85
  }
  stars.position.set(4, height(4, -52) + 22, -54)
  const motes = new Float32Array(680 * 3)
  for (let i = 0; i < 680; i++) {
    const x = R(-46, 44),
      z = R(-50, 52)
    motes.set([x, Math.max(0, height(x, z)) + R(0.33, 4.9), z], i * 3)
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.BufferAttribute(motes, 3))
  const fire = new T.Points(
    geo,
    new T.PointsMaterial({
      color: 0xffe677,
      map: halo,
      transparent: true,
      size: 0.33,
      depthWrite: false,
      blending: T.AdditiveBlending,
    })
  )
  lights.add(fire)
  const lantern = new T.PointLight(0xffba65, 0, 5.5, 1.6)
  scene.add(lantern)
  let last = -1,
    lastWarm = -1
  return (t, dt, night, finished, pos, sunset) => {
    const shift = sunset ? 1 : 0
    amber.value += Math.sign(shift - amber.value) * Math.min(Math.abs(shift - amber.value), dt * 0.316)
    const warm = amber.value * amber.value * (3 - 2 * amber.value)
    const k = night ? 1 : 0
    dusk.value += Math.sign(k - dusk.value) * Math.min(Math.abs(k - dusk.value), dt * 0.275)
    const h = dusk.value,
      w = h * h * (3 - 2 * h)
    stars.visible = finished
    stars.rotation.z = t * 0.12
    lights.visible = w > 0.01
    if (lights.visible) {
      fire.position.set(sin(t * 0.5) * 1.2, sin(t) * 0.6, cos(t * 0.42) * 0.82)
      let d = Infinity,
        closest
      flickers.forEach((s, i) => {
        s.scale.setScalar(2.7 + 0.12 * sin(t * 5 + i))
        const dist = s.position.distanceTo(pos)
        if (dist < d) {
          closest = s
          d = dist
        }
      })
      lantern.position.copy(closest.position)
      lantern.intensity = w * 5.5
    }
    // Travelling changes the sightline even while the time of day stays fixed.
    const vista = T.MathUtils.smoothstep(Math.hypot(pos.x - 90, pos.z + 113), 155, 255)
    scene.fog.density = 0.0054 + w * 0.0011 + warm * 0.00091 - 0.00268 * vista
    if (last === w && lastWarm === warm) return
    last = w
    lastWarm = warm
    lights.children.forEach((o) => (o.material.opacity = w * 0.89))
    lantern.intensity = w * 5.5
    scene.fog.color.copy(noon).lerp(blue, w)
    sun.intensity = 2.83 - w * 1.75
    sun.color.copy(daySun).lerp(nightSun, w)
    ambient.color.copy(C('#d4e7ff')).lerp(C('#7595ff'), w)
    ambient.groundColor.copy(C('#bab0dd')).lerp(C('#957aca'), w)
    ambient.intensity = 1.47 - w * 0.34
    if (warm > 0.001) {
      scene.fog.color.lerp(C('#ffb391'), warm)
      ambient.color.lerp(C('#d0b4ef'), warm)
      ambient.groundColor.lerp(C('#bf8299'), warm)
      sun.color.lerp(C('#ffb25e'), warm)
      sun.intensity += warm * 0.52
    }
  }
}
