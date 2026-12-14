import { T, V } from './art.js'

// Reflect the scene about sea level. Clipping against the water plane prevents
// the submerged seabed from occluding the mirrored sky. The view fades into the
// inexpensive sky approximation offshore, at altitude and on the light profile.
export function mirrorWater(ocean, sky) {
  const camera = new T.PerspectiveCamera()
  const projection = new T.Matrix4(),
    clip = new T.Plane()
  const direction = V(),
    up = V(0, 1, 0),
    corner = new T.Vector4(),
    equation = new T.Vector4()
  const data = ocean.material.uniforms
  data.seaProjection = { value: projection }
  data.shoreView = { value: null }
  data.reflection = { value: 0 }
  data.heading = { value: new T.Vector2() }
  data.wake = { value: new T.Vector4() }
  let buffer
  return function update(
    renderer,
    scene,
    viewer,
    traveller,
    profile,
    scale,
    swimming,
    riding,
    yaw,
    speed
  ) {
    const altitude = viewer.position.y
    data.heading.value.set(Math.sin(yaw), Math.cos(yaw))
    data.wake.value.set(
      traveller.x,
      traveller.z,
      swimming ? T.MathUtils.smoothstep(-traveller.y, 0.02, 0.65) : 0,
      riding ? 0.14 + Math.min(1, speed / 10) : 0
    )
    const k = profile > 1 ? 18 : 10
    data.reflection.value =
      profile === 0
        ? 0
        : (1 - T.MathUtils.smoothstep(altitude, k * 0.52, k)) * T.MathUtils.smoothstep(scale, 0.69, 0.9)
    if (!data.reflection.value || altitude < 0.02) {
      data.reflection.value = 0
      if (buffer && profile === 0) {
        buffer.dispose()
        buffer = null
        data.shoreView.value = null
      }
      return
    }
    // Shorter edge of the mirror is capped. The waves hide subpixel details.
    const size = profile > 1 ? 920 : 528
    const w = Math.round(size * Math.min(1, viewer.aspect)),
      h = Math.round(size / Math.max(1, viewer.aspect))
    if (!buffer) {
      buffer = new T.WebGLRenderTarget(w, h)
      data.shoreView.value = buffer.texture
    }
    if (buffer.width !== w || buffer.height !== h) buffer.setSize(w, h)
    camera.position.copy(viewer.position)
    camera.position.y = -altitude
    viewer.getWorldDirection(direction)
    direction.y *= -1
    camera.up.copy(up).applyQuaternion(viewer.quaternion)
    camera.up.y *= -1
    camera.lookAt(direction.add(camera.position))
    camera.updateMatrixWorld()
    camera.projectionMatrix.copy(viewer.projectionMatrix)
    projection.multiplyMatrices(viewer.projectionMatrix, camera.matrixWorldInverse)
    // Transform sea plane to view space and replace the near clipping plane
    // using the opposite far corner (Lengyel, Oblique View Frustum).
    clip.set(up, 0.003).applyMatrix4(camera.matrixWorldInverse)
    equation.set(clip.normal.x, clip.normal.y, clip.normal.z, clip.constant)
    corner
      .set(Math.sign(equation.x), Math.sign(equation.y), 1, 1)
      .applyMatrix4(viewer.projectionMatrixInverse)
    const product = equation.dot(corner)
    if (product < 0.001) {
      data.reflection.value = 0
      return
    }
    equation.multiplyScalar(2 / product)
    const p = camera.projectionMatrix.elements
    p[2] = equation.x
    p[6] = equation.y
    p[10] = equation.z + 1
    p[14] = equation.w
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
    const current = renderer.getRenderTarget()
    const auto = renderer.shadowMap.autoUpdate,
      dirty = renderer.shadowMap.needsUpdate
    ocean.visible = false
    renderer.shadowMap.autoUpdate = renderer.shadowMap.needsUpdate = false
    sky.position.copy(camera.position)
    try {
      renderer.setRenderTarget(buffer)
      renderer.render(scene, camera)
    } finally {
      ocean.visible = true
      sky.position.copy(viewer.position)
      renderer.setRenderTarget(current)
      renderer.shadowMap.autoUpdate = auto
      renderer.shadowMap.needsUpdate = dirty
    }
  }
}
export const lagoon = `
varying vec3 wp;
uniform float time,dusk,amber,reflection;
uniform vec4 seabedBox;
uniform vec2 depthScale;
uniform sampler2D seabed,clouds,shoreView;
uniform mat4 seaProjection;
uniform vec4 wake;uniform vec2 heading;
void main(){
 vec2 p=wp.xz;
 vec3 view=normalize(cameraPosition-wp);
 float distanceFromEye=length(cameraPosition-wp);
 vec2 uv=(p-seabedBox.xy)/seabedBox.zw*depthScale+.5;
 float depth=8.*texture2D(seabed,uv).r-1.;
 float n=noise(p*.127+time*.05);
 float swell=sin(p.y*.96+time*1.26+n*6.)+sin(p.x*1.42-time+n*2.);
 vec2 drift=p+vec2(n*.47,swell*.16);
 float rip=noise(drift*vec2(1.02,3.33)+vec2(time*.16,time*.75));
 float ripple=noise(drift*vec2(2.2,7.2)+vec2(time*.35,time*1.1));
 #ifdef LIGHT_WATER
 float tremor=1.-rip;
 float fresnel=1.-clamp(view.y,0.,1.);
 fresnel*=fresnel*fresnel;
 #else
 float tremor=noise(p*vec2(3.1,10.48)+vec2(0.,-time*.65));
 float fresnel=pow(1.-clamp(view.y,0.,1.),3.);
 #endif
 float shallow=1.-smoothstep(.08,3.38,depth+.085*swell+.048*rip);
 vec3 c=mix(vec3(.006,.185,.431),vec3(.011,.69,.66),clamp(shallow*.82+n*.345+.055*swell,0.,1.));
 c=mix(c,vec3(.47,.878,.701),.73*(1.-smoothstep(.05,.88,depth)));
 #ifdef LIGHT_WATER
 vec3 sky=vec3(.58,.84,1.);
 #else
 float az=atan(-view.x,view.z)/6.2831853;
 vec2 reflUV=vec2(.5+az*4.+sin(time*.029)*.032,clamp(.115+asin(clamp(view.y,0.,1.))*1.52+.21*(rip-.5)+ripple*.074,0.,1.));
 vec3 sky=textureLod(clouds,reflUV,3.).rgb;
 #endif
 c=mix(c,mix(vec3(.11,.52,.83),sky,.5),.075+.53*fresnel);
 float caustics=abs(sin(drift.x*2.2+time*.57+rip*.54)+cos(drift.y*2.55+time*.63+n*5.));
 c+=vec3(.137,.24,.18)*shallow*smoothstep(.85,1.,1.-caustics);
 float path=pow(max(0.,dot(view,normalize(vec3(.696,.184,1.)))),18.);
 vec3 waterEvening=mix(c*vec3(.46,.38,.65)+vec3(.103,.046,.09),vec3(1.,.465,.21),clamp(.52*fresnel+path*.57,0.,1.));
 waterEvening+=vec3(1.,.38,.092)*path*(.26+.66*smoothstep(.62,.71,rip));
 c=mix(c,waterEvening,smoothstep(0.,1.,amber));
 c=mix(c,c*vec3(.18,.19,.42)+vec3(.018,.019,.08),smoothstep(0.,1.,dusk));
 float wakeDist=distance(p,wake.xy);
 float wave=sin(17.*wakeDist-4.*time+4.*rip+2.*ripple);
 float wakeFactor=(1.-smoothstep(.34,1.24,wakeDist))*wake.z;
 float light=1.;
 if(reflection>.001){
   vec4 proj=seaProjection*vec4(wp,1.);
   vec2 edge=proj.xy/proj.w;
   vec2 tex=edge*.5+.5;
   vec2 perturb=vec2(.015*(ripple-.5)+.008*(rip-.5),.044*(rip-.5)+.022*(tremor-.5)+.008*swell);
   perturb+=vec2(.006,.014)*wave*wakeFactor;
   vec2 q=clamp(tex+perturb*mix(1.,.48,smoothstep(2.,34.,distanceFromEye)),.002,.998);
   vec3 mirror=texture2D(shoreView,q).rgb;
   float factor=reflection*(.24+.57*fresnel+.121*wakeFactor)*(.65+.35*smoothstep(.05,.9,depth));
   light=mix(1.,.45+.55*smoothstep(.14,.53,dot(mirror,vec3(.33))),reflection);
   c=mix(c,mirror*vec3(.764,.88,.94),factor);
 }
 float lum=(1.-.68*dusk)*light;
 c+=vec3(.044,.104,.123)*smoothstep(.52,.58,rip)*smoothstep(.36,.68,ripple)*lum;
 float spec=smoothstep(.72,.82,rip*.47+ripple*.32+tremor*.21);
 float sun=pow(max(0.,dot(view,normalize(vec3(.72,.21,.63)))),16.);
 c+=mix(vec3(.81,.91,.97),vec3(1.,.578,.246),amber)*spec*(.58+sun*3.44+path*amber)*lum;
 // Tide marks follow the actual beach contours, even on the outer islands.
 float line=depth-.079*sin(time*1.86+n*5.)-.075*rip-.032*ripple;
 float wash=1.-smoothstep(.02,.163,line);
 float foam=1.-smoothstep(.011,.077,abs(line-.23-.046*sin(time*2.+p.y)));
 float bubble=smoothstep(.51,.78,ripple*.46+tremor*.54);
 float crest=clamp(wash*.79+foam*(.29+.57*rip)+bubble*(1.-smoothstep(.22,.59,line))*.44,0.,1.);
 crest=max(crest,wakeFactor*(.18+.394*smoothstep(.49,.94,wave)+.71*bubble));
 if(wake.w>.01){
   vec2 offset=p-wake.xy;
   float u=abs(dot(offset,vec2(heading.y,-heading.x)));
   float v=dot(offset,heading);
   float surge=.132*(rip-.5)+.121*(tremor-.5);
   float rear=(1.-smoothstep(.41,1.11,v))*smoothstep(-1.74-2.74*wake.w,-.37,v);
   float stream=abs(u-(.58-v*.42+surge));
   float churn=(1.-smoothstep(.04,.57,stream))*rear;
   float body=1.-smoothstep(.11,1.,.64*u*u+v*v*.63);
   c*=1.-.59*body;
   crest=max(crest,clamp((.72+.41*bubble)*churn+.13*rear*body+.21*churn*wave,0.,1.));
 }
 vec3 froth=mix(vec3(.79,1.,.974),vec3(.204,.49,.851),dusk);
 c=mix(c,froth,crest);
 c=mix(c,mix(mix(vec3(.61,.87,1.),vec3(1.,.55,.314),amber),vec3(.092,.137,.398),dusk),smoothstep(32.,172.,distanceFromEye)*.94);
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
}`
