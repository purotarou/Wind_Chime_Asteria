import {T,V,group,box,rock,tube,ring,pole,ball,glow,sweep,pi,tau,sin,cos,mesh} from './art.js'
import {towers} from './towers.js'
import {finishVillage} from './glaze.js'
import {obstacles,block} from './space.js'
const white='#ffefd1',gold='#f9bf57',navy='#254173',stone='#a49690',jade='#39cfcd'
export function palace(scene){
 const root=group(scene,90,4,-113),hall=group(root),court=group(root),keep=group(root)
 const rect=(x,z,w,d,h=13,y=4)=>obstacles.push({x:90+x,z:z-113,w:w/2,d:d/2,r:Math.hypot(w,d)/2,cos:1,sin:0,kind:'house',y,h,top:y+h})
 towers(keep)
 // Inlaid facade, hanging silk standards and gilded mullions.
 for(const s of [-1,1]){
   for(const x of [3.41,5.18,7.93,10.7]){
     box(keep,navy,s*x,5.36,1.28,.17,9.57,.21)
     for(const y of [.5,1,7,9.68,10.42]){
       box(keep,gold,s*x,y,1.31,.76,.19,.45)
       rock(keep,jade,s*x,y+.34,1.34,.22,.34,.22)
     }
   }
   for(const x of [4.38,6.92]){
     const flag=group(keep,s*x,14.1,1.27)
     box(flag,navy,0,0,0,1.62,4.58,.22)
     box(flag,navy,0,-2.24,0,1.15,1.15,.2).rotation.z=pi*.25
     for(const k of [-1,1])box(flag,gold,k*.71,0,.14,.045,4.5,.062)
     box(flag,gold,0,2.35,0,2.1,.16,.33)
     rock(flag,gold,0,.2,.19,.58,1.68,.15)
     rock(flag,jade,0,.2,.27,.29,.8,.12)
     ring(flag,gold,0,.2,.32,.54,.04)
     for(let i=0;i<3;i++)rock(flag,white,0,-1.58-i*.29,.19,.11,.14,.1)
   }
   for(let i=0;i<3;i++){
     let x=(1.2+i*1.8)*s
     box(keep,navy,x,18.94,1,.97,2.95,.2)
     rock(keep,jade,x,18.95,1.11,.36,1.72,.16)
     ring(keep,gold,x,19.05,1.25,.52,.065)
   }
   for(const [x,y] of [[6.55,3.81],[9.35,3.81]]){
     box(keep,gold,x*s,y,.52,.06,4.91,.11)
     box(keep,gold,x*s,y,.52,1.52,.09,.11)
   }
 }
 finishVillage(keep)
 box(court,stone,0,-3.07,1,44,6,52)
 box(court,white,0,-.14,1,44.2,.26,52.2)
 box(court,navy,0,-.68,1,44.3,.33,52.3)
 for(let i=0;i<22;i++)for(let j=0;j<26;j++)
  box(court,(i+j)%2?'#ded5bd':'#ece0ca',i*2-21,-.04,j*2-24,1.987,.08,1.987)
 // A viaduct with dressed keystones, inset parapets and paired lanterns.
 box(court,stone,0,-.56,51,7.4,1,48)
 for(let i=0;i<48;i++){
  box(court,i%2?'#e2cfb3':'#e8dac4',0,-.065,i+27.5,7.4,.13,.987)
 }
 for(const s of [-1,1]){
  box(court,navy,s*2.79,.006,51,.18,.012,48)
  box(court,gold,s*2.62,.008,51,.047,.014,48)
  box(court,white,s*3.48,.76,51,.32,.16,48)
  rect(s*3.55,51,.31,48,.93)
  for(let j=0;j<=48;j++)box(court,white,s*3.48,.35,27+j,.18,.7,.27)
  for(let j=0;j<=6;j++){
   const z=27+8*j
   box(court,white,s*3,-3,z,1.4,5.7,1.5)
   box(court,white,s*3.43,.65,z,.72,1.3,.72)
   box(court,navy,s*3.43,1.34,z,.87,.14,.87)
   tube(court,gold,s*3.43,1.72,z,.065,.15,.7,8)
   rock(court,jade,s*3.43,2.19,z,.19,.39,.19)
   glow(root,0x66fff2,s*3.43,2.2,z,1.15)
   if(j<6)for(let a=0;a<14;a++){
    const theta=pi*(a+.5)/14
    box(court,a===6||a===7?gold:white,s*3.17,-4.75+3.6*sin(theta),z+4+3.68*cos(theta),.93,.68,.87).rotation.x=theta
   }
  }
  for(const x of [s*13,s*18]) {
    for(let j=0;j<3;j++){
      let z=5+8*j
      tube(court,white,x,.3,z,1.38,1.65,.6,12)
      tube(court,'#597853',x,.64,z,1.25,1.27,.15,12)
      tube(court,'#28695e',x,2.76,z,.08,1.21,4.4,10)
      tube(court,'#4e9864',x,3.82,z,.03,.84,3.79,10)
      block(90+x,z-113,1.32,5,4)
    }
  }
  box(court,white,s*21.79,.55,1,.43,1.1,52)
  rect(s*21.79,1,.43,52,1.2)
  box(court,white,s*12.8,.54,26.8,18.4,1.08,.4)
  rect(s*12.8,26.8,18.4,.4,1.2)
  rect(s*16.5,-11,11,22,25)
  rect(s*16.5,2,5.6,5.6,24)
  rect(s*6.9,.64,8,.9,10)
  box(hall,white,s*11,5.5,-11,.6,11,22)
  box(hall,white,s*7,5.5,0,8,11,.63)
  rect(s*7,0,8,.68)
  box(hall,gold,s*2.83,.04,-10,.11,.04,20)
  for(let i=0;i<4;i++){
   const z=-2.4-i*5.45,x=s*8.9
   block(90+x,z-113,.78,11,4)
   tube(hall,white,x,5.25,z,.48,.64,10.5,12)
   for(let y of [.35,1.1,8.38,9.64,10.22])tube(hall,y===1.1||y===8.38?gold:navy,x,y,z,.81,.82,.23,12)
   box(hall,navy,s*10.6,5,z,.18,8,3.61)
   for(let j=-1;j<=1;j++){
    box(hall,j===0?'#83e5fb':'#5e9de7',s*10.49,4.92,z+j, .09,6.42-Math.abs(j),.82)
    rock(hall,gold,s*10.36,4.92,z+j,.123,1,.23)
   }
   glow(root,0x84efff,s*10.24,5,z,4)
   if(s===1)box(hall,navy,0,9.96,z,18,.51,.65)
   if(s===1)box(hall,gold,0,9.61,z,18,.12,.75)
  }
 }
 box(hall,white,0,9,0,6,4,.65)
 box(hall,navy,0,10.76,-11,22,.4,22)
 box(hall,'#2e5387',0,5.5,-22,22,11,.54)
 rect(0,-22,44,.61)
 box(hall,'#354b8a',0,.014,-10,5.55,.028,20)
 for(const s of [-1,1]){
   for(let j=0;j<22;j++){
     const z=-j*.878-.41
     box(hall,gold,s*2.47,.041,z,.13,.017,.13).rotation.y=pi*.25
   }
   box(hall,gold,s*2.28,.041,-10,.034,.016,19.9)
   for(let j=0;j<4;j++){
     const z=-2.42-j*5.45
     for(let k=0;k<8;k++){
       const a=(k+.5)*pi/16
       box(hall,white,s*(8.94-4.76*(1-cos(a))),6.3+3.7*sin(a),z,.78,1.18,.64).rotation.z=s*a
       box(hall,gold,s*(8.41-4.47*(1-cos(a))),6.3+3.12*sin(a),z,.138,1.06,.68).rotation.z=s*a
     }
     const x=6.2*s
     tube(hall,navy,x,1.36,z,.13,.32,2.72,8)
     tube(hall,gold,x,2.67,z,.53,.17,.48,8)
     rock(hall,jade,x,3.23,z,.31,.64,.31)
     glow(root,0x7cdfff,x,3.21,z,1.9)
     block(x+90,z-113,.34,3.81,4)
   }
 }
 for(let r of [3.97,4.21,4.73])ring(hall,gold,0,.057,-12,r,.028,72).rotation.x=pi/2
 for(let j=0;j<24;j++){
    let a=j*tau/24
    const g=group(hall,0,.052,-12);g.rotation.y=a
    rock(g,gold,0,0,4.46,.12,.027,j%3?.25:.83)
 }
 for(let r of [1.93,2.35,3.75,4.18])ring(hall,gold,0,5.5,-21.5,r,.078)
 for(let a=0;a<12;a++){
   const g=group(hall,0,5.5,-21.42);g.rotation.z=tau*a/12
   rock(g,gold,0,3,0,.24,a%3?.62:1.4,.12)
 }
 rock(hall,jade,0,5.5,-21.44,1,1.88,.35)
 glow(root,0x49f9ff,0,5.5,-20.96,5)
 // A pair of sculpted winged sentinels at the stair to the audience hall.
 for(const s of [-1,1]){
   const g=group(court,s*6.6,0,5)
   block(90+s*6.6,-108,1.47,6,4)
   g.rotation.y=-s*.32
   for(let j=0;j<4;j++)box(g,j===2?gold:stone,0,.2+j*.32,0,2.64-.28*j,.37,2.64-.28*j)
   tube(g,white,0,2.72,0,.38,.89,2.82,12)
   ball(g,white,0,4.12,0,.55,.67,.38)
   ball(g,white,0,5,0,.39,.5,.42)
   tube(g,gold,0,5.25,0,.48,.39,.17,12)
   ring(g,gold,0,5.2,-.4,.85,.057)
   for(const u of [-1,1]){
    pole(g,white,[u*.4,4.38,0],[u*.69,3.8,.35],.21,.19)
    pole(g,white,[u*.69,3.8,.35],[u*.17,4.14,.74],.19,.135)
    for(let j=0;j<8;j++){
     const f=group(g,u*(.26+j*.105),3.56+j*.11,-.39)
     f.rotation.z=-u*(.66-.044*j)
     tube(f,white,0,.54,0,.033,.28,1.98+j*.19,6)
    }
   }
   rock(g,jade,0,4.26,.79,.22,.47,.22)
 }
 // The court fountain. Water follows ballistic arcs, spray runs along the streams.
 const fountain=group(court,-7.4,0,16)
 block(82.6,-97,3.33,2,4)
 for(let [y,r] of [[.19,3.45],[.51,3.24],[1.68,1.64],[2.95,.9]]){
   tube(fountain,white,0,y,0,r,r*.91,.39,32)
   tube(fountain,jade,0,y+.21,0,r*.94,r*.95,.08,32)
   ring(fountain,gold,0,y+.2,0,r,.052).rotation.x=pi/2
 }
 tube(fountain,white,0,1.9,0,.16,.51,3.24,12)
 rock(fountain,gold,0,3.93,0,.34,.79,.34)
 const spray=new T.InstancedMesh(new T.SphereGeometry(.048,6,4),new T.MeshBasicMaterial({color:0xcaffff}),144)
 spray.frustumCulled=false
 root.add(spray)
 const obj=new T.Object3D()
 function flow(i,u){
  const r=.29+2.6*u,a=i*tau/12
  return [r*cos(a),3.19+u*3.45-u*u*5.9,r*sin(a)]
 }
 for(let i=0;i<12;i++)sweep(fountain,'#87e9fc',Array.from({length:13},(_,j)=>flow(i,j/12)),.032)
 finishVillage(court);finishVillage(hall)
 return t=>{
   if(!root.visible)return
   for(let i=0;i<144;i++){
    obj.position.set(...flow(i,(t*.91+i/144)%1)).add(fountain.position)
    obj.updateMatrix();spray.setMatrixAt(i,obj.matrix)
   }
   spray.instanceMatrix.needsUpdate=true
 }
}
