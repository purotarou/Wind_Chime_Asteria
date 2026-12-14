import { T } from './art.js'
// A depth-aware aperture. Hold focused geometry still and avoid bleeding the
// traveller's silhouette onto the distant hills. No extra pass during play.
export function lens(renderer, scene, cam) {
  const output = new T.Scene(),
    quadCamera = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1)
  const size = new T.Vector2()
  const uniform = {
    image: { value: null },
    depthMap: { value: null },
    focus: { value: 2 },
    strength: { value: 1 },
    pixel: { value: new T.Vector2() },
    near: { value: cam.near },
    far: { value: cam.far },
  }
  const quad = new T.Mesh(
    new T.PlaneGeometry(2, 2),
    new T.ShaderMaterial({
      depthTest: false,
      depthWrite: false,
      uniforms: uniform,
      vertexShader: `varying vec2 coords;
    void main(){coords=uv;gl_Position=vec4(position.xy,0.,1.);}`,
      fragmentShader: `
    varying vec2 coords; uniform sampler2D image,depthMap;
    uniform float focus, strength,near,far;
    uniform vec2 pixel;
    float depthAt(vec2 p){
      float z=texture2D(depthMap,p).r;
      return near*far/(far-z*(far-near));
    }
    void main(){
      float center=depthAt(coords);
      float coc=max(0.,abs(center-focus)/max(.1,center)-.19);
      float radius=clamp(coc,0.,1.)*strength;
      vec3 color=texture2D(image,coords).rgb;
      if(radius>.35){
        float weight=1.;
        vec2 dir=vec2(.707,.707);
        mat2 turn=mat2(-.73737,-.67549,.67549,-.73737);
        for(int i=0;i<24;i++){
          dir=turn*dir;
          vec2 samplePos=coords+dir*pixel*radius*sqrt((float(i)+.5)/24.);
          float z=depthAt(samplePos);
          float w=center>focus ? smoothstep(focus*1.09,focus*1.47,z) : 1.;
          vec3 tap=texture2D(image,samplePos).rgb;
          w*=.87+max(max(tap.r,tap.g),tap.b)*.36;
          color+=tap*w;
          weight+=w;
        }
        color/=weight;
      }
      gl_FragColor=vec4(color,1.);
      #include <colorspace_fragment>
    }`,
    })
  )
  output.add(quad)
  let target
  function close() {
    if (target) target.dispose()
    target = null
    uniform.depthMap.value = uniform.image.value = null
  }
  function draw(focus, strength) {
    if (strength < 0.01) {
      renderer.render(scene, cam)
      return
    }
    renderer.getDrawingBufferSize(size)
    const w = size.x,
      h = size.y
    if (!target || target.width !== w || target.height !== h) {
      close()
      target = new T.WebGLRenderTarget(w, h, { depthTexture: new T.DepthTexture(w, h), samples: 2 })
      uniform.pixel.value.set(1 / w, 1 / h)
      uniform.image.value = target.texture
      uniform.depthMap.value = target.depthTexture
    }
    uniform.focus.value = focus
    uniform.strength.value = Math.min(16, h * 0.015) * strength
    renderer.setRenderTarget(target)
    renderer.render(scene, cam)
    renderer.setRenderTarget(null)
    renderer.render(output, quadCamera)
  }
  return { draw, close }
}
