/*!
The MIT License

Copyright © 2010-2025 three.js authors
Meshoptimizer decoder copyright (C) 2016-2024, by Arseny Kapoulkine

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
function e(e){return/iPad|iPhone|iPod/.test(e.userAgent)||e.maxTouchPoints>1&&/Mac/.test(e.platform+` `+e.userAgent)}function t(e,t,n,r,i){let a=(e?[62e4,94e4,146e4]:[12e5,31e5,6e6])[t],o=(e?[.85,1.1,1.45]:[1.05,1.6,2.15])[t],s=t===2?Math.max(1.3,r):r;return Math.min(Math.sqrt(a/Math.max(1,n)),o,s)*i}var n=typeof navigator<`u`&&e(navigator);function r(e,t=768){if(!e)return e;e.anisotropy=n?1:4;let r=e.image;if(!n||!r||Math.max(r.width,r.height)<=t)return e;let i=t/Math.max(r.width,r.height),a=document.createElement(`canvas`);a.width=Math.max(1,Math.round(r.width*i)),a.height=Math.max(1,Math.round(r.height*i));let o=a.getContext(`2d`);return o&&(o.imageSmoothingQuality=`high`,o.drawImage(r,0,0,a.width,a.height),e.image=a,e.needsUpdate=!0,r.close?.()),e}var i=`attached`,a=1e3,o=1001,s=1002,c=1003,l=1004,u=1005,d=1006,f=1007,p=1008,m=1009,h=1010,g=1011,_=1012,v=1013,y=1014,b=1015,x=1016,S=1017,C=1018,w=1020,T=35902,E=35899,D=1021,ee=1022,O=1023,k=1026,te=1027,A=1028,j=1029,ne=1030,M=1031,N=1033,re=33776,ie=33777,ae=33778,oe=33779,se=35840,ce=35841,le=35842,ue=35843,de=36196,fe=37492,pe=37496,me=37808,he=37809,ge=37810,P=37811,_e=37812,ve=37813,ye=37814,be=37815,xe=37816,Se=37817,Ce=37818,we=37819,Te=37820,Ee=37821,De=36492,Oe=36494,ke=36495,Ae=36283,je=36284,Me=36285,Ne=36286,Pe=2300,Fe=2301,Ie=2302,Le=2400,Re=2401,ze=2402,Be=2500,Ve=3200,He=3201,Ue=`srgb`,We=`srgb-linear`,Ge=`linear`,Ke=`srgb`,qe=7680,Je=35044,Ye=35048,Xe=2e3,Ze=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Qe=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),$e=1234567,et=Math.PI/180,tt=180/Math.PI;function nt(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Qe[e&255]+Qe[e>>8&255]+Qe[e>>16&255]+Qe[e>>24&255]+`-`+Qe[t&255]+Qe[t>>8&255]+`-`+Qe[t>>16&15|64]+Qe[t>>24&255]+`-`+Qe[n&63|128]+Qe[n>>8&255]+`-`+Qe[n>>16&255]+Qe[n>>24&255]+Qe[r&255]+Qe[r>>8&255]+Qe[r>>16&255]+Qe[r>>24&255]).toLowerCase()}function rt(e,t,n){return Math.max(t,Math.min(n,e))}function it(e,t){return(e%t+t)%t}function at(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function ot(e,t,n){return e===t?0:(n-e)/(t-e)}function st(e,t,n){return(1-n)*e+n*t}function ct(e,t,n,r){return st(e,t,1-Math.exp(-n*r))}function lt(e,t=1){return t-Math.abs(it(e,t*2)-t)}function ut(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function dt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function ft(e,t){return e+Math.floor(Math.random()*(t-e+1))}function pt(e,t){return e+Math.random()*(t-e)}function mt(e){return e*(.5-Math.random())}function ht(e){e!==void 0&&($e=e);let t=$e+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function gt(e){return e*et}function _t(e){return e*tt}function vt(e){return!(e&e-1)&&e!==0}function yt(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function bt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function xt(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:console.warn(`THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function St(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`Invalid component type.`)}}function Ct(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`Invalid component type.`)}}var wt={DEG2RAD:et,RAD2DEG:tt,generateUUID:nt,clamp:rt,euclideanModulo:it,mapLinear:at,inverseLerp:ot,lerp:st,damp:ct,pingpong:lt,smoothstep:ut,smootherstep:dt,randInt:ft,randFloat:pt,randFloatSpread:mt,seededRandom:ht,degToRad:gt,radToDeg:_t,isPowerOfTwo:vt,ceilPowerOfTwo:yt,floorPowerOfTwo:bt,setQuaternionFromProperEuler:xt,normalize:Ct,denormalize:St},F=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Tt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(o===0)e[t+0]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u;else if(o===1)e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=m;else{if(u!==m||s!==d||c!==f||l!==p){let e=1-o,t=s*d+c*f+l*p+u*m,n=t>=0?1:-1,r=1-t*t;if(r>2**-52){let i=Math.sqrt(r),a=Math.atan2(i,t*n);e=Math.sin(e*a)/i,o=Math.sin(o*a)/i}let i=o*n;if(s=s*e+d*i,c=c*e+f*i,l=l*e+p*i,u=u*e+m*i,e===1-o){let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:console.warn(`THREE.Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,i=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+i*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=i,this;let s=1-o*o;if(s<=2**-52){let e=1-t;return this._w=e*a+t*this._w,this._x=e*n+t*this._x,this._y=e*r+t*this._y,this._z=e*i+t*this._z,this.normalize(),this}let c=Math.sqrt(s),l=Math.atan2(c,o),u=Math.sin((1-t)*l)/c,d=Math.sin(t*l)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=i*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class e{constructor(t=0,n=0,r=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=r}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Dt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Dt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Et.copy(this).projectOnVector(e),this.sub(Et)}reflect(e){return this.sub(Et.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Et=new I,Dt=new Tt,Ot=class e{constructor(t,n,r,i,a,o,s,c,l){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(kt.makeScale(e,t)),this}rotate(e){return this.premultiply(kt.makeRotation(-e)),this}translate(e,t){return this.premultiply(kt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},kt=new Ot;function At(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function jt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Mt(){let e=jt(`canvas`);return e.style.display=`block`,e}var Nt={};function Pt(e){e in Nt||(Nt[e]=!0,console.warn(e))}function Ft(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var It=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lt=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rt(){let e={enabled:!0,workingColorSpace:We,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Bt(e.r),e.g=Bt(e.g),e.b=Bt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Vt(e.r),e.g=Vt(e.g),e.b=Vt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Ge:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return Pt(`THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return Pt(`THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[We]:{primaries:t,whitePoint:r,transfer:Ge,toXYZ:It,fromXYZ:Lt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Ue},outputColorSpaceConfig:{drawingBufferColorSpace:Ue}},[Ue]:{primaries:t,whitePoint:r,transfer:Ke,toXYZ:It,fromXYZ:Lt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Ue}}}),e}var zt=Rt();function Bt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Vt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Ht,Ut=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ht===void 0&&(Ht=jt(`canvas`)),Ht.width=e.width,Ht.height=e.height;let t=Ht.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Ht}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=jt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Bt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Bt(t[e]/255)*255):t[e]=Bt(t[e]);return{data:t,width:e.width,height:e.height}}return console.warn(`THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Wt=0,Gt=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wt++}),this.uuid=nt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Kt(r[t].image)):e.push(Kt(r[t]))}else e=Kt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Kt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Ut.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn(`THREE.Texture: Unable to serialize Texture.`),{})}var qt=0,Jt=new I,Yt=class e extends Ze{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=o,i=o,a=d,s=p,c=O,l=m,u=e.DEFAULT_ANISOTROPY,f=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qt++}),this.uuid=nt(),this.name=``,this.source=new Gt(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=u,this.format=c,this.internalFormat=null,this.type=l,this.offset=new F(0,0),this.repeat=new F(1,1),this.center=new F(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Jt).x}get height(){return this.source.getSize(Jt).y}get depth(){return this.source.getSize(Jt).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case a:e.x-=Math.floor(e.x);break;case o:e.x=e.x<0?0:1;break;case s:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case a:e.y-=Math.floor(e.y);break;case o:e.y=e.y<0?0:1;break;case s:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null,Yt.DEFAULT_MAPPING=300,Yt.DEFAULT_ANISOTROPY=1;var Xt=class e{constructor(t=0,n=0,r=0,i=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=r,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zt=class extends Ze{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:d,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Xt(0,0,e,t),this.scissorTest=!1,this.viewport=new Xt(0,0,e,t);let r=new Yt({width:e,height:t,depth:n.depth});this.textures=[];let i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:d,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Gt(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:`dispose`})}},Qt=class extends Zt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},$t=class extends Yt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=c,this.minFilter=c,this.wrapR=o,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},en=class extends Yt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=c,this.minFilter=c,this.wrapR=o,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},tn=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,rn):rn.fromBufferAttribute(r,t),rn.applyMatrix4(e.matrixWorld),this.expandByPoint(rn);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),an.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),an.copy(e.boundingBox)),an.applyMatrix4(e.matrixWorld),this.union(an)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,rn),rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fn),pn.subVectors(this.max,fn),on.subVectors(e.a,fn),sn.subVectors(e.b,fn),cn.subVectors(e.c,fn),ln.subVectors(sn,on),un.subVectors(cn,sn),dn.subVectors(on,cn);let t=[0,-ln.z,ln.y,0,-un.z,un.y,0,-dn.z,dn.y,ln.z,0,-ln.x,un.z,0,-un.x,dn.z,0,-dn.x,-ln.y,ln.x,0,-un.y,un.x,0,-dn.y,dn.x,0];return!gn(t,on,sn,cn,pn)||(t=[1,0,0,0,1,0,0,0,1],!gn(t,on,sn,cn,pn))?!1:(mn.crossVectors(ln,un),t=[mn.x,mn.y,mn.z],gn(t,on,sn,cn,pn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(nn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},nn=[new I,new I,new I,new I,new I,new I,new I,new I],rn=new I,an=new tn,on=new I,sn=new I,cn=new I,ln=new I,un=new I,dn=new I,fn=new I,pn=new I,mn=new I,hn=new I;function gn(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){hn.fromArray(e,a);let o=i.x*Math.abs(hn.x)+i.y*Math.abs(hn.y)+i.z*Math.abs(hn.z),s=t.dot(hn),c=n.dot(hn),l=r.dot(hn);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var _n=new tn,vn=new I,yn=new I,bn=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?_n.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vn.subVectors(e,this.center);let t=vn.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(vn,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yn.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vn.copy(e.center).add(yn)),this.expandByPoint(vn.copy(e.center).sub(yn))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},xn=new I,Sn=new I,Cn=new I,wn=new I,Tn=new I,En=new I,Dn=new I,On=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xn.copy(this.origin).addScaledVector(this.direction,t),xn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Sn.copy(e).add(t).multiplyScalar(.5),Cn.copy(t).sub(e).normalize(),wn.copy(this.origin).sub(Sn);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Cn),o=wn.dot(this.direction),s=-wn.dot(Cn),c=wn.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Sn).addScaledVector(Cn,d),f}intersectSphere(e,t){xn.subVectors(e.center,this.origin);let n=xn.dot(this.direction),r=xn.dot(xn)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,xn)!==null}intersectTriangle(e,t,n,r,i){Tn.subVectors(t,e),En.subVectors(n,e),Dn.crossVectors(Tn,En);let a=this.direction.dot(Dn),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;wn.subVectors(this.origin,e);let s=o*this.direction.dot(En.crossVectors(wn,En));if(s<0)return null;let c=o*this.direction.dot(Tn.cross(wn));if(c<0||s+c>a)return null;let l=-o*wn.dot(Dn);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},kn=class e{constructor(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/An.setFromMatrixColumn(e,0).length(),i=1/An.setFromMatrixColumn(e,1).length(),a=1/An.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mn,e,Nn)}lookAt(e,t,n){let r=this.elements;return In.subVectors(e,t),In.lengthSq()===0&&(In.z=1),In.normalize(),Pn.crossVectors(n,In),Pn.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),Pn.crossVectors(n,In)),Pn.normalize(),Fn.crossVectors(In,Pn),r[0]=Pn.x,r[4]=Fn.x,r[8]=In.x,r[1]=Pn.y,r[5]=Fn.y,r[9]=In.y,r[2]=Pn.z,r[6]=Fn.z,r[10]=In.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],ee=r[13],O=r[2],k=r[6],te=r[10],A=r[14],j=r[3],ne=r[7],M=r[11],N=r[15];return i[0]=a*x+o*T+s*O+c*j,i[4]=a*S+o*E+s*k+c*ne,i[8]=a*C+o*D+s*te+c*M,i[12]=a*w+o*ee+s*A+c*N,i[1]=l*x+u*T+d*O+f*j,i[5]=l*S+u*E+d*k+f*ne,i[9]=l*C+u*D+d*te+f*M,i[13]=l*w+u*ee+d*A+f*N,i[2]=p*x+m*T+h*O+g*j,i[6]=p*S+m*E+h*k+g*ne,i[10]=p*C+m*D+h*te+g*M,i[14]=p*w+m*ee+h*A+g*N,i[3]=_*x+v*T+y*O+b*j,i[7]=_*S+v*E+y*k+b*ne,i[11]=_*C+v*D+y*te+b*M,i[15]=_*w+v*ee+y*A+b*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15];return p*(+i*s*u-r*c*u-i*o*d+n*c*d+r*o*f-n*s*f)+m*(+t*s*f-t*c*d+i*a*d-r*a*f+r*c*l-i*s*l)+h*(+t*c*u-t*o*f-i*a*u+n*a*f+i*o*l-n*c*l)+g*(-r*o*l-t*s*u+t*o*d+r*a*u-n*a*d+n*s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=u*h*c-m*d*c+m*s*f-o*h*f-u*s*g+o*d*g,v=p*d*c-l*h*c-p*s*f+a*h*f+l*s*g-a*d*g,y=l*m*c-p*u*c+p*o*f-a*m*f-l*o*g+a*u*g,b=p*u*s-l*m*s-p*o*d+a*m*d+l*o*h-a*u*h,x=t*_+n*v+r*y+i*b;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=_*S,e[1]=(m*d*i-u*h*i-m*r*f+n*h*f+u*r*g-n*d*g)*S,e[2]=(o*h*i-m*s*i+m*r*c-n*h*c-o*r*g+n*s*g)*S,e[3]=(u*s*i-o*d*i-u*r*c+n*d*c+o*r*f-n*s*f)*S,e[4]=v*S,e[5]=(l*h*i-p*d*i+p*r*f-t*h*f-l*r*g+t*d*g)*S,e[6]=(p*s*i-a*h*i-p*r*c+t*h*c+a*r*g-t*s*g)*S,e[7]=(a*d*i-l*s*i+l*r*c-t*d*c-a*r*f+t*s*f)*S,e[8]=y*S,e[9]=(p*u*i-l*m*i-p*n*f+t*m*f+l*n*g-t*u*g)*S,e[10]=(a*m*i-p*o*i+p*n*c-t*m*c-a*n*g+t*o*g)*S,e[11]=(l*o*i-a*u*i-l*n*c+t*u*c+a*n*f-t*o*f)*S,e[12]=b*S,e[13]=(l*m*r-p*u*r+p*n*d-t*m*d-l*n*h+t*u*h)*S,e[14]=(p*o*r-a*m*r-p*n*s+t*m*s+a*n*h-t*o*h)*S,e[15]=(a*u*r-l*o*r+l*n*s-t*u*s-a*n*d+t*o*d)*S,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,i=An.set(r[0],r[1],r[2]).length(),a=An.set(r[4],r[5],r[6]).length(),o=An.set(r[8],r[9],r[10]).length();this.determinant()<0&&(i=-i),e.x=r[12],e.y=r[13],e.z=r[14],jn.copy(this);let s=1/i,c=1/a,l=1/o;return jn.elements[0]*=s,jn.elements[1]*=s,jn.elements[2]*=s,jn.elements[4]*=c,jn.elements[5]*=c,jn.elements[6]*=c,jn.elements[8]*=l,jn.elements[9]*=l,jn.elements[10]*=l,t.setFromRotationMatrix(jn),n.x=i,n.y=a,n.z=o,this}makePerspective(e,t,n,r,i,a,o=Xe,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Xe,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},An=new I,jn=new kn,Mn=new I(0,0,0),Nn=new I(1,1,1),Pn=new I,Fn=new I,In=new I,Ln=new kn,Rn=new Tt,zn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-rt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(rt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(rt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn(`THREE.Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ln.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ln,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Rn.setFromEuler(this),this.setFromQuaternion(Rn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zn.DEFAULT_ORDER=`XYZ`;var Bn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Vn=0,Hn=new I,Un=new Tt,Wn=new kn,Gn=new I,Kn=new I,qn=new I,Jn=new Tt,Yn=new I(1,0,0),Xn=new I(0,1,0),Zn=new I(0,0,1),Qn={type:`added`},$n={type:`removed`},er={type:`childadded`,child:null},tr={type:`childremoved`,child:null},nr=class e extends Ze{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vn++}),this.uuid=nt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new I,n=new zn,r=new Tt,i=new I(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new kn},normalMatrix:{value:new Ot}}),this.matrix=new kn,this.matrixWorld=new kn,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Un.setFromAxisAngle(e,t),this.quaternion.multiply(Un),this}rotateOnWorldAxis(e,t){return Un.setFromAxisAngle(e,t),this.quaternion.premultiply(Un),this}rotateX(e){return this.rotateOnAxis(Yn,e)}rotateY(e){return this.rotateOnAxis(Xn,e)}rotateZ(e){return this.rotateOnAxis(Zn,e)}translateOnAxis(e,t){return Hn.copy(e).applyQuaternion(this.quaternion),this.position.add(Hn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Yn,e)}translateY(e){return this.translateOnAxis(Xn,e)}translateZ(e){return this.translateOnAxis(Zn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Gn.copy(e):Gn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Kn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(Kn,Gn,this.up):Wn.lookAt(Gn,Kn,this.up),this.quaternion.setFromRotationMatrix(Wn),r&&(Wn.extractRotation(r.matrixWorld),Un.setFromRotationMatrix(Wn),this.quaternion.premultiply(Un.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(console.error(`THREE.Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qn),er.child=e,this.dispatchEvent(er),er.child=null):console.error(`THREE.Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($n),tr.child=e,this.dispatchEvent(tr),tr.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qn),er.child=e,this.dispatchEvent(er),er.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kn,e,qn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kn,Jn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let e=this.children;for(let t=0,n=e.length;t<n;t++)e[t].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};nr.DEFAULT_UP=new I(0,1,0),nr.DEFAULT_MATRIX_AUTO_UPDATE=!0,nr.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var rr=new I,ir=new I,ar=new I,or=new I,sr=new I,cr=new I,lr=new I,ur=new I,dr=new I,fr=new I,pr=new Xt,mr=new Xt,hr=new Xt,gr=class e{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),rr.subVectors(e,t),r.cross(rr);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){rr.subVectors(r,t),ir.subVectors(n,t),ar.subVectors(e,t);let a=rr.dot(rr),o=rr.dot(ir),s=rr.dot(ar),c=ir.dot(ir),l=ir.dot(ar),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,or)!==null&&or.x>=0&&or.y>=0&&or.x+or.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,or)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,or.x),s.addScaledVector(a,or.y),s.addScaledVector(o,or.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return pr.setScalar(0),mr.setScalar(0),hr.setScalar(0),pr.fromBufferAttribute(e,t),mr.fromBufferAttribute(e,n),hr.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(pr,i.x),a.addScaledVector(mr,i.y),a.addScaledVector(hr,i.z),a}static isFrontFacing(e,t,n,r){return rr.subVectors(n,t),ir.subVectors(e,t),rr.cross(ir).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return rr.subVectors(this.c,this.b),ir.subVectors(this.a,this.b),rr.cross(ir).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;sr.subVectors(r,n),cr.subVectors(i,n),ur.subVectors(e,n);let s=sr.dot(ur),c=cr.dot(ur);if(s<=0&&c<=0)return t.copy(n);dr.subVectors(e,r);let l=sr.dot(dr),u=cr.dot(dr);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(sr,a);fr.subVectors(e,i);let f=sr.dot(fr),p=cr.dot(fr);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(cr,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return lr.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(lr,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(sr,a).addScaledVector(cr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_r={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vr={h:0,s:0,l:0},yr={h:0,s:0,l:0};function br(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var xr=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ue){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,zt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=zt.workingColorSpace){return this.r=e,this.g=t,this.b=n,zt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=zt.workingColorSpace){if(e=it(e,1),t=rt(t,0,1),n=rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=br(i,r,e+1/3),this.g=br(i,r,e),this.b=br(i,r,e-1/3)}return zt.colorSpaceToWorking(this,r),this}setStyle(e,t=Ue){function n(t){t!==void 0&&parseFloat(t)<1&&console.warn(`THREE.Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:console.warn(`THREE.Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);console.warn(`THREE.Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ue){let n=_r[e.toLowerCase()];return n===void 0?console.warn(`THREE.Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bt(e.r),this.g=Bt(e.g),this.b=Bt(e.b),this}copyLinearToSRGB(e){return this.r=Vt(e.r),this.g=Vt(e.g),this.b=Vt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ue){return zt.workingToColorSpace(Sr.copy(this),e),Math.round(rt(Sr.r*255,0,255))*65536+Math.round(rt(Sr.g*255,0,255))*256+Math.round(rt(Sr.b*255,0,255))}getHexString(e=Ue){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=zt.workingColorSpace){zt.workingToColorSpace(Sr.copy(this),t);let n=Sr.r,r=Sr.g,i=Sr.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=zt.workingColorSpace){return zt.workingToColorSpace(Sr.copy(this),t),e.r=Sr.r,e.g=Sr.g,e.b=Sr.b,e}getStyle(e=Ue){zt.workingToColorSpace(Sr.copy(this),e);let t=Sr.r,n=Sr.g,r=Sr.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(vr),this.setHSL(vr.h+e,vr.s+t,vr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(vr),e.getHSL(yr);let n=st(vr.h,yr.h,t),r=st(vr.s,yr.s,t),i=st(vr.l,yr.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sr=new xr;xr.NAMES=_r;var Cr=0,wr=class extends Ze{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cr++}),this.uuid=nt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xr(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qe,this.stencilZFail=qe,this.stencilZPass=qe,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Tr=class extends wr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new xr(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Er=new I,Dr=new F,Or=0,kr=class{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Or++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Je,this.updateRanges=[],this.gpuType=b,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Dr.fromBufferAttribute(this,t),Dr.applyMatrix3(e),this.setXY(t,Dr.x,Dr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Er.fromBufferAttribute(this,t),Er.applyMatrix3(e),this.setXYZ(t,Er.x,Er.y,Er.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Er.fromBufferAttribute(this,t),Er.applyMatrix4(e),this.setXYZ(t,Er.x,Er.y,Er.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Er.fromBufferAttribute(this,t),Er.applyNormalMatrix(e),this.setXYZ(t,Er.x,Er.y,Er.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Er.fromBufferAttribute(this,t),Er.transformDirection(e),this.setXYZ(t,Er.x,Er.y,Er.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=St(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ct(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=St(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=St(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=St(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=St(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),r=Ct(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),r=Ct(r,this.array),i=Ct(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}},Ar=class extends kr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},jr=class extends kr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Mr=class extends kr{constructor(e,t,n){super(new Float32Array(e),t,n)}},Nr=0,Pr=new kn,Fr=new nr,Ir=new I,Lr=new tn,Rr=new tn,zr=new I,Br=class e extends Ze{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nr++}),this.uuid=nt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(At(e)?jr:Ar)(e,1):e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Ot().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Pr.makeRotationFromQuaternion(e),this.applyMatrix4(Pr),this}rotateX(e){return Pr.makeRotationX(e),this.applyMatrix4(Pr),this}rotateY(e){return Pr.makeRotationY(e),this.applyMatrix4(Pr),this}rotateZ(e){return Pr.makeRotationZ(e),this.applyMatrix4(Pr),this}translate(e,t,n){return Pr.makeTranslation(e,t,n),this.applyMatrix4(Pr),this}scale(e,t,n){return Pr.makeScale(e,t,n),this.applyMatrix4(Pr),this}lookAt(e){return Fr.lookAt(e),Fr.updateMatrix(),this.applyMatrix4(Fr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ir).negate(),this.translate(Ir.x,Ir.y,Ir.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Mr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&console.warn(`THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)console.error(`THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Lr.setFromBufferAttribute(n),this.morphTargetsRelative?(zr.addVectors(this.boundingBox.min,Lr.min),this.boundingBox.expandByPoint(zr),zr.addVectors(this.boundingBox.max,Lr.max),this.boundingBox.expandByPoint(zr)):(this.boundingBox.expandByPoint(Lr.min),this.boundingBox.expandByPoint(Lr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error(`THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)console.error(`THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new I,1/0);else if(e){let n=this.boundingSphere.center;if(Lr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Rr.setFromBufferAttribute(n),this.morphTargetsRelative?(zr.addVectors(Lr.min,Rr.min),Lr.expandByPoint(zr),zr.addVectors(Lr.max,Rr.max),Lr.expandByPoint(zr)):(Lr.expandByPoint(Rr.min),Lr.expandByPoint(Rr.max))}Lr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)zr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(zr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)zr.fromBufferAttribute(a,t),o&&(Ir.fromBufferAttribute(e,t),zr.add(Ir)),r=Math.max(r,n.distanceToSquared(zr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error(`THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv;this.hasAttribute(`tangent`)===!1&&this.setAttribute(`tangent`,new kr(new Float32Array(4*n.count),4));let a=this.getAttribute(`tangent`),o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new I,s[e]=new I;let c=new I,l=new I,u=new I,d=new F,f=new F,p=new F,m=new I,h=new I;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new I,y=new I,b=new I,x=new I;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0)n=new kr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new I,i=new I,a=new I,o=new I,s=new I,c=new I,l=new I,u=new I;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)zr.fromBufferAttribute(e,t),zr.normalize(),e.setXYZ(t,zr.x,zr.y,zr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new kr(a,r,i)}if(this.index===null)return console.warn(`THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:`dispose`})}},Vr=new kn,Hr=new On,Ur=new bn,Wr=new I,Gr=new I,Kr=new I,qr=new I,Jr=new I,Yr=new I,Xr=new I,Zr=new I,Qr=class extends nr{constructor(e=new Br,t=new Tr){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Yr.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Jr.fromBufferAttribute(s,e),a?Yr.addScaledVector(Jr,r):Yr.addScaledVector(Jr.sub(t),r))}t.add(Yr)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ur.copy(n.boundingSphere),Ur.applyMatrix4(i),Hr.copy(e.ray).recast(e.near),Ur.containsPoint(Hr.origin)===!1&&(Hr.intersectSphere(Ur,Wr)===null||Hr.origin.distanceToSquared(Wr)>(e.far-e.near)**2)||(Vr.copy(i).invert(),Hr.copy(e.ray).applyMatrix4(Vr),(n.boundingBox===null||Hr.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Hr)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=ei(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=ei(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=ei(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=ei(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function $r(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Zr.copy(s),Zr.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Zr);return l<n.near||l>n.far?null:{distance:l,point:Zr.clone(),object:e}}function ei(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Gr),e.getVertexPosition(c,Kr),e.getVertexPosition(l,qr);let u=$r(e,t,n,r,Gr,Kr,qr,Xr);if(u){let e=new I;gr.getBarycoord(Xr,Gr,Kr,qr,e),i&&(u.uv=gr.getInterpolatedAttribute(i,s,c,l,e,new F)),a&&(u.uv1=gr.getInterpolatedAttribute(a,s,c,l,e,new F)),o&&(u.normal=gr.getInterpolatedAttribute(o,s,c,l,e,new I),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new I,materialIndex:0};gr.getNormal(Gr,Kr,qr,t.normal),u.face=t,u.barycoord=e}return u}var ti=class e extends Br{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Mr(c,3)),this.setAttribute(`normal`,new Mr(l,3)),this.setAttribute(`uv`,new Mr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new I;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ni(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone():Array.isArray(i)?t[n][r]=i.slice():t[n][r]=i}}return t}function ri(e){let t={};for(let n=0;n<e.length;n++){let r=ni(e[n]);for(let e in r)t[e]=r[e]}return t}function ii(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function ai(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:zt.workingColorSpace}var oi={clone:ni,merge:ri},si=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ci=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,li=class extends wr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=si,this.fragmentShader=ci,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ni(e.uniforms),this.uniformsGroups=ii(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ui=class extends nr{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new kn,this.projectionMatrix=new kn,this.projectionMatrixInverse=new kn,this.coordinateSystem=Xe,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},di=new I,fi=new F,pi=new F,mi=class extends ui{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=tt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(et*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tt*2*Math.atan(Math.tan(et*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(di.x,di.y).multiplyScalar(-e/di.z),di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(di.x,di.y).multiplyScalar(-e/di.z)}getViewSize(e,t){return this.getViewBounds(e,fi,pi),t.subVectors(pi,fi)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(et*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},hi=-90,gi=1,_i=class extends nr{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new mi(hi,gi,e,t);r.layers=this.layers,this.add(r);let i=new mi(hi,gi,e,t);i.layers=this.layers,this.add(i);let a=new mi(hi,gi,e,t);a.layers=this.layers,this.add(a);let o=new mi(hi,gi,e,t);o.layers=this.layers,this.add(o);let s=new mi(hi,gi,e,t);s.layers=this.layers,this.add(s);let c=new mi(hi,gi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,i),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,s),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},vi=class extends Yt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},yi=class extends Qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new vi(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new ti(5,5,5),i=new li({name:`CubemapFromEquirect`,uniforms:ni(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Qr(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=d),new _i(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},bi=class extends nr{constructor(){super(),this.isGroup=!0,this.type=`Group`}},xi={type:`move`},Si=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new bi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ci=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new xr(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},wi=class extends nr{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ti=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Je,this.updateRanges=[],this.version=0,this.uuid=nt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=nt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=nt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ei=new I,Di=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ei.fromBufferAttribute(this,t),Ei.applyMatrix4(e),this.setXYZ(t,Ei.x,Ei.y,Ei.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ei.fromBufferAttribute(this,t),Ei.applyNormalMatrix(e),this.setXYZ(t,Ei.x,Ei.y,Ei.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ei.fromBufferAttribute(this,t),Ei.transformDirection(e),this.setXYZ(t,Ei.x,Ei.y,Ei.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=St(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ct(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=St(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=St(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=St(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=St(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),r=Ct(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),r=Ct(r,this.array),i=Ct(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){console.log(`THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new kr(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log(`THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Oi=class extends wr{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new xr(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ki,Ai=new I,ji=new I,Mi=new I,Ni=new F,Pi=new F,Fi=new kn,Ii=new I,Li=new I,Ri=new I,zi=new F,Bi=new F,Vi=new F,Hi=class extends nr{constructor(e=new Oi){if(super(),this.isSprite=!0,this.type=`Sprite`,ki===void 0){ki=new Br;let e=new Ti(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);ki.setIndex([0,1,2,0,2,3]),ki.setAttribute(`position`,new Di(e,3,0,!1)),ki.setAttribute(`uv`,new Di(e,2,3,!1))}this.geometry=ki,this.material=e,this.center=new F(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error(`THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),ji.setFromMatrixScale(this.matrixWorld),Fi.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Mi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ji.multiplyScalar(-Mi.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;Ui(Ii.set(-.5,-.5,0),Mi,a,ji,r,i),Ui(Li.set(.5,-.5,0),Mi,a,ji,r,i),Ui(Ri.set(.5,.5,0),Mi,a,ji,r,i),zi.set(0,0),Bi.set(1,0),Vi.set(1,1);let o=e.ray.intersectTriangle(Ii,Li,Ri,!1,Ai);if(o===null&&(Ui(Li.set(-.5,.5,0),Mi,a,ji,r,i),Bi.set(0,1),o=e.ray.intersectTriangle(Ii,Ri,Li,!1,Ai),o===null))return;let s=e.ray.origin.distanceTo(Ai);s<e.near||s>e.far||t.push({distance:s,point:Ai.clone(),uv:gr.getInterpolation(Ai,Ii,Li,Ri,zi,Bi,Vi,new F),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Ui(e,t,n,r,i,a){Ni.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Pi.copy(Ni):(Pi.x=a*Ni.x-i*Ni.y,Pi.y=i*Ni.x+a*Ni.y),e.copy(t),e.x+=Pi.x,e.y+=Pi.y,e.applyMatrix4(Fi)}var Wi=new I,Gi=new Xt,Ki=new Xt,qi=new I,Ji=new kn,Yi=new I,Xi=new bn,Zi=new kn,Qi=new On,$i=class extends Qr{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=i,this.bindMatrix=new kn,this.bindMatrixInverse=new kn,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new tn),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Yi),this.boundingBox.expandByPoint(Yi)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new bn),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Yi),this.boundingSphere.expandByPoint(Yi)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xi.copy(this.boundingSphere),Xi.applyMatrix4(r),e.ray.intersectsSphere(Xi)!==!1&&(Zi.copy(r).invert(),Qi.copy(e.ray).applyMatrix4(Zi),(this.boundingBox===null||Qi.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,Qi)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Xt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn(`THREE.SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Gi.fromBufferAttribute(r.attributes.skinIndex,e),Ki.fromBufferAttribute(r.attributes.skinWeight,e),Wi.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let e=0;e<4;e++){let r=Ki.getComponent(e);if(r!==0){let i=Gi.getComponent(e);Ji.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(qi.copy(Wi).applyMatrix4(Ji),r)}}return t.applyMatrix4(this.bindMatrixInverse)}},ea=class extends nr{constructor(){super(),this.isBone=!0,this.type=`Bone`}},ta=class extends Yt{constructor(e=null,t=1,n=1,r,i,a,o,s,l=c,u=c,d,f){super(null,a,o,s,l,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},na=new kn,ra=new kn,ia=class e{constructor(e=[],t=[]){this.uuid=nt(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn(`THREE.Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new kn)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new kn;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:ra;na.multiplyMatrices(i,t[r]),na.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ta(t,e,e,O,b);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(console.warn(`THREE.Skeleton: No bone found with UUID:`,r),i=new ea),this.bones.push(i),this.boneInverses.push(new kn().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},aa=class extends kr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},oa=new kn,sa=new kn,ca=[],la=new tn,ua=new kn,da=new Qr,fa=new bn,pa=class extends Qr{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new aa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ua)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new tn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,oa),la.copy(e.boundingBox).applyMatrix4(oa),this.boundingBox.union(la)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new bn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,oa),fa.copy(e.boundingSphere).applyMatrix4(oa),this.boundingSphere.union(fa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(da.geometry=this.geometry,da.material=this.material,da.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fa.copy(this.boundingSphere),fa.applyMatrix4(n),e.ray.intersectsSphere(fa)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,oa),sa.multiplyMatrices(n,oa),da.matrixWorld=sa,da.raycast(e,ca);for(let e=0,n=ca.length;e<n;e++){let n=ca[e];n.instanceId=i,n.object=this,t.push(n)}ca.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new aa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ta(new Float32Array(r*this.count),r,this.count,A,b));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;i[s]=o,i.set(n,s+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:`dispose`}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ma=new I,ha=new I,ga=new Ot,_a=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ma.subVectors(n,t).cross(ha.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ma),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let i=-(e.start.dot(this.normal)+this.constant)/r;return i<0||i>1?null:t.copy(e.start).addScaledVector(n,i)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ga.getNormalMatrix(e),r=this.coplanarPoint(ma).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},va=new bn,ya=new F(.5,.5),ba=new I,xa=class{constructor(e=new _a,t=new _a,n=new _a,r=new _a,i=new _a,a=new _a){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Xe,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),va.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),va.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(va)}intersectsSprite(e){return va.center.set(0,0,0),va.radius=.7071067811865476+ya.distanceTo(e.center),va.applyMatrix4(e.matrixWorld),this.intersectsSphere(va)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ba.x=r.normal.x>0?e.max.x:e.min.x,ba.y=r.normal.y>0?e.max.y:e.min.y,ba.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ba)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Sa=class extends wr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new xr(16777215),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ca=new I,wa=new I,Ta=new kn,Ea=new On,Da=new bn,Oa=new I,ka=new I,Aa=class extends nr{constructor(e=new Br,t=new Sa){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Ca.fromBufferAttribute(t,e-1),wa.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Ca.distanceTo(wa);e.setAttribute(`lineDistance`,new Mr(n,1))}else console.warn(`THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Da.copy(n.boundingSphere),Da.applyMatrix4(r),Da.radius+=i,e.ray.intersectsSphere(Da)===!1)return;Ta.copy(r).invert(),Ea.copy(e.ray).applyMatrix4(Ta);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=ja(this,e,Ea,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=ja(this,e,Ea,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=ja(this,e,Ea,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=ja(this,e,Ea,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ja(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Ca.fromBufferAttribute(s,i),wa.fromBufferAttribute(s,a),n.distanceSqToSegment(Ca,wa,Oa,ka)>r)return;Oa.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Oa);if(!(c<t.near||c>t.far))return{distance:c,point:ka.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Ma=new I,Na=new I,Pa=class extends Aa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Ma.fromBufferAttribute(t,e),Na.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Ma.distanceTo(Na);e.setAttribute(`lineDistance`,new Mr(n,1))}else console.warn(`THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},Fa=class extends Aa{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},Ia=class extends wr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new xr(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},La=new kn,Ra=new On,za=new bn,Ba=new I,Va=class extends nr{constructor(e=new Br,t=new Ia){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),za.copy(n.boundingSphere),za.applyMatrix4(r),za.radius+=i,e.ray.intersectsSphere(za)===!1)return;La.copy(r).invert(),Ra.copy(e.ray).applyMatrix4(La);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Ba.fromBufferAttribute(l,n),Ha(Ba,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Ba.fromBufferAttribute(l,a),Ha(Ba,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Ha(e,t,n,r,i,a,o){let s=Ra.distanceSqToPoint(e);if(s<n){let n=new I;Ra.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ua=class extends Yt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Wa=class extends Yt{constructor(e,t,n=y,r,i,a,o=c,s=c,l,u=k,d=1){if(u!==1026&&u!==1027)throw Error(`DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,a,o,s,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Gt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ga=class extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ka=class e extends Br{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new I,l=new F;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Mr(a,3)),this.setAttribute(`normal`,new Mr(o,3)),this.setAttribute(`uv`,new Mr(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},qa=class e extends Br{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new Mr(u,3)),this.setAttribute(`normal`,new Mr(d,3)),this.setAttribute(`uv`,new Mr(f,2));function _(){let a=new I,_=new I,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new F,m=new I,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ja=class e extends Br{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new Mr(i,3)),this.setAttribute(`normal`,new Mr(i.slice(),3)),this.setAttribute(`uv`,new Mr(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new I,r=new I,i=new I;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new I;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new I;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new I,t=new I,n=new I,r=new I,o=new F,s=new F,c=new F;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.details)}},Ya=class e extends Ja{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Xa=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn(`THREE.Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new F:new I);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new I,r=[],i=[],a=[],o=new I,s=new kn;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new I)}i[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(rt(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(rt(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Za=class extends Xa{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new F){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Qa=class extends Za{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function $a(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var eo=new I,to=new $a,no=new $a,ro=new $a,io=class extends Xa{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new I){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(eo.subVectors(r[0],r[1]).add(r[0]),c=eo);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(eo.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=eo),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),to.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),no.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),ro.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(to.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),no.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),ro.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(to.calc(s),no.calc(s),ro.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new I().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ao(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function oo(e,t){let n=1-e;return n*n*t}function so(e,t){return 2*(1-e)*e*t}function co(e,t){return e*e*t}function lo(e,t,n,r){return oo(e,t)+so(e,n)+co(e,r)}function uo(e,t){let n=1-e;return n*n*n*t}function fo(e,t){let n=1-e;return 3*n*n*e*t}function po(e,t){return 3*(1-e)*e*e*t}function mo(e,t){return e*e*e*t}function ho(e,t,n,r,i){return uo(e,t)+fo(e,n)+po(e,r)+mo(e,i)}var go=class extends Xa{constructor(e=new F,t=new F,n=new F,r=new F){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new F){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ho(e,r.x,i.x,a.x,o.x),ho(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_o=class extends Xa{constructor(e=new I,t=new I,n=new I,r=new I){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new I){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ho(e,r.x,i.x,a.x,o.x),ho(e,r.y,i.y,a.y,o.y),ho(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vo=class extends Xa{constructor(e=new F,t=new F){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yo=class extends Xa{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bo=class extends Xa{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(lo(e,r.x,i.x,a.x),lo(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xo=class extends Xa{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(lo(e,r.x,i.x,a.x),lo(e,r.y,i.y,a.y),lo(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},So=Object.freeze({__proto__:null,ArcCurve:Qa,CatmullRomCurve3:io,CubicBezierCurve:go,CubicBezierCurve3:_o,EllipseCurve:Za,LineCurve:vo,LineCurve3:yo,QuadraticBezierCurve:bo,QuadraticBezierCurve3:xo,SplineCurve:class extends Xa{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new F){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(ao(o,s.x,c.x,l.x,u.x),ao(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new F().fromArray(n))}return this}}}),Co=class e extends Ja{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},wo=class e extends Br{constructor(e=[new F(0,-.5),new F(.5,0),new F(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=rt(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new I,d=new F,f=new I,p=new I,m=new I,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new Mr(a,3)),this.setAttribute(`uv`,new Mr(o,2)),this.setAttribute(`normal`,new Mr(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},To=class e extends Ja{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Eo=class e extends Br{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Mr(p,3)),this.setAttribute(`normal`,new Mr(m,3)),this.setAttribute(`uv`,new Mr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Do=class e extends Br{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new I,p=new F;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new Mr(s,3)),this.setAttribute(`normal`,new Mr(c,3)),this.setAttribute(`uv`,new Mr(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Oo=class e extends Br{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new I,d=new I,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=0;f===0&&a===0?v=.5/t:f===n&&s===Math.PI&&(v=-.5/t);for(let n=0;n<=t;n++){let s=n/t;u.x=-e*Math.cos(r+s*i)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(r+s*i)*Math.sin(a+_*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(s+v,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Mr(p,3)),this.setAttribute(`normal`,new Mr(m,3)),this.setAttribute(`uv`,new Mr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ko=class e extends Br{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],s=[],c=[],l=new I,u=new I,d=new I;for(let a=0;a<=n;a++)for(let f=0;f<=r;f++){let p=f/r*i,m=a/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(p),u.y=(e+t*Math.cos(m))*Math.sin(p),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),l.x=e*Math.cos(p),l.y=e*Math.sin(p),d.subVectors(u,l).normalize(),s.push(d.x,d.y,d.z),c.push(f/r),c.push(a/n)}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,o=(r+1)*(e-1)+t,s=(r+1)*e+t;a.push(n,i,s),a.push(i,o,s)}this.setIndex(a),this.setAttribute(`position`,new Mr(o,3)),this.setAttribute(`normal`,new Mr(s,3)),this.setAttribute(`uv`,new Mr(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},Ao=class e extends Br{constructor(e=new xo(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,s=new I,c=new F,l=new I,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new Mr(u,3)),this.setAttribute(`normal`,new Mr(d,3)),this.setAttribute(`uv`,new Mr(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new So[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},jo=class extends wr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new xr(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xr(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new F(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Mo=class extends jo{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new F(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return rt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new xr(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xr(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xr(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},No=class extends wr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new xr(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xr(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new F(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Po=class extends wr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Ve,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fo=class extends wr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Io(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Lo(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ro(e){function t(t,n){return e[t]-e[n]}let n=e.length,r=Array(n);for(let e=0;e!==n;++e)r[e]=e;return r.sort(t),r}function zo(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function Bo(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do o=a[r],o!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do o=a[r],o!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do o=a[r],o!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}var Vo=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`call to abstract method`)}intervalChanged_(){}},Ho=class extends Vo{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Le,endingEnd:Le}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Re:i=e,o=2*t-n;break;case ze:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Re:a=e,s=2*n-t;break;case ze:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Uo=class extends Vo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Wo=class extends Vo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Go=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Io(t,this.TimeBufferType),this.values=Io(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Io(e.times,Array),values:Io(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Wo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Uo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ho(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Pe:t=this.InterpolantFactoryMethodDiscrete;break;case Fe:t=this.InterpolantFactoryMethodLinear;break;case Ie:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return console.warn(`THREE.KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pe;case this.InterpolantFactoryMethodLinear:return Fe;case this.InterpolantFactoryMethodSmooth:return Ie}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error(`THREE.KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(console.error(`THREE.KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){console.error(`THREE.KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){console.error(`THREE.KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Lo(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){console.error(`THREE.KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ie,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Go.prototype.ValueTypeName=``,Go.prototype.TimeBufferType=Float32Array,Go.prototype.ValueBufferType=Float32Array,Go.prototype.DefaultInterpolation=Fe;var Ko=class extends Go{constructor(e,t,n){super(e,t,n)}};Ko.prototype.ValueTypeName=`bool`,Ko.prototype.ValueBufferType=Array,Ko.prototype.DefaultInterpolation=Pe,Ko.prototype.InterpolantFactoryMethodLinear=void 0,Ko.prototype.InterpolantFactoryMethodSmooth=void 0;var qo=class extends Go{constructor(e,t,n,r){super(e,t,n,r)}};qo.prototype.ValueTypeName=`color`;var Jo=class extends Go{constructor(e,t,n,r){super(e,t,n,r)}};Jo.prototype.ValueTypeName=`number`;var Yo=class extends Vo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Tt.slerpFlat(i,0,a,c-o,a,c,s);return i}},Xo=class extends Go{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Yo(this.times,this.values,this.getValueSize(),e)}};Xo.prototype.ValueTypeName=`quaternion`,Xo.prototype.InterpolantFactoryMethodSmooth=void 0;var Zo=class extends Go{constructor(e,t,n){super(e,t,n)}};Zo.prototype.ValueTypeName=`string`,Zo.prototype.ValueBufferType=Array,Zo.prototype.DefaultInterpolation=Pe,Zo.prototype.InterpolantFactoryMethodLinear=void 0,Zo.prototype.InterpolantFactoryMethodSmooth=void 0;var Qo=class extends Go{constructor(e,t,n,r){super(e,t,n,r)}};Qo.prototype.ValueTypeName=`vector`;var $o=class{constructor(e=``,t=-1,n=[],r=Be){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=nt(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(ts(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(Go.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=Ro(o);o=zo(o,1,c),s=zo(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new Jo(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let t=e;n=t.geometry&&t.geometry.animations||t.animations}for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}static parseAnimation(e,t){if(console.warn(`THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185`),!e)return console.error(`THREE.AnimationClip: No animation in JSONLoader data.`),null;let n=function(e,t,n,r,i){if(n.length!==0){let a=[],o=[];Bo(n,a,o,r),a.length!==0&&i.push(new e(t,a,o))}},r=[],i=e.name||`default`,a=e.fps||30,o=e.blendMode,s=e.length||-1,c=e.hierarchy||[];for(let e=0;e<c.length;e++){let i=c[e].keys;if(i&&i.length!==0){if(i[0].morphTargets){let e={},t=0;for(;t<i.length;t++)if(i[t].morphTargets)for(let n=0;n<i[t].morphTargets.length;n++)e[i[t].morphTargets[n]]=-1;for(let n in e){let e=[],a=[];for(let r=0;r!==i[t].morphTargets.length;++r){let r=i[t];e.push(r.time),a.push(+(r.morphTarget===n))}r.push(new Jo(`.morphTargetInfluence[`+n+`]`,e,a))}s=e.length*a}else{let a=`.bones[`+t[e].name+`]`;n(Qo,a+`.position`,i,`pos`,r),n(Xo,a+`.quaternion`,i,`rot`,r),n(Qo,a+`.scale`,i,`scl`,r)}}}return r.length===0?null:new this(i,s,r,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function es(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return Jo;case`vector`:case`vector2`:case`vector3`:case`vector4`:return Qo;case`color`:return qo;case`quaternion`:return Xo;case`bool`:case`boolean`:return Ko;case`string`:return Zo}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}function ts(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=es(e.type);if(e.times===void 0){let t=[],n=[];Bo(e.keys,t,n,`value`),e.times=t,e.values=n}return t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e)}var ns={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(this.files[e]=t)},get:function(e){if(this.enabled!==!1)return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}},rs=class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},is=new rs,as=class{constructor(e){this.manager=e===void 0?is:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};as.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var os={},ss=class extends Error{constructor(e,t){super(e),this.response=t}},cs=class extends as{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=ns.get(`file:${e}`);if(i!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0),i;if(os[e]!==void 0){os[e].push({onLoad:t,onProgress:n,onError:r});return}os[e]=[],os[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&console.warn(`THREE.FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=os[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new ss(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{ns.add(`file:${e}`,t);let n=os[e];delete os[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=os[e];if(n===void 0)throw this.manager.itemError(e),t;delete os[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},ls=new WeakMap,us=class extends as{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=ns.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=ls.get(a);e===void 0&&(e=[],ls.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=jt(`img`);function s(){l(),t&&t(this);let n=ls.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}ls.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),ns.remove(`image:${e}`);let n=ls.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}ls.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ns.add(`image:${e}`,o),i.manager.itemStart(e),o.src=e,o}},ds=class extends as{constructor(e){super(e)}load(e,t,n,r){let i=new Yt,a=new us(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},fs=class extends nr{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new xr(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ps=class extends fs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(nr.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xr(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ms=new kn,hs=new I,gs=new I,_s=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new F(512,512),this.mapType=m,this.map=null,this.mapPass=null,this.matrix=new kn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xa,this._frameExtents=new F(1,1),this._viewportCount=1,this._viewports=[new Xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;hs.setFromMatrixPosition(e.matrixWorld),t.position.copy(hs),gs.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(gs),t.updateMatrixWorld(),ms.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ms,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ms)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},vs=class extends _s{constructor(){super(new mi(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=tt*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ys=class extends fs{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(nr.DEFAULT_UP),this.updateMatrix(),this.target=new nr,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new vs}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},bs=new kn,xs=new I,Ss=new I,Cs=class extends _s{constructor(){super(new mi(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new F(4,2),this._viewportCount=6,this._viewports=[new Xt(2,1,1,1),new Xt(0,1,1,1),new Xt(3,1,1,1),new Xt(1,1,1,1),new Xt(3,0,1,1),new Xt(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,i=e.distance||n.far;i!==n.far&&(n.far=i,n.updateProjectionMatrix()),xs.setFromMatrixPosition(e.matrixWorld),n.position.copy(xs),Ss.copy(n.position),Ss.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ss),n.updateMatrixWorld(),r.makeTranslation(-xs.x,-xs.y,-xs.z),bs.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bs,n.coordinateSystem,n.reversedDepth)}},ws=class extends fs{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Cs}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ts=class extends ui{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Es=class extends _s{constructor(){super(new Ts(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ds=class extends fs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(nr.DEFAULT_UP),this.updateMatrix(),this.target=new nr,this.shadow=new Es}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Os=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},ks=new WeakMap,As=class extends as{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&console.warn(`THREE.ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&console.warn(`THREE.ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=ns.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{if(ks.has(a)===!0)r&&r(ks.get(a)),i.manager.itemError(e),i.manager.itemEnd(e);else return t&&t(n),i.manager.itemEnd(e),n});return}return setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin===`anonymous`?`same-origin`:`include`,o.headers=this.requestHeader,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign(i.options,{colorSpaceConversion:`none`}))}).then(function(n){return ns.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),ks.set(s,t),ns.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});ns.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},js=class extends mi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Ms=`\\[\\]\\.:\\/`,Ns=RegExp(`[\\[\\]\\.:\\/]`,`g`),Ps=`[^\\[\\]\\.:\\/]`,Fs=`[^`+Ms.replace(`\\.`,``)+`]`,Is=`((?:WC+[\\/:])*)`.replace(`WC`,Ps),Ls=`(WCOD+)?`.replace(`WCOD`,Fs),Rs=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Ps),zs=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Ps),Bs=RegExp(`^`+Is+Ls+Rs+zs+`$`),Vs=[`material`,`materials`,`bones`,`map`],Hs=class{constructor(e,t,n){let r=n||Us.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Us=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Ns,``)}static parseTrackName(e){let t=Bs.exec(e);if(t===null)throw Error(`PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Vs.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn(`THREE.PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){console.error(`THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){console.error(`THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){console.error(`THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error(`THREE.PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){console.error(`THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;console.error(`THREE.PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Us.Composite=Hs,Us.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Us.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Us.prototype.GetterByBindingType=[Us.prototype._getValue_direct,Us.prototype._getValue_array,Us.prototype._getValue_arrayElement,Us.prototype._getValue_toArray],Us.prototype.SetterByBindingTypeAndVersioning=[[Us.prototype._setValue_direct,Us.prototype._setValue_direct_setNeedsUpdate,Us.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Us.prototype._setValue_array,Us.prototype._setValue_array_setNeedsUpdate,Us.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Us.prototype._setValue_arrayElement,Us.prototype._setValue_arrayElement_setNeedsUpdate,Us.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Us.prototype._setValue_fromArray,Us.prototype._setValue_fromArray_setNeedsUpdate,Us.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function Ws(e,t,n,r){let i=Gs(r);switch(n){case D:return e*t;case A:return e*t/i.components*i.byteLength;case j:return e*t/i.components*i.byteLength;case ne:return e*t*2/i.components*i.byteLength;case M:return e*t*2/i.components*i.byteLength;case ee:return e*t*3/i.components*i.byteLength;case O:return e*t*4/i.components*i.byteLength;case N:return e*t*4/i.components*i.byteLength;case re:case ie:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ae:case oe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ce:case ue:return Math.max(e,16)*Math.max(t,8)/4;case se:case le:return Math.max(e,8)*Math.max(t,8)/2;case de:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case pe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ge:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case P:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case De:case Oe:case ke:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ae:case je:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Me:case Ne:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Gs(e){switch(e){case m:case h:return{byteLength:1,components:1};case _:case g:case x:return{byteLength:2,components:1};case S:case C:return{byteLength:2,components:4};case y:case v:case b:return{byteLength:4,components:1};case T:case E:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`180`}})),typeof window<`u`&&(window.__THREE__?console.warn(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`180`);function Ks(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function qs(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Js={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT )
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN )
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;

		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distanceRGBA_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},L={common:{diffuse:{value:new xr(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new F(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xr(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xr(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new xr(16777215)},opacity:{value:1},center:{value:new F(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},Ys={basic:{uniforms:ri([L.common,L.specularmap,L.envmap,L.aomap,L.lightmap,L.fog]),vertexShader:Js.meshbasic_vert,fragmentShader:Js.meshbasic_frag},lambert:{uniforms:ri([L.common,L.specularmap,L.envmap,L.aomap,L.lightmap,L.emissivemap,L.bumpmap,L.normalmap,L.displacementmap,L.fog,L.lights,{emissive:{value:new xr(0)}}]),vertexShader:Js.meshlambert_vert,fragmentShader:Js.meshlambert_frag},phong:{uniforms:ri([L.common,L.specularmap,L.envmap,L.aomap,L.lightmap,L.emissivemap,L.bumpmap,L.normalmap,L.displacementmap,L.fog,L.lights,{emissive:{value:new xr(0)},specular:{value:new xr(1118481)},shininess:{value:30}}]),vertexShader:Js.meshphong_vert,fragmentShader:Js.meshphong_frag},standard:{uniforms:ri([L.common,L.envmap,L.aomap,L.lightmap,L.emissivemap,L.bumpmap,L.normalmap,L.displacementmap,L.roughnessmap,L.metalnessmap,L.fog,L.lights,{emissive:{value:new xr(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Js.meshphysical_vert,fragmentShader:Js.meshphysical_frag},toon:{uniforms:ri([L.common,L.aomap,L.lightmap,L.emissivemap,L.bumpmap,L.normalmap,L.displacementmap,L.gradientmap,L.fog,L.lights,{emissive:{value:new xr(0)}}]),vertexShader:Js.meshtoon_vert,fragmentShader:Js.meshtoon_frag},matcap:{uniforms:ri([L.common,L.bumpmap,L.normalmap,L.displacementmap,L.fog,{matcap:{value:null}}]),vertexShader:Js.meshmatcap_vert,fragmentShader:Js.meshmatcap_frag},points:{uniforms:ri([L.points,L.fog]),vertexShader:Js.points_vert,fragmentShader:Js.points_frag},dashed:{uniforms:ri([L.common,L.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Js.linedashed_vert,fragmentShader:Js.linedashed_frag},depth:{uniforms:ri([L.common,L.displacementmap]),vertexShader:Js.depth_vert,fragmentShader:Js.depth_frag},normal:{uniforms:ri([L.common,L.bumpmap,L.normalmap,L.displacementmap,{opacity:{value:1}}]),vertexShader:Js.meshnormal_vert,fragmentShader:Js.meshnormal_frag},sprite:{uniforms:ri([L.sprite,L.fog]),vertexShader:Js.sprite_vert,fragmentShader:Js.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Js.background_vert,fragmentShader:Js.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:Js.backgroundCube_vert,fragmentShader:Js.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Js.cube_vert,fragmentShader:Js.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Js.equirect_vert,fragmentShader:Js.equirect_frag},distanceRGBA:{uniforms:ri([L.common,L.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Js.distanceRGBA_vert,fragmentShader:Js.distanceRGBA_frag},shadow:{uniforms:ri([L.lights,L.fog,{color:{value:new xr(0)},opacity:{value:1}}]),vertexShader:Js.shadow_vert,fragmentShader:Js.shadow_frag}};Ys.physical={uniforms:ri([Ys.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new F(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new xr(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new F},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new xr(0)},specularColor:{value:new xr(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new F},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:Js.meshphysical_vert,fragmentShader:Js.meshphysical_frag};var Xs={r:0,b:0,g:0},Zs=new zn,Qs=new kn;function $s(e,t,n,r,i,a,o){let s=new xr(0),c=a===!0?0:1,l,u,d=null,f=0,p=null;function m(e){let r=e.isScene===!0?e.background:null;return r&&r.isTexture&&(r=(e.backgroundBlurriness>0?n:t).get(r)),r}function h(t){let n=!1,i=m(t);i===null?_(s,c):i&&i.isColor&&(_(i,1),n=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?r.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(e.autoClear||n)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(t,n){let r=m(n);r&&(r.isCubeTexture||r.mapping===306)?(u===void 0&&(u=new Qr(new ti(1,1,1),new li({name:`BackgroundCubeMaterial`,uniforms:ni(Ys.backgroundCube.uniforms),vertexShader:Ys.backgroundCube.vertexShader,fragmentShader:Ys.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Zs.copy(n.backgroundRotation),Zs.x*=-1,Zs.y*=-1,Zs.z*=-1,r.isCubeTexture&&r.isRenderTargetTexture===!1&&(Zs.y*=-1,Zs.z*=-1),u.material.uniforms.envMap.value=r,u.material.uniforms.flipEnvMap.value=r.isCubeTexture&&r.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Qs.makeRotationFromEuler(Zs)),u.material.toneMapped=zt.getTransfer(r.colorSpace)!==Ke,(d!==r||f!==r.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null)):r&&r.isTexture&&(l===void 0&&(l=new Qr(new Eo(2,2),new li({name:`BackgroundMaterial`,uniforms:ni(Ys.background.uniforms),vertexShader:Ys.background.vertexShader,fragmentShader:Ys.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=r,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.toneMapped=zt.getTransfer(r.colorSpace)!==Ke,r.matrixAutoUpdate===!0&&r.updateMatrix(),l.material.uniforms.uvTransform.value.copy(r.matrix),(d!==r||f!==r.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null))}function _(t,n){t.getRGB(Xs,ai(e)),r.buffers.color.setClear(Xs.r,Xs.g,Xs.b,n,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,_(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,_(s,c)},render:h,addToRenderList:g,dispose:v}}function ec(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n){let i=n.wireframe===!0,a=r[e.id];a===void 0&&(a={},r[e.id]=a);let o=a[t.id];o===void 0&&(o={},a[t.id]=o);let s=o[i];return s===void 0&&(s=f(c()),o[i]=s),s}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){w();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n)u(n[e].object),delete n[e];delete t[e]}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n)u(n[e].object),delete n[e];delete t[e]}delete r[e.id]}function C(e){for(let t in r){let n=r[t];if(n[e.id]===void 0)continue;let i=n[e.id];for(let e in i)u(i[e].object),delete i[e];delete n[e.id]}}function w(){T(),o=!0,a!==i&&(a=i,l(a.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:w,resetDefaultState:T,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function tc(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}function c(e,i,a,s){if(a===0)return;let c=t.get(`WEBGL_multi_draw`);if(c===null)for(let t=0;t<e.length;t++)o(e[t],i[t],s[t]);else{c.multiDrawArraysInstancedWEBGL(r,e,0,i,0,s,0,a);let t=0;for(let e=0;e<a;e++)t+=i[e]*s[e];n.update(t,r,1)}}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s,this.renderMultiDrawInstances=c}function nc(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(console.warn(`THREE.WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=m>0,S=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,vertexTextures:x,maxSamples:S}}function rc(e){let t=this,n=null,r=0,i=!1,a=!1,o=new _a,s=new Ot,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}function ic(e){let t=new WeakMap;function n(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function r(r){if(r&&r.isTexture){let a=r.mapping;if(a===303||a===304){if(t.has(r)){let e=t.get(r).texture;return n(e,r.mapping)}{let a=r.image;if(a&&a.height>0){let o=new yi(a.height);return o.fromEquirectangularTexture(e,r),t.set(r,o),r.addEventListener(`dispose`,i),n(o.texture,r.mapping)}return null}}}return r}function i(e){let n=e.target;n.removeEventListener(`dispose`,i);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function a(){t=new WeakMap}return{get:r,dispose:a}}var ac=4,oc=[.125,.215,.35,.446,.526,.582],sc=20,cc=new Ts,lc=new xr,uc=null,dc=0,fc=0,pc=!1,mc=(1+Math.sqrt(5))/2,hc=1/mc,gc=[new I(-mc,hc,0),new I(mc,hc,0),new I(-hc,0,mc),new I(hc,0,mc),new I(0,mc,-hc),new I(0,mc,hc),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],_c=new I,vc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=_c}=i;uc=this._renderer.getRenderTarget(),dc=this._renderer.getActiveCubeFace(),fc=this._renderer.getActiveMipmapLevel(),pc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(uc,dc,fc),this._renderer.xr.enabled=pc,e.scissorTest=!1,xc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),uc=this._renderer.getRenderTarget(),dc=this._renderer.getActiveCubeFace(),fc=this._renderer.getActiveMipmapLevel(),pc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:d,minFilter:d,generateMipmaps:!1,type:x,format:O,colorSpace:We,depthBuffer:!1},r=bc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bc(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=yc(r)),this._blurMaterial=Sc(r,e,t)}return r}_compileMaterial(e){let t=new Qr(this._lodPlanes[0],e);this._renderer.compile(t,cc)}_sceneToCubeUV(e,t,n,r,i){let a=new mi(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(lc),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null));let d=new Tr({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1}),f=new Qr(new ti,d),p=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,p=!0):(d.color.copy(lc),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;xc(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(f,a),c.render(e,a)}f.geometry.dispose(),f.material.dispose(),c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=wc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cc());let i=r?this._cubemapMaterial:this._equirectMaterial,a=new Qr(this._lodPlanes[0],i),o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;xc(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,cc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let t=1;t<r;t++){let n=Math.sqrt(this._sigmas[t]*this._sigmas[t]-this._sigmas[t-1]*this._sigmas[t-1]),i=gc[(r-t-1)%gc.length];this._blur(e,t-1,t,n,i)}t.autoClear=n}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&console.error(`blur direction must be either latitudinal or longitudinal!`);let l=new Qr(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):sc;m>sc&&console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${sc}`);let h=[],g=0;for(let e=0;e<sc;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];xc(t,3*v*(r>_-ac?r-_+ac:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,cc)}};function yc(e){let t=[],n=[],r=[],i=e,a=e-ac+1+oc.length;for(let o=0;o<a;o++){let a=2**i;n.push(a);let s=1/a;o>e-ac?s=oc[o-e+ac-1]:o===0&&(s=0),r.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new Br;h.setAttribute(`position`,new kr(f,3)),h.setAttribute(`uv`,new kr(p,2)),h.setAttribute(`faceIndex`,new kr(m,1)),t.push(h),i>ac&&i--}return{lodPlanes:t,sizeLods:n,sigmas:r}}function bc(e,t,n){let r=new Qt(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function xc(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function Sc(e,t,n){let r=new Float32Array(sc),i=new I(0,1,0);return new li({name:`SphericalGaussianBlur`,defines:{n:sc,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Tc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Cc(){return new li({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:Tc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function wc(){return new li({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Tc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Tc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Ec(e){let t=new WeakMap,n=null;function r(r){if(r&&r.isTexture){let o=r.mapping,s=o===303||o===304,c=o===301||o===302;if(s||c){let o=t.get(r),l=o===void 0?0:o.texture.pmremVersion;if(r.isRenderTargetTexture&&r.pmremVersion!==l)return n===null&&(n=new vc(e)),o=s?n.fromEquirectangular(r,o):n.fromCubemap(r,o),o.texture.pmremVersion=r.pmremVersion,t.set(r,o),o.texture;if(o!==void 0)return o.texture;{let l=r.image;return s&&l&&l.height>0||c&&l&&i(l)?(n===null&&(n=new vc(e)),o=s?n.fromEquirectangular(r):n.fromCubemap(r),o.texture.pmremVersion=r.pmremVersion,t.set(r,o),r.addEventListener(`dispose`,a),o.texture):null}}}return r}function i(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:o}}function Dc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r;switch(n){case`WEBGL_depth_texture`:r=e.getExtension(`WEBGL_depth_texture`)||e.getExtension(`MOZ_WEBGL_depth_texture`)||e.getExtension(`WEBKIT_WEBGL_depth_texture`);break;case`EXT_texture_filter_anisotropic`:r=e.getExtension(`EXT_texture_filter_anisotropic`)||e.getExtension(`MOZ_EXT_texture_filter_anisotropic`)||e.getExtension(`WEBKIT_EXT_texture_filter_anisotropic`);break;case`WEBGL_compressed_texture_s3tc`:r=e.getExtension(`WEBGL_compressed_texture_s3tc`)||e.getExtension(`MOZ_WEBGL_compressed_texture_s3tc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_s3tc`);break;case`WEBGL_compressed_texture_pvrtc`:r=e.getExtension(`WEBGL_compressed_texture_pvrtc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_pvrtc`);break;default:r=e.getExtension(n)}return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Pt(`THREE.WebGLRenderer: `+e+` extension not supported.`),t}}}function Oc(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else if(i!==void 0){let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}else return;let s=new(At(n)?jr:Ar)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function kc(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}function d(e,i,s,c){if(s===0)return;let u=t.get(`WEBGL_multi_draw`);if(u===null)for(let t=0;t<e.length;t++)l(e[t]/o,i[t],c[t]);else{u.multiDrawElementsInstancedWEBGL(r,i,0,a,e,0,c,0,s);let t=0;for(let e=0;e<s;e++)t+=i[e]*c[e];n.update(t,r,1)}}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Ac(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:console.error(`THREE.WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function jc(e,t,n){let r=new WeakMap,i=new Xt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new $t(h,p,m,u);g.type=b,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new F(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Mc(e,t,n,r){let i=new WeakMap;function a(a){let o=r.render.frame,c=a.geometry,l=t.get(a,c);if(i.get(l)!==o&&(t.update(l),i.set(l,o)),a.isInstancedMesh&&(a.hasEventListener(`dispose`,s)===!1&&a.addEventListener(`dispose`,s),i.get(a)!==o&&(n.update(a.instanceMatrix,e.ARRAY_BUFFER),a.instanceColor!==null&&n.update(a.instanceColor,e.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let e=a.skeleton;i.get(e)!==o&&(e.update(),i.set(e,o))}return l}function o(){i=new WeakMap}function s(e){let t=e.target;t.removeEventListener(`dispose`,s),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:a,dispose:o}}var Nc=new Yt,Pc=new Wa(1,1),Fc=new $t,Ic=new en,Lc=new vi,Rc=[],zc=[],Bc=new Float32Array(16),Vc=new Float32Array(9),Hc=new Float32Array(4);function Uc(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Rc[i];if(a===void 0&&(a=new Float32Array(i),Rc[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Wc(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Gc(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Kc(e,t){let n=zc[t];n===void 0&&(n=new Int32Array(t),zc[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function qc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Jc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Wc(n,t))return;e.uniform2fv(this.addr,t),Gc(n,t)}}function Yc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Wc(n,t))return;e.uniform3fv(this.addr,t),Gc(n,t)}}function Xc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Wc(n,t))return;e.uniform4fv(this.addr,t),Gc(n,t)}}function Zc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Wc(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Gc(n,t)}else{if(Wc(n,r))return;Hc.set(r),e.uniformMatrix2fv(this.addr,!1,Hc),Gc(n,r)}}function Qc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Wc(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Gc(n,t)}else{if(Wc(n,r))return;Vc.set(r),e.uniformMatrix3fv(this.addr,!1,Vc),Gc(n,r)}}function $c(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Wc(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Gc(n,t)}else{if(Wc(n,r))return;Bc.set(r),e.uniformMatrix4fv(this.addr,!1,Bc),Gc(n,r)}}function el(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function tl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Wc(n,t))return;e.uniform2iv(this.addr,t),Gc(n,t)}}function nl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Wc(n,t))return;e.uniform3iv(this.addr,t),Gc(n,t)}}function rl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Wc(n,t))return;e.uniform4iv(this.addr,t),Gc(n,t)}}function il(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function al(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Wc(n,t))return;e.uniform2uiv(this.addr,t),Gc(n,t)}}function ol(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Wc(n,t))return;e.uniform3uiv(this.addr,t),Gc(n,t)}}function sl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Wc(n,t))return;e.uniform4uiv(this.addr,t),Gc(n,t)}}function cl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(Pc.compareFunction=515,a=Pc):a=Nc,n.setTexture2D(t||a,i)}function ll(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Ic,i)}function ul(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||Lc,i)}function dl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Fc,i)}function fl(e){switch(e){case 5126:return qc;case 35664:return Jc;case 35665:return Yc;case 35666:return Xc;case 35674:return Zc;case 35675:return Qc;case 35676:return $c;case 5124:case 35670:return el;case 35667:case 35671:return tl;case 35668:case 35672:return nl;case 35669:case 35673:return rl;case 5125:return il;case 36294:return al;case 36295:return ol;case 36296:return sl;case 35678:case 36198:case 36298:case 36306:case 35682:return cl;case 35679:case 36299:case 36307:return ll;case 35680:case 36300:case 36308:case 36293:return ul;case 36289:case 36303:case 36311:case 36292:return dl}}function pl(e,t){e.uniform1fv(this.addr,t)}function ml(e,t){let n=Uc(t,this.size,2);e.uniform2fv(this.addr,n)}function hl(e,t){let n=Uc(t,this.size,3);e.uniform3fv(this.addr,n)}function gl(e,t){let n=Uc(t,this.size,4);e.uniform4fv(this.addr,n)}function _l(e,t){let n=Uc(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function vl(e,t){let n=Uc(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function yl(e,t){let n=Uc(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function bl(e,t){e.uniform1iv(this.addr,t)}function xl(e,t){e.uniform2iv(this.addr,t)}function Sl(e,t){e.uniform3iv(this.addr,t)}function Cl(e,t){e.uniform4iv(this.addr,t)}function wl(e,t){e.uniform1uiv(this.addr,t)}function Tl(e,t){e.uniform2uiv(this.addr,t)}function El(e,t){e.uniform3uiv(this.addr,t)}function Dl(e,t){e.uniform4uiv(this.addr,t)}function Ol(e,t,n){let r=this.cache,i=t.length,a=Kc(n,i);Wc(r,a)||(e.uniform1iv(this.addr,a),Gc(r,a));for(let e=0;e!==i;++e)n.setTexture2D(t[e]||Nc,a[e])}function kl(e,t,n){let r=this.cache,i=t.length,a=Kc(n,i);Wc(r,a)||(e.uniform1iv(this.addr,a),Gc(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Ic,a[e])}function Al(e,t,n){let r=this.cache,i=t.length,a=Kc(n,i);Wc(r,a)||(e.uniform1iv(this.addr,a),Gc(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||Lc,a[e])}function jl(e,t,n){let r=this.cache,i=t.length,a=Kc(n,i);Wc(r,a)||(e.uniform1iv(this.addr,a),Gc(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Fc,a[e])}function Ml(e){switch(e){case 5126:return pl;case 35664:return ml;case 35665:return hl;case 35666:return gl;case 35674:return _l;case 35675:return vl;case 35676:return yl;case 5124:case 35670:return bl;case 35667:case 35671:return xl;case 35668:case 35672:return Sl;case 35669:case 35673:return Cl;case 5125:return wl;case 36294:return Tl;case 36295:return El;case 36296:return Dl;case 35678:case 36198:case 36298:case 36306:case 35682:return Ol;case 35679:case 36299:case 36307:return kl;case 35680:case 36300:case 36308:case 36293:return Al;case 36289:case 36303:case 36311:case 36292:return jl}}var Nl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=fl(t.type)}},Pl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ml(t.type)}},Fl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Il=/(\w+)(\])?(\[|\.)?/g;function Ll(e,t){e.seq.push(t),e.map[t.id]=t}function Rl(e,t,n){let r=e.name,i=r.length;for(Il.lastIndex=0;;){let a=Il.exec(r),o=Il.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Ll(n,l===void 0?new Nl(s,e,t):new Pl(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Fl(s),Ll(n,e)),n=e}}}var zl=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Rl(n,e.getUniformLocation(t,n.name),this)}}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Bl(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Vl=37297,Hl=0;function Ul(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Wl=new Ot;function Gl(e){zt._getMatrix(Wl,zt.workingColorSpace,e);let t=`mat3( ${Wl.elements.map(e=>e.toFixed(4))} )`;switch(zt.getTransfer(e)){case Ge:return[t,`LinearTransferOETF`];case Ke:return[t,`sRGBTransferOETF`];default:return console.warn(`THREE.WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Kl(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Ul(e.getShaderSource(t),r)}return i}function ql(e,t){let n=Gl(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}function Jl(e,t){let n;switch(t){case 1:n=`Linear`;break;case 2:n=`Reinhard`;break;case 3:n=`Cineon`;break;case 4:n=`ACESFilmic`;break;case 6:n=`AgX`;break;case 7:n=`Neutral`;break;case 5:n=`Custom`;break;default:console.warn(`THREE.WebGLProgram: Unsupported toneMapping:`,t),n=`Linear`}return`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Yl=new I;function Xl(){return zt.getLuminanceCoefficients(Yl),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Yl.x.toFixed(4)}, ${Yl.y.toFixed(4)}, ${Yl.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Zl(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(eu).join(`
`)}function Ql(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function $l(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function eu(e){return e!==``}function tu(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function nu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ru=/^[ \t]*#include +<([\w\d./]+)>/gm;function iu(e){return e.replace(ru,ou)}var au=new Map;function ou(e,t){let n=Js[t];if(n===void 0){let e=au.get(t);if(e!==void 0)n=Js[e],console.warn(`THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`Can not resolve #include <`+t+`>`)}return iu(n)}var su=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cu(e){return e.replace(su,lu)}function lu(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function uu(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}function du(e){let t=`SHADOWMAP_TYPE_BASIC`;return e.shadowMapType===1?t=`SHADOWMAP_TYPE_PCF`:e.shadowMapType===2?t=`SHADOWMAP_TYPE_PCF_SOFT`:e.shadowMapType===3&&(t=`SHADOWMAP_TYPE_VSM`),t}function fu(e){let t=`ENVMAP_TYPE_CUBE`;if(e.envMap)switch(e.envMapMode){case 301:case 302:t=`ENVMAP_TYPE_CUBE`;break;case 306:t=`ENVMAP_TYPE_CUBE_UV`}return t}function pu(e){let t=`ENVMAP_MODE_REFLECTION`;if(e.envMap)switch(e.envMapMode){case 302:t=`ENVMAP_MODE_REFRACTION`}return t}function mu(e){let t=`ENVMAP_BLENDING_NONE`;if(e.envMap)switch(e.combine){case 0:t=`ENVMAP_BLENDING_MULTIPLY`;break;case 1:t=`ENVMAP_BLENDING_MIX`;break;case 2:t=`ENVMAP_BLENDING_ADD`}return t}function hu(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function gu(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=du(n),l=fu(n),u=pu(n),d=mu(n),f=hu(n),p=Zl(n),m=Ql(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(eu).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(eu).join(`
`),_.length>0&&(_+=`
`)):(g=[uu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(eu).join(`
`),_=[uu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor||n.batchingColor?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Js.tonemapping_pars_fragment,n.toneMapping===0?``:Jl(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Js.colorspace_pars_fragment,ql(`linearToOutputTexel`,n.outputColorSpace),Xl(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(eu).join(`
`)),o=iu(o),o=tu(o,n),o=nu(o,n),s=iu(s),s=tu(s,n),s=nu(s,n),o=cu(o),s=cu(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=Bl(i,i.VERTEX_SHADER,y),S=Bl(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.morphTargets===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=Kl(i,x,`vertex`),n=Kl(i,S,`fragment`);console.error(`THREE.WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):console.warn(`THREE.WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new zl(i,h),T=$l(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,Vl)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Hl++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var _u=0,vu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new yu(e),t.set(e,n)),n}},yu=class{constructor(e){this.id=_u++,this.code=e,this.usedTimes=0}};function bu(e,t,n,r,i,a,o){let s=new Bn,c=new vu,l=new Set,u=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distanceRGBA`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function h(e){return l.add(e),e===0?`uv`:`uv${e}`}function g(a,s,u,g,_){let v=g.fog,y=_.geometry,b=a.isMeshStandardMaterial?g.environment:null,x=(a.isMeshStandardMaterial?n:t).get(a.envMap||b),S=x&&x.mapping===306?x.image.height:null,C=m[a.type];a.precision!==null&&(p=i.getMaxPrecision(a.precision),p!==a.precision&&console.warn(`THREE.WebGLProgram.getParameters:`,a.precision,`not supported, using`,p,`instead.`));let w=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,T=w===void 0?0:w.length,E=0;y.morphAttributes.position!==void 0&&(E=1),y.morphAttributes.normal!==void 0&&(E=2),y.morphAttributes.color!==void 0&&(E=3);let D,ee,O,k;if(C){let e=Ys[C];D=e.vertexShader,ee=e.fragmentShader}else D=a.vertexShader,ee=a.fragmentShader,c.update(a),O=c.getVertexShaderID(a),k=c.getFragmentShaderID(a);let te=e.getRenderTarget(),A=e.state.buffers.depth.getReversed(),j=_.isInstancedMesh===!0,ne=_.isBatchedMesh===!0,M=!!a.map,N=!!a.matcap,re=!!x,ie=!!a.aoMap,ae=!!a.lightMap,oe=!!a.bumpMap,se=!!a.normalMap,ce=!!a.displacementMap,le=!!a.emissiveMap,ue=!!a.metalnessMap,de=!!a.roughnessMap,fe=a.anisotropy>0,pe=a.clearcoat>0,me=a.dispersion>0,he=a.iridescence>0,ge=a.sheen>0,P=a.transmission>0,_e=fe&&!!a.anisotropyMap,ve=pe&&!!a.clearcoatMap,ye=pe&&!!a.clearcoatNormalMap,be=pe&&!!a.clearcoatRoughnessMap,xe=he&&!!a.iridescenceMap,Se=he&&!!a.iridescenceThicknessMap,Ce=ge&&!!a.sheenColorMap,we=ge&&!!a.sheenRoughnessMap,Te=!!a.specularMap,Ee=!!a.specularColorMap,De=!!a.specularIntensityMap,Oe=P&&!!a.transmissionMap,ke=P&&!!a.thicknessMap,Ae=!!a.gradientMap,je=!!a.alphaMap,Me=a.alphaTest>0,Ne=!!a.alphaHash,Pe=!!a.extensions,Fe=0;a.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Fe=e.toneMapping);let Ie={shaderID:C,shaderType:a.type,shaderName:a.name,vertexShader:D,fragmentShader:ee,defines:a.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:p,batching:ne,batchingColor:ne&&_._colorsTexture!==null,instancing:j,instancingColor:j&&_.instanceColor!==null,instancingMorph:j&&_.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:te===null?e.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:We,alphaToCoverage:!!a.alphaToCoverage,map:M,matcap:N,envMap:re,envMapMode:re&&x.mapping,envMapCubeUVHeight:S,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:f&&ce,emissiveMap:le,normalMapObjectSpace:se&&a.normalMapType===1,normalMapTangentSpace:se&&a.normalMapType===0,metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:_e,clearcoat:pe,clearcoatMap:ve,clearcoatNormalMap:ye,clearcoatRoughnessMap:be,dispersion:me,iridescence:he,iridescenceMap:xe,iridescenceThicknessMap:Se,sheen:ge,sheenColorMap:Ce,sheenRoughnessMap:we,specularMap:Te,specularColorMap:Ee,specularIntensityMap:De,transmission:P,transmissionMap:Oe,thicknessMap:ke,gradientMap:Ae,opaque:a.transparent===!1&&a.blending===1&&a.alphaToCoverage===!1,alphaMap:je,alphaTest:Me,alphaHash:Ne,combine:a.combine,mapUv:M&&h(a.map.channel),aoMapUv:ie&&h(a.aoMap.channel),lightMapUv:ae&&h(a.lightMap.channel),bumpMapUv:oe&&h(a.bumpMap.channel),normalMapUv:se&&h(a.normalMap.channel),displacementMapUv:ce&&h(a.displacementMap.channel),emissiveMapUv:le&&h(a.emissiveMap.channel),metalnessMapUv:ue&&h(a.metalnessMap.channel),roughnessMapUv:de&&h(a.roughnessMap.channel),anisotropyMapUv:_e&&h(a.anisotropyMap.channel),clearcoatMapUv:ve&&h(a.clearcoatMap.channel),clearcoatNormalMapUv:ye&&h(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&h(a.clearcoatRoughnessMap.channel),iridescenceMapUv:xe&&h(a.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&h(a.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&h(a.sheenColorMap.channel),sheenRoughnessMapUv:we&&h(a.sheenRoughnessMap.channel),specularMapUv:Te&&h(a.specularMap.channel),specularColorMapUv:Ee&&h(a.specularColorMap.channel),specularIntensityMapUv:De&&h(a.specularIntensityMap.channel),transmissionMapUv:Oe&&h(a.transmissionMap.channel),thicknessMapUv:ke&&h(a.thicknessMap.channel),alphaMapUv:je&&h(a.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(se||fe),vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!y.attributes.uv&&(M||je),fog:!!v,useFog:a.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:a.flatShading===!0&&a.wireframe===!1,sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:A,skinning:_.isSkinnedMesh===!0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&u.length>0,shadowMapType:e.shadowMap.type,toneMapping:Fe,decodeVideoTexture:M&&a.map.isVideoTexture===!0&&zt.getTransfer(a.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&a.emissiveMap.isVideoTexture===!0&&zt.getTransfer(a.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionClipCullDistance:Pe&&a.extensions.clipCullDistance===!0&&r.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Pe&&a.extensions.multiDraw===!0||ne)&&r.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()};return Ie.vertexUv1s=l.has(1),Ie.vertexUv2s=l.has(2),Ie.vertexUv3s=l.has(3),l.clear(),Ie}function _(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(v(n,t),y(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function v(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function y(e,t){s.disableAll(),t.supportsVertexTextures&&s.enable(0),t.instancing&&s.enable(1),t.instancingColor&&s.enable(2),t.instancingMorph&&s.enable(3),t.matcap&&s.enable(4),t.envMap&&s.enable(5),t.normalMapObjectSpace&&s.enable(6),t.normalMapTangentSpace&&s.enable(7),t.clearcoat&&s.enable(8),t.iridescence&&s.enable(9),t.alphaTest&&s.enable(10),t.vertexColors&&s.enable(11),t.vertexAlphas&&s.enable(12),t.vertexUv1s&&s.enable(13),t.vertexUv2s&&s.enable(14),t.vertexUv3s&&s.enable(15),t.vertexTangents&&s.enable(16),t.anisotropy&&s.enable(17),t.alphaHash&&s.enable(18),t.batching&&s.enable(19),t.dispersion&&s.enable(20),t.batchingColor&&s.enable(21),t.gradientMap&&s.enable(22),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reversedDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),e.push(s.mask)}function b(e){let t=m[e.type],n;if(t){let e=Ys[t];n=oi.clone(e.uniforms)}else n=e.uniforms;return n}function x(t,n){let r;for(let e=0,t=u.length;e<t;e++){let t=u[e];if(t.cacheKey===n){r=t,++r.usedTimes;break}}return r===void 0&&(r=new gu(e,n,t,a),u.push(r)),r}function S(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),e.destroy()}}function C(e){c.remove(e)}function w(){c.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:b,acquireProgram:x,releaseProgram:S,releaseShaderCache:C,programs:u,dispose:w}}function xu(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Su(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.z===t.z?e.id-t.id:e.z-t.z:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Cu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function wu(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(n,r,i,a,o,s){let c=e[t];return c===void 0?(c={id:n.id,object:n,geometry:r,material:i,groupOrder:a,renderOrder:n.renderOrder,z:o,group:s},e[t]=c):(c.id=n.id,c.object=n,c.geometry=r,c.material=i,c.groupOrder=a,c.renderOrder=n.renderOrder,c.z=o,c.group=s),t++,c}function s(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.push(u):a.transparent===!0?i.push(u):n.push(u)}function c(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function l(e,t){n.length>1&&n.sort(e||Su),r.length>1&&r.sort(t||Cu),i.length>1&&i.sort(t||Cu)}function u(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:s,unshift:c,finish:u,sort:l}}function Tu(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new wu,e.set(t,[i])):n>=r.length?(i=new wu,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Eu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new I,color:new xr};break;case`SpotLight`:n={position:new I,direction:new I,color:new xr,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new I,color:new xr,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new I,skyColor:new xr,groundColor:new xr};break;case`RectAreaLight`:n={color:new xr,position:new I,halfWidth:new I,halfHeight:new I}}return e[t.id]=n,n}}}function Du(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new F};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new F};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new F,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Ou=0;function ku(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Au(e){let t=new Eu,n=Du(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new I);let i=new I,a=new kn,o=new kn;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(ku);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=L.LTC_FLOAT_1,r.rectAreaLTC2=L.LTC_FLOAT_2):(r.rectAreaLTC1=L.LTC_HALF_1,r.rectAreaLTC2=L.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=Ou++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}}return{setup:s,setupView:c,state:r}}function ju(e){let t=new Au(e),n=[],r=[];function i(e){l.camera=e,n.length=0,r.length=0}function a(e){n.push(e)}function o(e){r.push(e)}function s(){t.setup(n)}function c(e){t.setupView(n,e)}let l={lightsArray:n,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:s,setupLightsView:c,pushLight:a,pushShadow:o}}function Mu(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new ju(e),t.set(n,[a])):r>=i.length?(a=new ju(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Nu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Pu=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Fu(e,t,n){let r=new xa,i=new F,a=new F,o=new Xt,s=new Po({depthPacking:He}),l=new Fo,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new F},radius:{value:4}},vertexShader:Nu,fragmentShader:Pu}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let h=new Br;h.setAttribute(`position`,new kr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Qr(h,p),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;this.render=function(t,n,s){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||t.length===0)return;let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=v!==3&&this.type===3,h=v===3&&this.type!==3;for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){console.warn(`THREE.WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let g=f.getFrameExtents();if(i.multiply(g),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/g.x),i.x=a.x*g.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/g.y),i.y=a.y*g.y,f.mapSize.y=a.y)),f.map===null||m===!0||h===!0){let e=this.type===3?{}:{minFilter:c,magFilter:c};f.map!==null&&f.map.dispose(),f.map=new Qt(i.x,i.y,e),f.map.texture.name=u.name+`.shadowMap`,f.camera.updateProjectionMatrix()}e.setRenderTarget(f.map),e.clear();let _=f.getViewportCount();for(let e=0;e<_;e++){let t=f.getViewport(e);o.set(a.x*t.x,a.y*t.y,a.x*t.z,a.y*t.w),p.viewport(o),f.updateMatrices(u,e),r=f.getFrustum(),x(n,s,f.camera,u,this.type)}f.isPointLightShadow!==!0&&this.type===3&&y(f,s),f.needsUpdate=!1}v=this.type,_.needsUpdate=!1,e.setRenderTarget(l,u,f)};function y(n,r){let a=t.update(g);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new Qt(i.x,i.y)),p.uniforms.shadow_pass.value=n.map.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,g,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value=n.mapSize,m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,m,g,null)}function b(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,S)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function x(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||r.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=b(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=b(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)x(c[e],i,a,o,s)}function S(e){e.target.removeEventListener(`dispose`,S);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}var Iu={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function Lu(e,t){function n(){let t=!1,n=new Xt,r=null,i=new Xt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?le(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Iu[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(r&&(t=1-t),e.clearDepth(t),o=t)},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?le(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=new WeakMap,l=new WeakMap,u={},d={},f=new WeakMap,p=[],m=null,h=!1,g=null,_=null,v=null,y=null,b=null,x=null,S=null,C=new xr(0,0,0),w=0,T=!1,E=null,D=null,ee=null,O=null,k=null,te=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ne)[1]),A=j>=1);let M=null,N={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new Xt().fromArray(re),oe=new Xt().fromArray(ie);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),le(e.DEPTH_TEST),o.setFunc(3),_e(!1),ve(1),le(e.CULL_FACE),ge(0);function le(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ue(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function de(t,n){return d[t]!==n&&(e.bindFramebuffer(t,n),d[t]=n,t===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=n),!0)}function fe(t,n){let r=p,i=!1;if(t){r=f.get(n),r===void 0&&(r=[],f.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function pe(t){return m!==t&&(e.useProgram(t),m=t,!0)}let me={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};me[103]=e.MIN,me[104]=e.MAX;let he={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ge(t,n,r,i,a,o,s,c,l,u){if(t===0)h===!0&&(ue(e.BLEND),h=!1);else if(h===!1&&(le(e.BLEND),h=!0),t!==5){if(t!==g||u!==T){if((_!==100||b!==100)&&(e.blendEquation(e.FUNC_ADD),_=100,b=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:console.error(`THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:console.error(`THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}v=null,y=null,x=null,S=null,C.set(0,0,0),w=0,g=t,T=u}}else a||=n,o||=r,s||=i,(n!==_||a!==b)&&(e.blendEquationSeparate(me[n],me[a]),_=n,b=a),(r!==v||i!==y||o!==x||s!==S)&&(e.blendFuncSeparate(he[r],he[i],he[o],he[s]),v=r,y=i,x=o,S=s),(c.equals(C)===!1||l!==w)&&(e.blendColor(c.r,c.g,c.b,l),C.copy(c),w=l),g=t,T=!1}function P(t,n){t.side===2?ue(e.CULL_FACE):le(e.CULL_FACE);let r=t.side===1;n&&(r=!r),_e(r),t.blending===1&&t.transparent===!1?ge(0):ge(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),be(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?le(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)}function _e(t){E!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),E=t)}function ve(t){t===0?ue(e.CULL_FACE):(le(e.CULL_FACE),t!==D&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),D=t}function ye(t){t!==ee&&(A&&e.lineWidth(t),ee=t)}function be(t,n,r){t?(le(e.POLYGON_OFFSET_FILL),(O!==n||k!==r)&&(e.polygonOffset(n,r),O=n,k=r)):ue(e.POLYGON_OFFSET_FILL)}function xe(t){t?le(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)}function Se(t){t===void 0&&(t=e.TEXTURE0+te-1),M!==t&&(e.activeTexture(t),M=t)}function Ce(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+te-1:M);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)}function we(){let t=N[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Te(){try{e.compressedTexImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ee(){try{e.compressedTexImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function De(){try{e.texSubImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Oe(){try{e.texSubImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function ke(){try{e.compressedTexSubImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ae(){try{e.compressedTexSubImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function je(){try{e.texStorage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Me(){try{e.texStorage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ne(){try{e.texImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Pe(){try{e.texImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Fe(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))}function Ie(t){oe.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),oe.copy(t))}function Le(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function Re(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function ze(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),u={},M=null,N={},d={},f=new WeakMap,p=[],m=null,h=!1,g=null,_=null,v=null,y=null,b=null,x=null,S=null,C=new xr(0,0,0),w=0,T=!1,E=null,D=null,ee=null,O=null,k=null,ae.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:le,disable:ue,bindFramebuffer:de,drawBuffers:fe,useProgram:pe,setBlending:ge,setMaterial:P,setFlipSided:_e,setCullFace:ve,setLineWidth:ye,setPolygonOffset:be,setScissorTest:xe,activeTexture:Se,bindTexture:Ce,unbindTexture:we,compressedTexImage2D:Te,compressedTexImage3D:Ee,texImage2D:Ne,texImage3D:Pe,updateUBOMapping:Le,uniformBlockBinding:Re,texStorage2D:je,texStorage3D:Me,texSubImage2D:De,texSubImage3D:Oe,compressedTexSubImage2D:ke,compressedTexSubImage3D:Ae,scissor:Fe,viewport:Ie,reset:ze}}function Ru(e,t,n,r,i,m,h){let g=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new F,y=new WeakMap,b,x=new WeakMap,S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):jt(`canvas`)}function w(e,t,n){let r=1,i=Ne(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);b===void 0&&(b=C(n,a));let o=t?C(n,a):b;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),console.warn(`THREE.WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&console.warn(`THREE.WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.generateMipmaps}function E(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function ee(n,r,i,a,o=!1){if(n!==null){if(e[n]!==void 0)return e[n];console.warn(`THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let s=r;if(r===e.RED&&(i===e.FLOAT&&(s=e.R32F),i===e.HALF_FLOAT&&(s=e.R16F),i===e.UNSIGNED_BYTE&&(s=e.R8)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.R8UI),i===e.UNSIGNED_SHORT&&(s=e.R16UI),i===e.UNSIGNED_INT&&(s=e.R32UI),i===e.BYTE&&(s=e.R8I),i===e.SHORT&&(s=e.R16I),i===e.INT&&(s=e.R32I)),r===e.RG&&(i===e.FLOAT&&(s=e.RG32F),i===e.HALF_FLOAT&&(s=e.RG16F),i===e.UNSIGNED_BYTE&&(s=e.RG8)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RG8UI),i===e.UNSIGNED_SHORT&&(s=e.RG16UI),i===e.UNSIGNED_INT&&(s=e.RG32UI),i===e.BYTE&&(s=e.RG8I),i===e.SHORT&&(s=e.RG16I),i===e.INT&&(s=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RGB8UI),i===e.UNSIGNED_SHORT&&(s=e.RGB16UI),i===e.UNSIGNED_INT&&(s=e.RGB32UI),i===e.BYTE&&(s=e.RGB8I),i===e.SHORT&&(s=e.RGB16I),i===e.INT&&(s=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(s=e.RGBA16UI),i===e.UNSIGNED_INT&&(s=e.RGBA32UI),i===e.BYTE&&(s=e.RGBA8I),i===e.SHORT&&(s=e.RGBA16I),i===e.INT&&(s=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_INT_5_9_9_9_REV&&(s=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(s=e.R11F_G11F_B10F)),r===e.RGBA){let t=o?Ge:zt.getTransfer(a);i===e.FLOAT&&(s=e.RGBA32F),i===e.HALF_FLOAT&&(s=e.RGBA16F),i===e.UNSIGNED_BYTE&&(s=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT_4_4_4_4&&(s=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(s=e.RGB5_A1)}return(s===e.R16F||s===e.R32F||s===e.RG16F||s===e.RG32F||s===e.RGBA16F||s===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),s}function O(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,console.warn(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function k(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function A(e){let t=e.target;t.removeEventListener(`dispose`,A),ne(t),t.isVideoTexture&&y.delete(t)}function j(e){let t=e.target;t.removeEventListener(`dispose`,j),N(t)}function ne(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=x.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&x.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=x.get(i);delete a[n.__cacheKey],h.memory.textures--}function N(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),r.remove(i[t])}r.remove(t)}let re=0;function ie(){re=0}function ae(){let e=re;return e>=i.maxTextures&&console.warn(`THREE.WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+i.maxTextures),re+=1,e}function oe(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function se(t,i){let a=r.get(t);if(t.isVideoTexture&&je(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)console.warn(`THREE.WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)console.warn(`THREE.WebGLRenderer: Texture marked for update but image is incomplete`);else{_e(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ce(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?_e(a,t,i):n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i)}function le(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?_e(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)}function ue(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ve(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let de={[a]:e.REPEAT,[o]:e.CLAMP_TO_EDGE,[s]:e.MIRRORED_REPEAT},fe={[c]:e.NEAREST,[l]:e.NEAREST_MIPMAP_NEAREST,[u]:e.NEAREST_MIPMAP_LINEAR,[d]:e.LINEAR,[f]:e.LINEAR_MIPMAP_NEAREST,[p]:e.LINEAR_MIPMAP_LINEAR},pe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function me(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&console.warn(`THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,de[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,de[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,de[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,fe[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,fe[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,pe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function he(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,A));let i=n.source,a=x.get(i);a===void 0&&(a={},x.set(i,a));let o=oe(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ge(e,t,n){return Math.floor(Math.floor(e/n)/t)}function P(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ge(n.start,r.width,4),c=ge(t.start,r.width,4);n.start<=i+1&&a===c&&ge(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=e.getParameter(e.UNPACK_ROW_LENGTH),l=e.getParameter(e.UNPACK_SKIP_PIXELS),u=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;e.pixelStorei(e.UNPACK_SKIP_PIXELS,u),e.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,c),e.pixelStorei(e.UNPACK_SKIP_PIXELS,l),e.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function _e(t,a,o){let s=e.TEXTURE_2D;(a.isDataArrayTexture||a.isCompressedArrayTexture)&&(s=e.TEXTURE_2D_ARRAY),a.isData3DTexture&&(s=e.TEXTURE_3D);let c=he(t,a),l=a.source;n.bindTexture(s,t.__webglTexture,e.TEXTURE0+o);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+o);let t=zt.getPrimaries(zt.workingColorSpace),r=a.colorSpace===``?null:zt.getPrimaries(a.colorSpace),d=a.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,a.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,a.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=w(a.image,!1,i.maxTextureSize);f=Me(a,f);let p=m.convert(a.format,a.colorSpace),h=m.convert(a.type),g=ee(a.internalFormat,p,h,a.colorSpace,a.isVideoTexture);me(s,a);let _,v=a.mipmaps,y=a.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=k(a,f);if(a.isDepthTexture)g=O(a.format===te,a.type),b&&(y?n.texStorage2D(e.TEXTURE_2D,1,g,f.width,f.height):n.texImage2D(e.TEXTURE_2D,0,g,f.width,f.height,0,p,h,null));else if(a.isDataTexture){if(v.length>0){y&&b&&n.texStorage2D(e.TEXTURE_2D,S,g,v[0].width,v[0].height);for(let t=0,r=v.length;t<r;t++)_=v[t],y?x&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,p,h,_.data):n.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,p,h,_.data);a.generateMipmaps=!1}else y?(b&&n.texStorage2D(e.TEXTURE_2D,S,g,f.width,f.height),x&&P(a,f,p,h)):n.texImage2D(e.TEXTURE_2D,0,g,f.width,f.height,0,p,h,f.data)}else if(a.isCompressedTexture){if(a.isCompressedArrayTexture){y&&b&&n.texStorage3D(e.TEXTURE_2D_ARRAY,S,g,v[0].width,v[0].height,f.depth);for(let t=0,r=v.length;t<r;t++)if(_=v[t],a.format!==1023){if(p!==null){if(y){if(x){if(a.layerUpdates.size>0){let r=Ws(_.width,_.height,a.format,a.type);for(let i of a.layerUpdates){let a=_.data.subarray(i*r/_.data.BYTES_PER_ELEMENT,(i+1)*r/_.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,_.width,_.height,1,p,a)}a.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,_.width,_.height,f.depth,p,_.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,g,_.width,_.height,f.depth,0,_.data,0,0)}else console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else y?x&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,_.width,_.height,f.depth,p,h,_.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,g,_.width,_.height,f.depth,0,p,h,_.data)}else{y&&b&&n.texStorage2D(e.TEXTURE_2D,S,g,v[0].width,v[0].height);for(let t=0,r=v.length;t<r;t++)_=v[t],a.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,p,h,_.data):n.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,p,h,_.data):p===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,p,_.data):n.compressedTexImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,_.data)}}else if(a.isDataArrayTexture){if(y){if(b&&n.texStorage3D(e.TEXTURE_2D_ARRAY,S,g,f.width,f.height,f.depth),x){if(a.layerUpdates.size>0){let t=Ws(f.width,f.height,a.format,a.type);for(let r of a.layerUpdates){let i=f.data.subarray(r*t/f.data.BYTES_PER_ELEMENT,(r+1)*t/f.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,r,f.width,f.height,1,p,h,i)}a.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,f.width,f.height,f.depth,p,h,f.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,g,f.width,f.height,f.depth,0,p,h,f.data)}else if(a.isData3DTexture)y?(b&&n.texStorage3D(e.TEXTURE_3D,S,g,f.width,f.height,f.depth),x&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,f.width,f.height,f.depth,p,h,f.data)):n.texImage3D(e.TEXTURE_3D,0,g,f.width,f.height,f.depth,0,p,h,f.data);else if(a.isFramebufferTexture){if(b){if(y)n.texStorage2D(e.TEXTURE_2D,S,g,f.width,f.height);else{let t=f.width,r=f.height;for(let i=0;i<S;i++)n.texImage2D(e.TEXTURE_2D,i,g,t,r,0,p,h,null),t>>=1,r>>=1}}}else if(v.length>0){if(y&&b){let t=Ne(v[0]);n.texStorage2D(e.TEXTURE_2D,S,g,t.width,t.height)}for(let t=0,r=v.length;t<r;t++)_=v[t],y?x&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,h,_):n.texImage2D(e.TEXTURE_2D,t,g,p,h,_);a.generateMipmaps=!1}else if(y){if(b){let t=Ne(f);n.texStorage2D(e.TEXTURE_2D,S,g,t.width,t.height)}x&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,h,f)}else n.texImage2D(e.TEXTURE_2D,0,g,p,h,f);T(a)&&E(s),u.__version=l.version,a.onUpdate&&a.onUpdate(a)}t.__version=a.version}function ve(t,a,o){if(a.image.length!==6)return;let s=he(t,a),c=a.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+o);let l=r.get(c);if(c.version!==l.__version||s===!0){n.activeTexture(e.TEXTURE0+o);let t=zt.getPrimaries(zt.workingColorSpace),r=a.colorSpace===``?null:zt.getPrimaries(a.colorSpace),u=a.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,a.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,a.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,u);let d=a.isCompressedTexture||a.image[0].isCompressedTexture,f=a.image[0]&&a.image[0].isDataTexture,p=[];for(let e=0;e<6;e++)!d&&!f?p[e]=w(a.image[e],!0,i.maxCubemapSize):p[e]=f?a.image[e].image:a.image[e],p[e]=Me(a,p[e]);let h=p[0],g=m.convert(a.format,a.colorSpace),_=m.convert(a.type),v=ee(a.internalFormat,g,_,a.colorSpace),y=a.isVideoTexture!==!0,b=l.__version===void 0||s===!0,x=c.dataReady,S=k(a,h);me(e.TEXTURE_CUBE_MAP,a);let C;if(d){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=p[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];a.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=a.mipmaps,y&&b){C.length>0&&S++;let t=Ne(p[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(f){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,p[t].width,p[t].height,g,_,p[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,p[t].width,p[t].height,0,g,_,p[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,p[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,p[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}T(a)&&E(e.TEXTURE_CUBE_MAP),l.__version=c.version,a.onUpdate&&a.onUpdate(a)}t.__version=a.version}function ye(t,i,a,o,s,c){let l=m.convert(a.format,a.colorSpace),u=m.convert(a.type),d=ee(a.internalFormat,l,u,a.colorSpace),f=r.get(i),p=r.get(a);if(p.__renderTarget=i,!f.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,d,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,d,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Ae(i)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,p.__webglTexture,0,ke(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,p.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function be(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=O(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,c=ke(n);Ae(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,c,o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,c,o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=ee(a.internalFormat,o,s,a.colorSpace),l=ke(n);r&&Ae(n)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,n.width,n.height):Ae(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,l,c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function xe(t,i){if(i&&i.isWebGLCubeRenderTarget)throw Error(`Depth Texture with cube render targets is not supported`);if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);let a=r.get(i.depthTexture);a.__renderTarget=i,a.__webglTexture&&i.depthTexture.image.width===i.width&&i.depthTexture.image.height===i.height||(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),se(i.depthTexture,0);let o=a.__webglTexture,s=ke(i);if(i.depthTexture.format===1026)Ae(i)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,o,0,s):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,o,0);else if(i.depthTexture.format===1027)Ae(i)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,o,0,s):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,o,0);else throw Error(`Unknown depthTexture format`)}function Se(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)throw Error(`target.depthTexture not supported in Cube render targets`);let e=t.texture.mipmaps;e&&e.length>0?xe(i.__webglFramebuffer[0],t):xe(i.__webglFramebuffer,t)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),be(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),be(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ce(t,n,i){let a=r.get(t);n!==void 0&&ye(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Se(t)}function we(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,j);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,h.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&Ae(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=m.convert(r.format,r.colorSpace),o=m.convert(r.type),c=ee(r.internalFormat,i,o,r.colorSpace,t.isXRRenderTarget===!0),l=ke(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),be(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),me(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ye(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ye(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);T(i)&&E(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),me(l,o),ye(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),T(o)&&E(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),me(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ye(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ye(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);T(i)&&E(r),n.unbindTexture()}t.depthBuffer&&Se(t)}function Te(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(T(a)){let t=D(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),E(t),n.unbindTexture()}}}let Ee=[],De=[];function Oe(t){if(t.samples>0){if(Ae(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer);let d=t.texture.mipmaps;d&&d.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),_===!0&&(Ee.length=0,De.length=0,Ee.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.resolveDepthBuffer===!1&&(Ee.push(c),De.push(c),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,De)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ee))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.resolveDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function ke(e){return Math.min(i.maxSamples,e.samples)}function Ae(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function je(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function Me(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(zt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&console.warn(`THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):console.error(`THREE.WebGLTextures: Unsupported texture color space:`,n)),t}function Ne(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=ae,this.resetTextureUnits=ie,this.setTexture2D=se,this.setTexture2DArray=ce,this.setTexture3D=le,this.setTextureCube=ue,this.rebindTextures=Ce,this.setupRenderTarget=we,this.updateRenderTargetMipmap=Te,this.updateMultisampleRenderTarget=Oe,this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Ae}function zu(e,t){function n(n,r=``){let i,a=zt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Bu=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vu=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Hu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ga(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new li({vertexShader:Bu,fragmentShader:Vu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Qr(new Eo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uu=class extends Ze{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,h=typeof XRWebGLBinding<`u`,g=new Hu,_={},v=t.getContextAttributes(),b=null,x=null,S=[],C=[],T=new F,E=null,D=new mi;D.viewport=new Xt;let ee=new mi;ee.viewport=new Xt;let A=[D,ee],j=new js,ne=null,M=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=S[e];return t===void 0&&(t=new Si,S[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=S[e];return t===void 0&&(t=new Si,S[e]=t),t.getGripSpace()},this.getHand=function(e){let t=S[e];return t===void 0&&(t=new Si,S[e]=t),t.getHandSpace()};function N(e){let t=C.indexOf(e.inputSource);if(t===-1)return;let n=S[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function re(){r.removeEventListener(`select`,N),r.removeEventListener(`selectstart`,N),r.removeEventListener(`selectend`,N),r.removeEventListener(`squeeze`,N),r.removeEventListener(`squeezestart`,N),r.removeEventListener(`squeezeend`,N),r.removeEventListener(`end`,re),r.removeEventListener(`inputsourceschange`,ie);for(let e=0;e<S.length;e++){let t=C[e];t!==null&&(C[e]=null,S[e].disconnect(t))}ne=null,M=null,g.reset();for(let e in _)delete _[e];e.setRenderTarget(b),f=null,d=null,u=null,r=null,x=null,fe.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&h&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,N),r.addEventListener(`selectstart`,N),r.addEventListener(`selectend`,N),r.addEventListener(`squeeze`,N),r.addEventListener(`squeezestart`,N),r.addEventListener(`squeezeend`,N),r.addEventListener(`end`,re),r.addEventListener(`inputsourceschange`,ie),v.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;v.depth&&(o=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=v.stencil?te:k,a=v.stencil?w:y);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Qt(d.textureWidth,d.textureHeight,{format:O,type:m,depthTexture:new Wa(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Qt(f.framebufferWidth,f.framebufferHeight,{format:O,type:m,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),fe.setContext(r),fe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ie(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=C.indexOf(n);r>=0&&(C[r]=null,S[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=C.indexOf(n);if(r===-1){for(let e=0;e<S.length;e++)if(e>=C.length){C.push(n),r=e;break}else if(C[e]===null){C[e]=n,r=e;break}if(r===-1)break}let i=S[r];i&&i.connect(n)}}let ae=new I,oe=new I;function se(e,t,n){ae.setFromMatrixPosition(t.matrixWorld),oe.setFromMatrixPosition(n.matrixWorld);let r=ae.distanceTo(oe),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function ce(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;g.texture!==null&&(g.depthNear>0&&(t=g.depthNear),g.depthFar>0&&(n=g.depthFar)),j.near=ee.near=D.near=t,j.far=ee.far=D.far=n,(ne!==j.near||M!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),ne=j.near,M=j.far),j.layers.mask=e.layers.mask|6,D.layers.mask=j.layers.mask&3,ee.layers.mask=j.layers.mask&5;let i=e.parent,a=j.cameras;ce(j,i);for(let e=0;e<a.length;e++)ce(a[e],i);a.length===2?se(j,D,ee):j.projectionMatrix.copy(D.projectionMatrix),le(e,j,i)};function le(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=tt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(j)},this.getCameraTexture=function(e){return _[e]};let ue=null;function de(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(x,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(x))}let o=A[n];o===void 0&&(o=new mi,o.layers.enable(n),o.viewport=new Xt,A[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&g.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=_[n];e||(e=new Ga,_[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<S.length;e++){let t=C[e],n=S[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ue&&ue(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let fe=new Ks;fe.setAnimationLoop(de),this.setAnimationLoop=function(e){ue=e},this.dispose=function(){}}},Wu=new zn,Gu=new kn;function Ku(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,ai(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isMeshBasicMaterial||t.isMeshLambertMaterial?a(e,t):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,Wu.copy(o),Wu.x*=-1,Wu.y*=-1,Wu.z*=-1,a.isCubeTexture&&a.isRenderTargetTexture===!1&&(Wu.y*=-1,Wu.z*=-1),e.envMapRotation.value.setFromMatrix4(Gu.makeRotationFromEuler(Wu)),e.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function qu(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(m(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return console.error(`THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(p(i,t,r,a)===!0){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=h(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=i[e],a=h(r),o=n%16,s=o%a.boundary,c=o+s;n+=s,c!==0&&16-c<a.storage&&(n+=16-c),t.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=a.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?console.warn(`THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.`):console.warn(`THREE.WebGLRenderer: Unsupported uniform value type.`,e),t}function g(t){let n=t.target;n.removeEventListener(`dispose`,g);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:_}}var Ju=class{constructor(e={}){let{canvas:t=Mt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);f=n.getContextAttributes().alpha}else f=a;let h=new Uint32Array(4),g=new Int32Array(4),_=null,v=null,y=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,C=!1;this._outputColorSpace=Ue;let w=0,T=0,E=null,D=-1,ee=null,O=new Xt,k=new Xt,te=null,A=new xr(0),j=0,ne=t.width,M=t.height,N=1,re=null,ie=null,ae=new Xt(0,0,ne,M),oe=new Xt(0,0,ne,M),se=!1,ce=new xa,le=!1,ue=!1,de=new kn,fe=new I,pe=new Xt,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},he=!1;function ge(){return E===null?N:1}let P=n;function _e(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r180`),t.addEventListener(`webglcontextlost`,Ke,!1),t.addEventListener(`webglcontextrestored`,qe,!1),t.addEventListener(`webglcontextcreationerror`,Je,!1),P===null){let t=`webgl2`;if(P=_e(t,e),P===null)throw _e(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}}catch(e){throw console.error(`THREE.WebGLRenderer: `+e.message),e}let ve,ye,be,xe,Se,Ce,we,Te,Ee,De,Oe,ke,Ae,je,Me,Ne,Pe,Fe,Ie,Le,Re,ze,Be,Ve;function He(){ve=new Dc(P),ve.init(),ze=new zu(P,ve),ye=new nc(P,ve,e,ze),be=new Lu(P,ve),ye.reversedDepthBuffer&&d&&be.buffers.depth.setReversed(!0),xe=new Ac(P),Se=new xu,Ce=new Ru(P,ve,be,Se,ye,ze,xe),we=new ic(S),Te=new Ec(S),Ee=new qs(P),Be=new ec(P,Ee),De=new Oc(P,Ee,xe,Be),Oe=new Mc(P,De,Ee,xe),Ie=new jc(P,ye,Ce),Ne=new rc(Se),ke=new bu(S,we,Te,ve,ye,Be,Ne),Ae=new Ku(S,Se),je=new Tu,Me=new Mu(ve),Fe=new $s(S,we,Te,be,Oe,f,s),Pe=new Fu(S,Oe,ye),Ve=new qu(P,xe,ye,be),Le=new tc(P,ve,xe),Re=new kc(P,ve,xe),xe.programs=ke.programs,S.capabilities=ye,S.extensions=ve,S.properties=Se,S.renderLists=je,S.shadowMap=Pe,S.state=be,S.info=xe}He();let Ge=new Uu(S,P);this.xr=Ge,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=ve.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ve.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(e){e!==void 0&&(N=e,this.setSize(ne,M,!1))},this.getSize=function(e){return e.set(ne,M)},this.setSize=function(e,n,r=!0){Ge.isPresenting?console.warn(`THREE.WebGLRenderer: Can't change size while VR device is presenting.`):(ne=e,M=n,t.width=Math.floor(e*N),t.height=Math.floor(n*N),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ne*N,M*N).floor()},this.setDrawingBufferSize=function(e,n,r){ne=e,M=n,N=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.getCurrentViewport=function(e){return e.copy(O)},this.getViewport=function(e){return e.copy(ae)},this.setViewport=function(e,t,n,r){e.isVector4?ae.set(e.x,e.y,e.z,e.w):ae.set(e,t,n,r),be.viewport(O.copy(ae).multiplyScalar(N).round())},this.getScissor=function(e){return e.copy(oe)},this.setScissor=function(e,t,n,r){e.isVector4?oe.set(e.x,e.y,e.z,e.w):oe.set(e,t,n,r),be.scissor(k.copy(oe).multiplyScalar(N).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(e){be.setScissorTest(se=e)},this.setOpaqueSort=function(e){re=e},this.setTransparentSort=function(e){ie=e},this.getClearColor=function(e){return e.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(E!==null){let t=E.texture.format;e=t===1033||t===1031||t===1029}if(e){let e=E.texture.type,t=e===1009||e===1014||e===1012||e===1020||e===1017||e===1018,n=Fe.getClearColor(),r=Fe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(h[0]=i,h[1]=a,h[2]=o,h[3]=r,P.clearBufferuiv(P.COLOR,0,h)):(g[0]=i,g[1]=a,g[2]=o,g[3]=r,P.clearBufferiv(P.COLOR,0,g))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Ke,!1),t.removeEventListener(`webglcontextrestored`,qe,!1),t.removeEventListener(`webglcontextcreationerror`,Je,!1),Fe.dispose(),je.dispose(),Me.dispose(),Se.dispose(),we.dispose(),Te.dispose(),Oe.dispose(),Be.dispose(),Ve.dispose(),ke.dispose(),Ge.dispose(),Ge.removeEventListener(`sessionstart`,nt),Ge.removeEventListener(`sessionend`,rt),it.stop()};function Ke(e){e.preventDefault(),console.log(`THREE.WebGLRenderer: Context Lost.`),C=!0}function qe(){console.log(`THREE.WebGLRenderer: Context Restored.`),C=!1;let e=xe.autoReset,t=Pe.enabled,n=Pe.autoUpdate,r=Pe.needsUpdate,i=Pe.type;He(),xe.autoReset=e,Pe.enabled=t,Pe.autoUpdate=n,Pe.needsUpdate=r,Pe.type=i}function Je(e){console.error(`THREE.WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Ye(e){let t=e.target;t.removeEventListener(`dispose`,Ye),Ze(t)}function Ze(e){Qe(e),Se.remove(e)}function Qe(e){let t=Se.get(e).programs;t!==void 0&&(t.forEach(function(e){ke.releaseProgram(e)}),e.isShaderMaterial&&ke.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=me);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=pt(e,t,n,r,i);be.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=De.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Be.setup(i,r,s,n,c);let h,g=Le;if(c!==null&&(h=Ee.get(c),g=Re,g.setIndex(h)),i.isMesh)r.wireframe===!0?(be.setLineWidth(r.wireframeLinewidth*ge()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),be.setLineWidth(e*ge()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(i._multiDrawInstances!==null)Pt(`THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection.`),g.renderMultiDrawInstances(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount,i._multiDrawInstances);else if(ve.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ee.get(c).bytesPerElement:1,o=Se.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function $e(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,ut(e,t,n),e.side=0,e.needsUpdate=!0,ut(e,t,n),e.side=2):ut(e,t,n)}this.compile=function(e,t,n=null){n===null&&(n=e),v=Me.get(n),v.init(t),b.push(v),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(v.pushLight(e),e.castShadow&&v.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(v.pushLight(e),e.castShadow&&v.pushShadow(e))}),v.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t){if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];$e(a,n,e),r.add(a)}else $e(t,n,e),r.add(t)}}),v=b.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){Se.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ve.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let et=null;function tt(e){et&&et(e)}function nt(){it.stop()}function rt(){it.start()}let it=new Ks;it.setAnimationLoop(tt),typeof self<`u`&&it.setContext(self),this.setAnimationLoop=function(e){et=e,Ge.setAnimationLoop(e),e===null?it.stop():it.start()},Ge.addEventListener(`sessionstart`,nt),Ge.addEventListener(`sessionend`,rt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){console.error(`THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(C===!0)return;if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Ge.enabled===!0&&Ge.isPresenting===!0&&(Ge.cameraAutoUpdate===!0&&Ge.updateCamera(t),t=Ge.getCamera()),e.isScene===!0&&e.onBeforeRender(S,e,t,E),v=Me.get(e,b.length),v.init(t),b.push(v),de.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),ce.setFromProjectionMatrix(de,Xe,t.reversedDepth),ue=this.localClippingEnabled,le=Ne.init(this.clippingPlanes,ue),_=je.get(e,y.length),_.init(),y.push(_),Ge.enabled===!0&&Ge.isPresenting===!0){let e=S.xr.getDepthSensingMesh();e!==null&&at(e,t,-1/0,S.sortObjects)}at(e,t,0,S.sortObjects),_.finish(),S.sortObjects===!0&&_.sort(re,ie),he=Ge.enabled===!1||Ge.isPresenting===!1||Ge.hasDepthSensing()===!1,he&&Fe.addToRenderList(_,e),this.info.render.frame++,le===!0&&Ne.beginShadows();let n=v.state.shadowsArray;Pe.render(n,e,t),le===!0&&Ne.endShadows(),this.info.autoReset===!0&&this.info.reset();let r=_.opaque,i=_.transmissive;if(v.setupLights(),t.isArrayCamera){let n=t.cameras;if(i.length>0)for(let t=0,a=n.length;t<a;t++){let a=n[t];st(r,i,e,a)}he&&Fe.render(e);for(let t=0,r=n.length;t<r;t++){let r=n[t];ot(_,e,r,r.viewport)}}else i.length>0&&st(r,i,e,t),he&&Fe.render(e),ot(_,e,t);E!==null&&T===0&&(Ce.updateMultisampleRenderTarget(E),Ce.updateRenderTargetMipmap(E)),e.isScene===!0&&e.onAfterRender(S,e,t),Be.resetDefaultState(),D=-1,ee=null,b.pop(),b.length>0?(v=b[b.length-1],le===!0&&Ne.setGlobalState(S.clippingPlanes,v.state.camera)):v=null,y.pop(),_=y.length>0?y[y.length-1]:null};function at(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)v.pushLight(e),e.castShadow&&v.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||ce.intersectsSprite(e)){r&&pe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(de);let t=Oe.update(e),i=e.material;i.visible&&_.push(e,t,i,n,pe.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||ce.intersectsObject(e))){let t=Oe.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),pe.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),pe.copy(e.boundingSphere.center)),pe.applyMatrix4(e.matrixWorld).applyMatrix4(de)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&_.push(e,t,s,n,pe.z,o)}}else i.visible&&_.push(e,t,i,n,pe.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)at(i[e],t,n,r)}function ot(e,t,n,r){let i=e.opaque,a=e.transmissive,o=e.transparent;v.setupLightsView(n),le===!0&&Ne.setGlobalState(S.clippingPlanes,n),r&&be.viewport(O.copy(r)),i.length>0&&ct(i,t,n),a.length>0&&ct(a,t,n),o.length>0&&ct(o,t,n),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function st(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[r.id]===void 0&&(v.state.transmissionRenderTarget[r.id]=new Qt(1,1,{generateMipmaps:!0,type:ve.has(`EXT_color_buffer_half_float`)||ve.has(`EXT_color_buffer_float`)?x:m,minFilter:p,samples:4,stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:zt.workingColorSpace}));let a=v.state.transmissionRenderTarget[r.id],o=r.viewport||O;a.setSize(o.z*S.transmissionResolutionScale,o.w*S.transmissionResolutionScale);let s=S.getRenderTarget(),c=S.getActiveCubeFace(),l=S.getActiveMipmapLevel();S.setRenderTarget(a),S.getClearColor(A),j=S.getClearAlpha(),j<1&&S.setClearColor(16777215,.5),S.clear(),he&&Fe.render(n);let u=S.toneMapping;S.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),v.setupLightsView(r),le===!0&&Ne.setGlobalState(S.clippingPlanes,r),ct(e,n,r),Ce.updateMultisampleRenderTarget(a),Ce.updateRenderTargetMipmap(a),ve.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let a=t[i],o=a.object,s=a.geometry,c=a.material,l=a.group;if(c.side===2&&o.layers.test(r.layers)){let t=c.side;c.side=1,c.needsUpdate=!0,lt(o,n,r,s,c,l),c.side=t,c.needsUpdate=!0,e=!0}}e===!0&&(Ce.updateMultisampleRenderTarget(a),Ce.updateRenderTargetMipmap(a))}S.setRenderTarget(s,c,l),S.setClearColor(A,j),d!==void 0&&(r.viewport=d),S.toneMapping=u}function ct(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],o=a.object,s=a.geometry,c=a.group,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&lt(o,t,n,s,l,c)}}function lt(e,t,n,r,i,a){e.onBeforeRender(S,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(S,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,S.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,S.renderBufferDirect(n,t,r,i,e,a),i.side=2):S.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(S,t,n,r,i,a)}function ut(e,t,n){t.isScene!==!0&&(t=me);let r=Se.get(e),i=v.state.lights,a=v.state.shadowsArray,o=i.state.version,s=ke.getParameters(e,i.state,a,t,n),c=ke.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial?t.environment:null,r.fog=t.fog,r.envMap=(e.isMeshStandardMaterial?Te:we).get(e.envMap||r.environment),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Ye),l=new Map,r.programs=l);let u=l.get(c);if(u!==void 0){if(r.currentProgram===u&&r.lightsStateVersion===o)return ft(e,s),u}else s.uniforms=ke.getUniforms(e),e.onBeforeCompile(s,S),u=ke.acquireProgram(s,c),l.set(c,u),r.uniforms=s.uniforms;let d=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(d.clippingPlanes=Ne.uniform),ft(e,s),r.needsLights=ht(e),r.lightsStateVersion=o,r.needsLights&&(d.ambientLightColor.value=i.state.ambient,d.lightProbe.value=i.state.probe,d.directionalLights.value=i.state.directional,d.directionalLightShadows.value=i.state.directionalShadow,d.spotLights.value=i.state.spot,d.spotLightShadows.value=i.state.spotShadow,d.rectAreaLights.value=i.state.rectArea,d.ltc_1.value=i.state.rectAreaLTC1,d.ltc_2.value=i.state.rectAreaLTC2,d.pointLights.value=i.state.point,d.pointLightShadows.value=i.state.pointShadow,d.hemisphereLights.value=i.state.hemi,d.directionalShadowMap.value=i.state.directionalShadowMap,d.directionalShadowMatrix.value=i.state.directionalShadowMatrix,d.spotShadowMap.value=i.state.spotShadowMap,d.spotLightMatrix.value=i.state.spotLightMatrix,d.spotLightMap.value=i.state.spotLightMap,d.pointShadowMap.value=i.state.pointShadowMap,d.pointShadowMatrix.value=i.state.pointShadowMatrix),r.currentProgram=u,r.uniformsList=null,u}function dt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=zl.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ft(e,t){let n=Se.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function pt(e,t,n,r,i){t.isScene!==!0&&(t=me),Ce.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial?t.environment:null,s=E===null?S.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:We,c=(r.isMeshStandardMaterial?Te:we).get(r.envMap||o),l=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,u=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),d=!!n.morphAttributes.position,f=!!n.morphAttributes.normal,p=!!n.morphAttributes.color,m=0;r.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(m=S.toneMapping);let h=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,g=h===void 0?0:h.length,_=Se.get(r),y=v.state.lights;if(le===!0&&(ue===!0||e!==ee)){let t=e===ee&&r.id===D;Ne.setState(r,e,t)}let b=!1;r.version===_.__version?_.needsLights&&_.lightsStateVersion!==y.state.version?b=!0:_.outputColorSpace===s?i.isBatchedMesh&&_.batching===!1||!i.isBatchedMesh&&_.batching===!0||i.isBatchedMesh&&_.batchingColor===!0&&i.colorTexture===null||i.isBatchedMesh&&_.batchingColor===!1&&i.colorTexture!==null||i.isInstancedMesh&&_.instancing===!1||!i.isInstancedMesh&&_.instancing===!0||i.isSkinnedMesh&&_.skinning===!1||!i.isSkinnedMesh&&_.skinning===!0||i.isInstancedMesh&&_.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&_.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&_.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&_.instancingMorph===!1&&i.morphTexture!==null?b=!0:_.envMap===c?r.fog===!0&&_.fog!==a||_.numClippingPlanes!==void 0&&(_.numClippingPlanes!==Ne.numPlanes||_.numIntersection!==Ne.numIntersection)?b=!0:_.vertexAlphas===l&&_.vertexTangents===u&&_.morphTargets===d&&_.morphNormals===f&&_.morphColors===p&&_.toneMapping===m?_.morphTargetsCount!==g&&(b=!0):b=!0:b=!0:b=!0:(b=!0,_.__version=r.version);let x=_.currentProgram;b===!0&&(x=ut(r,t,i));let C=!1,w=!1,T=!1,O=x.getUniforms(),k=_.uniforms;if(be.useProgram(x.program)&&(C=!0,w=!0,T=!0),r.id!==D&&(D=r.id,w=!0),C||ee!==e){be.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(P,`projectionMatrix`,e.projectionMatrix),O.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(P,fe.setFromMatrixPosition(e.matrixWorld)),ye.logarithmicDepthBuffer&&O.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),ee!==e&&(ee=e,w=!0,T=!0)}if(i.isSkinnedMesh){O.setOptional(P,i,`bindMatrix`),O.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(P,`boneTexture`,e.boneTexture,Ce))}i.isBatchedMesh&&(O.setOptional(P,i,`batchingTexture`),O.setValue(P,`batchingTexture`,i._matricesTexture,Ce),O.setOptional(P,i,`batchingIdTexture`),O.setValue(P,`batchingIdTexture`,i._indirectTexture,Ce),O.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(P,`batchingColorTexture`,i._colorsTexture,Ce));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&Ie.update(i,n,x),(w||_.receiveShadow!==i.receiveShadow)&&(_.receiveShadow=i.receiveShadow,O.setValue(P,`receiveShadow`,i.receiveShadow)),r.isMeshGouraudMaterial&&r.envMap!==null&&(k.envMap.value=c,k.flipEnvMap.value=c.isCubeTexture&&c.isRenderTargetTexture===!1?-1:1),r.isMeshStandardMaterial&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),w&&(O.setValue(P,`toneMappingExposure`,S.toneMappingExposure),_.needsLights&&mt(k,T),a&&r.fog===!0&&Ae.refreshFogUniforms(k,a),Ae.refreshMaterialUniforms(k,r,N,M,v.state.transmissionRenderTarget[e.id]),zl.upload(P,dt(_),k,Ce)),r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(zl.upload(P,dt(_),k,Ce),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(P,`center`,i.center),O.setValue(P,`modelViewMatrix`,i.modelViewMatrix),O.setValue(P,`normalMatrix`,i.normalMatrix),O.setValue(P,`modelMatrix`,i.matrixWorld),r.isShaderMaterial||r.isRawShaderMaterial){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Ve.update(n,x),Ve.bind(n,x)}}return x}function mt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function ht(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(e,t,n){let r=Se.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),Se.get(e.texture).__webglTexture=t,Se.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=Se.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0};let gt=P.createFramebuffer();this.setRenderTarget=function(e,t=0,n=0){E=e,w=t,T=n;let r=!0,i=null,a=!1,o=!1;if(e){let s=Se.get(e);if(s.__useDefaultFramebuffer!==void 0)be.bindFramebuffer(P.FRAMEBUFFER,null),r=!1;else if(s.__webglFramebuffer===void 0)Ce.setupRenderTarget(e);else if(s.__hasExternalTextures)Ce.rebindTextures(e,Se.get(e.texture).__webglTexture,Se.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(s.__boundDepthTexture!==t){if(t!==null&&Se.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.`);Ce.setupDepthRenderbuffer(e)}}let c=e.texture;(c.isData3DTexture||c.isDataArrayTexture||c.isCompressedArrayTexture)&&(o=!0);let l=Se.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(i=Array.isArray(l[t])?l[t][n]:l[t],a=!0):i=e.samples>0&&Ce.useMultisampledRTT(e)===!1?Se.get(e).__webglMultisampledFramebuffer:Array.isArray(l)?l[n]:l,O.copy(e.viewport),k.copy(e.scissor),te=e.scissorTest}else O.copy(ae).multiplyScalar(N).floor(),k.copy(oe).multiplyScalar(N).floor(),te=se;if(n!==0&&(i=gt),be.bindFramebuffer(P.FRAMEBUFFER,i)&&r&&be.drawBuffers(e,i),be.viewport(O),be.scissor(k),be.setScissorTest(te),a){let r=Se.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(o){let r=t;for(let t=0;t<e.textures.length;t++){let i=Se.get(e.textures[t]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=Se.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}D=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=Se.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){be.bindFramebuffer(P.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;if(!ye.textureFormatReadable(c)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!ye.textureTypeReadable(l)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&(e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s),P.readPixels(t,n,r,i,ze.convert(c),ze.convert(l),a))}finally{let e=E===null?null:Se.get(E).__webglFramebuffer;be.bindFramebuffer(P.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=Se.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){be.bindFramebuffer(P.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;if(!ye.textureFormatReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!ye.textureTypeReadable(u))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let d=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,d),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s),P.readPixels(t,n,r,i,ze.convert(l),ze.convert(u),0);let f=E===null?null:Se.get(E).__webglFramebuffer;be.bindFramebuffer(P.FRAMEBUFFER,f);let p=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Ft(P,p,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,d),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.deleteBuffer(d),P.deleteSync(p),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Ce.setTexture2D(e,0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),be.unbindTexture()};let _t=P.createFramebuffer(),vt=P.createFramebuffer();this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=null){a===null&&(i===0?a=0:(Pt(`WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels.`),a=i,i=0));let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=ze.convert(t.format),_=ze.convert(t.type),v;t.isData3DTexture?(Ce.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Ce.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(Ce.setTexture2D(t,0),v=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=P.getParameter(P.UNPACK_ROW_LENGTH),b=P.getParameter(P.UNPACK_IMAGE_HEIGHT),x=P.getParameter(P.UNPACK_SKIP_PIXELS),S=P.getParameter(P.UNPACK_SKIP_ROWS),C=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,l),P.pixelStorei(P.UNPACK_SKIP_ROWS,u),P.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=Se.get(e),r=Se.get(t),h=Se.get(n.__renderTarget),g=Se.get(r.__renderTarget);be.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),be.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Se.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Se.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,o,s,f,p,o,s,P.DEPTH_BUFFER_BIT,P.NEAREST);be.bindFramebuffer(P.READ_FRAMEBUFFER,null),be.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||Se.has(e)){let n=Se.get(e),r=Se.get(t);be.bindFramebuffer(P.READ_FRAMEBUFFER,_t),be.bindFramebuffer(P.DRAW_FRAMEBUFFER,vt);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,o,s,f,p,o,s,P.COLOR_BUFFER_BIT,P.NEAREST);be.bindFramebuffer(P.READ_FRAMEBUFFER,null),be.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);P.pixelStorei(P.UNPACK_ROW_LENGTH,y),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),P.pixelStorei(P.UNPACK_SKIP_PIXELS,x),P.pixelStorei(P.UNPACK_SKIP_ROWS,S),P.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&P.generateMipmap(v),be.unbindTexture()},this.initRenderTarget=function(e){Se.get(e).__webglFramebuffer===void 0&&Ce.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Ce.setTextureCube(e,0):e.isData3DTexture?Ce.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Ce.setTexture2DArray(e,0):Ce.setTexture2D(e,0),be.unbindTexture()},this.resetState=function(){w=0,T=0,E=null,be.reset(),Be.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Xe}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=zt._getDrawingBufferColorSpace(e),t.unpackColorSpace=zt._getUnpackColorSpace()}},R=Math.PI,z=2*R,B=Math.sin,V=Math.cos,H=(...e)=>new I(...e),Yu=e=>new xr(e),Xu=99415,Zu=()=>(Xu=Math.imul(1664525,Xu)+1013904223>>>0)/4294967296,U=(e,t)=>e+(t-e)*Zu(),Qu=e=>e[Math.floor(Zu()*e.length)];function W(e,t=0,n=0,r=0){let i=new bi;return e.add(i),i.position.set(t,n,r),i}var $u=new Map,ed=new Map;function td(e){return e.isMaterial?e:($u.has(e)||$u.set(e,new jo({color:e,roughness:.88,side:2})),$u.get(e))}function nd(e,t,n,r=0,i=0,a=0){let o=new Qr(t,td(n));return o.position.set(r,i,a),e.add(o),o.castShadow=o.receiveShadow=!0,o}function rd(e,t,n,r,i,a,o,s=1,c=1,l=1){ed.has(t)||ed.set(t,n());let u=nd(e,ed.get(t),r,i,a,o);return u.scale.set(s,c,l),u}var G=(e,t,n,r,i,a,o,s)=>rd(e,`b`,()=>new ti,t,n,r,i,a,o,s),K=(e,t,r,i,a,o,s=o,c=o,l=20)=>rd(e,`s`+l,()=>new Oo(1,n?Math.max(6,Math.round(l*.58)):l,Math.max(4,l*(n?.39:.7)|0)),t,r,i,a,o,s,c),q=(e,t,n,r,i,a,o,s,c=0)=>rd(e,`r`+c,()=>new Ya(1,c),t,n,r,i,a,o,s),J=(e,t,r,i,a,o,s,c,l=16)=>rd(e,`c`+[o,s,l],()=>new qa(o,s,1,n&&l>8?Math.max(8,Math.round(l*.62)):l),t,r,i,a,1,c,1),Y=(e,t,r,i,a,o,s,c=56)=>rd(e,`t`+[o,s,c],()=>new ko(o,s,n?4:7,n?Math.max(12,Math.round(c*.5)):c),t,r,i,a);function id(e,t,n,r,i,a=i,o=8){let s=H(...n),c=H(...r),l=J(e,t,...s.clone().lerp(c,.5).toArray(),a,i,s.distanceTo(c),o);return l.quaternion.setFromUnitVectors(H(0,1,0),c.sub(s).normalize()),l}function X(e,t,r,i,a=6){return nd(e,new Ao(new io(r.map(e=>H(...e))),r.length*(n?2:3),i,n?Math.min(a,4):a),t)}function ad(e,t,n,r=20){let i=[],a=[];n.forEach(([e,t,n,o,s],c)=>{for(let l=0;l<r;l++){let u=l*z/r,d=c*r+l,f=c*r+(l+1)%r;i.push(e+B(u)*o,t,n+V(u)*s),c&&a.push(d-r,f-r,d,d,f-r,f)}});let o=new Br;return o.setAttribute(`position`,new Mr(i,3)),o.setIndex(a),o.computeVertexNormals(),nd(e,o,t)}function od(e,t,n){let r=new Br;r.setAttribute(`position`,new Mr(n.flat(),3));let i=[];for(let e=2;e<n.length;e++)i.push(0,e-1,e);return r.setIndex(i),r.computeVertexNormals(),nd(e,r,t)}function sd(e,t=new jo({vertexColors:!0,side:2})){let n=[],r=[],i=[],a=[],o=H(),s=new Ot;e.updateWorldMatrix(!0,!0);let c=e.matrixWorld.clone().invert();e.traverse(e=>{if(!e.isMesh)return;let t=e.geometry,{position:l,normal:u}=t.attributes,d=e.material.color,f=n.length/3,p=new kn().multiplyMatrices(c,e.matrixWorld);s.getNormalMatrix(p);for(let e=0;e<l.count;e++)o.fromBufferAttribute(l,e).applyMatrix4(p),n.push(o.x,o.y,o.z),o.fromBufferAttribute(u,e).applyNormalMatrix(s),i.push(o.x,o.y,o.z),r.push(d.r,d.g,d.b);for(let e=0;e<(t.index?.count||l.count);e++)a.push(f+(t.index?t.index.getX(e):e))}),e.clear();let l=new Br;for(let[e,t]of[[`position`,n],[`normal`,i],[`color`,r]])l.setAttribute(e,new Mr(t,3));return l.setIndex(a),nd(e,l,t)}function cd(e,t){let n=document.createElement(`canvas`);n.width=n.height=e,t(n.getContext(`2d`),e);let r=new Ua(n);return r.colorSpace=Ue,r}var ld=cd(128,e=>{let t=e.createRadialGradient(64,64,0,64,64,64);for(let[e,n]of[[0,1],[.14,.72],[.4,.25],[1,0]])t.addColorStop(e,`rgba(255,255,255,`+n+`)`);e.fillStyle=t,e.fillRect(0,0,128,128)});function ud(e,t,n,r,i,a){let o=new Hi(new Oi({map:ld,color:t,transparent:!0,depthWrite:!1,blending:2}));return e.add(o),o.position.set(n,r,i),o.scale.setScalar(a),o}var dd={value:H()},fd={value:0},pd={value:1},md=new WeakSet,hd=new WeakMap;function gd(e,t=!1){if(md.has(e))return e;md.add(e);let n=hd.get(e.onBeforeCompile)||e.onBeforeCompile,r=e.customProgramCacheKey();return e.customProgramCacheKey=()=>r+`sun`+Number(t),e.onBeforeCompile=function(e,r){n.call(this,e,r),Object.assign(e.uniforms,{sunTime:fd,focusPoint:dd,weatherWeight:pd});let i=t?`varying vec3 shelter;
    uniform vec3 focusPoint;`:``;e.vertexShader=`uniform float sunTime,weatherWeight; varying float cloudEdge;`+i+`
`+e.vertexShader.replace(`#include <fog_vertex>`,`
    #include <fog_vertex>
    vec4 worldP=vec4(transformed,1.);
    #ifdef USE_INSTANCING
      worldP=instanceMatrix*worldP;
    #endif
    worldP=modelMatrix*worldP;
    vec2 cloudP=worldP.xz+worldP.y*vec2(-.5,-.32)-vec2(1.5,.77)*sunTime;
    float field=sin(dot(cloudP,vec2(.121,.086)))+.58*cos(dot(cloudP,vec2(-.164,.277)))+.3*sin(dot(cloudP,vec2(.363,-.149)));
    cloudEdge=1.+weatherWeight*(.024-.235*smoothstep(.39,1.29,field));
    ${t?`vec3 aim=(viewMatrix*vec4(focusPoint,1.)).xyz;
    // Compare each vertex with the ray to the torso at that depth.
    shelter=vec3(mvPosition.xy-aim.xy*(mvPosition.z/min(-.01,aim.z)),mvPosition.z-aim.z);
    if(aim.z>=-.05||cameraPosition.y<0.)shelter.z=-10.;`:``}
    `),e.fragmentShader=`varying float cloudEdge;`+i+`
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
    ${t?`if(shelter.z>-.19){
        vec2 shape=shelter.xy*vec2(1.,.596);
        float distanceToAim=length(shape)+max(0.,.08-shelter.z)*.63;
        float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00583))));
        if(distanceToAim<.446+grain*.382)discard;
    }`:``}
    outgoingLight*=mix(vec3(.88,.947,1.07),vec3(1.),smoothstep(.76,1.,cloudEdge))*cloudEdge;
    #include <opaque_fragment>
    `)},hd.set(e.onBeforeCompile,n),e}var _d=[90,-126],vd=[-111,90],yd=4.4,bd=38.18,xd=Math.hypot(vd[0]-_d[0],vd[1]-_d[1]),Sd=vd.map((e,t)=>e+(e-_d[t])*4.08/xd),Cd={yaw:-.61,pitch:.231,zoom:5.85},wd=[Sd,[-111,80],[-115,64],[-111,46],[-114,28],[-110,7],[-109,-6],[-102,-12],[-96,-8],[-90,3],[-78,13],[-63,17],[-47,15],[-32,19],[-17,24],[-6,30],[5,34],[16,39],[25,42],[39,48],[54,49],[67,49],[78,53],[90,53],[90,28],[90,-18],[90,-38],[90,-89],[96,-95],[96,-104],[90,-106],_d],Td=[7,20],Ed=[`潮風の峠`,`南の渡り道`],Dd=e=>e.passage>=Td.length,Od=e=>e.chapter===1&&!Dd(e),kd=e=>e.passage?wd[Td[e.passage-1]]:Sd,Ad=wd.slice(1).map(([e,t],n)=>{let[r,i]=wd[n],a=e-r,o=t-i;return{x:r,z:i,a,b:o,n:a*a+o*o,l:Math.min(r,e)-6,r:Math.max(r,e)+6,t:Math.min(i,t)-6,d:Math.max(i,t)+6}}),jd=[38,36,29,23,18,13,11.5,11.5,11.5,11.8,11.9,7,5.8,5.8,5.9,9,12,11,10.6,8.1,4.6,8.6,13.7,16.1];function Md(e,t,n){if(e>-45&&e<32||t<-19||e>89)return n;let r=30,i=n;for(let n=e<0?0:17;n<(e<0?13:23);n++){let a=Ad[n];if(e<a.l||e>a.r||t<a.t||t>a.d)continue;let o=e-a.x,s=t-a.z,c=Math.max(0,Math.min(1,(a.a*o+a.b*s)/a.n)),l=(o-c*a.a)**2+(s-c*a.b)**2;l>=r||(r=l,i=jd[n]+(jd[n+1]-jd[n])*c)}if(r>=30)return n;let a=1-Id((Math.sqrt(r)-1.55)/3.84),o=e<0?Id((-45-e)/8):Id((e-32)/7)*Id((89-e)/10);return n+(i-n)*a*o}function Nd(e,t,n){let r=e-n.x,i=t-n.z,a=Math.max(0,Math.min(1,(n.a*r+n.b*i)/n.n));return(r-a*n.a)**2+(i-a*n.b)**2}function Pd(e,t){let n=36;for(let r=0;r<23;r++){let i=Ad[r];e<i.l||e>i.r||t<i.t||t>i.d||(n=Math.min(n,Nd(e,t,i)))}return Math.sqrt(n)}function Fd(e,t){let n=Td[t]??23,r=t===0?0:Td[t-1],i=1/0;for(let t=r;t<n;t++){let n=Nd(e.x,e.z,Ad[t]);n<=i&&(i=n,r=t)}let a=r+1,[o,s]=wd[a];return a<n&&Math.hypot(e.x-o,e.z-s)<3.3&&a++,a}var Id=e=>{let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function Ld(e,t,n){let r=-112+1.9*Math.sin(t*.147),i=1-Id((Math.abs(e-r)-6.5)/6),a=1-Id((t-93)/8),o=-6+(10.8+27*Id((t+6)/95)+.64*Math.sin(t*.21)+.32*Math.cos(e*.52-t*.17)+6)*i*a*Id((t+22)/14),s=-96+3*Math.sin(t*.125),c=Id((t+11)/15)*(1-Id((e-s)/8)),l=n-(n+6)*c,u=Math.min(11.3,13.3-((t+12)/3.3)**2)-2*Math.max(0,e+92,-110-e),d=Md(e,t,Math.max(l,o,t<4?Math.max(-6,u):-6)),f=Id((e+109)/5)*Id((t-62)/14),p=Id((Math.hypot(e-vd[0],t-vd[1])-yd)/5.7),m=38+(d-38-f*22)*p;return Math.max(-6,m-(m+6)*Id((Math.hypot(e-_d[0],t-_d[1])-xd-1.45)/1.34))}function Rd(e){let t=460179,n=()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296,r=[],i=[],a=[],o=Yu(`#2d697a`),s=Yu(`#66998a`),c=Yu(`#a2c791`);function l(e,t,n,a){r.push(e,t,n),i.push(a.r,a.g,a.b)}function u(e,t,i,u,d){if(t<.72||t>18.9||n()>.36*d)return;let f=(.94+n()*2.55)*Math.min(1,.66+t*.13),p=f*(.13+n()*.099),m=o.clone().lerp(s,n()*.66+.16*d),h=m.clone().lerp(c,.17+n()*.29),g=(n()-.5)*f*.117;t-=.23;for(let n=0;n<3;n++){let o=p*(1-.241*n),s=u+.46*n,c=r.length/3;l(e+g,t+f*(.59+.205*n),i,h);for(let r=0;r<4;r++){let u=s+R*r*.5;l(e+V(u)*o,t+f*(n*.22+.026*B(u*7)),i+B(u)*o,m),a.push(c,c+1+(r+1)%4,c+r+1)}}}function d(){let t=new Br;t.setAttribute(`position`,new Mr(r,3)),t.setAttribute(`color`,new Mr(i,3)),t.setIndex(a),t.computeVertexNormals();let n=nd(e,t,new No({vertexColors:!0,side:2}));n.castShadow=n.receiveShadow=!1}return{tree:u,finish:d}}function zd(e,t){let r=W(e),i=Rd(r),a=new No({side:2,vertexColors:!0});a.onBeforeCompile=e=>{e.vertexShader=`varying vec3 ridge; varying float slope;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
ridge=position;slope=normal.y;`),e.fragmentShader=t+`varying vec3 ridge; varying float slope;
`+e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
        vec2 r=vec2(ridge.x*.48-ridge.z*.38,ridge.y);
        float veins=noise(r*vec2(.29,.107));
        float cuts=noise(r*vec2(.28,1.21)+veins*3.1);
        float b=1.-smoothstep(.32,.71,slope);
        diffuseColor.rgb*=.89+.14*veins+.07*step(.461,cuts);
        diffuseColor.rgb*=1.-.12*b*step(.57,veins+.12*cuts);
        diffuseColor.rgb+=vec3(.016,.038,.049)*b;
        float closeRidge=1.-smoothstep(245.,278.,length(ridge.xz));
        float grass=closeRidge*smoothstep(.71,.87,slope+(cuts-.5)*.21);
        diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.092,.273,.208),vec3(.322,.548,.223),smoothstep(.39,.68,veins)),grass*.73);
        float line=smoothstep(30.,37.,ridge.y+3.16*(slope-.5)+6.6*(veins-.5)+3.73*(cuts-.5));
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.78,.864,.97),line);
    `)};let o=[`#539395`,`#5279a4`,`#728bc9`].map(Yu),s=[`#70a29c`,`#6c92bc`,`#869cd8`].map(Yu),c=Yu(`#92c8d7`);for(let e=0;e<3;e++){let t=n?320:760,l=n?9:28,u=[],d=[],f=[];for(let n=0;n<=l;n++){let r=n/l,a=0;for(let l=0;l<=t;l++){let p=z*l/t+e*1.4,m=B(6*p+e*2)+.48*B(14*p+e*13)+.22*V(28*p-2)+.17*B(47*p)+.09*B(93*p),h=(e*11+15+m*(7+e*3))*(.86+.14*V(8*p)),g=B(r*R),_=V(p*19+r*9.6)+.39*V(13*p-r*17.44),v=-3+h*r+g*(B(p*69+n*.187)*.78+_*.43),y=U(-.12,.12);l||(a=y);let b=286+e*35+r*31+9*B(p*5+e)+B(49*p+r*3)*2.2+V(p*94-r)*1.32+g*1.17*_+(l===t?a:y),x=B(p)*b,S=V(p)*b;u.push(x,v,S);let C=o[e].clone().lerp(s[e],r).lerp(c,.51*Math.exp(-Math.max(0,v)*.34));d.push(C.r,C.g,C.b);let w=n*(t+1)+l;if(l&&n&&f.push(w-t-2,w-1,w,w-t-2,w,w-t-1),e===0&&l!==t){let e=.53+.36*B(28*p-7*r)+.25*B(16*p+17*r)+.19*V(39*p-11*r);i.tree(x,v,S,p,e)}}}for(let e=(l+1)*(t+1);e<22069;e++)U(0,1);let p=new Br;p.setAttribute(`position`,new Mr(u,3)),p.setAttribute(`color`,new Mr(d,3)),p.setIndex(f),p.computeVertexNormals();let m=p.attributes.normal;for(let e=0;e<=l;e++){let n=e*(t+1),r=n+t;m.setXYZ(r,m.getX(n),m.getY(n),m.getZ(n))}let h=nd(r,p,a);h.castShadow=h.receiveShadow=!1}i.finish()}var Bd={value:0},Vd={value:0},Hd=`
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
`,Ud=`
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
`;function Wd(e,t,n,r){let i=Yu(`#9cd8ff`),a=Yu(`#626da6`),o=Yu(`#ffedc6`),s=Yu(`#bcc2ff`),c=W(e),l=[];for(let[e,t]of[[-2.26,26],[7.23,10],[-19,-16],[2,-42],[10,42],[-44,24]]){let n=Z(e,t)+1.75,r=ud(c,16759389,e+.63,n,t+.13,2.75);l.push(r)}for(let e of r)ud(c,16759379,...e,1.89);for(let e=-3;e<=3;e++){let t=Math.max(6,Z(4,-52)+9-Math.abs(e)*2.2),n=e?1.85:3;for(let r=-2;r<=2;r++){let i=z*r/8;ud(c,16761977,4+e*3.45+B(i)*n,3+t*.8,-54-Math.abs(e)*1.23+V(i)*n,3.74)}}let u=W(e);for(let e=0;e<12;e++){let t=W(u),n=e*z/12,r=ud(t,7728895,V(n)*11.85,B(n)*11.85,.5,5);r.material.opacity=.85}u.position.set(4,Z(4,-52)+22,-54);let d=new Float32Array(2040);for(let e=0;e<680;e++){let t=U(-46,44),n=U(-50,52);d.set([t,Math.max(0,Z(t,n))+U(.33,4.9),n],e*3)}let f=new Br;f.setAttribute(`position`,new kr(d,3));let p=new Va(f,new Ia({color:16770679,map:ld,transparent:!0,size:.33,depthWrite:!1,blending:2}));c.add(p);let m=new ws(16759397,0,5.5,1.6);e.add(m);let h=-1,g=-1;return(r,d,f,_,v,y)=>{let b=+!!y;Vd.value+=Math.sign(b-Vd.value)*Math.min(Math.abs(b-Vd.value),d*.316);let x=Vd.value*Vd.value*(3-2*Vd.value),S=+!!f;Bd.value+=Math.sign(S-Bd.value)*Math.min(Math.abs(S-Bd.value),d*.275);let C=Bd.value,w=C*C*(3-2*C);if(u.visible=_,u.rotation.z=r*.12,c.visible=w>.01,c.visible){p.position.set(B(r*.5)*1.2,B(r)*.6,V(r*.42)*.82);let e=1/0,t;l.forEach((n,i)=>{n.scale.setScalar(2.7+.12*B(r*5+i));let a=n.position.distanceTo(v);a<e&&(t=n,e=a)}),m.position.copy(t.position),m.intensity=w*5.5}let T=wt.smoothstep(Math.hypot(v.x-90,v.z+113),155,255);e.fog.density=.0054+w*.0011+x*91e-5-.00268*T,(h!==w||g!==x)&&(h=w,g=x,c.children.forEach(e=>e.material.opacity=w*.89),m.intensity=w*5.5,e.fog.color.copy(i).lerp(a,w),t.intensity=2.83-w*1.75,t.color.copy(o).lerp(s,w),n.color.copy(Yu(`#d4e7ff`)).lerp(Yu(`#7595ff`),w),n.groundColor.copy(Yu(`#bab0dd`)).lerp(Yu(`#957aca`),w),n.intensity=1.47-w*.34,x>.001&&(e.fog.color.lerp(Yu(`#ffb391`),x),n.color.lerp(Yu(`#d0b4ef`),x),n.groundColor.lerp(Yu(`#bf8299`),x),t.color.lerp(Yu(`#ffb25e`),x),t.intensity+=x*.52))}}function Gd(e,t){let n=new mi,r=new kn,i=new _a,a=H(),o=H(0,1,0),s=new Xt,c=new Xt,l=e.material.uniforms;l.seaProjection={value:r},l.shoreView={value:null},l.reflection={value:0},l.heading={value:new F},l.wake={value:new Xt};let u;return function(d,f,p,m,h,g,_,v,y,b){let x=p.position.y;l.heading.value.set(Math.sin(y),Math.cos(y)),l.wake.value.set(m.x,m.z,_?wt.smoothstep(-m.y,.02,.65):0,v?.14+Math.min(1,b/10):0);let S=h>1?18:10;if(l.reflection.value=h===0?0:(1-wt.smoothstep(x,S*.52,S))*wt.smoothstep(g,.69,.9),!l.reflection.value||x<.02){l.reflection.value=0,u&&h===0&&(u.dispose(),u=null,l.shoreView.value=null);return}let C=h>1?920:528,w=Math.round(C*Math.min(1,p.aspect)),T=Math.round(C/Math.max(1,p.aspect));u||(u=new Qt(w,T),l.shoreView.value=u.texture),(u.width!==w||u.height!==T)&&u.setSize(w,T),n.position.copy(p.position),n.position.y=-x,p.getWorldDirection(a),a.y*=-1,n.up.copy(o).applyQuaternion(p.quaternion),n.up.y*=-1,n.lookAt(a.add(n.position)),n.updateMatrixWorld(),n.projectionMatrix.copy(p.projectionMatrix),r.multiplyMatrices(p.projectionMatrix,n.matrixWorldInverse),i.set(o,.003).applyMatrix4(n.matrixWorldInverse),c.set(i.normal.x,i.normal.y,i.normal.z,i.constant),s.set(Math.sign(c.x),Math.sign(c.y),1,1).applyMatrix4(p.projectionMatrixInverse);let E=c.dot(s);if(E<.001){l.reflection.value=0;return}c.multiplyScalar(2/E);let D=n.projectionMatrix.elements;D[2]=c.x,D[6]=c.y,D[10]=c.z+1,D[14]=c.w,n.projectionMatrixInverse.copy(n.projectionMatrix).invert();let ee=d.getRenderTarget(),O=d.shadowMap.autoUpdate,k=d.shadowMap.needsUpdate;e.visible=!1,d.shadowMap.autoUpdate=d.shadowMap.needsUpdate=!1,t.position.copy(n.position);try{d.setRenderTarget(u),d.render(f,n)}finally{e.visible=!0,t.position.copy(p.position),d.setRenderTarget(ee),d.shadowMap.autoUpdate=O,d.shadowMap.needsUpdate=k}}}var Kd=`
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
}`,qd=window.asteriaFiles["sky.png"],Jd={value:0},Yd=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),Xd=(e,t,n,r,i,a)=>Math.exp(-(((e-n)/i)**2+((t-r)/a)**2)),Zd={width:288,depth:200,x:18,z:5},Qd={x:10,z:-22,r:204};function Z(e,t){if(e<33){let n=$d(e,t);return e<-85?Ld(e,t,n):Md(e,t,n)}let n=e-90,r=Yd((1.06-Math.hypot(n/57,(t-14)/73))*6.5),i=Yd((Math.abs(n)-23+4*B(.1*t)+2*B(.26*e))*.18),a=-6+(4.8+1.36*B(.092*t+.05*e)+.67*V(.23*e-.12*t)+.18*B(t*.47+e*.31)+12*Xd(e,t,88,58,28,19)+5*Xd(e,t,69,10,19,15)+i*(7+2.7*B(t*.15+e*.12))-11*Xd(e,t,111,3,10,17)-7*Xd(e,t,115,19,8,13)+6)*r,o=3.3-((t-46-2*B(e*.16))/5)**2,s=Math.max(a,e<69?$d(e,t):-6,e<78?o:-6),c=Yd((8.6-Math.abs(e-53-2.2*B(t*.12)))*.26)*Yd((45-t)*.21);s+=(-6-s)*c;let l=Yd((7-Math.abs(t-49))*.38)*Yd((20-Math.abs(e-54))*.14);s+=(4.2-s)*l;let u=Yd((t+48)/8)*Yd((-t-26)/6)*Yd((9-Math.abs(n))*.25);return t<-38&&Math.abs(n)<3.9&&(s=Math.min(s,3.82)),Md(e,t,s+(3.96-s)*u)}function $d(e,t){let n=Yd((1.051-Math.hypot((e+26)/88,(t-5)/85)+.023*B(e*.19+t*.08)+.014*B(t*.28))*6.6);if(!n)return-6;let r=Yd((-e-59+7*B(t*.111)+3*V(e*.34))*.146),i=5.54+1.24*B(t*.092+e*.05)+.64*V(e*.23-t*.12)+.17*B(t*.47+e*.31)+7.8*Xd(e,t,-4,35,28,19)+3.6*Xd(e,t,-24,-14,20,17)+6.3*Xd(e,t,4,-51,30,16)+r*(5.75+2.51*B(e*.143+t*.18))+4.4*Xd(e,t,-73,44,24,18)+4.7*Xd(e,t,30,51,24,23)-11.8*Xd(e,t,2,-18,13,11)-10.8*Xd(e,t,-61,-24,11,21)-8.6*Xd(e,t,-38,51,14,12),a=Yd((6.4-Math.hypot(e+23.65,t+20.18))*.24);return-6+(i+(8.02-i)*a+6)*n}var ef=e=>e>0?5+5*B((28-e)*.22-1.57)+4*Math.exp(-e*e/50):4.05+B(e*.35)*1.8+Math.max(e,-20)*1.16+Math.max(0,-e-20)*.91;function tf(e,t){let n=Pd(e,t);if(e>42)return Math.min(n,Math.abs(e-90-3.1*B(t*.124)*Yd((t+37)/15)),Math.abs(t-46-2*B(e*.16))+Math.max(0,e-90));let r=Math.abs(t-21-6.6*B((e+33)*.082))+Math.max(0,e+21,-103-e),i=Math.abs(e+81+5*B(t*.09))+Math.max(0,-t-50,t-49),a=Math.abs(e-ef(t))*(t<0?.68:.9);return Math.min(n,a,r,i,Math.abs(t-(-14+B(e*.16)*4))+.6+Math.max(0,Math.abs(e+17)-10),Math.abs(t-42+B(e*.24)*3)+.6+Math.max(0,Math.abs(e-12)-12))}var nf=[[10,7,`潮騒の風車`],[-23,-11,`桜守の丘`],[4,-46,`天環の聖堂`]],rf=[[3,21],[8,16],[13,12],[7,2],[1,-4],[-8,-9],[-16,-14],[-17,-22],[-10,-29],[-4,-36],[1,-41],[20,44],[28,48],[-17,32],[-43,22],[39,-25],[36,-20],[13,-42]],af=`
float hash(vec2 p){return fract(sin(dot(mod(p,257.),vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
`;function of(e){let t=new ds().load(qd);t.colorSpace=Ue,t.wrapS=s;let r=nd(e,new Oo(420,48,32),new li({side:1,depthWrite:!1,uniforms:{map:{value:t},time:Jd,dusk:Bd,amber:Vd},vertexShader:`varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform sampler2D map;uniform float time,dusk,amber;varying vec3 dir;
 ${Hd}
 ${Ud}
 void main(){
 vec3 d=normalize(dir);float a=atan(d.x,-d.z)/6.2831853;
 vec3 c=textureLod(map,vec2(.5+a*4.+sin(time*.029)*.032,clamp(.115+asin(d.y)*1.52,0.,1.)),0.).rgb;
 c=mix(c,vec3(.028,.205,.72),smoothstep(.436,.563,d.y));
 c=mix(vec3(.71,.94,1.),c,smoothstep(-.08,.1,d.y));
 c+=vec3(1.,.88,.61)*pow(max(0.,dot(d,normalize(vec3(-.65,.46,-.72)))),14.)*.45;
 if(amber>.001)c=mix(c,warmSky(c,d),smoothstep(0.,1.,amber));
 if(dusk>.001)c=mix(c,night(c,d,a),smoothstep(0.,1.,dusk));
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`}));r.castShadow=!1,r.renderOrder=-10;let i=n?312:660,a=n?216:408,o=new Eo(Zd.width,Zd.depth,i,a);o.rotateX(-R/2),o.translate(Zd.x,0,Zd.z);let c=o.attributes.position,l=[],u=new Uint8Array((i+1)*(a+1)),f=[`#66b856`,`#a1cf51`,`#c5da56`,`#479e65`].map(Yu),p=Yu(`#ebd093`),m=Yu(`#deaf66`),h=Yu(`#777e93`);for(let e=0;e<c.count;e++){let t=c.getX(e),n=c.getZ(e),r=Z(t,n),i=Math.hypot(Z(t+.3,n)-r,Z(t,n+.3)-r)/.3;c.setY(e,r);let a=tf(t,n),o=B(t*.32+n*.21)+B(n*.6-t*.14)+B(t*.72+n*.14),s=f[0].clone().lerp(f[1],Yd(.55+o*.32)).lerp(f[2],Yd((o-1)*.39)).lerp(f[3],Yd(-.3-o*.42));s.lerp(m,Yd(2.45-a*1.5+.25*B(n*2+t))).lerp(p,Yd(2-r)).lerp(h,Yd((i-.78)*2.9));let d=.92+.11*B(t*.17+n*.15)+.09*B(t*.39-n*.25);s.multiplyScalar((.97+Zu()*.06)*d),s.lerp(Yu(`#385d77`),Yd((i-.42)*.28)*Yd((8-r)*.14)),l.push(s.r,s.g,s.b),u[e]=Math.round(Yd((1-r)/8)*255)}for(let e=c.count;e<271051;e++)Zu();o.setAttribute(`color`,new Mr(l,3)),o.computeVertexNormals();let g=nd(e,o,new jo({vertexColors:!0}));g.material.onBeforeCompile=e=>{e.vertexShader=`varying vec3 vLand;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vLand=position;`),e.fragmentShader=`varying vec3 vLand;
`+af+e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
 vec2 uvL=vLand.xz;
 if(vLand.x>52.||vLand.x< -48.){
   vec3 slope=normalize(cross(dFdx(vLand),dFdy(vLand)));
   float rockFace=1.-smoothstep(.52,.76,abs(slope.y));
   vec2 seam=vec2(vLand.x*.68+vLand.z*.84+.23*vLand.y,vLand.y);
   float fractures=noise(seam*vec2(.83,.14))+.11*noise(seam*vec2(1.72,.82));
   float strata=noise(seam*vec2(.22,.83)+fractures*.43);
   vec3 tint=mix(vec3(.29,.35,.46),vec3(.63,.59,.53),smoothstep(.31,.89,fractures));
   tint*=.87+.17*step(.51,strata)+.07*step(.58,fractures);
   diffuseColor.rgb=mix(diffuseColor.rgb,tint,.86*rockFace);
 }
 diffuseColor.rgb*=.8+.21*noise(uvL*2.)+.11*noise(uvL*12.)+.08*step(.58,noise(uvL*5.));
 `)};let _=new ta(u,i+1,a+1,A);_.minFilter=_.magFilter=d,_.needsUpdate=!0;let v=nd(e,new Eo(900,900),new li({uniforms:{time:Jd,dusk:Bd,amber:Vd,clouds:{value:t},seabed:{value:_},seabedBox:{value:new Xt(Zd.x,Zd.z,Zd.width,Zd.depth)},depthScale:{value:new F(i/(i+1),a/(a+1))}},vertexShader:`varying vec3 wp;void main(){wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,fragmentShader:(n?`#define LIGHT_WATER
`:``)+af+Kd}));return v.rotation.x=-R/2,v.castShadow=!1,zd(e,af),{sky:r,ground:g,reflect:Gd(v,r)}}var sf=[[-3,29],[1,22],[6,15],[11,9],[-23,-9],[-18,-16],[-10,-25],[4,-42],[-40,24],[22,44],[19,14],[37,-19]];function cf(e){let t=[];for(let[e,n]of sf)for(let r=0;r<6;r++){let r=e+U(-2.7,2.7),i=n+U(-2,2);t.push({x:r,z:i,phase:U(0,z),y:Z(r,i)+.9,f:U(1.3,2.6),size:U(.046,.103),color:Qu([`#48d8ff`,`#ffab2f`,`#fff2b4`,`#fff7e5`,`#60e2ea`])})}let n=cd(128,e=>{e.fillStyle=`white`,e.beginPath(),e.moveTo(0,56),e.bezierCurveTo(32,19,119,-21,118,24),e.bezierCurveTo(119,58,75,74,56,72),e.bezierCurveTo(94,114,45,144,25,112),e.quadraticCurveTo(6,87,0,56),e.fill(),e.lineWidth=8,e.strokeStyle=`#525581`,e.stroke(),e.fillStyle=`#eddac6`;for(let t=0;t<4;t++)e.beginPath(),e.arc(96+t*3,21+7*t,3,0,z),e.fill()}),r=new Eo(1.25,1.35);r.translate(.61,0,0);let i=new pa(r,new Tr({map:n,side:2,alphaTest:.31}),t.length*2);i.frustumCulled=!1,e.add(i);let a=new nr;t.forEach(({color:e},t)=>{i.setColorAt(t*2,Yu(e)),i.setColorAt(t*2+1,Yu(e))});let o=new pa(new Eo(1,1,60,1),new li({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{time:Jd,dusk:Bd},vertexShader:`
 uniform float time;
 varying vec2 coord;
 varying float fade;
 void main(){
 float n=float(gl_InstanceID);
 float stage=fract(time*.21+n*.347);
 float t=stage*8.+n;
 float phase=position.x+stage;
 vec3 p=vec3(position.x*8.+stage*11.,sin(phase*4.+t)*.27+position.y*.057,cos(phase*6.+t)*.43);
 p.y+=sin(position.x*8.+n+time)*.18;
 coord=uv;
 fade=sin(stage*3.14159);
 gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(p,1.);
 }`,fragmentShader:`
 uniform float dusk;
 varying vec2 coord;varying float fade;
 void main(){
 float a=pow(sin(coord.x*3.14159),2.)*(1.-abs(coord.y*2.-1.));
 gl_FragColor=vec4(mix(vec3(.92,1.,.85),vec3(.31,.78,1.),dusk),a*fade*.47);
 }`}),50);for(let e=0;e<50;e++){let t=U(-52,35),n=U(-54,50);a.position.set(t,Math.max(.6,Z(t,n))+U(1.3,7.4),n),a.rotation.y=U(-.33,.33),a.updateMatrix(),o.setMatrixAt(e,a.matrix)}o.frustumCulled=!1,e.add(o);let s=new Hi(new Oi({map:cd(256,e=>{let t=e.createRadialGradient(128,128,0,128,128,128);for(let[e,n]of[[0,1],[.08,.46],[.27,.145],[1,0]])t.addColorStop(e,`rgba(255,242,172,`+n+`)`);e.fillStyle=t,e.fillRect(0,0,256,256);for(let t=0;t<24;t++)e.save(),e.translate(128,128),e.rotate(z*t/24+.15),e.fillStyle=`rgba(255,245,200,`+(t%6==0?.74:.16)+`)`,e.beginPath(),e.moveTo(0,-3),e.lineTo(t%6==0?121:46,0),e.lineTo(0,3),e.fill(),e.restore()}),transparent:!0,depthWrite:!1,blending:2,fog:!1}));s.scale.setScalar(89),e.add(s);let c=H(-.736,.445,-.795).normalize();return(e,n,r,o)=>{s.position.copy(o.position).addScaledVector(c,106),s.material.opacity=(1-Bd.value)*.94,t.forEach((t,n)=>{let s=e*t.f+t.phase,c=t.x+V(s*.61)*1.38+.2*B(s*1.16),l=t.z+B(s*.74)*.87,u=Yd(1-Math.hypot(c-r.x,l-r.z)/2.32),d=Math.max(.4,Z(c,l))+.77+.24*B(s)+.09*B(s*3.4)+u*1.2,f=t.size*Yd((19-Math.hypot(c-o.position.x,l-o.position.z))*.18);a.position.set(c,d,l);for(let r=0;r<2;r++){let o=r===0?1:-1;a.scale.set(f*o,f,f),a.rotation.set(.62+B(s)*.24,-s*.53,o*(.53+.79*B(e*19+t.phase)),`YXZ`),a.updateMatrix(),i.setMatrixAt(n*2+r,a.matrix)}}),i.instanceMatrix.needsUpdate=!0}}var lf=n?`asteria:quality:touch`:`asteria:quality`,uf=matchMedia(`(pointer:fine)`).matches;function df(){try{let e=localStorage.getItem(lf);if(e!==null&&[`0`,`1`,`2`].includes(e))return Number(e)}catch{}return uf&&!n?1:0}var ff={level:df(),scale:1};function pf(e,r,i){let a=0,o=0,s=0,c=0;function l(){let i=innerWidth*innerHeight;e.setPixelRatio(t(n,ff.level,i,devicePixelRatio,ff.scale)),e.setSize(innerWidth,innerHeight),r.aspect=innerWidth/innerHeight,r.updateProjectionMatrix()}function u(t){ff.level=Yd(t,0,2),ff.scale=1,e.shadowMap.enabled=!n||ff.level>0;let r=(n?[512,768,1024]:[1024,2048,3072])[ff.level];i.shadow.mapSize.width!==r&&(i.shadow.mapSize.set(r,r),i.shadow.map?.dispose(),i.shadow.map=null,i.shadow.needsUpdate=!0),a=o=s=c=0,l()}return window.addEventListener(`resize`,l),window.addEventListener(`asteria-quality`,e=>{let t=e.detail;try{localStorage.setItem(lf,String(t))}catch{}u(t)}),u(ff.level),(t,r,i)=>{if(document.hidden||(e.shadowMap.autoUpdate=!n&&ff.level!==0,e.shadowMap.autoUpdate||(e.shadowMap.needsUpdate=e.shadowMap.enabled&&(i||(n?o%(r?2:5)==0:r||o%3==0))),!n&&ff.level===2)||(a+=t,o++,a<(n?1.15:2.25)))return;let u=o/a;o=0,a=0,s=u<(n?38:32)?s+1:0,c=u>53?c+1:0;let d=ff.scale;s>=2&&(ff.scale=Math.max(n?.7:.68,d-.12),s=0),c>=4&&(ff.scale=Math.min(1,d+.06),c=0),d!==ff.scale&&l()}}var mf={brick:0,shingles:1,cedar:2,slate:3,brass:4,tree:5,pane:6,lantern:7,plaster:8},hf=new Map;for(let[e,t]of Object.entries({brick:`f3ead6 e2d2ae ffefd1 a49690 fff0ca b8a797 bcb7ac f7eac6 a58378`,shingles:`1e4db7 e35d3e 218396 456898 da6041 bb4b3a`,cedar:`774138 92543d 915740 ae734b 734440 674344`,slate:`ded5bd ece0ca e2cfb3 e8dac4 778792 938e96 69888a 8d929e 778293 818597 768b98 80858b 798896 8991a9 717e9a 737999`,brass:`f9bf57 e2b542 ffbb51 c08546 d19c51 ffcd64 f1b75a ffdd75`,tree:`684550`,pane:`33e0d0 83e5fb 5e9de7 243c64`,lantern:`fff1ad`,plaster:`fff0cb`}))for(let n of t.split(` `))hf.set(parseInt(n,16),mf[e]);function gf(){let e=5629,t=(t=1)=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296*t,r=Object.keys(mf).length,i=n?256:512,o=new Uint8Array(i*i*4*r),s=document.createElement(`canvas`);s.width=s.height=i;let c=s.getContext(`2d`,{willReadFrequently:!0});c.scale(i/512,i/512);let l=(e,t,n,r,i)=>{let a=c.createLinearGradient(e,t,n,r);return i.forEach(([e,t])=>a.addColorStop(e,t)),a};function u(e,t,n){c.strokeStyle=t,c.lineWidth=n,c.beginPath(),e.forEach(([e,t],n)=>n?c.lineTo(e,t):c.moveTo(e,t)),c.stroke()}function f(e,t,n,r,i,a=0){c.fillStyle=i,a?(c.beginPath(),c.roundRect(e,t,n,r,a),c.fill()):c.fillRect(e,t,n,r)}function m(e,n,r=!1){for(let i=0;i<e;i++){let e=t(512),a=t(512),o=(.08+t())*n,s=(.03+t(.29))*n;c.save(),c.translate(e,a),c.rotate((r?1.57:0)+t(.4)-.2),c.globalAlpha=.018+t(.085),c.fillStyle=i%5<2?`#633c53`:`#fff0d8`,c.beginPath(),c.moveTo(0,0),c.lineTo(o*.63,-s*.49),c.lineTo(o,s*.08),c.lineTo(o*.25,s*.42),c.closePath(),c.fill(),c.restore()}}for(let e=0;e<r;e++){if(f(0,0,512,512,`#bababa`),e===mf.brick){f(0,0,512,512,`#8b8b95`);for(let e=0;e<8;e++)for(let n=-1;n<4;n++){let r=n*128+e%2*64,i=e*64;f(r+1,i+1,126,62,l(0,i,0,i+64,[[0,`#a29fa4`],[.2,`#c5c4bd`],[.85,`#bababc`],[1,`#99949a`]]),4),f(r+3,i+3,122,2,`#e1e1d4`),f(r+2,i+2,124,59,n%3==0?`#8c867d23`:`#f2f5f214`,5),u([[r+2,i+54],[r+8,i+60],[r+23,i+61]],`#a7a4a4`,2);for(let e=0;e<6;e++)f(r+8+t(105),i+6+t(49),2+t(9),1+t(2),`#9b877936`)}m(1900,31)}if(e===mf.shingles){f(0,0,512,512,`#544b5d`);for(let e=-1;e<9;e++)for(let t=-1;t<8;t++){let n=t*64+e%2*32,r=e*64;f(n,r,64,79,`#624f5f`,9),f(n+2,r,60,75,l(0,r,0,r+75,[[0,`#574661`],[.25,`#817587`],[.62,`#c6bebe`],[.9,`#cbc4b9`],[1,`#9c8488`]]),8),f(n+4,r+2,4,66,`#faeebc56`,3),f(n+55,r+3,3,62,`#54274745`,2),u([[n+6,r+64],[n+10,r+68],[n+44,r+68],[n+54,r+66]],`#fbdeb99e`,2),(t+e)%3==1&&f(n+2,r,60,74,`#fafafb24`,8)}m(1900,21,!0)}if(e===mf.cedar||e===mf.tree){let n=e===mf.tree;f(0,0,512,512,n?`#aba2a9`:`#b4aeab`);for(let e=0;e<185;e++){let r=t(512),i=t(512),a=t(7)+.5,o=t(5),s=t(n?8:3),c=Array.from({length:65},(e,t)=>[r+s*(B(t*z/64+o)+.39*B(t*z/16)),t*8]);u(c,e%3==0?`#ffebbf39`:e%3==1?`#56385335`:`#72294323`,a),u(c.slice(0,Math.round(i/8)),`#ffe19c27`,.66)}for(let e=0;e<6;e++){let e=30+t(450),n=60+t(392);for(let r=0;r<4;r++)c.strokeStyle=r%2?`#40274146`:`#fcddae51`,c.lineWidth=1+t(2),c.beginPath(),c.ellipse(e,n,2+r*2,8+r*8,0,0,z),c.stroke()}m(1100,28,!0)}if((e===mf.slate||e===mf.plaster)&&(m(890,61),m(6800,12),e===mf.slate))for(let e=0;e<43;e++){let e=t(512),n=t(512),r=[[e,n],[e+15,n+6],[e+60,n+7],[e+68,n+11],[e+124,n+12]];u(r,`#4d466243`,t(4)),u(r.map(([e,t])=>[e,t-2]),`#f1ffcd68`,t(2))}if(e===mf.brass&&(f(0,0,512,512,l(0,0,512,512,[[0,`#c5bb9f`],[.22,`#fbe9cf`],[.33,`#a18d8b`],[.61,`#ffeac2`],[.73,`#a0887e`],[1,`#c5bb9f`]])),m(980,18)),e===mf.pane){f(0,0,512,512,l(0,0,0,512,[[0,`#514266`],[.6,`#c2c2c2`],[1,`#fff3af`]]));for(let e=-4;e<8;e++)u([[e*128,0],[e*128+512,512]],`#6147635c`,9),u([[e*128,512],[e*128+512,0]],`#6147635c`,9)}o.set(c.getImageData(0,0,i,i).data,e*i*i*4)}let h=new $t(o,i,i,r);return h.generateMipmaps=!0,h.minFilter=p,h.magFilter=d,h.wrapS=h.wrapT=a,h.anisotropy=n?1:4,h.needsUpdate=!0,h}var _f;function vf(){if(_f)return _f;let e=gf(),t=new jo({vertexColors:!0,side:2,roughness:.89});return t.onBeforeCompile=t=>{t.uniforms.dusk=Bd,t.uniforms.surfaces={value:e},t.vertexShader=`attribute vec3 glazeUV; varying vec3 uvBrush;
`+t.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
uvBrush=glazeUV;`),t.fragmentShader=`uniform highp sampler2DArray surfaces; uniform float dusk; varying vec3 uvBrush;
`+t.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
       vec3 texelPaint=texture(surfaces,vec3(uvBrush.xy,max(0.,uvBrush.z))).rgb;
       float finishId=floor(uvBrush.z+.5);
       if(finishId>=0.)diffuseColor.rgb*=texelPaint*1.413;
       if(finishId==6.) diffuseColor.rgb+=pow(1.-clamp(dot(normalize(vViewPosition),normalize(vNormal)),0.,1.),3.)*vec3(.10,.19,.24);
     `).replace(`#include <opaque_fragment>`,`
       float lightStrength=smoothstep(.23,.97,dusk);
       if(finishId==6.) outgoingLight+=vec3(1.,.48,.12)*(.56*texelPaint+.28)*lightStrength;
       if(finishId==7.) outgoingLight+=vec3(1.,.61,.22)*(.46+lightStrength);
       if(finishId==4.){
         float fres=1.-max(0.,dot(normalize(vViewPosition),normal));
         outgoingLight+=vec3(.32,.16,.031)*(.12+pow(fres,3.))*(1.-lightStrength*.48);
       }
       #include <opaque_fragment>
     `)},_f=t,t}function yf(e,t=38){if(!n)return[bf(e)];let r=new Map;for(let n of[...e.children]){let i=Math.floor(n.position.x/t)+`,`+Math.floor(n.position.z/t);if(!r.has(i)){let t=new bi;e.add(t),r.set(i,t)}r.get(i).add(n)}return Array.from(r.values(),bf)}function bf(e){let t=[],n=H(),r=H(),i=new Tt,a=H();e.updateWorldMatrix(!0,!0);let o=e.matrixWorld.clone().invert(),s=new kn;e.traverse(e=>{if(!e.isMesh)return;let c=hf.get(e.material.color.getHex())??-1,{position:l,uv:u,normal:d}=e.geometry.attributes,f=e.geometry.type;s.multiplyMatrices(o,e.matrixWorld).decompose(a,i,r);let p=f===`CylinderGeometry`,m=p?Math.max(e.geometry.parameters.radiusTop,e.geometry.parameters.radiusBottom):0,h=[3.22,2.57,1.78,2.54,1.1,1.61,1,1,1.47][c]||1;for(let e=0;e<l.count;e++){if(c<0){t.push(0,0,-1);continue}let i,a;if(c===mf.pane&&u)i=u.getX(e),a=1-u.getY(e);else if(p&&u)i=u.getX(e)*Math.max(1,Math.round(z*m*r.x/h)),a=(1-u.getY(e))*r.y/h;else if(f===`BoxGeometry`){n.fromBufferAttribute(l,e).multiply(r);let t=Math.abs(d.getX(e))>.6,o=Math.abs(d.getY(e))>.6;i=(t?n.z:n.x)/h,a=(o?n.z:-n.y)/h,c===mf.cedar&&Math.abs(o?r.z:r.y)<Math.abs(t?r.z:r.x)&&([i,a]=[a,i])}else n.fromBufferAttribute(l,e).applyMatrix4(s),i=(n.x+.61*n.z)/h,a=(-n.y+.29*n.z)/h;t.push(i,a,c)}});let c=sd(e,vf()),l=new Mr(t,3);if(l.count!==c.geometry.attributes.position.count)throw Error(`Surface layout mismatch`);return c.geometry.setAttribute(`glazeUV`,l),gd(c.material),c}function xf(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`);let a=e.clone();return a.setIndex(i),a.clearGroups(),a}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}var Sf=class extends as{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Of(e)}),this.register(function(e){return new kf(e)}),this.register(function(e){return new Rf(e)}),this.register(function(e){return new zf(e)}),this.register(function(e){return new Bf(e)}),this.register(function(e){return new jf(e)}),this.register(function(e){return new Mf(e)}),this.register(function(e){return new Nf(e)}),this.register(function(e){return new Pf(e)}),this.register(function(e){return new Df(e)}),this.register(function(e){return new Ff(e)}),this.register(function(e){return new Af(e)}),this.register(function(e){return new Lf(e)}),this.register(function(e){return new If(e)}),this.register(function(e){return new Tf(e)}),this.register(function(e){return new Vf(e)}),this.register(function(e){return new Hf(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=Os.extractUrlBase(e);a=Os.resolveURL(t,this.path)}else a=Os.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new cs(this.manager);s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===Uf){try{a[wf.KHR_BINARY_GLTF]=new Kf(e)}catch(e){r&&r(e);return}i=JSON.parse(a[wf.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new vp(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case wf.KHR_MATERIALS_UNLIT:a[t]=new Ef;break;case wf.KHR_DRACO_MESH_COMPRESSION:a[t]=new qf(i,this.dracoLoader);break;case wf.KHR_TEXTURE_TRANSFORM:a[t]=new Jf;break;case wf.KHR_MESH_QUANTIZATION:a[t]=new Yf;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function Cf(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}var wf={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},Tf=class{constructor(e){this.parser=e,this.name=wf.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new xr(16777215);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],We);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:o=new Ds(s),o.target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new ws(s),o.distance=c;break;case`spot`:o=new ys(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),up(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},Ef=class{constructor(){this.name=wf.KHR_MATERIALS_UNLIT}getMaterialType(){return Tr}extendParams(e,t,n){let r=[];e.color=new xr(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],We),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,Ue))}return Promise.all(r)}},Df=class{constructor(e){this.parser=e,this.name=wf.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=this.parser.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=n.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Of=class{constructor(e){this.parser=e,this.name=wf.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Mo}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&i.push(n.assignTexture(t,`clearcoatMap`,a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&i.push(n.assignTexture(t,`clearcoatRoughnessMap`,a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(i.push(n.assignTexture(t,`clearcoatNormalMap`,a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let e=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new F(e,e)}return Promise.all(i)}},kf=class{constructor(e){this.parser=e,this.name=wf.KHR_MATERIALS_DISPERSION}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Mo}extendMaterialParams(e,t){let n=this.parser.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=n.extensions[this.name];return t.dispersion=r.dispersion===void 0?0:r.dispersion,Promise.resolve()}},Af=class{constructor(e){this.parser=e,this.name=wf.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Mo}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&i.push(n.assignTexture(t,`iridescenceMap`,a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&i.push(n.assignTexture(t,`iridescenceThicknessMap`,a.iridescenceThicknessTexture)),Promise.all(i)}},jf=class{constructor(e){this.parser=e,this.name=wf.KHR_MATERIALS_SHEEN}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Mo}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[];t.sheenColor=new xr(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=r.extensions[this.name];if(a.sheenColorFactor!==void 0){let e=a.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],We)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&i.push(n.assignTexture(t,`sheenColorMap`,a.sheenColorTexture,Ue)),a.sheenRoughnessTexture!==void 0&&i.push(n.assignTexture(t,`sheenRoughnessMap`,a.sheenRoughnessTexture)),Promise.all(i)}},Mf=class{constructor(e){this.parser=e,this.name=wf.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Mo}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&i.push(n.assignTexture(t,`transmissionMap`,a.transmissionTexture)),Promise.all(i)}},Nf=class{constructor(e){this.parser=e,this.name=wf.KHR_MATERIALS_VOLUME}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Mo}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];t.thickness=a.thicknessFactor===void 0?0:a.thicknessFactor,a.thicknessTexture!==void 0&&i.push(n.assignTexture(t,`thicknessMap`,a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new xr().setRGB(o[0],o[1],o[2],We),Promise.all(i)}},Pf=class{constructor(e){this.parser=e,this.name=wf.KHR_MATERIALS_IOR}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Mo}extendMaterialParams(e,t){let n=this.parser.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=n.extensions[this.name];return t.ior=r.ior===void 0?1.5:r.ior,Promise.resolve()}},Ff=class{constructor(e){this.parser=e,this.name=wf.KHR_MATERIALS_SPECULAR}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Mo}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];t.specularIntensity=a.specularFactor===void 0?1:a.specularFactor,a.specularTexture!==void 0&&i.push(n.assignTexture(t,`specularIntensityMap`,a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new xr().setRGB(o[0],o[1],o[2],We),a.specularColorTexture!==void 0&&i.push(n.assignTexture(t,`specularColorMap`,a.specularColorTexture,Ue)),Promise.all(i)}},If=class{constructor(e){this.parser=e,this.name=wf.EXT_MATERIALS_BUMP}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Mo}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];return t.bumpScale=a.bumpFactor===void 0?1:a.bumpFactor,a.bumpTexture!==void 0&&i.push(n.assignTexture(t,`bumpMap`,a.bumpTexture)),Promise.all(i)}},Lf=class{constructor(e){this.parser=e,this.name=wf.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Mo}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&i.push(n.assignTexture(t,`anisotropyMap`,a.anisotropyTexture)),Promise.all(i)}},Rf=class{constructor(e){this.parser=e,this.name=wf.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},zf=class{constructor(e){this.parser=e,this.name=wf.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},Bf=class{constructor(e){this.parser=e,this.name=wf.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},Vf=class{constructor(e){this.name=wf.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},Hf=class{constructor(e){this.name=wf.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==$f.TRIANGLES&&e.mode!==$f.TRIANGLE_STRIP&&e.mode!==$f.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new kn,n=new I,a=new Tt,s=new I(1,1,1),c=new pa(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));for(let t in o)if(t===`_COLOR_0`){let e=o[t];c.instanceColor=new aa(e.array,e.itemSize,e.normalized)}else t!==`TRANSLATION`&&t!==`ROTATION`&&t!==`SCALE`&&e.geometry.setAttribute(t,o[t]);nr.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},Uf=`glTF`,Wf=12,Gf={JSON:1313821514,BIN:5130562},Kf=class{constructor(e){this.name=wf.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Wf),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Uf)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-Wf,i=new DataView(e,Wf),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===Gf.JSON){let r=new Uint8Array(e,Wf+a,t);this.content=n.decode(r)}else if(r===Gf.BIN){let n=Wf+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},qf=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=wf.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=ip[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=ip[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=ep[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,We,n)})})}},Jf=class{constructor(){this.name=wf.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Yf=class{constructor(){this.name=wf.KHR_MESH_QUANTIZATION}},Xf=class extends Vo{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},Zf=new Tt,Qf=class extends Xf{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return Zf.fromArray(i).normalize().toArray(i),i}},$f={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ep={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},tp={9728:c,9729:d,9984:l,9985:f,9986:u,9987:p},np={33071:o,33648:s,10497:a},rp={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ip={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},ap={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},op={CUBICSPLINE:void 0,LINEAR:Fe,STEP:Pe},sp={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function cp(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new jo({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function lp(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function up(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function dp(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function fp(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function pp(e){let t,n=e.extensions&&e.extensions[wf.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+mp(n.attributes):e.indices+`:`+mp(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+mp(e.targets[n]);return t}function mp(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function hp(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function gp(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var _p=new kn,vp=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Cf,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}this.textureLoader=typeof createImageBitmap>`u`||n&&r<17||i&&a<98?new ds(this.options.manager):new As(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new cs(this.options.manager),this.fileLoader.setResponseType(`arraybuffer`),this.options.crossOrigin===`use-credentials`&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return lp(i,a,r),up(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)}),!r)throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[wf.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(Os.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=rp[r.type],t=ep[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new kr(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=rp[r.type],o=ep[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new Ti(f,u/s),t.cache.add(n,c)),p=new Di(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new kr(f,a,d);if(r.sparse!==void 0){let t=rp.SCALAR,n=ep[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new kr(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=tp[n.magFilter]||1006,t.minFilter=tp[n.minFilter]||1008,t.wrapS=np[n.wrapS]||1e3,t.wrapT=np[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1;if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t),s});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);let l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new Yt(e);t.needsUpdate=!0,n(t)}),t.load(Os.resolveURL(e,i.path),a,void 0,r)})}).then(function(e){return c===!0&&o.revokeObjectURL(s),up(e,a),e.userData.mimeType=a.mimeType||gp(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=l,l}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[wf.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[wf.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[wf.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new Ia,wr.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new Sa,wr.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return jo}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[wf.KHR_MATERIALS_UNLIT]){let e=r[wf.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new xr(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],We),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,Ue)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||sp.OPAQUE;if(l===sp.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===sp.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==Tr&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new F(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==Tr&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==Tr){let e=i.emissiveFactor;o.emissive=new xr().setRGB(e[0],e[1],e[2],We)}return i.emissiveTexture!==void 0&&a!==Tr&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,Ue)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),up(n,i),t.associations.set(n,{materials:e}),i.extensions&&lp(r,n,i),n})}createUniqueName(e){let t=Us.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[wf.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return bp(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=pp(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[wf.KHR_DRACO_MESH_COMPRESSION]?i(o):bp(new Br,o,t),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?cp(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===$f.TRIANGLES||u.mode===$f.TRIANGLE_STRIP||u.mode===$f.TRIANGLE_FAN||u.mode===void 0)d=i.isSkinnedMesh===!0?new $i(l,f):new Qr(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),u.mode===$f.TRIANGLE_STRIP?d.geometry=xf(d.geometry,1):u.mode===$f.TRIANGLE_FAN&&(d.geometry=xf(d.geometry,2));else if(u.mode===$f.LINES)d=new Pa(l,f);else if(u.mode===$f.LINE_STRIP)d=new Aa(l,f);else if(u.mode===$f.LINE_LOOP)d=new Fa(l,f);else if(u.mode===$f.POINTS)d=new Va(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&fp(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),up(d,i),u.extensions&&lp(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&lp(r,c[0],i),c[0];let l=new bi;i.extensions&&lp(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new mi(wt.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new Ts(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),up(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new kn;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new ia(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new $o(i,void 0,l);return up(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,_p)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if(o=i.isBone===!0?new ea:t.length>1?new bi:t.length===1?t[0]:new nr,o!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),up(o,i),i.extensions&&lp(n,o,i),i.matrix!==void 0){let e=new kn;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new bi;n.name&&(i.name=r.createUniqueName(n.name)),up(i,n),n.extensions&&lp(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++)i.add(e[t]);return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof wr||e instanceof Yt)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[];ap[i.path]===ap.weights?e.traverse(function(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}):s.push(o);let c;switch(ap[i.path]){case ap.weights:c=Jo;break;case ap.rotation:c=Xo;break;case ap.translation:case ap.scale:c=Qo;break;default:switch(n.itemSize){case 1:c=Jo;break;default:c=Qo}}let l=r.interpolation===void 0?Fe:op[r.interpolation],u=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+ap[i.path],t.array,u,l);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=hp(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof Xo?Qf:Xf)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function yp(e,t,n){let r=t.attributes,i=new tn;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new I(t[0],t[1],t[2]),new I(a[0],a[1],a[2])),e.normalized){let t=hp(ep[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new I,t=new I;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=hp(ep[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new bn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function bp(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=ip[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return zt.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${zt.workingColorSpace}" not supported.`),up(e,t),yp(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:dp(e,t.targets,n)})}var xp=(function(){var e=`b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb`,t=`b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb`,n=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),r=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!=`object`)return{supported:!1};var i=WebAssembly.validate(n)?s(t):s(e),a,o=WebAssembly.instantiate(i,{}).then(function(e){a=e.instance,a.exports.__wasm_call_ctors()});function s(e){for(var t=new Uint8Array(e.length),n=0;n<e.length;++n){var i=e.charCodeAt(n);t[n]=i>96?i-97:i>64?i-39:i+4}for(var a=0,n=0;n<e.length;++n)t[a++]=t[n]<60?r[t[n]]:(t[n]-60)*64+t[++n];return t.buffer.slice(0,a)}function c(e,t,n,r,i,a,o){var s=e.exports.sbrk,c=r+3&-4,l=s(c*i),u=s(a.length),d=new Uint8Array(e.exports.memory.buffer);d.set(a,u);var f=t(l,r,i,u,a.length);if(f==0&&o&&o(l,c,i),n.set(d.subarray(l,l+r*i)),s(l-s(0)),f!=0)throw Error(`Malformed buffer data: `+f)}var l={NONE:``,OCTAHEDRAL:`meshopt_decodeFilterOct`,QUATERNION:`meshopt_decodeFilterQuat`,EXPONENTIAL:`meshopt_decodeFilterExp`},u={ATTRIBUTES:`meshopt_decodeVertexBuffer`,TRIANGLES:`meshopt_decodeIndexBuffer`,INDICES:`meshopt_decodeIndexSequence`},d=[],f=0;function p(e){var t={object:new Worker(e),pending:0,requests:{}};return t.object.onmessage=function(e){var n=e.data;t.pending-=n.count,t.requests[n.id][n.action](n.value),delete t.requests[n.id]},t}function m(e){for(var t=`self.ready = WebAssembly.instantiate(new Uint8Array([`+new Uint8Array(i)+`]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = `+g.name+`;`+c.toString()+g.toString(),n=new Blob([t],{type:`text/javascript`}),r=URL.createObjectURL(n),a=d.length;a<e;++a)d[a]=p(r);for(var a=e;a<d.length;++a)d[a].object.postMessage({});d.length=e,URL.revokeObjectURL(r)}function h(e,t,n,r,i){for(var a=d[0],o=1;o<d.length;++o)d[o].pending<a.pending&&(a=d[o]);return new Promise(function(o,s){var c=new Uint8Array(n),l=++f;a.pending+=e,a.requests[l]={resolve:o,reject:s},a.object.postMessage({id:l,count:e,size:t,source:c,mode:r,filter:i},[c.buffer])})}function g(e){var t=e.data;if(!t.id)return self.close();self.ready.then(function(e){try{var n=new Uint8Array(t.count*t.size);c(e,e.exports[t.mode],n,t.count,t.size,t.source,e.exports[t.filter]),self.postMessage({id:t.id,count:t.count,action:`resolve`,value:n},[n.buffer])}catch(e){self.postMessage({id:t.id,count:t.count,action:`reject`,value:e})}})}return{ready:o,supported:!0,useWorkers:function(e){m(e)},decodeVertexBuffer:function(e,t,n,r,i){c(a,a.exports.meshopt_decodeVertexBuffer,e,t,n,r,a.exports[l[i]])},decodeIndexBuffer:function(e,t,n,r){c(a,a.exports.meshopt_decodeIndexBuffer,e,t,n,r)},decodeIndexSequence:function(e,t,n,r){c(a,a.exports.meshopt_decodeIndexSequence,e,t,n,r)},decodeGltfBuffer:function(e,t,n,r,i,o){c(a,a.exports[u[i]],e,t,n,r,a.exports[l[o]])},decodeGltfBufferAsync:function(e,t,n,r,i){return d.length>0?h(e,t,n,u[r],l[i]):o.then(function(){var o=new Uint8Array(e*t);return c(a,a.exports[u[r]],o,e,t,n,a.exports[l[i]]),o})}}})(),Sp=window.asteriaFiles["haku.glb"],Cp=window.asteriaFiles["mio.glb"],wp=window.asteriaFiles["ruu.glb"],Tp=new Sf(new rs).setMeshoptDecoder(xp);function Ep(e,t){let n=[...e.children],i=W(e),a={value:0},o={value:0},s=[`Haku`,`Mio`,`Ruu`][t];return Tp.loadAsync([Sp,Cp,wp][t]).then(({scene:e})=>{e.name=s,e.rotation.y=-R/2;let c=new tn().setFromObject(e,!0);e.scale.multiplyScalar([1.18,1.08,1.12][t]/(c.max.y-c.min.y)),e.traverse(e=>{if(!e.isMesh)return;let n=e.material.map;r(n),e.castShadow=!0,e.material=new No({map:n}),e.material.customProgramCacheKey=()=>s,e.material.onBeforeCompile=e=>{Object.assign(e.uniforms,{clock:a,accent:o});let n=[`float tail=smoothstep(.23,.44,abs(position.z))*(1.-smoothstep(.52,.86,position.y));transformed.y+=tail*.051*sin(3.*clock+position.z*4.);transformed.x+=.036*smoothstep(.74,.94,position.y)*sin(clock*4.+position.z*7.);`,`float fin=smoothstep(.24,.39,abs(position.z)); transformed.y+=.065*fin*sin(clock*4.+position.z*3.);`,`float wing=smoothstep(.26,.4,abs(position.z))*(1.-smoothstep(.35,.6,position.y)); transformed.z+=wing*position.z*.17*sin(clock*5.);`][t];e.vertexShader=`uniform float clock,accent;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
       float chin=smoothstep(.34,.57,position.y);
       float tilt=(.065+accent*.06)*sin(clock*1.93)*chin;
       vec2 head=position.zy-vec2(0.,.54);
       transformed.zy=mat2(cos(tilt),sin(tilt),-sin(tilt),cos(tilt))*head+vec2(0.,.54);
       ${n}`),e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
       ${t===0?`vec3 fur=diffuseColor.rgb;
       float warm=smoothstep(.035,.16,fur.g-fur.b)*smoothstep(.08,.34,fur.r-fur.b)*smoothstep(.22,.61,fur.r);
       diffuseColor.rgb=mix(fur,vec3(.93,.95,1.)*(.25+.75*fur.r),warm*.98);`:``}`).replace(`#include <opaque_fragment>`,`
       float edge=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
       outgoingLight=outgoingLight*.52+diffuseColor.rgb*.61+edge*vec3(.08,.17,.2);
       #include <opaque_fragment>`)}}),n.forEach(e=>e.visible=!1),i.add(e)}).catch(e=>console.warn(s,e)),(e,n,r)=>{a.value=e+t*2.3,o.value=+!!n,i.position.y=.012+r*.082,i.scale.y=1+.019*B(e*3.28+t)+r*.046,i.rotation.x=.044*B(e*2.32)-r*.058}}var Dp=`#ffca64`,Op=`#fff4d1`,kp=`#1ac6c4`,Ap=`#20264c`,jp=`#d62947`,Mp=`#273467`,Np=new No({vertexColors:!0,side:2});Np.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
 float key=dot(normal,normalize(vec3(-.56,.69,.47)));
 float rim=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
 vec3 albedo=diffuseColor.rgb;
 vec3 shade=vec3(.68,.62,.79)+smoothstep(-.08,.04,key)*vec3(.32,.34,.27);
 vec3 inked=albedo*shade;
 outgoingLight=mix(inked,outgoingLight,.46)+rim*vec3(.16,.15,.19)*smoothstep(-.58,.4,key);
 outgoingLight+=smoothstep(.45,.88,key)*vec3(.041,.033,.019);
 #include <opaque_fragment>
 `)};var Pp=new li({side:1,depthWrite:!0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1,vertexColors:!0,vertexShader:`varying vec3 pigment;
 void main(){
 vec3 norm=normalize(normalMatrix*normal);
 vec4 mv=modelViewMatrix*vec4(position,1.);
 mv.xyz+=norm*clamp(-mv.z*.0014,.0028,.009);
 mv.z-=.001;
 gl_Position=projectionMatrix*mv;
 pigment=color.rgb;
 }`,fragmentShader:`varying vec3 pigment;
 void main(){
 gl_FragColor=vec4(vec3(.017,.011,.034)+pigment*vec3(.18,.104,.151),1.);
 #include <colorspace_fragment>
 }`});function Fp(e,t=!0){let n=sd(e,Np);return t&&Ip(e,n),n}function Ip(e,t){let n=nd(e,t.geometry,Pp);n.castShadow=!1,n.receiveShadow=!1,n.renderOrder=2}function Lp(e,t){let n=W(e,t*.09,.074,-.082),r=W(n),i=(e,n,r=0)=>[t*(.048+.12*n+.07*B(R*n)+e*(.055+.062*n)),.01-n*(.76-.086*Math.abs(e)),-.046-.162*Math.sin(n*2.14)-.033*n+.023*V(R*e)+.045*e-r];for(let e=0;e<16;e++){let t=e/16,n=(e+1)/16;for(let a=0;a<8;a++){let o=a/4-1;od(r,a===0||a===7?Mp:e>=14?Ap:a<4?`#f8e8ce`:`#fff8ec`,[i(o,t),i(o+.25,t),i(o+.25,n),i(o,n)])}}function a(e,t,n,a=.004){X(r,e,n.map(([e,t])=>i(e,t,a)),t)}for(let e of[-1,1])a(Dp,.006,Array.from({length:9},(t,n)=>[e*.81,n/8])),a(`#f4af45`,.003,Array.from({length:9},(t,n)=>[e*.68,n/8])),a(Dp,.006,[[e*.73,.79],[e*.43,.82],[0,.92]]),a(Mp,.011,[[e*.64,.71],[e*.36,.65],[0,.53]]),a(kp,.006,[[e*.55,.71],[e*.3,.66],[0,.55]],.014);a(Dp,.006,[[-1,.99],[0,.99],[1,.99]]);let[o,s,c]=i(0,.745,.007);q(r,Dp,o,s,c,.035,.078,.014),q(r,kp,o,s,c-.011,.023,.061,.013);let l=i(0,1,.006);return K(r,Dp,...l,.014,.014,.014,8),q(r,`#38e7e4`,l[0],l[1]-.045,l[2],.02,.042,.02),Fp(r,!1),n}function Rp(e,t){let n=W(e,t*.172,-.045,-.165);n.rotation.y=-t*.4;for(let e=0;e<6;e++){let t=W(n);t.rotation.z=z*e/6,K(t,Dp,0,.052,-.005,.032,.054,.019,10),K(t,jp,0,.05,-.015,.026,.048,.019,10)}K(n,Op,0,0,-.031,.036),K(n,kp,0,0,-.054,.021);for(let e=0;e<2;e++){let r=W(n);r.rotation.z=t*(.51+e*.39),ad(r,Op,[[0,.04,0,.018,.007],[0,.116,.014,.029,.013],[t*.023,.209,.021,.001,.001]],8),X(r,Dp,[[0,.05,-.009],[0,.116,-.006],[t*.018,.195,.01]],.004)}}function zp(e){let t=W(e,0,.395,-.115);for(let e of[-1,1]){X(t,Dp,[[e*.171,.04,.043],[e*.126,-.049,-.014],[e*.054,-.091,-.036],[0,-.171,-.025]],.009);for(let n=0;n<3;n++){let r=e*(.034+n*.048),i=-.087+n*.023;q(t,Op,r,i,-.028,.019,.047,.015).rotation.z=-e*.43}}let n=W(e,0,.208,-.133);for(let e of[.065,.086])Y(n,Dp,0,0,0,e,.005,26);for(let e=0;e<8;e++){let t=W(n);t.rotation.z=e*R/4,q(t,e%2==0?Dp:kp,0,.075,-.006,.012,e%2==0?.034:.02,.012)}q(n,Op,0,0,-.018,.036,.067,.017),q(n,kp,0,0,-.028,.024,.048,.021)}var Bp=`#fff3db`,Vp=`#ffc857`,Hp=`#26cacc`,Up=`#282038`,Wp=`#ffa1a1`,Gp=`#df7531`,Kp=`#374373`,qp=[{x:-43,z:24.6,name:`白狐のハク`,place:`西の離宮`,phrase:`西風が教えてくれた歌だよ。きみの鈴でも鳴らしてみて。`,ending:`風の便りは、きっと遠くのきみにも届くよ。`,notes:[0,1,2,1],accent:`#d54443`},{x:39,z:-22.6,name:`海獣のミオ`,place:`東の石門`,phrase:`波が引くたび、貝殻が歌うの。潮騒の続きを聴かせて。`,ending:`ほら、波の向こうからも返事が聞こえる。`,notes:[2,0,1,3,2],accent:`#159dbe`},{x:19,z:41.8,name:`小梟のルウ`,place:`麦風の里`,phrase:`あの風車は空の楽譜なんだ。帆が二度まわる間の音を覚えたかい？`,ending:`夜が来ても、もうこの歌を忘れない。`,notes:[1,3,2,0,2,1],accent:`#7b4abe`}];function Jp(e,t,n,r,i,a=Vp){q(e,a,t,n,r,i,i*1.71,i*.49),q(e,a,t,n,r,i*1.45,i*.59,i*.48)}function Yp(e,t){let n=K(e,t,0,.43,.028,.299,.115,.28);n.rotation.z=.066;for(let n of[-1,1])K(e,t,.077*n,.37,.282,.109,.052,.036).rotation.z=n*.41;Y(e,Vp,0,.374,.329,.062,.012),K(e,Vp,0,.303,.329,.056,.057,.05),id(e,Up,[-.029,.287,.373],[.026,.287,.373],.006),Jp(e,0,.379,.336,.033,Hp)}function Xp(e,t,n,r){K(t,Bp,0,.275,0,.286,.305,.266),K(n,Bp,0,.036,0,.368,.301,.325);for(let e of[-1,1]){K(t,Bp,e*.145,.143,.137,.092,.162,.109),K(t,`#f5d9be`,e*.14,.049,.206,.095,.064,.121),K(t,Bp,e*.222,.11,-.022,.11,.117,.143);let r=W(n,e*.214,.202,0);r.rotation.z=-e*.27,ad(r,Bp,[[0,-.023,0,.135,.112],[0,.084,0,.15,.106],[e*.016,.236,.009,.072,.061],[e*.028,.329,.023,.004,.005]],15),ad(r,`#fcaaa0`,[[0,.036,.079,.081,.041],[e*.01,.11,.094,.089,.029],[e*.024,.269,.064,.001,.001]],12);for(let t=0;t<3;t++){let r=W(n,e*.266,-.024+t*.051,.133);r.rotation.z=-e*(1.9-t*.31),ad(r,Bp,[[0,-.022,0,.071,.069],[0,.047,0,.068,.058],[0,.161,0,.001,.001]],10)}K(n,Bp,e*.058,-.058,.284,.101,.079,.061),X(n,Gp,[[e*.238,.104,.224],[e*.181,.127,.267],[e*.113,.122,.303]],.014)}K(n,Up,0,-.02,.352,.037,.022,.019),Jp(n,0,.166,.293,.048,`#d34141`);let i=W(e,-.18,.106,-.12);ad(i,`#fa9851`,[[0,0,0,.091,.085],[-.17,.1,-.086,.15,.139],[-.26,.256,-.108,.166,.178],[-.333,.394,-.14,.141,.149]]),ad(i,Bp,[[-.329,.347,-.129,.153,.15],[-.339,.514,-.137,.113,.12],[-.268,.65,-.099,.071,.071],[-.153,.766,-.081,.003,.005]]),Fp(i),r.push(e=>{i.rotation.z=.25+.27*B(e*3),i.rotation.x=-.39+.21*B(e*2)})}function Zp(e,t,n,r){let i=`#89d7ef`;K(t,i,0,.264,-.163,.338,.28,.461),K(t,Bp,0,.259,.116,.269,.256,.211),K(n,i,0,0,0,.404,.317,.338),K(n,Bp,0,-.099,.138,.365,.215,.224);for(let a of[-1,1]){K(n,Bp,a*.062,-.049,.315,.09,.071,.071);for(let e=0;e<3;e++)X(n,`#988395`,[[a*.091,-.059,.359],[a*.219,-.063+e*.02,.363],[a*.362,-.11+e*.052,.364]],.003);let o=W(e,a*.224,.26,.048);K(o,i,a*.124,-.098,.016,.213,.086,.126).rotation.z=-a*.6,Fp(o),r.push(e=>o.rotation.z=a*(.19+.31*B(e*3.61+a))),K(t,i,a*.124,.106,-.514,.136,.061,.263).rotation.y=-a*.82;for(let e=0;e<4;e++)K(n,`#5b93cc`,a*(.225+e*.033),.176-e*.021,.196-e*.023,.027-e*.002)}K(n,Kp,0,-.004,.383,.039,.025,.021);let a=W(n,.076,.289,.06);a.rotation.z=-.28;for(let e=0;e<5;e++){let t=z*e/5;K(a,Bp,.061*V(t),.013,.061*B(t),.064,.026,.037).rotation.y=-t}K(a,Vp,0,.048,0,.043)}function Qp(e,t,n,r){K(t,`#817cb7`,0,.269,0,.302,.309,.277),K(t,Bp,0,.242,.125,.237,.232,.178),K(n,Kp,0,.04,0,.393,.356,.332);for(let i of[-1,1]){let a=W(e,i*.26,.412,0);for(let e=0;e<4;e++)K(a,e%2?Kp:`#706ca1`,i*.036,-.13,.119-e*.074,.103,.199,.079).rotation.z=i*.21;Fp(a),r.push(e=>a.rotation.z=i*(.1+.13*B(e*2.4)));let o=W(n,i*.265,.238,-.028);o.rotation.z=-i*.62,ad(o,Kp,[[0,0,0,.133,.112],[0,.156,0,.088,.069],[0,.239,0,.003,.007]],10),K(n,Bp,i*.157,-.009,.218,.219,.221,.128),Y(n,Vp,i*.148,.016,.335,.125,.012);for(let e=0;e<3;e++)K(t,Vp,i*(.06+e*.047),.052,.177,.036,.053,.082);for(let e=0;e<3;e++)q(t,`#9689ac`,i*(.052+e*.041),.217,.306-e*.015,.016,.041,.017)}q(n,`#ff9b28`,0,-.048,.348,.039,.077,.051),Jp(n,0,.217,.302,.044)}function $p(e){return qp.map(({x:t,z:n,accent:r},i)=>{let a=W(e,t,Z(t,n),n),o=W(a),s=W(a,0,.646,.017),c=W(s),l=[],u=[];[Xp,Zp,Qp][i](a,o,c,u),Yp(o,r);let d=[.297,.324,.353][i];for(let e of[-1,1]){let t=W(s,e*.15,.013,d);t.rotation.y=e*.24;let n=i===2?1.46:1;K(t,Up,0,0,0,.055*n,.075*n,.03),K(t,i===2?Vp:`#2bb7c6`,0,-.026*n,.012,.046*n,.043*n,.023),K(t,Up,0,.012,.028,.025*n,.046*n,.012),K(t,`#ffffff`,-.014,.028*n,.044,.014*n),K(t,`#ffffff`,.019,-.029*n,.039,.006*n),Fp(t,!1),l.push(t),K(c,Wp,e*.225,-.061,d-.026,.045,.016,.018),i!==2&&X(c,Up,[[0,-.06,.355],[e*.031,-.086,.357],[e*.062,-.071,.349]],.005)}Fp(c),Fp(o);let f=Ep(a,i),p=ud(a,16768618,0,1.46,0,.61),m=W(a,0,1.46,0);Y(m,Vp,0,0,0,.126,.013),Jp(m,0,0,0,.065),Fp(m);let h=0;function g(e,r,o,c,d,g){f(e,c,g);let _=Math.hypot(o.x-t,o.z-n),v=c?0:_<7?Math.atan2(o.x-t,o.z-n):.57*B(e*.72+i);h+=Math.atan2(B(v-h),V(v-h))*(1-Math.exp(-r*5)),a.rotation.y=h,s.rotation.z=.103*B(e*1.53+i),s.rotation.x=.12*B(e*1.79)+.02,s.position.y=.646+.019*B(e*3.35)+Math.max(B(e*4.63),0)*(c?.066:.008),l.forEach(t=>t.scale.y=.059+.941*Math.min(1,Math.abs((e+i)%3.7-.128)*10)),u.forEach(t=>t(e)),m.visible=p.visible=!d&&!c,p.position.y=m.position.y=1.475+.086*B(e*2.12),m.rotation.y=e*1.63}return{root:a,update:g}})}var Q={x:-31,z:-48,y:25.2,r:8.79,name:`雲の音庭`},em=[{x:-23.65,z:-20.18,y:8.23,dir:-1,name:`桜の船着場`},{x:Q.x,z:Q.z+9.23,y:Q.y,dir:1,name:`音庭の船着場`}],tm={x:Q.x,z:Q.z-1.5,y:Q.y};function nm(e,t,n,r){let i=em[0];if(Math.abs(e-i.x)<1.58&&Math.abs(t-i.z)<2.11&&(r=Math.max(r,i.y)),n<Q.y-.52)return r;let a=em[1];if(Math.abs(e-a.x)<1.58&&Math.abs(t-a.z)<2.11)return a.y;let o=Math.hypot(e-Q.x,t-Q.z);return o<Q.r+.05?Q.y+(o<4.66?.04:0):r}function rm(e){if(e<Q.y-13.2||e>Q.y-.52)return 0;let t=Q.y-e;return t<3.1?8.66-t*.18:Math.max(.55,8.1-(t-3.1)*.75)}var im=[],am=[];function om(e,t,n,r=1.2,i=Z(e,t),a=`stone`){im.push({x:e,z:t,r:n,y:i,h:r,top:i+r,kind:a})}function sm(e,t,n,r,i,a){let o=Z(e,t);im.push({x:e,z:t,w:n,d:r,r:Math.hypot(n,r),cos:V(i),sin:B(i),h:a,y:o,top:o+a,kind:`house`})}function cm(e,t,n){return[t*e.cos-n*e.sin,n*e.cos+t*e.sin]}function lm(e,t,n=-1/0){let r=Math.max(-1.365,Z(e,t));if((e-vd[0])**2+(t-vd[1])**2<=4.4**2&&(r=bd),um(e,t)&&(n>=3.45||n===-1/0))return 4;for(let[n,i]of nf){let a=Math.hypot(e-n,t-i);a<1.52&&(r=Math.max(r,Z(n,i)+.37*Yd((1.52-a)*3.3)))}return nm(e,t,n,r)}function um(e,t){return Math.abs(e-90)<=3.7&&t<=-38&&t>=-87||Math.abs(e-90)<=22&&t<=-86&&t>=-138}function dm(e,t=!1){if(Math.abs(e.x-90)<11.1&&e.z<-112.23&&e.z>-135.25&&e.y>=3.45&&(t||e.y>13.1)&&(e.z=-112.23),e.y>=37.98&&e.y<38.54){let t=e.x-vd[0],n=e.z-vd[1],r=Math.hypot(t,n);r>4.08&&r<4.4+.48&&Math.abs(Math.atan2(t,n)+.75)<1.2&&(e.x=vd[0]+t*(yd-.32)/r,e.z=vd[1]+n*(yd-.32)/r)}let n=.21;if(e.y<3.45&&e.z<-85.9&&e.z>-138.1&&Math.abs(e.x-90)<22.1){let t=e.x-90,n=e.z+112;Math.abs(t)-22>Math.abs(n)-26?e.x=90+22.15*Math.sign(t):e.z=-112+26.15*Math.sign(n)}let r=rm(e.y);if(r>0){let t=e.x-Q.x,n=e.z-Q.z,i=Math.hypot(t,n);i<r&&(e.x=Q.x+(i===0?1:t/i)*r,e.z=Q.z+(i===0?0:n/i)*r)}for(let t of im){let r=e.x-t.x,i=e.z-t.z,a=t.r+n;if(!(Math.abs(r)>a||Math.abs(i)>a||e.y>=t.top||e.y+1.74<t.y-2.1)){if(t.kind===`house`){let[a,o]=cm(t,r,i),s=t.d+n-Math.abs(o),c=t.w+n-Math.abs(a);if(s<=0||c<=0)continue;let l=c<s?Math.sign(a||1)*c:0,u=c<s?0:Math.sign(o||1)*s;e.x+=l*t.cos+u*t.sin,e.z+=u*t.cos-l*t.sin}else{let n=Math.hypot(r,i);if(n>=a)continue;let o=n>1e-4?r/n:1,s=n>1e-4?i/n:0;e.x=t.x+a*o,e.z=t.z+a*s}}}}function fm(e,t,n){let r=n;for(let[i,a]of nf){let o=H(i,Z(i,a)+1.72,a).sub(e),s=t.dot(o);s>1.14&&s<n+1.21&&o.lengthSq()-s*s<1.3&&(r=Math.min(r,Math.max(1.07,s-.89)))}for(let n of im){let i=n.x-e.x,a=n.z-e.z;if(n.kind===`stone`&&n.r<.52||Math.abs(i)>r+n.r||Math.abs(a)>r+n.r)continue;let o=n.r+.2,s=i*t.x+a*t.z,c=t.x**2+t.z**2;if(s<=0&&n.kind!==`house`||c<1e-4)continue;let l=s*s-c*(i*i+a*a-o*o);if(l<0)continue;let u=(s-Math.sqrt(l))/c;if(u>r)continue;if(n.kind===`house`){let[e,o]=cm(n,-i,-a),[s,c]=cm(n,t.x,t.z),l=(-Math.sign(s||1)*(n.w+.23)-e)/(s||1e-5),d=(-Math.sign(c||1)*(n.d+.23)-o)/(c||1e-5);if(u=Math.max(l,d),u>r||Math.abs(e+u*s)>n.w+.24||Math.abs(o+u*c)>n.d+.24)continue}let d=e.y+t.y*u;u>.08&&d<n.top+.22&&d>n.y-2&&(r=Math.min(r,u))}return r}function pm(e,t,n,r,i,a){let o=B(t),s=V(t),c=n;for(let t=.53;t<=r+.12;t+=.22){let n=t*V(c),r=e.x+o*n,i=e.z+s*n,a=Math.max(.17,lm(r,i,e.y)+.28);a>e.y+t*B(c)&&(c=Math.min(1.37,Math.asin(Yd((a-e.y)/t,-1,1))))}let l=H(o*V(c),B(c),s*V(c)),u=fm(e,l,r);if(u<r&&u<1.75)for(let t=c+.125;t<1.35;t+=.14){let n=H(o*V(t),B(t),s*V(t)),i=fm(e,n,r);if(i>u+.5){u=i,l.copy(n);break}}let d=Math.max(.6,Math.min(u,i+(u-i)*(1-Math.exp(-a*6)))),f=e.clone().addScaledVector(l,d);return f.y=Math.max(f.y,lm(f.x,f.z,e.y)+.19,.15),{position:f,range:d}}var mm=`#f7eac6`,hm=`#bcb7ac`,gm=`#f1b75a`,_m=`#2a9099`;function vm(e,t){let r=W(e),i=[],a=[],o=t.geometry.attributes.color,s=(e,n,r,i)=>{let{width:a,height:s,widthSegments:c,heightSegments:l}=t.geometry.parameters,u=a/c,d=s/l,f=(e+a/2-Zd.x)/u,p=(n+s/2-Zd.z)/d;for(let e=Math.max(0,Math.floor(f-r/u));e<=Math.min(c,f+r/u);e++)for(let t=Math.max(0,Math.floor(p-r/d));t<=Math.min(l,p+r/d);t++){let n=t*(c+1)+e,a=Yd(1-(((e-f)*u)**2+((t-p)*d)**2)/(r*r))**2*i;o.setXYZ(n,o.getX(n)*(1-a),o.getY(n)*(1-a*.87),o.getZ(n)*(1-a*.52))}};for(let e of am){let{x:t,z:n,k:a,pink:o}=e;s(t,n,a*4.3,.61);for(let e=0;e<10;e++){let s=z*e/10+U(-.12,.12),c=U(.56,2.75)*a,l=t+V(s)*c,u=n+B(s)*c;if(!(tf(l,u)<1.35||Z(l,u)<.1)){for(let e=0;e<9;e++){let e=l+U(-.57,.57),t=u+U(-.53,.53);i.push([e,Z(e,t),t,U(.32,.88),s+U(-R,R),Qu([`#367f57`,`#79b242`,`#398950`,`#4b9973`,`#90c44e`])])}if(o&&e<4)for(let e=0;e<24;e++){let e=l+U(-1.4,1.4),t=u+U(-1.4,1.4);q(r,Qu([`#ffa5bf`,`#ffcfcb`,`#ffebd8`]),e,Z(e,t)+.028,t,.072,.011,.032).rotation.y=Zu()*R}}}}for(let[e,t]of nf)s(e,t,2.42,.71);for(let e=0;e<230;e++){let e=U(-50,50),t=U(-55,55);if(!(Z(e,t)<.5||tf(e,t)<1.84||nf.some(([n,r])=>Math.hypot(n-e,r-t)<3)))for(let n=0;n<15;n++){let n=e+U(-.63,.63),r=t+U(-.7,.7);i.push([n,Z(n,r),r,U(.32,.83),U(0,z),Qu([`#2a9b74`,`#419f4a`,`#6fa339`,`#77ba3e`])])}}let c=new Br,l=[],u=[],d=[];for(let e=0;e<4;e++){let t=e/3,n=[.01,.108,.097,.001][e];for(let r=-1;r<=1;r++){if(l.push(n*r,t*.59+B(t*R)*.136-.04,.53*t*t+Math.abs(r)*.047),d.push(.44+.46*t,.58+.4*t,.71+.28*t),r===1||e===0)continue;let i=e*3+r+1;u.push(i-3,i,i+1,i-3,i+1,i-2)}}c.setAttribute(`position`,new Mr(l,3)),c.setAttribute(`color`,new Mr(d,3)),c.setIndex(u),c.computeVertexNormals();let f=new No({side:2,vertexColors:!0,emissive:399366});f.onBeforeCompile=e=>{e.uniforms.windTime=Jd,e.vertexShader=`uniform float windTime;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 transformed*=smoothstep(.7,1.85,distance(instanceMatrix[3].xyz,cameraPosition));
 transformed.x+=position.y*.17*sin(windTime*2.22+instanceMatrix[3].x*.61+instanceMatrix[3].z);
 `)};for(let e=i.length-1;e>=0;e--){let[t,n,r]=i[e];(Math.abs(t+23.65)<1.96&&Math.abs(r+20.18)<2.16||qp.some(e=>Math.hypot(t-e.x,r-e.z-.61)<1.58))&&i.splice(e,1)}let p=new Map,m=[];for(let e of i){let t=n?Math.floor(e[0]/24)+`,`+Math.floor(e[2]/24):`all`;p.has(t)||p.set(t,[]),p.get(t).push(e)}for(let t of p.values()){let r=new pa(c,f,t.length),i=new nr;t.forEach(([e,t,n,a,o,s],c)=>{i.position.set(e,t,n),i.scale.setScalar(a),i.rotation.y=o,i.updateMatrix(),r.setMatrixAt(c,i.matrix),r.setColorAt(c,Yu(s))}),r.receiveShadow=!0,e.add(r),n&&(r.computeBoundingSphere(),m.push(r))}for(let e=0;e<1600;e++){let e=U(-52,54),t=U(-61,56),n=Z(e,t);if(n<-.34||tf(e,t)<2.3||Math.hypot(e,t-28)<6||Math.hypot(Z(e+.45,t)-n,Z(e,t+.45)-n)<.481)continue;let i=U(.43,1.62),a=q(r,Qu([`#778293`,`#818597`,`#768b98`,`#80858b`]),e,n-.49,t,i,i*.76,i*.86);a.rotation.y=U(0,R),q(r,`#7d9b68`,e,n+i*.44-.45,t,i*.78,i*.24,i*.7).rotation.y=a.rotation.y,s(e,t,i*1.73,.4)}function h(t,n){let i=Z(t,n),o=W(r,t,i,n);s(t,n,3.4,.51),om(t,n,1.68,1.03,i,`pond`),J(o,hm,0,.06,0,1.88,2.12,1.42,12),J(o,mm,0,.69,0,2.04,1.86,.21,12),Y(o,gm,0,.837,0,1.85,.065).rotation.x=R/2,J(o,`#32c6d2`,0,.802,0,1.79,1.79,.036,24),J(o,mm,0,1.58,0,.33,.57,1.64,10),J(o,_m,0,2.19,0,1.06,.36,.37,12),J(o,gm,0,2.38,0,1.11,1.04,.091,12);for(let e=0;e<8;e++){let t=W(o);t.rotation.y=e*R/4,q(t,gm,0,2.6,.73,.135,.42,.174).rotation.x=.65,X(t,`#85e9e6`,[[0,2.41,.95],[0,2.36,1.18],[0,1.96,1.33],[0,.82,1.47]],.045)}q(o,`#90f7ff`,0,2.97,0,.28,.57,.28),ud(e,7469311,t,i+3,n,2.79),a.push(H(t,i+.87,n))}h(-46,25),h(42,-27);for(let[e,t,n]of[[-47,21,-.6],[-40,24,.4],[39,-29,.8],[44,-24,1.01],[-10,-25,.6],[13,-36,.5],[-14,34,.9]]){let i=Z(e,t),a=W(r,e,i,t);a.rotation.z=n*.14;let o=U(2,4.66);J(a,hm,0,.02,0,.74,.98,.62,8),J(a,mm,0,o*.5,0,.412,.56,o,10),J(a,gm,0,.52,0,.66,.68,.13,10),J(a,hm,0,o,0,.75,.5,.45,8),om(e,t,.52,o,i,`ruin`);for(let e=0;e<13;e++){let t=e*2.4;q(a,e%2?`#6d9941`:`#518243`,B(t)*.55,o-.11-Zu()*.51,V(t)*.55,.23,.27,.27)}}for(let[e,t]of[[-5,-4],[-11,-13],[-16,-26],[-3,-32],[1,19],[6,36],[25,41]]){let n=Z(e,t);if(n<=0)continue;let i=W(r,e,n,t);for(let e=0;e<4;e++)q(i,e%2?hm:`#798896`,e*.027,e*.216,0,.49-.082*e,.149,.34-.042*e).rotation.y=e*2.4;q(i,gm,.06,.91,0,.071,.16,.071),s(e,t,.82,.51)}o.needsUpdate=!0,yf(r,32);let g=new Float32Array(384),_=new Br;_.setAttribute(`position`,new kr(g,3));let v=new Va(_,new Ia({map:ld,blending:2,depthWrite:!1,transparent:!0,color:9895935,size:.21}));return v.frustumCulled=!1,e.add(v),(e,t)=>{for(let e of m)e.visible=e.boundingSphere.center.distanceTo(t.position)<42;a.forEach((t,n)=>{for(let r=0;r<64;r++){let i=(r+n*64)*3,a=r*R/4,o=(r*.6753+e*.86)%1;g[i]=t.x+B(a)*(.97+.56*o),g[i+1]=t.y+1.6*(1-o*o),g[i+2]=t.z+V(a)*(.97+.56*o)}}),_.attributes.position.needsUpdate=!0}}var $,ym,bm,xm,Sm,Cm,wm,Tm,Em,Dm=0,Om=0,km=0,Am=0,jm=!0,Mm=!1,Nm=!1,Pm={score:75,effects:75},Fm=e=>(Pm[e]/75)**1.45;function Im(e,t){Nm=e,Mm=t}function Lm(e,t){if(e in Pm&&Number.isFinite(t)){Pm[e]=Math.max(0,Math.min(100,Math.round(t))),$&&(e===`score`?Sm:xm).gain.setTargetAtTime(Fm(e),$.currentTime,.043);try{localStorage.setItem(`asteria:mix`,JSON.stringify(Pm))}catch{}}}try{let e=JSON.parse(localStorage.getItem(`asteria:mix`));for(let t of Object.keys(Pm)){let n=e?.[t];Number.isInteger(n)&&n>=0&&n<=100&&(Pm[t]=n)}}catch{}try{jm=localStorage.asteriaSound!==`off`}catch{}var Rm=e=>440*2**((e-69)/12);function zm(){if(!jm)return;if($){$.state===`suspended`&&$.resume();return}if(!window.AudioContext)return;$=new AudioContext,ym=$.createGain(),ym.gain.value=.78;let e=$.createDynamicsCompressor();e.threshold.value=-21,e.knee.value=14,e.ratio.value=4,e.attack.value=.009,e.release.value=.34,Em=$.createGain(),Em.gain.value=.87,ym.connect(e),e.connect(Em),Em.connect($.destination),xm=$.createGain(),xm.gain.value=Fm(`effects`),xm.connect(ym),Sm=$.createGain(),Sm.gain.value=Fm(`score`),Sm.connect(ym),bm=$.createGain(),bm.gain.value=.65,bm.connect(Sm);let t=$.createDelay(),n=$.createGain(),r=$.createGain();t.delayTime.value=.396,n.gain.value=.32,r.gain.value=.22,bm.connect(t),t.connect(n),n.connect(t),t.connect(r),r.connect(Sm),Tm=$.createBuffer(1,$.sampleRate*3,$.sampleRate);let i=Tm.getChannelData(0);for(let e=0;e<i.length;e++)i[e]=Math.random()*2-1;Cm=$.createGain(),Cm.gain.value=.042,wm=$.createBiquadFilter(),wm.type=`lowpass`,wm.frequency.value=680;let a=$.createBufferSource();a.buffer=Tm,a.loop=!0,a.connect(wm),wm.connect(Cm),Cm.connect(xm),a.start(),Om=$.currentTime+.1}var Bm=()=>jm;function Vm(){jm=!jm;try{localStorage.asteriaSound=jm?`on`:`off`}catch{}jm&&zm(),ym&&ym.gain.setTargetAtTime(jm?.78:0,$.currentTime,.04),jm&&Wm([76,81])}function Hm(e,t){let n=$.currentTime+t;for(let[t,r]of[[0,-.36],[7,.35],[12,.09]]){let i=$.createOscillator(),a=$.createGain(),o=$.createStereoPanner();o.pan.value=r,i.type=`triangle`,i.frequency.value=Rm(e+t),i.detune.value=r*8,a.gain.setValueAtTime(1e-4,n),a.gain.linearRampToValueAtTime(.024,n+.87),a.gain.exponentialRampToValueAtTime(1e-4,n+4.65),i.connect(a),a.connect(o),o.connect(bm),i.start(n),i.stop(n+4.68)}}function Um(e,t,n,r,i=0,a=bm){if(!$||!jm)return;let o=$.currentTime+t;for(let[t,s]of[[1,1],[2,.24],[3.01,.096],[4.18,i]]){if(!s)continue;let i=$.createOscillator(),c=$.createGain();i.frequency.value=Rm(e)*t;let l=o+n/Math.sqrt(t);c.gain.setValueAtTime(1e-5,o),c.gain.exponentialRampToValueAtTime(s*r,o+.016),c.gain.exponentialRampToValueAtTime(1e-5,l);let u=$.createStereoPanner();u.pan.value=Math.max(-.43,Math.min(.43,(e-65)*.014)),i.connect(c),c.connect(u),u.connect(a),i.start(o),i.stop(l+.04)}}function Wm(e,t=.095,n=.14){e.forEach((e,r)=>Um(e,r*t,2.5,n*.79,.15,xm))}function Gm(e=.09,t=1150,n=.16){if(!$||!jm)return;let r=$.currentTime,i=$.createBufferSource(),a=$.createGain(),o=$.createBiquadFilter();i.buffer=Tm,o.type=`bandpass`,o.frequency.value=t,o.Q.value=.63,a.gain.setValueAtTime(e,r),a.gain.exponentialRampToValueAtTime(1e-4,r+n),i.connect(o),o.connect(a),a.connect(xm),i.start(r,Math.random()),i.stop(r+n)}var Km=[76,79,81,0,83,0,81,79,76,0,74,71,69,0,0,0,71,74,76,0,79,81,86,0,83,0,79,0,81,0,0,0,88,86,83,81,79,0,76,74,76,79,81,0,71,0,0,0,69,71,74,76,79,0,76,0,74,0,71,0,69,0,0,0];function qm(e,t,n,r){let i=$.currentTime+t,a=$.createOscillator(),o=$.createOscillator(),s=$.createGain(),c=$.createGain(),l=$.createStereoPanner(),u=$.createOscillator(),d=$.createGain();u.frequency.value=4.81,d.gain.setValueAtTime(0,i),d.gain.linearRampToValueAtTime(7.4,i+.38),u.connect(d),c.gain.value=.164,a.connect(s),o.connect(c),c.connect(s),l.pan.value=.286*Math.sin(e),s.connect(l),l.connect(bm),s.gain.setValueAtTime(1e-5,i),s.gain.linearRampToValueAtTime(r,i+.13),s.gain.linearRampToValueAtTime(r*.62,i+n*.59),s.gain.exponentialRampToValueAtTime(1e-5,i+n+.46);for(let[t,r]of[a,o].entries())d.connect(r.detune),r.frequency.setValueAtTime(Rm(e)*(t+1)*.982,i),r.frequency.exponentialRampToValueAtTime(Rm(e)*(t+1),i+.096),r.start(i),r.stop(i+n+.5);u.start(i),u.stop(i+n+.51)}var Jm=[76,79,83,81,79,76,72,74,79,76,74,72,69,71,74,0],Ym=[79,81,76,74,72,76,81,79,76,74,71,67,69,74,76,0];function Xm(e,t,n,r,i,a,o=!1){if(!$||!jm||$.state!==`running`)return;let s=$.currentTime;if(Cm.gain.setTargetAtTime(.049+.014*Math.sin(s*.61)+(t?.16:0)+(r?.055:0),s,.34),wm.frequency.setTargetAtTime(480+e*73+Math.sin(s*.54)*102,s,.6),bm.gain.setTargetAtTime(i?.27:.72,s,.45),s>Om-.12){Om<s&&(Om=s);let e=Dm%64,n=Om-s,r=[45,41,48,43,45,41,43,45][e>>3];Dm%8==0&&(Um(r,n,4.8,.112),Hm(r+12,n)),Dm%2==0&&Um(r+[12,19,24,19][(Dm>>1)%4],n,2,.057);let i=Math.floor(Dm/64)%3;if(Km[e]&&i!==2&&(Nm?Um(Km[e]+(e%3==1?12:0),n,3.73,.055,.074):Um(Km[e],n,2.9,Mm?.066:.089,.024)),e%4==0&&(i!==0||Mm||Nm)){let t=(Mm?Ym:Jm)[e>>2];t&&(!Nm||e%8==0)&&qm(t+(Nm?-12:0),n,Nm?2.96:e%16==12?1.46:1.14,Mm?.036:Nm?.028:.029)}t&&e%4==3&&Um(r+26,n,1.81,.034,.036),Nm&&e%16==15&&Um(r+38,n,4.11,.035,.062),a>=2&&e%4==1&&Um(r+31,n,1.8,.034),Dm++,Om+=Nm?.448:Mm?.407:.389}if(n&&e>1&&(r?s-km>.39:o&&s-km>.129)&&(km=s,Gm(.098,r?1600:620),Gm(.05,r?2200:2600,.084)),s-Am>9&&!i&&!Nm){Am=s+Math.random()*6;for(let e=0;e<3;e++){let t=$.createOscillator(),n=$.createGain(),r=s+e*.17;t.frequency.setValueAtTime(1900+e*290,r),t.frequency.exponentialRampToValueAtTime(3550-e*120,r+.076),n.gain.setValueAtTime(1e-5,r),n.gain.linearRampToValueAtTime(.017,r+.03),n.gain.exponentialRampToValueAtTime(1e-5,r+.12),t.connect(n),n.connect(xm),t.start(r),t.stop(r+.14)}}}function Zm(){$&&jm&&$.state===`suspended`&&!document.hidden&&$.resume().catch(()=>{})}function Qm(){$&&$.suspend()}function $m(e,t=!1){$&&jm&&(Um(e,0,t?3.61:2.7,t?.079:.164,.045,xm),Um(e+12,.009,1.54,t?.028:.049,.019,xm),Um(e,.282,2.43,t?.012:.026,.026,xm),t||Gm(.021,3400,.072))}function eh(e){let t=e*.127+.21;return H(39*B(t),31+5.4*B(t*2.4),-7+35*V(t))}function th(){let e=document.getElementById(`hud`),t=document.createElement(`div`);document.body.append(t),t.id=`cinema`,t.hidden=!0,t.innerHTML=`<button>スキップ　⟫</button><div><small>✦　Ａ Ｓ Ｔ Ｅ Ｒ Ｉ Ａ　✦</small><strong>星渡りの鯨</strong><p>空が、もう一度歌いはじめた。</p></div>`,t.querySelector(`button`).onclick=c;let n=0,r=!1,i,a=0,o=0;function s(a){n=0,r=!0,i=a,e.hidden=!0,t.hidden=!1,t.classList.remove(`song`),Gm(.2,500,3),Wm([45,57,64,69,72,76,79,81,86,88],.32,.17)}function c(){r&&(r=!1,e.hidden=!1,t.hidden=!0,i())}function l(e,i,s){if(!r){s||(a+=e);return}n+=e,a=n*.79-.68;let l=eh(a),u=a*.127+.21,d=H(B(u),0,V(u)),f=H(V(u),0,-B(u)),p=Yd(n/9),m=p*p*(3-2*p),h=l.clone().addScaledVector(d,13+9*m).addScaledVector(f,10-17*m);h.y+=-3.4+12*m,i.position.copy(h),l.y-=.94+m*2.4,l.addScaledVector(f,1.54),i.lookAt(l),i.fov=innerWidth>innerHeight?49:68,i.updateProjectionMatrix(),n>2.9&&o<=2.9&&(t.classList.add(`song`),Wm([76,81,83,86,88,86,83,81,76],.49,.15)),n>7.75&&t.classList.remove(`song`),n>=9.25&&c(),o=n}return{start:s,tick:l,stop:c,get active(){return r},get time(){return a}}}var nh=`#ffcc65`,rh=`#fff5dc`,ih=`#14234e`,ah=`#234975`,oh=`#19abad`,sh=`#80f9e9`;function ch(e,t){let n=W(e);n.scale.x=t;let r=W(n),i=W(n,2.07,.475,-.58),a=[[.02,.015,0],[.45,.315,-.065],[.84,.422,-.134],[1.37,.53,-.32],[1.72,.506,-.423],[2.11,.46,-.55]];X(r,ih,a,.041),X(r,nh,a.map(([e,t,n])=>[e,t+.02,n-.03]),.019);let o=(e,t,n=0)=>{let r=.06+e*1.98;return 1-e,[r+.21*t*B(e*R)-.037*t,.014+.48*B(e*2.03)+.036*B(e*6)-(.36+.1*B(e*R))*t*(1.1-e*.74)-.035*B(t*R)+n,-.53*e*e-.04-(.31+.44*B(e*2.87))*t*(1-e**4)+n]};for(let e=0;e<10;e++){let t=e/10,n=(e+1)/10,i=.97+.13*B(e*.91),a=o(n,i);a[1]-=.085,a[2]-=.057;let s=o(t,0),c=o(n,0),l=o(t,i*.74);od(r,[ah,oh,ah,rh,oh][e%5],[s,c,a,l]);let u=o(t,i*.74,-.005);X(r,nh,[u,a,c],.012,4);let d=o(n,i*.8,-.015),f=o(t,i*.61,-.015);od(r,ih,[u,f,d,a]),id(r,rh,f,d,.008,.006),e%2==1&&q(r,sh,...o(n,i*.88,-.025),.031,.045,.027)}for(let e=0;e<16;e++){let t=e/16,n=t+1/16,i=(t+n)/2;od(r,e%2?rh:`#ffdd91`,[o(t,0,-.052),o(n,0,-.052),o(i,.263,-.052)])}let s=W(r,.54,.165,-.33);s.rotation.x=-.74,Y(s,nh,0,0,0,.145,.018,32),q(s,ih,0,0,0,.138,.186,.068),q(s,sh,0,0,-.066,.072,.134,.046);for(let e=0;e<3;e++){let t=W(r,1.88,.46,-.48);t.rotation.y=e*.32,id(t,nh,[0,0,0],[.32,.08-e*.047,-.1],.026,.001)}return Fp(r,!1),n.userData.anchor=i,n}function lh(e,t=9699315,n=.057){let r=new Br,i=new Float32Array(144),a=new Float32Array(48),o=[];for(let e=0;e<24;e++)if(a[e*2]=a[e*2+1]=1-e/23,e){let t=e*2;o.push(t-2,t-1,t,t,t-1,t+1)}r.setAttribute(`position`,new kr(i,3).setUsage(Ye)),r.setAttribute(`life`,new kr(a,1)),r.setIndex(o);let s=nd(e,r,new li({side:2,depthWrite:!1,transparent:!0,blending:2,uniforms:{col:{value:Yu(t)}},vertexShader:`attribute float life;varying float v;void main(){v=life;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,fragmentShader:`uniform vec3 col;varying float v;void main(){gl_FragColor=vec4(col,v*v*.84);
 #include <colorspace_fragment>
 }`}));s.castShadow=s.receiveShadow=s.frustumCulled=!1;let c=Array.from({length:24},()=>H()),l=!1,u=0;return(e,t,o)=>{if(s.visible=t,!t){l=!1;return}if(!l||c[0].distanceTo(e)>3.3){for(let t of c)t.copy(e);l=!0}u+=o;let d=Math.max(0,Math.min(23,Math.floor(u*60)));if(d){u-=d/60;for(let e=23;e>=d;e--)c[e].copy(c[e-d]);for(let t=0;t<d;t++)c[t].copy(e).lerp(c[d],t/d)}else c[0].copy(e);for(let e=0;e<24;e++){let t=c[e],r=n*a[e*2];i.set([t.x,t.y+r,t.z,t.x,t.y-r,t.z],e*6)}r.attributes.position.needsUpdate=!0}}var uh=[[-6,.15,.14,.08],[-5,.38,.31,.04],[-3.75,.53,.59,.015],[-2.6,.94,.86,0],[-1.3,1.47,1.21,0],[0,1.82,1.51,0],[1.5,1.97,1.64,.008],[2.8,1.86,1.56,.061],[3.9,1.54,1.26,.04],[4.65,1.08,.92,.019],[5.1,.56,.48,-.006],[5.25,.01,.01,0]],dh=`#123174`,fh=`#153d87`,ph=`#1dadaa`,mh=`#a6fbff`,hh=`#ffe68d`,gh=`#fff8e6`;function _h(e){let t=1;for(;t<uh.length-1&&uh[t][0]<e;)t++;let n=uh[t-1],r=uh[t],i=(e-n[0])/(r[0]-n[0]);return[1,2,3].map(e=>n[e]*(1-i)+r[e]*i)}function vh(e,t,n=0){let[r,i,a]=_h(e);return[B(t)*(r+n),V(t)*(i+n)+a,e]}function yh(e){let t=W(e),n=W(t),r=uh.map(e=>e[0]),i=[],a=[],o=[];for(let e=0;e<r.length;e++){let t=r[e];for(let n=0;n<48;n++){let r=n*z/48;i.push(...vh(t,r));let s=Yu(`#123365`).lerp(Yu(`#2379b6`),Math.max(0,1-V(r)));if(V(r)<-.16&&s.lerp(Yu(`#68e8e7`),.83),V(r)<-.28&&s.copy(Yu(`#d3f3fb`)),a.push(s.r,s.g,s.b),!e)continue;let c=e*48+n,l=e*48+(n+1)%48;o.push(c-48,c,l,l,l-48,c-48)}}let s=new Br;s.setAttribute(`position`,new Mr(i,3)),s.setAttribute(`color`,new Mr(a,3)),s.setIndex(o),s.computeVertexNormals();let c=W(n);for(let e of[-1,1]){let t=e*1.58;X(c,hh,r.map(n=>vh(n,t+.14*e,.006)),.046),X(c,mh,r.map(n=>vh(n,t-.041*e,.011)),.022);for(let n=0;n<7;n++){let i=t+e*(.43+n*.144);X(c,`#7fcade`,r.slice(3).map(e=>vh(e,i,.009)),.018)}let n=vh(3.67,e*1.48,.022);K(c,dh,...n,.141,.235,.336),K(c,hh,n[0]+e*.078,n[1],n[2]+.043,.135,.163,.213),K(c,gh,n[0]+e*.167,n[1]+.026,n[2]+.05,.085,.096,.137),X(c,hh,[[e*1.43,.14,4.25],[e*1.88,.39,3.28],[e*2,.36,2.73],[e*2.25,.74,1.56]],.054);for(let t=0;t<26;t++){let n=vh(-3.9+t*.25,e*(1.05+.29*B(t*.61)),.025);q(c,t%4==0?hh:mh,...n,.054,t%4==0?.196:.074,.065),t%4==0&&q(c,gh,...n,.057,.049,.163)}for(let t=0;t<3;t++){let n=[e*1.52,-.55,.83-t*.47],r=[e*(6.14-t*.69),-.36-t*.13,-2.93-t*.54],i=[e*(3.58-t*.51),-.72,.18-t*.97],a=[e*(2.91-t*.54),-.47-t*.15,-1.73-t*.61];od(c,t===0?fh:t===1?ph:mh,[n,i,r,a]),X(c,t===0?hh:mh,[n,i,r],.046),id(c,gh,r,a,.014,.035)}for(let t=0;t<2;t++){let n=[e*(3.42-.38*t),.34,-7.54-.49*t],r=[[0,0,-5.12],[e*1.85,.28,-5.85-t*.42],n,[e*.62,.17,-6.76-t*.3],[0,0,-5.84]];od(c,t===0?fh:ph,r),X(c,t===0?hh:mh,r.slice(0,3),.052)}for(let t=0;t<2;t++){let n=[[e*1.4,-.58,3.81],[e*2.09,-.82,2.64],[e*(2.75+t*.46),-1.25,.41],[e*(2.91+t*.52),-1.65,-2.33],[e*(2.36+t*.63),-1.07,-4.44-t*1.21],[e*(1.7+t*.7),-.77,-7.44-t*1.4]];X(c,t===0?hh:mh,n,.029),q(c,gh,...n.at(-1),.112,.154,.242)}}od(c,dh,[[0,1.19,.39],[0,2.42,-1.77],[0,2.86,-3.38],[0,1.06,-2.41],[0,.51,-3.76]]),X(c,hh,[[0,1.27,.45],[0,2.38,-1.79],[0,2.86,-3.38]],.055);let l=W(c,0,1.98,2.16);Y(l,hh,0,0,0,1.32,.033).rotation.x=R/2;for(let e=0;e<12;e++)q(l,gh,B(e*R/6)*1.32,0,V(e*R/6)*1.32,.084,.185,.084);let u=new No({vertexColors:!0,side:2,emissive:858436}),d={value:0};u.onBeforeCompile=e=>{e.uniforms.oceanTime=d,e.vertexShader=`uniform float oceanTime;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 float t=oceanTime;
 float tail=1.-smoothstep(-8.,1.,position.z);
 float fins=smoothstep(1.55,6.4,abs(position.x));
 transformed.y+=tail*tail*1.54*sin(1.88*t+.43*position.z)+fins*1.32*cos(1.49*t+.23*abs(position.x));
 transformed.x+=tail*tail*.65*cos(t*1.4+.27*position.z);
 `),e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
 float edge=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);
 outgoingLight+=vec3(.025,.27,.44)*edge+diffuseColor.rgb*.48;
 #include <opaque_fragment>
 `)},sd(c,u).castShadow=!1,nd(n,s,u).castShadow=!1,ud(t,3864831,0,0,1,8).material.opacity=.29;let f=[lh(e,16771751,.071),lh(e,5701627,.071)];return function(e,n,r){t.visible=r,r?(d.value=e,t.position.copy(eh(e)),t.lookAt(eh(e+.362)),t.rotateZ(.18*B(e*.69)-.13),t.scale.setScalar(1.22),f.forEach((r,i)=>{let a=H((i?-1:1)*5.88,-.36+1.32*V(1.49*e+1.4),-2.93);t.localToWorld(a),r(a,!0,n)})):f.forEach(e=>e(null,!1,n))}}function bh(){let e=[],t=[],n=[],r=[];function i(r,i,a,o,s=0,c=1,l=0){let u=e.length/3;return e.push(r,i,a),t.push(...o),n.push(s,c,l),u}function a(...e){r.push(...e)}function o(){let i=new Br;for(let[r,a]of[[`position`,e],[`color`,t],[`normal`,n]])i.setAttribute(r,new Mr(a,3));return i.setIndex(r),i}return{vertex:i,triangle:a,geometry:o}}function xh(){let{vertex:e,triangle:t,geometry:n}=bh();for(let n=0;n<9;n++){let r=n*2.4,i=V(r),a=B(r),o=i*U(0,.46),s=a*U(0,.46),c=U(.014,.038),l=U(.44,1.21),u=(t,r,u)=>{let d=(.08+.032*V(n*11))*r*r+.018*r,f=t*.16;return e(o+i*c*t-d*a,r*l,s+a*c*t+d*i,u,i*f-a*.22,.96,a*f+i*.22)},d=[.2,.39,.33],f=[.71,.88,.81],p=[1.16,1.09,.84],m=u(-1,-.22,d);u(1,-.22,d),u(-.65,.53,f),u(.65,.53,f),u(.04,1,p),t(m,m+1,m+2,m+1,m+3,m+2,m+2,m+3,m+4)}return n()}function Sh(){let{vertex:e,triangle:t,geometry:n}=bh();for(let n=0;n<3;n++){let r=z*n/3,i=.0065*B(r),a=.0065*V(r),o=e(i,-.038,a,[.043,.19,.043]);e(i*.72,.33,a*.72,[.16,.43,.09]);let s=(o+2)%6;t(o,s,o+1,o+1,s,s+1)}for(let n of[-1,1]){let r=.18+n*.036,i=e(0,r,0,[.06,.22,.057]);e(.048*n,r+.033,.017,[.14,.39,.086]),e(.048*n,r+.037,-.019,[.23,.47,.06]),e(.12*n,r+.067,.012,[.42,.62,.091]),t(i,i+1,i+2,i+1,i+3,i+2)}for(let n=0;n<7;n++){let r=z*n/7,i=V(r),a=B(r),o=1+.07*B(r*3),s=.007*V(r*2)+.015*i,c=(t,n,r,c)=>{let l=t*.92;return e(i*t*o-a*n,.328+r+s*t*10,a*t*o+i*n,c,-i*l,.945,-a*l)},l=[1,.58,.086],u=[1,.95,.77],d=[1.09,1.08,1.11],f=c(.009,0,0,l);c(.047,-.025,.011,u),c(.043,0,.006,u),c(.047,.025,.011,u),c(.085,-.023,.027,d),c(.1,0,.021,d),c(.085,.023,.027,d),t(f,f+2,f+1,f,f+3,f+2,f+1,f+2,f+4,f+2,f+5,f+4,f+2,f+3,f+5,f+3,f+6,f+5)}let r=e(0,.355,0,[1.65,.81,.027]);for(let n=0;n<9;n++){let i=z*n/9;t(r,e(.029*B(i),.332,.029*V(i),[1.3,.36,.01]),r+1+(n+1)%9)}return n()}function Ch(e){let t=e?7161:2331,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296;return cd(512,t=>{for(let r=0;r<(e?710:1120);r++){let i=r*2.39996323+.21*B(r),a=Math.sqrt(n())*(197+23*B(i*7+.54)+12*B(i*13)),o=256+V(i)*a,s=256+B(i)*a,c=.42+.65*n(),l=n()-.0017*(s-256);if(t.save(),t.translate(o,s),t.rotate(i+.8*B(r)),t.scale(c,c),t.fillStyle=l>.71?`#ffffff`:l>.34?`#ededed`:`#d4d2d9`,e){for(let e=0;e<5;e++)t.rotate(z/5),t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(5,-11,14,-9,16,-3),t.lineTo(13,-1),t.lineTo(17,1),t.bezierCurveTo(14,9,6,8,0,0),t.fill();t.fillStyle=`#eebeb8`,t.beginPath(),t.arc(0,0,2.21,0,z),t.fill()}else t.beginPath(),t.moveTo(-16,0),t.quadraticCurveTo(-2,-15,20,1),t.quadraticCurveTo(6,12,-16,0),t.fill(),t.fillStyle=`#80858a37`,t.beginPath(),t.moveTo(-16,0),t.quadraticCurveTo(4,11,20,1),t.lineTo(-16,0),t.fill();t.restore()}})}function wh(e,t,r,i,a=!1){if(a||(i=i.filter(([e,t,n])=>!(Math.abs(e+23.65)<1.69&&Math.abs(n+20.18)<2.17)&&!qp.some(r=>Math.hypot(e-r.x,n-r.z-.41)<1.19&&t<Z(e,n)+1))),!i.length)return null;let o=new pa(t,r,i.length),s=new nr;return i.forEach(([e,t,n,r,i,a,c,l],u)=>{s.position.set(e,t,n),s.scale.set(r,i,a),s.rotation.y=c,s.updateMatrix(),o.setMatrixAt(u,s.matrix),o.setColorAt(u,l)}),o.castShadow=a,o.receiveShadow=!0,n&&o.computeBoundingSphere(),e.add(o),o}var Th={value:H()};function Eh(e,t,n){return e.onBeforeCompile=e=>{e.uniforms.windTime=Jd,e.uniforms.visitor=Th,e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
normal *= faceDirection;`),e.vertexShader=`uniform vec3 visitor;uniform float windTime;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 vec3 center=instanceMatrix[3].xyz;
 float gust=smoothstep(.18,1.,sin(center.x*.67+center.z*.44-windTime*2.04+.41*sin(center.z)));
 float wave=.71*sin(windTime*2.4+center.x*1.6+center.z*.8)+.33*sin(windTime*3.3+center.z*3.)+gust*.83;
 ${n===`grass`?`vColor.rgb+=vec3(.14,.12,.026)*gust*max(position.y,0.);`:``}

 transformed.x+=${t};
 vec3 away=center-visitor;
 float bend=1.-smoothstep(.04,.98,length(away));
 transformed.xz+=transpose(mat2(normalize(instanceMatrix[0].xz),normalize(instanceMatrix[2].xz)))*(away.xz*bend*.86+vec2(.11,.039)*gust)*max(position.y,0.);
 transformed.y*=1.-bend*.7;
 transformed.y*=smoothstep(.75,2.45,distance(center,cameraPosition));
 ${n===`tree`?`transformed*=smoothstep(1.,3.,distance(center,cameraPosition));`:``}
 `)},e.customProgramCacheKey=()=>t+n,n===`tree`?e:gd(e)}function Dh(e){let t=new Map,r=W(e),i=W(e),a=[],o=Sh(),s=new Map;for(let e=0;e<369e3;e++){let n=e>=335e3?U(-123,-101):e<115e3?U(-56,55):e<251e3?U(55,146):e<307e3?U(-116,-56):U(-56,55),i=e>=335e3?U(-15,95):e<115e3?U(-63,57):e<251e3?U(-50,82):e<307e3?U(-62,76):e%2?U(-82,-63):U(57,89),a=Z(n,i),o=tf(n,i);if(i<-37.85&&Math.abs(n-90)<3.85||a<1||Math.abs(Z(n+.4,i)-a)>.42||Math.abs(Z(n,i+.4)-a)>.45||Math.hypot(n-vd[0],i-vd[1])<4.46)continue;if(o<U(.69,1.65)){Zu()<.16&&q(r,Qu([`#ffe0a2`,`#be995c`,`#f9d398`]),n,a,i,U(.04,.21),.035,U(.03,.14));continue}let c=B(n*.47+i*.29)+B(n*.17-i*.58)+B(n*1.3+i*.28),l=U(.75,1.35),u=Math.min(1,Math.hypot(Z(n+.33,i)-a,Z(n,i+.33)-a)/.33),d=Yu(`#6fbc43`).lerp(Yu(`#c9ed55`),.45+c*.15).lerp(Yu(`#369859`),Zu()*.42).multiplyScalar(1-.38*u*u),f=Math.floor(n/14)+`,`+Math.floor(i/14);if(s.has(f)||s.set(f,[]),s.get(f).push([n,a-.035,i,l,U(.18,.46)*l,l,Zu()*z,d]),(c>1.1||c<-1.55||Zu()<.026)&&Zu()<.52){let e=Yu(Qu(c<-1.55?[`#8ea1ff`,`#a19aff`,`#726bff`,`#e4cfff`]:[`#fffef1`,`#fffef1`,`#ffe153`,`#fffef1`]));for(let r=0;r<3;r++){let r=n+U(-.26,.26),a=i+U(-.26,.26),o=U(.65,1.28);t.has(f)||t.set(f,[]),t.get(f).push([r,Z(r,a),a,o*.72,U(.82,1.41),o*.72,Zu()*z,e])}}}let c=xh(),l=Eh(new No({side:2,vertexColors:!0,emissive:1058057}),`max(0.,position.y)*(.074*wave+.049)`,`grass`),u=[];for(let t of s.values())u.push(wh(e,c,l,t));let d=Eh(new No({side:2,vertexColors:!0,emissive:1315609}),`position.y*(.088*wave+.084)`,`flower`);for(let n of t.values())u.push(wh(e,o,d,n));for(let e=0;e<1150;e++){let e=U(-56,55),t=U(-62,58),n=Z(e,t),i=U(.12,1.45);n<-.6||tf(e,t)<2+i||nf.some(([n,r])=>Math.hypot(n-e,r-t)<3)||n>1&&Zu()<.6||(q(r,Qu([`#778792`,`#938e96`,`#69888a`,`#8d929e`]),e,n-.12,t,i,i*.62,i*.86).rotation.set(U(-.3,.3),U(0,6),U(-.4,.4)),i>.55&&om(e,t,i*.68,i*.53))}yf(r);function f(e,t,n,r){if(Pd(e,t)<3.2||e<-97&&t>73)return;for(let n of qp)Math.hypot(e-n.x,t-n.z-.81)<2.55&&(e=n.x+Math.sign(n.x-e||1)*3.75);let o=Z(e,t);if(o<.7||Math.hypot(e+23.65,t+20.18)<3||Math.abs(e+23.3)<1.9&&t<-10&&t>-21)return;om(e,t,n*.32,n*3.6,o,`tree`),am.push({x:e,z:t,k:n,pink:r});let s=W(i,e,o,t);s.scale.setScalar(n);let c=`#684550`;id(s,c,[0,-.5,0],[.13,1.65,0],.35,.22),id(s,c,[.13,1.6,0],[-.22,3.5,.16],.23,.11);let l=r?[`#f989aa`,`#ffb6c4`,`#ffccda`,`#e875a0`]:[`#88bf36`,`#acd949`,`#68ae42`,`#429956`];for(let r=0;r<8;r++){let i=r*2.4,u=U(1,2.25),d=V(i)*u,f=B(i)*u,p=U(2.9,4.25);id(s,c,[0,1.25+r*.23,0],[d*.63,p-.66,f*.66],.14,.09),id(s,c,[d*.63,p-.66,f*.66],[d,p,f],.1,.047),id(s,c,[d*.3,-.15,f*.3],[0,.82,0],.11,.15);for(let r=0;r<7;r++){let r=U(.52,1.12),i=p+U(-.12,.76);a.push([e+n*(d+U(-.75,.75)),o+n*i,t+n*(f+U(-.75,.75)),n*r*1.45,n*r*.84,n*r*1.35,Zu()*z,Yu(Qu(l)).multiplyScalar(.62+(i-2.8)*.28)])}}for(let r=0;r<12;r++)a.push([e+n*U(-1,1),o+n*U(4.6,5.36),t+n*U(-1,1),n*1.54,n*.93,n*1.45,Zu()*z,Yu(Qu(l))])}for(let e=0;e<155;e++){let e=U(-51,49),t=U(-59,54);tf(e,t)<4||Math.hypot(e,t-28)<12||nf.some(([n,r])=>Math.hypot(n-e,r-t)<6)||e>-10&&e<19&&t>2||f(e,t,U(.86,1.89),Zu()<.23)}for(let e of[[-7.1,24,1.36,!0],[10.8,21,.85,!1],[-30,-14,1.48,!0],[-21,-17,1.25,!0],[16,6,1.1,!0],[-12,11,.91,!1]])f(...e);for(let e=0;e<96;e++){let t=U(50,145),n=U(-48,80);Math.abs(t-90)<14||tf(t,n)<5||Z(t,n)<1.8||am.some(e=>Math.hypot(e.x-t,e.z-n)<7)||f(t,n,U(.86,2.03),e%9==0)}for(let e of[[79,48,1.82,!1],[101,38,1.39,!1],[71,19,2.1,!0],[97,-30,1.58,!1],[82,-34,1.22,!0]])f(...e);for(let e=0;e<93;e++){let t=U(-112,47),n=U(-72,82);t>-52&&n>-60&&n<55||tf(t,n)<4.7||Z(t,n)<1.85||t<-70&&n>-34&&n<-9||am.some(e=>Math.hypot(e.x-t,e.z-n)<7)||f(t,n,U(.92,2.08),e%11==0)}for(let[e,t,n,r]of[[-107,56,1.44],[-116,45,1.6],[-108,29,1.5,!0],[-118,18,1.96],[-105,1,1.17],[-91,-11,1.44,!0]])f(e,t,n,!!r);let p=8149,m=()=>(p=Math.imul(p,1664525)+1013904223>>>0)/4294967296,h=W(e);for(let e of[-1,1])for(let t=0;t<41;t++){let n=-32+t*2.41+m(),r=90+e*18;for(let t=0;t<35&&!(Z(r+e,n)-Z(r,n)>1.09);t++)r+=e*.4;let i=Z(r,n),o=Z(r+e*3,n)-i;if(i<.92||o<2.22||tf(r,n)<3)continue;let s=1.08+m()*.84,c=o*(.72+.36*m());q(h,m()<.53?`#adb3bf`:`#99a4b8`,r+e*s*.66,i+c*.22,n,s,c*.83,1.12+m()*1.14).rotation.set(.16*m(),m()*.5,e*(.24*m()-.12)),om(r+e*s*.66,n,s*.79,c,i-.31);for(let t=0;t<4;t++){let i=r-e*(1+m()*2.6),o=n+m()*2.6-1.3,s=Z(i,o);if(s<.73||tf(i,o)<2.45)continue;let c=.25+.58*m();q(h,t%2?`#abb0b6`:`#9ca5ad`,i,s-.06,o,c,c*.65,c*.93).rotation.y=t*1.91;for(let e=0;e<3;e++){let t=i+m()-.5,n=o+m()-.5;a.push([t,Z(t,n)+c*.36,n,c*.7,c*.52,c*.68,m()*z,Yu([`#438659`,`#77ab38`,`#88b938`][e])])}}}h.children.length&&yf(h);let g=yf(i),_=g[0].material.clone();_.onBeforeCompile=g[0].material.onBeforeCompile,gd(_,!0);for(let e of g)e.material=_;let v=new Co(1,0),y=v.attributes.position;for(let e=0;e<y.count;e++){let t=H().fromBufferAttribute(y,e);t.multiplyScalar(1+.09*B(t.x*17+t.y*31+t.z*47)),y.setXYZ(e,...t.toArray())}let b=Eh(new No({side:2,emissive:2168608}),`.046*wave`,`tree`);b.colorWrite=!1,b.depthWrite=!1,n||wh(e,v,b,a.map(([e,t,n,r,i,a,o,s])=>[e,t,n,r*.54,i*.6,a*.54,o,s]),!0);for(let e=0;e<1240;e++)Zu();function x(t){let n=Ch(t),r=new Eo(t?2.65:2.56,t?2.41:2.31),i=new Tr({map:n,alphaTest:.48,side:2});i.onBeforeCompile=e=>{e.uniforms.dusk=Bd,e.uniforms.amber=Vd,e.fragmentShader=`uniform float dusk,amber;
`+e.fragmentShader,e.uniforms.windTime=Jd,e.vertexShader=`uniform float windTime;
`+e.vertexShader.replace(`#include <project_vertex>`,`
 vec4 mvPosition=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
 mvPosition.xy+=smoothstep(1.,3.2,-mvPosition.z)*position.xy*vec2(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz));
 mvPosition.x+=sin(windTime*1.6+instanceMatrix[3].x*2.+position.y)*.089;
 gl_Position=projectionMatrix*mvPosition;`),e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
 diffuseColor.rgb*=vec3(.83,.89,.98)*(.37+vMapUv.y*.94)+vec3(.31,.27,.11)*smoothstep(.56,.85,vMapUv.y);
 diffuseColor.rgb+=vec3(.015,.028,.042)*(1.-vMapUv.y);
 diffuseColor.rgb*=mix(vec3(1.),vec3(1.11,.603,.529),smoothstep(0.,1.,amber));
 diffuseColor.rgb*=mix(vec3(1.),vec3(.22,.3,.63),smoothstep(0.,1.,dusk));`)},wh(e,r,gd(i,!0),a.filter(e=>e[7].r>e[7].g===t))}return x(!0),x(!1),(e,t)=>{Th.value.copy(t);for(let t of u){if(!t)continue;let r=t.boundingSphere;if(r){let i=r.center.distanceTo(e.position);t.visible=i<(n?[19,26,34]:[26,39,46])[ff.level];let a=(n?[.45,.64,.85]:[.66,1,1])[ff.level]*Math.min(1,((n?[8,10,12]:[10,13,18])[ff.level]/i)**2);t.count=Math.ceil(t.instanceMatrix.count*a)}}}}var Oh=`#674344`,kh=`#92543d`,Ah=`#bcb7ac`,jh=`#fff0cb`,Mh=`#ffcd64`,Nh=`#243c64`;function Ph(e,t){let n=[`#e35d3e`,`#218396`,`#456898`,`#bb4b3a`][t%4];G(e,Ah,0,-.95,0,6.29,2.62,5.03),G(e,jh,0,2.62,0,6.04,4.61,4.8),G(e,jh,0,3.84,0,6.28,2.28,5);for(let t of[.41,2.56,2.87,4.86])G(e,Oh,0,t,0,6.46,.183,5.16);let r=Math.atan2(2.63,3.61);for(let t of[-1,1]){G(e,n,t*1.804,6.08,0,4.56,.26,5.96).rotation.z=-t*r,G(e,Oh,t*3.56,4.68,0,.16,.25,5.98);let i=W(e,0,0,2.51*t);t<0&&(i.rotation.y=R),od(i,jh,[[-3.17,4.89,0],[3.17,4.89,0],[0,7.32,0]]);for(let n of[-1,1]){G(i,Oh,n*1.8,6.08,.47,4.59,.28,.18).rotation.z=-n*r,G(i,Mh,n*1.8,6.13,.57,4.59,.04,.032).rotation.z=-n*r;for(let e of[1,3])G(i,kh,n*e,2.56,.026,.15,4.71,.2);id(i,kh,[n*.65,4.93,.04],[n*1.75,6.08,.04],.107,.11,4);for(let e of[1.5,3.86])G(i,Nh,1.93*n,e,.051,1.08,1.34,.088),G(i,Mh,1.93*n,e,.104,.059,1.36,.04),G(i,Oh,1.93*n,e+.108,.105,1.16,.069,.055),G(i,kh,1.93*n,e-.71,.185,1.41,.16,.43);let a=W(e,3.145*t,0,1.14*n);a.rotation.y=t*R/2,G(a,Oh,0,2.97,0,.16,3.8,.06),G(a,Nh,0,3.87,0,.84,1.27,.1),G(a,Mh,0,3.87,.064,.045,1.29,.04)}J(i,Nh,0,5.89,.036,.49,.49,.129,12).rotation.x=R/2,Y(i,Mh,0,5.89,.114,.487,.048,16),q(i,Mh,0,5.89,.14,.113,.418,.05)}G(e,Oh,0,7.46,0,.36,.34,6.29),G(e,Ah,1.91,6.45,-1.34,.69,2.87,.78),G(e,Oh,1.91,7.86,-1.34,.93,.24,1.01),G(e,Oh,0,1.32,2.48,1.44,2.46,.27),G(e,kh,0,1.27,2.62,1.16,2.12,.081),q(e,Mh,.38,1.23,2.697,.083,.085,.061),G(e,n,0,2.66,2.98,2.83,.147,1.27).rotation.x=.34;for(let t=0;t<3;t++)G(e,Ah,0,.22-t*.14,2.69+t*.33,1.9,.23,.46);for(let t of[-1,1]){G(e,Oh,t*1.94,3.2,2.88,1.51,.33,.42);for(let n=0;n<6;n++)q(e,n%2?`#ffaaa1`:`#65b83f`,t*1.94+(n-2.5)*.22,3.41+n%2*.052,2.93,.189,.148,.184);id(e,kh,[t*.92,1.99,2.49],[t*.92,2.49,3.44],.081,.074,5),q(e,`#fff1ad`,t*.96,2.17,3.32,.12,.22,.12)}}var Fh=`#243c64`,Ih=`#ffcd64`,Lh=`#d19c51`,Rh=`#fff0ca`;function zh(e){let t=W(e);t.rotation.z=-.187;for(let e of[-1,1]){let n=W(t);n.rotation.z=.53*e,id(n,Rh,[0,.298,0],[0,1.244,0],.092,.05)}for(let e of[.497,.622,.696]){let n=Y(t,e===.622?Rh:Ih,0,1.41,0,e,e===.622?.059:.019,36);n.rotation.y=e===.497?.66:-.122}for(let e=0;e<8;e++){let n=W(t,0,1.41,0);n.rotation.z=e*z/8,q(n,e%2==0?Ih:Rh,0,.683,0,.061,e%2?.111:.215,.068)}q(t,`#fff1ad`,0,1.403,0,.106,.279,.112)}function Bh(e,t,n){let r=W(e,t,.211,-.291),i=Math.sign(t);id(r,`#684550`,[0,0,0],[.136*i,.417,0],.077,.043,6),id(r,`#684550`,[.136*i,.417,0],[.242*i,.823,-.023],.047,.029,6);let a=n?[`#d46890`,`#fba4bd`,`#ffbaca`]:[`#507e58`,`#77aa48`,`#becf50`];for(let e=0;e<5;e++){let t=e*2.405,n=.267*i+.298*B(t),o=.346*V(t),s=.681+e*.061;id(r,`#684550`,[.11*i,.32,0],[n,s,o],.043,.013,5),q(r,a[0],n,s-.043,o,.311,.149,.303),q(r,a[1],n+.071,s+.076,o,.341,.165,.306),q(r,a[2],n-.023,s+.15,o-.024,.236,.097,.205)}}function Vh(e,t,n,r){let i=53673+t*92413,a=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,o=.941+a()*.456,s=t%5,c=[`#717e9a`,`#818597`,`#737999`,`#768b98`];q(e,`#717e9a`,0,-.48,0,1.316*o,.706,1.035,1),q(e,`#8fb957`,0,.056,0,1.374*o,.211,1.063,1);for(let t=0;t<22;t++){let n=z*t/22,r=B(n),i=V(n),s=.84+.26*a(),l=.36+.416*a()*(1+.561*V(n*3)),u=s*r*o,d=s*i,f=c[Math.floor(a()*4)],p=q(e,f,u,-l+.053,d,.183+a()*.35,l,.241+a()*.19);if(p.rotation.z=-r*(.14+a()*.267),p.rotation.x=i*.284,t%3!=1){let n=.19+a()*.278;q(e,t%2?`#5e984e`:`#96bc4f`,u,.041,d,n,.106+a()*.104,n)}if(t%2==0){let t=W(e,u*1.27,0,d*1.28);for(let e=0;e<3;e++){let n=.12+a()*.643;q(t,e?`#437965`:`#649d64`,.053*e,-n*.41,0,.041+a()*.047,n*.65,.067)}}}for(let t=0;t<9;t++){let n=B(t*2.459),r=V(t*2.459),i=.38+a()*.21,o=.79+a()*.79;J(e,c[t%4],n*.45,-.69-o*.35,r*.45,i,i*.12,o,5).rotation.z=-n*.245}let l=t%2?1:-1,u=W(e);if(u.rotation.y=R*.162*B(t),s===0||s===3)n(u,-l*.163,.147,.023,.314,s===3?1.59:1.27,s===0?`#456898`:`#218396`),s===3&&n(u,.618,.09,-.136,.146,.873);else if(s===1)zh(u);else{let e=W(u);e.rotation.z=t%4==2?.136:0,r(e,0,.169,0,s===2?.278:.216),s===2&&(id(u,Lh,[0,1.22,0],[.088,1.666,0],.014),q(u,Ih,0,1.099,0,.111,.218,.096))}t%3!=2&&Bh(u,-.86*o,t%4==0||t%3==0),(s===4||t%3==2)&&Bh(u,.875*o,!1);for(let e=0;e<4;e++){let t=(e-1.5)*.61,n=.139+a()*.428;if(J(u,Rh,t,.176+n*.5,.726,.069,.082,n,8),J(u,Lh,t,.176+n,.726,.104,.082,.054,8),e%2==0){let e=.172+a()*.276;G(u,Fh,t,.176+n-.5*e,.814,.111,e,.021),od(u,`#218396`,[[t-.056,.176+n-e,.818],[t,.061+n-e,.819],[t+.056,.176+n-e,.818]])}}for(let t=0;t<5;t++){let n=a()*2.7-1.35,r=-.78-1.63*a(),i=a()*1.9-.95;q(e,t%2?`#59b6ba`:`#7bb6d8`,n,r,i,.036,.142+a()*.187,.058)}}var Hh=`#ffd170`,Uh=`#c99245`,Wh=`#264769`,Gh=`#fff1d6`,Kh=[`#229c9c`,`#da5671`,`#426bb1`],qh;function Jh(){return qh??=cd(1024,(e,t)=>{e.translate(t/2,t/2),e.strokeStyle=e.fillStyle=`#fff`,e.lineCap=`round`;let n=(t,n,r=0,i=z)=>{e.lineWidth=n,e.beginPath(),e.arc(0,0,t,r,i),e.stroke()};n(326,3),n(339,4),n(425,2),n(432,2);for(let t=0;t<12;t++){e.save(),e.rotate(t*z/12),n(449,5,-.189,.189);let r=t%3==0;e.lineWidth=r?6:4,e.beginPath(),e.moveTo(r?241:293,0),e.quadraticCurveTo(337,5,361,42),e.lineTo(r?505:462,0),e.lineTo(361,-42),e.quadraticCurveTo(337,-5,r?241:293,0),e.stroke(),e.fill(new Path2D(`M344 0l26 -21 53 21 -53 21Z`)),e.rotate(R/12),e.fill(new Path2D(`M344 0Q394 -2 396 -45Q398 -2 430 0Q398 2 396 45Q395 2 344 0`)),n(293,4,-.146,.146);for(let t of[-1,1])e.save(),e.rotate(t*.131),e.beginPath(),e.arc(408,0,6,0,z),e.fill(),e.restore();e.restore()}})}function Yh(e,t,n){let r=Kh[t];J(e,`#b49b86`,0,.06,0,1.29,1.42,.36,32),J(e,Uh,0,.24,0,1.18,1.28,.088,32),J(e,Gh,0,.316,0,1.16,1.18,.1,32);for(let[t,n,i]of[[1.12,.023,Hh],[.934,.013,Wh],[.769,.019,Uh],[.71,.013,r]])Y(e,i,0,.37,0,t,n).rotation.x=R/2;for(let t=0;t<16;t++){let n=W(e);n.rotation.y=z*t/16,q(n,t%2?Hh:r,0,.372,.826,.041,.012,t%2?.084:.172)}for(let t of[-1,1]){let n=W(e,t*.743,.36,0);J(n,Gh,0,.205,0,.172,.229,.41,8),J(n,Wh,0,.55,0,.079,.177,.582,8),J(n,Uh,0,.373,0,.19,.199,.107,8),J(n,Hh,0,.78,0,.137,.132,.066,8),id(n,Wh,[0,.68,0],[t*.163,1.468,0],.092,.041),q(n,Hh,0,.91,0,.112,.21,.124),q(n,r,0,.92,.074,.084,.149,.064);for(let e=0;e<3;e++){let i=W(n,t*(.128+e*.061),.931-e*.036,-.026);i.rotation.z=-t*(.42+e*.197),q(i,e===1?r:Gh,0,.218,0,.086,.352-e*.042,.061),q(i,Uh,0,.394-e*.06,.026,.051,.162,.039)}}let i=1.999;Y(e,Wh,0,i,0,.956,.067,72),Y(e,Hh,0,i,.047,.974,.023,72),Y(e,Uh,0,i,-.047,.975,.028,72),Y(e,Hh,0,i,0,.836,.015,72);for(let t=0;t<32;t++){let n=W(e,0,i,0);n.rotation.z=t*z/32,G(n,Hh,0,.886,.038,.022,t%4?.085:.204,.042),t%4==0&&(q(n,Hh,0,.988,0,.089,.161,.084),q(n,r,0,.989,.049,.05,.107,.048))}q(e,Hh,0,3.058,0,.152,.306,.117),q(e,r,0,3.065,.066,.099,.19,.071),id(e,Uh,[0,2.51,0],[0,2.867,0],.019),Y(e,Uh,0,2.689,0,.066,.021),bf(e);let a=W(e,0,2.53,0);Y(a,Hh,0,-.078,0,.078,.023),K(a,Hh,0,-.313,0,.206,.181,.206,24),J(a,Uh,0,-.398,0,.181,.221,.231,32),J(a,Hh,0,-.558,0,.207,.258,.268,32),J(a,Uh,0,-.714,0,.241,.36,.17,32),J(a,Wh,0,-.791,0,.326,.373,.082,32),J(a,Hh,0,-.832,0,.376,.389,.047,32),J(a,Wh,0,-.855,0,.302,.339,.024,32);for(let[e,t,n,i]of[[.192,-.272,.029,r],[.208,-.329,.018,Hh],[.211,-.471,.013,Gh],[.273,-.661,.014,Hh],[.311,-.732,.018,Gh],[.373,-.85,.028,Hh]])Y(a,i,0,t,0,e,n,32).rotation.x=R/2;for(let e=0;e<10;e++){let t=W(a);t.rotation.y=e*z/10,q(t,r,0,-.573,.238,.049,.109,.025).rotation.x=-.21,q(t,Gh,0,-.573,.259,.028,.069,.011).rotation.x=-.21,K(t,Hh,0,-.787,.362,.015,.017,.015,7)}bf(a);let o=W(a,0,-.783,0);J(o,Uh,0,-.088,0,.022,.016,.19,8),K(o,Hh,0,-.18,0,.093,.095,.093,16),q(o,r,0,-.317,0,.052,.097,.052),bf(o);let s=ud(e,16760120,0,2,-.135,3.36),c=new Hi(new Oi({map:Jh(),color:16773795,transparent:!0,depthWrite:!1,blending:2}));e.add(c),c.position.set(0,2,.046);let l=nd(e,new Eo(2,2),new Tr({map:Jh(),transparent:!0,color:10485755,side:2,depthWrite:!1,blending:2}),0,.397,0);l.rotation.x=-R/2,l.castShadow=l.receiveShadow=!1;let u=-25;return n.push(e=>{let t=e-u,n=Math.exp(-Math.max(0,t)*1.98),r=a.scale.x>1.01;a.rotation.z=B(e*2)*.095+.57*Math.exp(-t*1.13)*B(9*t),o.rotation.z=.156*B(e*2-.93)+.43*Math.exp(-t*.88)*B(9*t-1.03),s.scale.setScalar(2.97+.39*B(e*3)+n*4.88),s.material.opacity=.787+.18*B(e*3)*.52+.15*n,c.visible=t<2.18,c.visible&&(c.scale.setScalar(1.55+4.3*(1-Math.exp(-t*1.53))),c.material.rotation=.73*t,c.material.opacity=1-wt.smoothstep(t,.59,2.15)),l.visible=r,l.scale.setScalar(1.15+1.39*n),l.rotation.z=-e*.47,l.material.opacity=.36+n*.51}),{g:e,light:s,bell:a,resonate:e=>u=e}}function Xh(e,t,n,r){let i=[],a=[],o=[];for(let e=0;e<5;e++)for(let t=0;t<=137;t++){let n=t/137,r=n*12.34+e*z/5,s=1.17+.57*B(n*5.5+1)+.29*B(n*9.7+.9*e)+n*.9,c=i.length/3;for(let t of[-1,1])i.push(B(r)*s,n*10.78+t*(e%2?.021:.056),V(r)*s),a.push(t*.5+.5,n+e*1.378);t&&o.push(c-2,c-1,c,c,c-1,c+1)}let s=new Br;s.setAttribute(`position`,new Mr(i,3)),s.setAttribute(`uv`,new Mr(a,2)),s.setIndex(o);let c=nd(e,s,new li({uniforms:{time:Jd},transparent:!0,side:2,depthWrite:!1,vertexShader:`varying vec2 v;varying float h;
      void main(){v=uv;h=position.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;varying float h;uniform float time;
      void main(){
        float edge=1.-abs(2.*v.x-1.);
        float a=.5+.5*sin(v.y*17.1-time*2.31);
        float w=smoothstep(.04,.62,edge*a)*smoothstep(.01,.93,h)*(1.-smoothstep(5.,10.73,h));
        vec3 c=mix(vec3(.09,.91,1.),vec3(.92,1.,.94),a*edge);
        gl_FragColor=vec4(c,w*(.452+.31*edge));
        #include <colorspace_fragment>
      }`}),t,n+.35,r);return c.castShadow=c.receiveShadow=!1,c}var Zh=`#ffcd64`,Qh=`#d19c51`,$h=`#218396`,eg=`#29b8b6`,tg=`#bcb7ac`,ng=`#fff0ca`,rg=`#acedef`,ig=`#354067`,ag=`#92543d`;function og(e,t){let{x:n,y:r,z:i,dir:a}=t,o=W(e,n,r,i);for(let e=-6;e<=6;e++){G(o,e%2?`#915740`:`#ae734b`,0,-.072,e*.328,3.15,.152,.319);for(let t of[-1,1])K(o,Qh,t*1.17,.001,e*.328,.032,.013,.032,6)}for(let e of[-1,1]){G(o,ag,e*1.13,-.23,0,.25,.286,4.45),G(o,Qh,e*1.499,-.13,0,.078,.11,4.22);for(let t=-1;t<=1;t++){let s=e*1.447,c=t*1.92;om(n+s,i+c,.116,1.08,r,`post`);let l=W(o,s,0,c);J(l,ag,0,-.35,0,.103,.116,2.63,10),a<0&&J(l,ag,0,-1.96,0,.125,.164,3.51,10),J(l,Zh,0,.848,0,.146,.136,.11,10),J(l,ig,0,.993,0,.159,.137,.161,10);for(let e of[.25,.32,.39])J(l,ng,0,e,0,.122,.122,.058,10);if(t===a){J(l,`#fff1ad`,0,1.26,0,.188,.126,.4,6),J(l,ig,0,1.531,0,.04,.226,.16,6),J(l,Zh,0,1.475,0,.223,.221,.034,6),q(l,Zh,0,1.661,0,.053,.112,.053);for(let e=0;e<6;e++){let t=z*e/6;id(l,Qh,[.125*B(t),1.04,.125*V(t)],[.189*B(t),1.481,.189*V(t)],.015)}}else q(l,Zh,0,1.113,0,.068,.114,.068);t!==1&&(X(o,ng,[[s,.88,c],[s,.641,c+.96],[s,.88,c+1.92]],.031),X(o,Qh,[[s,.41,c],[s,.291,c+.96],[s,.41,c+1.92]],.024))}id(o,ag,[e*1.16,-1.42,-a*1.31],[e*1.16,-.258,a*1.83],.107)}let s=W(o,0,.025,0);for(let e of[.67,.76])Y(s,Zh,0,0,0,e,.023,48).rotation.x=R/2;for(let e=0;e<8;e++){let t=W(s);t.rotation.y=e*R/4,od(t,e%2?eg:Zh,[[0,0,.085],[.076,0,.414],[0,0,e%2?.57:.844],[-.076,0,.414]])}}function sg(e,t,n,r,i){let a=new Eo(i,n+.4,12,24),o=a.attributes.position;for(let e=0;e<o.count;e++){let t=.5+o.getY(e)/(n+.4);o.setZ(e,Math.sqrt(1.002-t)*1.46+B(o.getX(e)*7)*.075),o.setX(e,o.getX(e)*(1+.44*(1-t)))}let s=nd(e,a,new li({uniforms:{clock:Jd,dusk:Bd},side:2,depthWrite:!1,transparent:!0,vertexShader:`varying vec2 coord;uniform float clock;
  void main(){coord=uv;vec3 p=position;p.z+=.093*sin(uv.y*19.+uv.x*8.+clock*4.)*(1.-uv.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`varying vec2 coord;uniform float clock,dusk;
  void main(){
    float t=clock*.54;
    float x=coord.x+.007*sin(8.*clock+coord.y*19.);
    float v=coord.y;
    float streak=sin(x*96.+v*3.)*.21+sin(x*29.)*.24+.1*cos(x*213.+v*2.);
    float wave=smoothstep(.37,.92,sin(v*12.+t*8.+streak*8.));
    float foam=smoothstep(.66,1.,sin(v*35.+t*20.+streak*9.)*.57+sin(x*32.)*.46);
    float alpha=smoothstep(.04,.56,v)*smoothstep(.0,.14,min(x,1.-x));
    vec3 shade=mix(vec3(.07,.67,.89),vec3(1.),clamp(.28+streak+.28*wave+.71*foam,0.,1.));
    shade*=mix(vec3(1.),vec3(.28,.48,.84),dusk);
    gl_FragColor=vec4(shade,alpha*(.63+streak+.29*wave+.16*foam));
    #include <colorspace_fragment>
  }`}),t,n*.5-.2,r);s.castShadow=s.receiveShadow=!1}function cg(e){for(let t=0;t<24;t++){let n=z*t/24;if(t===0||t===1||t===23)continue;let r=W(e);r.rotation.y=n;let i=t%3==0,a=i?2.91+.56*B(t):.79;J(r,tg,0,.216,8.06,.369,.41,.526,8),J(r,ng,0,a*.5,8.06,.195,.28,a,8);for(let e of[.46,a])J(r,Qh,0,e,8.06,.297,.321,.096,8);if(J(r,ng,0,a+.139,8.06,.339,.276,.194,8),i&&(J(r,$h,0,a+.326,8.06,.254,.398,.201,8),q(r,Zh,0,a+.719,8.06,.162,.426,.165),q(r,eg,0,a+.737,7.987,.123,.284,.154)),om(Q.x+B(n)*8.06,Q.z+V(n)*8.06,.27,a+.32,Q.y,`ruin`),t<22){let e=z/24,n=B(e)*8.06,i=V(e)*8.06;if(X(r,Qh,[[0,.84,8.06],[n*.5,.518,(8.06+i)*.5],[n,.84,i]],.031),t%3==0&&t<20){let e=[];for(let n=0;n<=12;n++){let i=n/12,o=i*R/4,s=a+.08-.81*B(i*R)+(.56*B(t+3)+2.91-a)*i,c=B(o)*8.06,l=V(o)*8.06;e.push([c,s,l]),n%2&&q(r,n%4==1?eg:Zh,c,s-.151,l,.061,.155,.061)}X(r,Qh,e,.024)}}}}function lg(e,t){let n=W(t,0,0,tm.z-Q.z),r=[],i=[];om(tm.x,tm.z,1.17,4.6,tm.y,`instrument`);for(let[e,t,r,i]of[[2.05,.028,tg,.09],[1.93,.079,Zh,.032],[1.89,.111,ng,.058],[1.54,.162,Qh,.097],[1.49,.226,ig,.061]])J(n,r,0,t,0,e,e+.04,i,32);G(n,ig,0,.65,0,2.85,.79,.61);for(let e of[.31,.43,.94,1.044])G(n,Zh,0,e,0,3.02,.09,.71);for(let t=0;t<8;t++){let a=(t-3.5)*.31,o=3.96+.43*V(t*.76),s=W(e,tm.x+a,tm.y+1.12,tm.z),c=Yu([`#ffbfae`,`#ffd392`,`#ffedac`,`#b1ffb2`,`#7fffe7`,`#92ddff`,`#c1aeff`,`#fba1d8`][t]),l=new Tr({color:c}),u=nd(s,new qa(.012,.012,o-1.11,8),l,0,(o-1.11)*.5,0);u.castShadow=!1,q(n,Zh,a,o-.062,0,.078,.19,.078),q(n,Zh,a,1.04,0,.07,.136,.072);let d=nd(s,new To(.101),l,0,.91+t*.074,0);d.scale.y=1.94;let f=ud(s,c,0,d.position.y,.022,1.07);r.push({cord:u,crystal:d,halo:f,mat:l,c}),i.push(0)}for(let e of[-1,1]){let t=[[e*1.28,.45,0],[e*1.384,1.2,0],[e*1.76,2.4,0],[e*1.81,3.48,0],[e*1.36,4.4,0],[e*1.58,5.31,0]];X(n,Zh,t,.153,12),X(n,$h,t.map(([t,n,r])=>[t+e*.03,n,r+.088]),.089,8),X(n,ng,t.map(([t,n,r])=>[t+e*.1,n,r+.096]),.031);for(let t=0;t<5;t++){let r=e*(1.71+.024*t),i=2.18+.298*t,a=[r+e*(.47+t*.164),i+.72+t*.143,-.12];for(let o of[-1,1])od(n,o>0?ng:eg,[[r,i,0],[r+e*(.349+t*.104),i+.29+o*.188,-.08],a]);id(n,Zh,[r,i,.009],a,.03,.009)}q(n,Zh,1.587*e,5.56,0,.144,.429,.141),Y(n,Zh,e*1.39,4.44,0,.414,.047,32),Y(n,eg,e*1.39,4.44,0,.34,.032,32);for(let t=0;t<5;t++)q(n,t%2?Zh:eg,e*(.26+.222*t),.679,.324,.061,.184,.047)}let a=Array.from({length:12},(e,t)=>[(t-5.5)*.31,4.01+.43*V((t-2)*.76),0]);X(n,Zh,a,.119,9),X(n,ig,a.map(([e,t,n])=>[e,t+.042,n+.064]),.064);for(let e of[.56,.72])Y(n,Qh,0,4.941,0,e,.046,46);q(n,Zh,0,4.941,0,.328,.691,.171),q(n,rg,0,4.941,.111,.241,.56,.191);let o=ud(e,9043950,tm.x,tm.y+4.941,tm.z+.26,2.34);return{strike(e){i[e]=1},tick(e,t){o.scale.setScalar(2.11+.21*B(e*3.6)),r.forEach(({crystal:n,cord:r,halo:a,mat:o,c:s},c)=>{i[c]=Math.max(0,i[c]-t*1.61);let l=i[c];a.material.opacity=.49+l*.49,a.scale.setScalar(.88+.15*B(e*2+c)+l*2.78),n.rotation.y=e*1.36+c,n.position.x=.092*B(e*34)*l,r.scale.x=1+l*4,r.rotation.z=B(e*34)*l*.039,o.color.copy(s).multiplyScalar(.82+l*.69)})}}}function ug(e,t){let n=45008,r=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,i=[],a=[];for(let e=0;e<1600;e++){let t=e*2.4,n=4.31+r()*4.17,o=n*V(t),s=n*B(t);if((Math.abs(o)<1.29||Math.abs(s)<1.12)&&n<7.85||s>0&&Math.abs(o)<1.52||r()>.87)continue;let c=.69+r()*.58;if(a.push([o,s,c,t,Yu(`#42a89a`).lerp(Yu(`#a4d368`),r())]),B(t*1.948+o*.37)<.05&&r()>.46){let e=Yu([`#91dfff`,`#bcabff`,`#fdf9eb`,`#5dd8fb`][Math.floor(r()*4)]);i.push([o,s,c,t,e])}}function o(t,n,r){let i=new No({vertexColors:!0,side:2,emissive:r?1777981:663077});i.onBeforeCompile=e=>{e.uniforms.wind=Jd,e.vertexShader=`uniform float wind;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
    transformed.x+=.134*max(0.,position.y)*sin(wind*2.45+instanceMatrix[3].x*.77+instanceMatrix[3].z);`),e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
normal*=faceDirection;`)};let a=new pa(n,i,t.length);e.add(a);let o=new nr;t.forEach(([e,t,n,i,s],c)=>{o.position.set(e+Q.x,Q.y+.02,t+Q.z),o.scale.set(n,r?n*1.36:n*.29,n),o.rotation.y=i,o.updateMatrix(),a.setMatrixAt(c,o.matrix),a.setColorAt(c,s)}),a.receiveShadow=!0}o(a,xh(),!1),o(i,Sh(),!0);for(let e=0;e<37;e++){let n=e*z/37;if(e<2||e>=36)continue;let i=B(n)*8.45,a=V(n)*8.45,o=1.31+r()*4.37,s=[];for(let e=0;e<13;e++){let c=e/12,l=[i*(1+.046*c)+.126*B(n+c*4),.03-c*o,a*(1+.076*c)+.092*B(c*6+n)];s.push(l);for(let i of[-1,1]){let a=W(t,...l);a.rotation.y=n+i*.94+.49*r(),a.rotation.x=.61+r()*.37,q(a,e%3==1?`#50ab87`:`#8cbb53`,0,0,.22,.137,.062,.285).rotation.z=.21,e%3==0&&q(a,e%2?`#d8d5ff`:`#8ed3ff`,0,.073,.318,.12,.088,.097)}}X(t,`#41956e`,s,.031,4)}}function dg(e){let t=W(e),n=W(t,Q.x,Q.y,Q.z);for(let e of em)og(t,e);for(let e=0;e<32;e++){let t=z*e/32,r=.5+.5*B(e*21.86),i=W(n);i.rotation.y=t;let a=6.51+r*.14;q(i,e%2?`#778293`:`#8991a9`,0,-2.88,a,1.48,2.91,2.21),q(i,e%3?`#517383`:`#69888a`,0,-4.89-r*3.49,a-2.3,1.35,1.9+r*3.1,1.13),q(i,e%3?`#589966`:`#7eb354`,0,-.67,a+1.291,1.41,.689,1.033),e%3==0&&q(i,`#778293`,0,-8.1-r*4.79,5.52+.9*r,.424,.91,.52),e%5==0&&(J(i,Zh,0,-4.31,a,.116,.1,5.28,6),q(i,rg,0,-7.07,a,.164,.56,.153))}J(n,`#778293`,0,-7.56,0,7.95,.69,10.99,19),J(n,ig,0,-12.36,0,1.76,1.45,.44,16),J(n,Zh,0,-12.68,0,1.81,1.68,.29,16),q(n,rg,0,-13.46,0,.62,1.74,.61),ud(e,6421247,Q.x,Q.y-13.64,Q.z,4.84),J(n,`#668d73`,0,-1.1,0,8.73,8.28,2.01,48),J(n,`#83bb62`,0,-.12,0,8.8,8.84,.24,48);for(let e of[7.8,7.96,6.02]){let t=e===6.02?-4.8:-2.71;Y(n,Qh,0,t,0,e,.084,86).rotation.x=R/2}J(n,ng,0,-.062,0,4.72,4.86,.181,56),J(n,`#66bebb`,0,.021,0,4.31,4.32,.032,56),J(n,`#d1e7d5`,0,.028,0,4.03,4.05,.03,56);for(let e of[4.56,4.28,4.13,3.97,3.54])Y(n,e===3.54?eg:Qh,0,.051,0,e,.022,86).rotation.x=R/2;for(let e=0;e<32;e++){let t=W(n);if(t.rotation.y=e*R/16,od(t,e%2?Qh:$h,[[0,.054,e%2?3.57:2.6],[.14,.054,3.789],[0,.054,4.061],[-.14,.054,3.789]]),e%8==0)for(let e=0;e<5;e++){G(t,e%2?ng:`#f6f0d0`,0,-.049,4.91+e*.798,2.16,.141,.767);for(let n of[-1,1])G(t,Qh,n*1.031,-.025,4.91+e*.798,.068,.099,.77)}}cg(n),ug(e,n);let r=lg(e,n);for(let t of[-1,1]){let r=Q.x+t*4.69,i=Q.z+7.02;sg(e,r,Q.y-.16,i,1.55);for(let e=0;e<4;e++)q(n,`#659e9d`,t*4.69+.44*(e-1.5),-.166,7.2,.42,.265,.622)}return bf(t),r}var fg=`#774138`,pg=`#ffbb51`,mg=`#c08546`,hg=`#fff7d6`,gg=`#b33539`,_g=`#229394`,vg=`#263b60`,yg=`#ffdd75`;function bg(e){for(let t=0;t<20;t++){let n=W(e);if(n.rotation.y=t*R/10,G(n,fg,0,3.22,1.74,.65,.14,.81),id(n,fg,[0,2.38,1.39],[0,3.23,2.07],.054),id(n,fg,[0,3.23,2.08],[0,3.98,2.08],.038),G(n,mg,0,3.98,2.08,.71,.067,.068),G(n,fg,0,3.54,2.08,.71,.042,.053),t%2==1){G(n,fg,0,2.06,1.48,.43,.81,.09),G(n,`#243c64`,0,2.06,1.54,.33,.73,.066);for(let e of[1.72,2.08,2.42])G(n,mg,0,e,1.58,.5,.052,.065);G(n,mg,0,2.07,1.58,.046,.72,.058)}t%2==0&&(id(n,`#ff9061`,[0,6.31,2.44],[0,7.88,1.26],.053),id(n,gg,[0,7.78,1.32],[0,11.08,.07],.039),G(n,fg,0,6.13,1.71,.18,.49,.15))}for(let t of[1.35,2.86,4.18])J(e,fg,0,t,0,1.65-t*.035,1.68-t*.035,.093,20);J(e,mg,0,6.58,0,2.06,2.09,.09,20),G(e,fg,0,1.29,1.56,.86,1.91,.17),K(e,fg,0,2.23,1.56,.43,.37,.09,12);for(let t=-2;t<=2;t++)G(e,`#92543d`,t*.153,1.32,1.66,.125,1.79,.08);for(let t of[.69,1.85])G(e,vg,0,t,1.72,.81,.07,.04);K(e,pg,.19,1.36,1.78,.06)}function xg(e){G(e,fg,0,2.3,0,.135,4.6,.16),G(e,mg,-.02,2.32,.087,.041,4.52,.018);let t=(e,t,n=0)=>[.035+e*(.5+.46*t),.87+3.45*t+e*(.49-.28*t),.012+.128*B(R*e)*B(t*R)+n];for(let n=0;n<12;n++)for(let r=0;r<5;r++){let i=r/5,a=n/12,o=i+.2,s=a+1/12;od(e,n===10||n===1?gg:n===9||n===2?pg:r%2?`#f4e4c3`:hg,[t(i,a),t(o,a),t(o,s),t(i,s)])}for(let n of[0,.25,.5,.75,1])id(e,fg,t(0,n,-.02),t(1,n,-.02),.026);for(let n of[0,1])id(e,fg,t(n,0),t(n,1),.025);let n=W(e,.422,2.83,.153);Y(n,gg,0,0,0,.224,.018,22);for(let e=0;e<4;e++){let t=W(n);t.rotation.z=R*e/2,od(t,gg,[[0,0,0],[.047,.103,0],[0,e%2?.23:.45,0],[-.047,.103,0]])}for(let t of[.51,.66,.81,4.28,4.41])G(e,pg,0,t,0,.168,.057,.191)}function Sg(e){for(let t=-3;t<=3;t++){let n=W(e,4+t*3.45,0,-54-Math.abs(t)*1.23),r=Math.max(6,Z(4,-52)+9-Math.abs(t)*2.2),i=t?1.85:3;for(let e=0;e<10;e++){let t=W(n);if(t.rotation.y=e*z/10,id(t,pg,[0,3+r+i*.81,i*.861],[0,3+r+i*2.97,.04],i*.022),e%2==0){G(t,`#243c64`,0,3+r*.52,i,.65,3.8,.16),G(t,pg,0,3+r*.52,i+.09,.068,3.9,.05);for(let e of[-1,1])G(t,pg,0,3+r*.52+e,i+.09,.65,.1,.07)}}for(let e=0;e<20;e++){let t=W(n);t.rotation.y=e*R/10,G(t,hg,0,3+r*.68,i*1.072,i*.17,.69,.31)}}for(let t of[-1,1]){let n=W(e,4+t*7.95,0,-45.76);G(n,gg,0,14.4,0,1.3,5.7,.09),od(n,gg,[[-.65,11.55,0],[0,10.43,0],[.65,11.55,0]]);for(let e of[-1,1])G(n,pg,e*.56,14.38,.05,.056,5.74,.038);Y(n,pg,0,14.7,.057,.416,.038),q(n,yg,0,14.7,.081,.16,.86,.063),G(n,pg,0,17.29,0,1.91,.16,.21)}}function Cg(e){for(let[t,n,r,i]of[[18,8,14,2],[14,2,21,3],[19,-5,25,1],[-32,-8,-31,1],[23,46,31,41]]){let a=H(t,Z(t,n)+3.33,n),o=H(r,Z(r,i)+3.28,i),s=[];for(let c=0;c<=10;c++){let l=a.clone().lerp(o,c/10);if(l.y-=.72*B(c*R/10),s.push(l.toArray()),c===0||c===10)continue;let u=W(e,...l.toArray());u.rotation.y=-Math.atan2(i-n,r-t),od(u,[gg,hg,_g,pg][c%4],[[-.235,0,0],[.235,0,0],[0,-.52,.06]])}X(e,fg,s,.018,4)}for(let[t,n]of[[-2.26,26],[7.23,10],[-19,-16],[2,-42],[10,42],[-44,24]]){let r=Z(t,n),i=W(e,t,r,n);om(t,n,.13,2.45,r,`post`),G(i,fg,0,1.14,0,.14,2.54,.14);for(let e of[.3,1.76,2.25])G(i,pg,0,e,0,.18,.093,.18);G(i,fg,.25,2.34,0,1.14,.138,.16);for(let e of[-.31,.82])G(i,mg,e,2.34,0,.074,.173,.191),q(i,pg,e,2.34,.1,.032,.048,.02);J(i,vg,0,.17,0,.114,.139,.44,8),J(i,pg,0,.399,0,.114,.124,.039,8),J(i,fg,0,2.452,0,.117,.121,.089,8),J(i,vg,0,2.532,0,.04,.147,.085,8),q(i,pg,0,2.641,0,.051,.131,.061),X(i,mg,[[0,1.995,.089],[.18,2.173,.088],[.33,2.24,.082],[.56,2.272,.061]],.014);for(let e of[-1,1])q(i,pg,.024,2.317,e*.086,.046,.047,.031);id(i,fg,[0,1.82,0],[.56,2.32,0],.053);let a=W(i,.63,1.89,0);id(a,vg,[0,.13,0],[0,.45,0],.024),J(a,vg,0,.155,0,.06,.247,.178,6),J(a,`#fff1ad`,0,-.093,0,.189,.139,.349,6),J(a,vg,0,-.31,0,.161,.04,.12,6),J(a,pg,0,.071,0,.218,.224,.031,6),J(a,pg,0,-.256,0,.17,.151,.023,6),q(a,pg,0,-.397,0,.038,.066,.043),q(a,_g,0,-.497,0,.027,.064,.028);for(let e=0;e<6;e++){let t=W(a);t.rotation.y=z*(e+.5)/6;for(let e of[-1,1])id(t,mg,[0,-.166,.153],[e*.083,-.08,.157],.009);q(t,pg,0,-.086,.163,.024,.051,.017)}for(let e=0;e<6;e++)id(a,pg,[B(e*R/3)*.191,.092,V(e*R/3)*.191],[B(e*R/3)*.141,-.26,V(e*R/3)*.141],.014)}}var wg=`#fff0ca`,Tg=`#d19c51`,Eg=`#ffcd64`,Dg=`#354067`,Og=`#218396`,kg=`#b8a797`,Ag=`#e35d3e`;function jg(e,t,n,r,i,a,o=Og){let s=W(e,t,n,r);J(s,wg,0,a/2,0,i*.86,i,a,10);for(let e of[.08,.69,.91,1])J(s,e===.69?Tg:kg,0,a*e,0,i*1.08,i*1.1,.17*i,10);J(s,Dg,0,a,0,i*1.4,i*1.12,i*.35,10),J(s,o,0,a+i*.51,0,i*.77,i*1.54,i*.76,10),J(s,o,0,a+i*1.91,0,.03,i*.86,2.22*i,10),J(s,Tg,0,a+i*.87,0,i*.87,i*.94,i*.12,10),id(s,Tg,[0,a+i*2.8,0],[0,a+3.63*i,0],i*.06,.014),K(s,Eg,0,a+3.08*i,0,i*.14,i*.19,i*.14,8);for(let e=0;e<8;e++){let t=W(s);t.rotation.y=z*e/8,G(t,`#243c64`,0,a*.8,.902*i,.28*i,a*.15,.054*i),K(t,`#243c64`,0,a*.872,.903*i,.14*i,.19*i,.036*i,8),G(t,kg,.31*i,a*.4,.86*i,.15*i,a*.8,.14*i)}}function Mg(e,t,n,r,i){let a=W(e,t,n,r);a.scale.setScalar(i);for(let e of[-1,1]){G(a,wg,e*2,2,0,.52,4,.78);for(let t of[.28,.65,3.86])G(a,t==.65?Tg:kg,e*2,t,0,.78,.31,1)}nd(a,new ko(2,.316,6,22,R),wg,0,4,0),nd(a,new ko(2,.064,6,22,R),Tg,0,4,.295),G(a,Eg,0,6,0,.6,.6,.86).rotation.z=R/4}function Ng(e){let t=[],n=W(e),r=[],i=Z(4,-52);for(let e=-3;e<=3;e++){let t=4+e*3.45,r=-54-Math.abs(e)*1.23;jg(n,t,3,r,e===0?3:1.85,Math.max(6,i+9-Math.abs(e)*2.2),e%2==0?Og:`#456898`),om(t,r,e===0?3:1.91,21,3,`tower`)}for(let e=-2;e<=2;e++)Mg(n,4+e*4.2,i-2,-50,1.04);for(let e of[-1,1])jg(n,4+e*8,3,-47,1.24,12),om(4+e*8,-47,1.27,15,3,`tower`);let a=W(e,4,i+22,-54);for(let[e,t,n]of[[13,.49,kg],[12.6,.17,Eg],[11.9,.12,Tg],[9,.26,Tg],[8.5,.084,Eg],[3,.21,Tg]])Y(a,n,0,0,0,e,t,112);for(let e=0;e<48;e++){let t=W(a);t.rotation.z=e*z/48,G(t,Eg,0,11.43,0,.095,e%4==0?1.38:.52,.22),e%4==0&&(q(t,wg,0,13,0,.74,1.65,.72),q(t,Tg,0,9,0,.63,1.63,.47))}bf(a),r.push(e=>a.rotation.z=e*.042);let o=nd(e,new To(2.36),new Tr({color:16775611}),...a.position.toArray());o.scale.set(.62,1.5,.62),ud(e,16761653,...a.position.toArray(),15),r.push(e=>o.rotation.y=e);let s=Array.from({length:4},()=>W(e));for(let t=0;t<5;t++){let n=t*2.4,r=U(175,191),i=V(n)*r,a=B(n)*r,o=U(48,66),c=U(4.35,5.8);if(Math.abs(i)<18&&a<0)continue;let l=W(s[Number(i>0)+Number(a>0)*2],i,o,a);l.scale.setScalar(c),l.rotation.y=Math.atan2(-i,-a),Vh(l,t,jg,Mg);for(let e=0;e<6;e++)q(l,`#737999`,U(-1.36,1.36),U(-3.12,-1),U(-1,1),.13,.32,.16);if(t%3==0){let t=new li({transparent:!0,depthWrite:!1,uniforms:{time:Jd},side:2,vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;uniform float time;void main(){
 float b=sin(v.x*75.+sin(v.y*22.+time*3.))+sin(v.x*31.+v.y*3.+time);
 gl_FragColor=vec4(.78,.99,1.,(.5+.16*b)*smoothstep(0.,.74,v.y));}`}),n=nd(e,new qa(c*.18,c*.31,o,12,1,!0),t,i-i/r*c*1.12,o*.5,a-a/r*c*1.12);n.castShadow=!1}}for(let e of s){if(!e.children.length)continue;let t=bf(e);t.castShadow=t.receiveShadow=!1}function c(t,i,a){let o=Z(t,i)-.66,s=W(n,t,o,i);om(t,i,a*1.62,a*10.5,o,`tower`),s.scale.setScalar(a),jg(s,0,0,0,1.58,6.5,Ag),bg(s);let c=W(e,t,o+5.7*a,i+2.46*a);c.scale.setScalar(a);for(let e=0;e<4;e++){let t=W(c);t.rotation.z=e*R/2,xg(t)}Y(c,Tg,0,0,.09,.48,.043),q(c,Eg,0,0,.44,.147,.147,.124),K(c,Tg,0,0,.1,.39),bf(c),r.push(e=>c.rotation.z=e*.52)}c(14,2,1.82),c(-32,-8,1.35),c(23,46,1.56),c(-90,-17,1.83),c(-78,39,1.72),[[20,8],[25,1],[19,-5],[-31,1],[-39,-4],[31,41],[16,47],[-82,-22],[-90,-26],[-76,-14],[-81,24],[-68,47],[-52,18]].forEach(([e,r],i)=>{let a=Z(e,r),o=W(n,e,a,r),s=o.rotation.y=U(-.42,.42);sm(e,r,3.14,2.5,s,6.8);for(let n of[-1,1]){let i=n*1.86;t.push([e+i*V(s)+2.56*B(s),a+1.48,r+2.56*V(s)-i*B(s)])}Ph(o,i)});for(let[e,t,r]of[[-23,-13,1.27],[-43,21,1],[40,-23,1.44],[-12,-26,.81]]){Mg(n,e,Z(e,t)-.43,t,r);for(let i of[-1,1]){let a=e+2*r*i,o=Z(e,t)-.43,s=Math.min(Z(a,t)-.88,o);G(n,kg,a,(o+s)*.5,t,.692*r,o-s+.1,.931*r)}for(let n of[-1,1])om(e+2*r*n,t,r*.37,r*4,Z(e,t)-.43,`arch`)}for(let e=0;e<17;e++){let t=-2.3+B(e*.5)*.4,r=27-e*1.5,i=Z(t,r);if(e>5&&e<10)continue;if(om(t,r,.102,.84,i,`post`),e<5||e>=10&&e<16)for(let n=1;n<=4;n++)om(t+(-2.3+B((e+1)*.5)*.4-t)*n/5,r-n*.3,.056,.68,i,`rail`);G(n,`#915740`,t,i+.31,r,.14,1.13,.15).rotation.z=.07*B(e);let a=W(n,t,i+.31,r);a.rotation.z=.07*B(e),G(a,Tg,0,.488,0,.154,.049,.164),J(a,`#774138`,0,.582,0,.028,.124,.094,4).rotation.y=R/4;for(let e of[0,.34])G(a,`#774138`,0,e,0,.16,.117,.171),K(a,`#f1b75a`,0,e,.092,.029,.029,.012,7),K(a,`#f1b75a`,.081,e,0,.012,.029,.027,7);if(e<5||e>=10&&e<16)for(let a of[.28,.68])id(n,`#ae734b`,[t,i+a,r],[-2.3+B((e+1)*.5)*.4,Z(t,r-1.5)+a,r-1.5],.066)}return Sg(n),Cg(n),yf(n),{shrines:nf.map(([t,n],i)=>Yh(W(e,t,Z(t,n),n),i,r)),notes:rf.map(([t,n],i)=>{let a=Math.max(.55,Z(t,n)),o=W(e,t,a+1,n);return nd(o,new To(.23),new Tr({color:16775357})).scale.y=1.68,Y(o,Eg,0,0,0,.33,.019),ud(o,16760611,0,0,0,1.78),r.push(e=>{o.position.y=a+1+.14*B(e*2+i),o.rotation.y=e*1.6+i}),o}),windows:t,device:dg(e),update:e=>r.forEach(t=>t(e))}}var Pg=window.asteriaFiles["wings.glb"];function Fg(e){let t=W(e,0,.3,-.208),n={value:0};t.name=`天青の翼`,t.visible=!1;let i=!1;return new Sf(new rs).setMeshoptDecoder(xp).loadAsync(Pg).then(({scene:e})=>{e.rotation.y=R/2,e.scale.set(1.09,1.88,4.68),e.position.y=-.71,e.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.material=new No({map:r(e.material.map,1024),emissive:1513770}),e.material.onBeforeCompile=e=>{e.uniforms.flight=n,e.vertexShader=`uniform float flight;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
          float flex=smoothstep(.08,.5,abs(position.z));
          transformed.y+=flex*(.063*sin(flight*3.3-abs(position.z)*4.)+.035);
          transformed.x+=flex*(.32+.10*cos(flight*3.-position.y*3.));`)})}),t.add(e),i=!0}).catch(e=>console.warn(`翼の代替モデルを使用します`,e)),(e,r)=>(n.value=e,t.visible=i&&r>.01,t.scale.set(r,r*r,r),t.rotation.x=-.44+.035*B(3*e),i)}function Ig(e,t){let n=W(e,Q.x+1.05,Q.y+.04,Q.z+4.66);n.name=`雲の宝箱`;let r=`#14426c`,i=`#fbbc58`,a=`#4ee7ec`,o=`#fff6cb`,s=W(n),c=W(n,0,.62,-.37);G(s,r,0,.34,0,1.23,.57,.74),G(c,r,0,.124,.37,1.25,.25,.75);for(let e of[.075,.57])G(s,i,0,e,0,1.33,.095,.81);G(c,i,0,.26,.37,1.24,.041,.73);for(let e of[-1,1]){G(s,i,e*.47,.336,0,.092,.56,.792),G(c,i,e*.47,.142,.37,.102,.304,.8);for(let t=0;t<3;t++)id(s,o,[e*.105,.327,.409],[e*(.375-t*.06),.41-t*.103,.412],.027,.01)}q(s,i,0,.41,.424,.16,.229,.078),q(s,a,0,.41,.472,.1,.147,.051);for(let e=0;e<9;e++)q(s,e%2?a:o,.42*B(e*2.4),.62,.21*V(e*2.4),.12,.19,.126);for(let e of[s,c])sd(e,new No({vertexColors:!0}));let l=W(n,0,1.42,0);Y(l,i,0,0,0,.22,.019),q(l,o,0,0,0,.116,.31,.084),ud(l,16768619,0,0,0,1.55);let u=Number(t.wings);function d(e,r,i){n.visible=n.position.distanceToSquared(i)<2300,n.visible&&(u+=(Number(t.wings)-u)*(1-Math.exp(-r*8)),c.rotation.x=-1.91*u,l.visible=u<.96,l.position.y=1.43+.109*B(e*3.1)+1.51*u,l.rotation.y=e*2)}return{tick:d,point:n.position,near:e=>!t.wings&&e.distanceToSquared(n.position)<6.65}}function Lg(e,t=1){let n=W(e,0,-.061*t,.02*t);n.scale.setScalar(t);let r=`#ffbd54`,i=`#5ffaff`,a=W(n);J(a,`#132954`,0,.129,0,.026,.021,1.07,10);for(let e of[-.39,-.134,.123,.55,.64])J(a,r,0,e,0,.037,.042,.049,10);q(a,i,0,-.451,0,.038,.079,.038);for(let[e,t]of[[.178,.015],[.138,.007]])Y(a,r,0,.792,0,e,t,36);for(let e=0;e<6;e++){let t=z*e/6;q(a,r,.174*B(t),.792+.174*V(t),0,.03,e%3?.054:.106,.028).rotation.z=-t}q(a,i,0,.792,0,.064,.129,.057),sd(a,new jo({vertexColors:!0,emissive:1053994}));let o=ud(n,6224895,0,.79,0,.42);return(e,t,r,i)=>{n.visible=!i,n.rotation.set(1.69+.67*r-.84*t,-.51+.35*r,.14,`YXZ`),o.scale.setScalar(.35+.06*B(e*4.5)+t*.6)}}var Rg=15985362,zg=14264634,Bg=3124884;function Vg(e){let t=W(e);for(let e of[-1,1]){let n=3.6*e;G(t,Rg,n,.25,0,1.4,.5,1.4),G(t,zg,n,.6,0,1.1,.2,1.1),J(t,Rg,n,3.65,0,.42,.5,6.1,16);for(let e of[1.2,3.65,6.1])Y(t,zg,n,e,0,.5,.07).rotation.x=R/2;G(t,zg,n,6.85,0,1.2,.3,1.2),J(t,Bg,n,7.9,0,.01,.4,1.6,8),K(t,zg,n,8.8,0,.12),X(t,Bg,[[n,7.2,0],[n+e*.8,7.5,0],[n+e*1.5,8.4,0]],.09)}G(t,Rg,0,7.25,0,8.8,.5,1.1),G(t,zg,0,7.55,0,9,.12,1.3),X(t,zg,[[-3.4,7.6,0],[-1.8,8.2,0],[0,8.7,0],[1.8,8.2,0],[3.4,7.6,0]],.1),J(t,Bg,0,9.7,0,.01,.35,2,8),K(t,zg,0,10.8,0,.14),id(t,zg,[0,7,0],[0,6.1,0],.025),K(t,zg,0,5.7,0,.16);for(let e=0;e<4;e++){let n=e*R/2;J(t,zg,-Math.sin(n)*.3,5.7+Math.cos(n)*.3,0,.01,.12,.5,6).rotation.z=n}return sd(t),t}function Hg(e,t,n){let r=W(e);for(let e=1;e<=22;e++){if(Td.includes(e))continue;let[t,n]=wd[e],[i,a]=wd[e+1],o=Math.atan2(i-t,a-n),s=t+Math.cos(o)*1.88,c=n-Math.sin(o)*1.88,l=W(r,s,Z(s,c),c);l.rotation.y=o,J(l,Rg,0,.46,0,.15,.23,1.46,7);for(let e of[.2,1.02,1.21])J(l,zg,0,e,0,.2,.21,.09,8);q(l,Bg,0,1.43,0,.127,.26,.127);for(let e of[-1,1])id(l,zg,[0,1.47,.43],[.28*e,1.47,-.13],.045,.082,5)}let[i,a]=vd,o=W(r,i,bd,a);J(o,11377032,0,-4.2,0,yd-.12,yd-.84,8,64),J(o,Rg,0,-.15,0,yd,yd,.3,64),J(o,zg,0,-.32,0,yd-.02,yd-.02,.09,64);for(let[e,t,n]of[[4.1,.035,zg],[3.69,.095,Bg],[3.49,.025,zg],[1.23,.038,zg],[.86,.042,Bg]])Y(o,n,0,-.006,0,e,t).rotation.x=R/2;for(let e=0;e<16;e++){let t=-.75+e*R/8,n=W(o);n.rotation.y=t;let r=e%2==0?1.53:.94;q(n,zg,0,.009,r+.23,.26,.012,r),q(n,Bg,0,.022,r+.23,.17,.01,r*.85),G(n,zg,0,.006,3.69,.26,.02,.26).rotation.y=R/4,e>3&&e<13||!e||(J(n,Rg,0,.21,4.13,.128,.23,.48,6),J(n,zg,0,.48,4.13,.18,.126,.091,6),q(n,Bg,0,.68,4.13,.102,.18,.102))}for(let e=-12;e<=12;e++){let t=W(o);t.rotation.y=-.75+e*.095,G(t,Rg,0,.14,4.32,.42,.28,.18),G(t,zg,0,.29,4.32,.42,.04,.21)}sd(r);let s=Td.map(t=>{let[n,r]=wd[t],i=Z(n,r),a=W(e,n,i,r);a.rotation.y=R/2,Vg(a);for(let e of[-1,1])om(n,r+3.6*e,.68,7,i,`arch`);return ud(a,zg,0,5.7,0,3)}),c=W(e);for(let e of[0,R/2])q(c,16770457,0,0,0,.082,.44,.08).rotation.z=e;sd(c,new Tr({vertexColors:!0})),ud(c,16759863,0,0,0,1.69);let l=ud(e,16768892,90,58,-122,18),u=H(),d=document.createElement(`div`);return d.id=`castleHint`,d.innerHTML=`<span>潮冠城</span><i></i>`,document.getElementById(`hud`).append(d),{update(e,t){for(let[t,r]of s.entries())r.material.color.setHex(n.passage>t?5570302:16764002),r.material.opacity=n.passage===t?.9+.09*Math.sin(e*4):.47;if(c.visible=Od(n)&&!n.pin,c.visible){let[r,i]=wd[Fd(t,n.passage)],a=Z(r,i),o=Math.min(2.5,Math.max(0,(t.y-a)*.84));c.position.set(r,a+1.52+o+.18*Math.sin(e*3.4),i),c.rotation.y=e*1.45}l.visible=t.x<56&&n.chapter<4,l.scale.setScalar(17+Math.sin(e*2.1)*3)},label(e){d.hidden=e.x>-89||e.z<36||n.chapter>1,d.hidden||(t.updateMatrixWorld(),u.set(90,63,-122).project(t),d.hidden=u.z>1||Math.abs(u.x)>.82||u.y>.75||u.y<-.36,d.style.left=50+50*u.x+`%`,d.style.top=50-50*u.y+`%`)}}}var Ug=1.25,Wg={uT:{value:0},uA:{value:1}},Gg=(e,t,n={})=>new li({uniforms:Wg,vertexShader:e,fragmentShader:t,transparent:!0,depthWrite:!1,side:2,...n}),Kg={blending:2},qg=e=>Math.min(1,Math.max(0,e)),Jg=(e,t,n)=>(n=qg((n-e)/(t-e)),n*n*(3-2*n)),Yg=e=>1-(1-e)**3,Xg=e=>1+2.7*(e-1)**3+1.7*(e-1)**2,Zg=`varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,Qg=`varying vec2 vU;uniform float uT,uA;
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
}`,$g=`varying vec3 vP;varying float vH;void main(){vec4 m=modelViewMatrix*instanceMatrix*vec4(position,1.);vP=m.xyz;vH=position.y;gl_Position=projectionMatrix*m;}`,e_=`varying vec3 vP;varying float vH;uniform float uA;
void main(){
  vec3 n=normalize(cross(dFdx(vP),dFdy(vP)));
  float f=1.-abs(dot(n,normalize(-vP))),l=dot(n,normalize(vec3(.4,.7,.6)))*.5+.5;
  vec3 c=mix(vec3(.04,.3,.85),vec3(.45,.95,1.),vH*.8+l*.4);
  c+=vec3(.8,.95,1.)*pow(f,3.)+vec3(1.,.8,.4)*(1.-smoothstep(0.,.12,vH))*.6+pow(l,8.)*.4;
  gl_FragColor=vec4(c,(.3+.5*f)*uA);
}`,t_=`varying vec2 vU;varying vec3 vC;varying float vH;void main(){vU=uv;vC=instanceColor;vH=position.y*.5;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,n_=`varying vec2 vU;varying vec3 vC;varying float vH;uniform float uA;
void main(){float e=length(vU-.5)*2.;
  gl_FragColor=vec4(mix(vC,vec3(.5,.92,1.),smoothstep(.1,1.,vH))*1.3,(.18+.6*pow(e,3.))*(1.-vH*.4)*uA);}`,r_=`attribute vec3 aV;attribute vec2 aS;uniform float uT;varying vec3 vC;varying float vF;
void main(){
  float t=uT*1.25;vec3 p=position+aV*(1.-exp(-2.5*t))/2.5;p.x+=sin(t*6.+aS.x*40.)*.1;
  vec4 m=modelViewMatrix*vec4(p,1.);
  vF=smoothstep(0.,.08,uT)*(1.-smoothstep(.5,1.,uT))*(.6+.4*sin(t*18.+aS.x*60.));
  vC=mix(vec3(1.),vec3(1.,.82,.4),step(.5,fract(aS.x*7.)));
  gl_PointSize=clamp(aS.y*800./max(.2,-m.z),1.,96.);gl_Position=projectionMatrix*m;
}`,i_=`varying vec3 vC;varying float vF;
void main(){vec2 c=gl_PointCoord*2.-1.;
  float s=max(exp(-abs(c.x*c.y)*40.)*(1.-length(c)*.9),0.)+exp(-dot(c,c)*12.);
  gl_FragColor=vec4(vC,clamp(s*vF,0.,1.));}`;function a_(e){let t=new bi,n=new nr,r=[{a:0,r:0,h:3.8,w:.6,tl:0,d:0}],i=[];[[7,1.2,2.6,.42],[10,2.4,1.7,.34],[12,3.6,1,.26]].forEach(([e,t,n,i],a)=>{for(let o=0;o<e;o++)r.push({a:(o/e+a*.07)*z+U(-.1,.1),r:t+U(-.2,.2),h:n*U(.8,1.2),w:i*U(.85,1.15),tl:.12+.1*a+U(0,.1),d:.04+a*.05+U(0,.04)})});for(let e=0;e<8;e++)i.push({a:e/8*z,r:.5,l:2.2,p:.3});for(let e=0;e<12;e++)i.push({a:(e+.5)/12*z,r:1.3,l:3,p:.7});let a=new Qr(new Eo(9.2,9.2).rotateX(-R/2),Gg(Zg,Qg,Kg)),o=new pa(new wo([new F(0,0),new F(1,0),new F(1,.7),new F(0,1)],6),Gg($g,e_),r.length),s=new pa(new Ka(1,10).scale(.3,1,1).translate(0,1,0),Gg(t_,n_,Kg),i.length),c=new Float32Array(192),l=new Float32Array(192),u=new Float32Array(128),d=new Br;a.position.y=.04,i.forEach((e,t)=>s.setColorAt(t,new xr(t%4?16777215:16765562)));for(let e=0;e<64;e++){let t=U(0,z),n=Math.sqrt(U(0,1))*4;c.set([B(t)*n,.1,V(t)*n],e*3),l.set([B(t)*U(0,.8),U(1.5,4),V(t)*U(0,.8)],e*3),u.set([U(0,1),U(.08,.2)],e*2)}d.setAttribute(`position`,new kr(c,3)),d.setAttribute(`aV`,new kr(l,3)),d.setAttribute(`aS`,new kr(u,2)),[a,o,s,new Va(d,Gg(r_,i_,Kg))].forEach((e,n)=>(e.renderOrder=n,e.frustumCulled=!1,t.add(e))),t.visible=!1,e.add(t);let f=Ug;return{cast(e){t.position.copy(e),f=0,t.visible=!0},tick(e){if(!t.visible)return;f+=e;let a=Math.min(f/Ug,1),c=1-Jg(.68,1,a);Wg.uT.value=a,Wg.uA.value=1-Jg(.72,1,a),r.forEach((e,t)=>{let r=Xg(qg((a-.05-e.d)/.26)),i=e.w*r*(.5+.5*c);n.position.set(B(e.a)*e.r,0,V(e.a)*e.r),n.rotation.set(e.tl*r,e.a,0,`YXZ`),n.scale.set(i,e.h*r*c,i),n.updateMatrix(),o.setMatrixAt(t,n.matrix)}),i.forEach((e,t)=>{let r=e.l/2*Yg(qg((a-.02)/.3));n.position.set(B(e.a)*e.r,.05,V(e.a)*e.r),n.rotation.set(.15+(e.p-.15)*Yg(qg(a/.45))+.5*Jg(.55,1,a),e.a,0,`YXZ`),n.scale.setScalar(r),n.updateMatrix(),s.setMatrixAt(t,n.matrix)}),o.instanceMatrix.needsUpdate=s.instanceMatrix.needsUpdate=!0,f>=Ug&&(t.visible=!1)}}}var o_=window.asteriaFiles["drake.glb"],s_=window.asteriaFiles["lumi.glb"],c_=window.asteriaFiles["shade.glb"],l_=window.asteriaFiles["regent.glb"],u_=new Map;function d_(e){return u_.has(e)||u_.set(e,new Sf(new rs).setMeshoptDecoder(xp).loadAsync(e)),u_.get(e)}function f_(e,t,n,i){let a=t===`lumi`,o=t===`regent`,s=a?1.29:o?3.94:t===`drake`?1.78:1.56,c=W(e,n,lm(n,i),i),l=W(c);c.name=t;let u={value:0},d={value:0},f={value:0},p=q(l,a?`#ffcb58`:`#7e539a`,0,.45*s,0,.21*s,.37*s,.21*s),m=new Qr(new Ka(o?1.76:a?.33:.59,32),new Tr({transparent:!0,opacity:.27,color:1643066,depthWrite:!1}));m.rotation.x=-R/2,m.position.y=.052,c.add(m),d_({lumi:s_,shade:c_,regent:l_,drake:o_}[t]).then(({scene:e})=>{let n=e.clone(!0),i=new tn().setFromObject(n,!0);n.scale.multiplyScalar(s/(i.max.y-i.min.y)),n.rotation.y=-R/2,n.traverse(e=>{if(!e.isMesh)return;e.castShadow=!0,e.frustumCulled=!1;let n=e.material.map;r(n),e.material=new No({map:n}),e.material.customProgramCacheKey=()=>t,e.material.onBeforeCompile=e=>{Object.assign(e.uniforms,{beat:f,flash:d,frostMark:u});let t=a?`float ear=smoothstep(.62,.97,position.y); transformed.x+=.048*ear*sin(beat*3.+position.z*9.);`:`float wing=smoothstep(`+(o?`.14`:`.27`)+`,.5,abs(position.z)); transformed.y+=wing*.108*sin(beat*4.6-abs(position.z)*3.);transformed.x+=wing*.069*cos(beat*4.6);`;e.vertexShader=`uniform float beat;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
`+t),e.fragmentShader=`uniform float flash,frostMark;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
       float rim=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),3.);
       outgoingLight=outgoingLight*.61+diffuseColor.rgb*.62+rim*vec3(.11,.24,.35)+flash*vec3(.94,.66,.34);
       outgoingLight=mix(outgoingLight,outgoingLight*vec3(.4,.85,1.15)+vec3(.012,.19,.42)+rim*vec3(.33,.76,1.),smoothstep(0.,.4,frostMark));
       #include <opaque_fragment>`)}}),l.remove(p),l.add(n)}).catch(e=>console.warn(`精霊の読み込み`,t,e));function h(e,r,i,o=0){let s=e+n*1.44;f.value=s,d.value=Math.max(0,d.value-r*6),l.position.y=a?.015+.064*Math.max(0,B(s*2.8))**4:t===`drake`?.85+.22*B(s*3.7)+o*.72:.49+.147*B(s*3)+o*.43,l.rotation.z=.049*B(s*2.9),l.rotation.x=(a?.044:.087)*V(s*2.3)-.26*o;let u=c.position,p=Math.atan2(i.x-u.x,i.z-u.z)-c.rotation.y;c.rotation.y+=Math.atan2(B(p),V(p))*(1-Math.exp(-r*9)),m.scale.setScalar(1-.21*l.position.y)}return{actor:c,puppet:l,size:s,p:c.position,update:h,flash:d,frostMark:u}}function p_(e,t){let n=new Do(.001,t,64,10).rotateX(-R/2),r=n.attributes.position,i={value:0},a=new Qr(n,new li({transparent:!0,depthWrite:!1,side:2,uniforms:{progress:i},vertexShader:`varying vec2 coords;
    void main(){coords=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 coords;uniform float progress;
    void main(){
      float d=length(coords),a=atan(coords.y,coords.x);
      float rim=smoothstep(.935,.972,d)+.67*smoothstep(.82,.86,d)*step(.5,cos(24.*a));
      float arc=1.-smoothstep(.0,.048,abs(d-progress));
      gl_FragColor=vec4(1.,.034+.53*arc,.11+.22*rim,.23+.67*rim+.33*arc+.19*progress);
    }`}));a.visible=!1,a.frustumCulled=!1,e.add(a);function o(e,t){a.position.set(e,lm(e,t),t);for(let n=0;n<r.count;n++)r.setY(n,lm(e+r.getX(n),t+r.getZ(n))-a.position.y+.083);r.needsUpdate=!0,i.value=0,a.visible=!0}return{r:t,mesh:a,progress:i,show:o}}var m_=e=>new xr(e),h_=`varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,g_=`varying vec2 vU;uniform float uT,uN;uniform vec3 uA,uB;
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
}`,__=`varying vec2 vU;uniform float uT,uDir;
void main(){
  float u=uDir>0.?vU.x:1.-vU.x,age=uT*1.5-u;
  float s=smoothstep(0.,.08,age)*exp(-max(age,0.)*2.2)*(1.-uT*uT);
  float e=exp(-pow((1.-vU.y)/.06,2.)),body=pow(vU.y,1.6);
  vec3 aqua=mix(vec3(0.,.5,.95),vec3(.45,1.,.95),vU.y);
  gl_FragColor=vec4(mix(aqua,vec3(1.7),e),clamp((body*.7+e)*s,0.,1.));
}`,v_=`attribute vec3 aV;attribute vec2 aS;uniform float uT,uG,uF,uD,uP;uniform vec3 uA,uB;varying vec3 vC;varying float vF;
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
}`,y_=`varying vec3 vC;varying float vF;
void main(){
  vec2 c=gl_PointCoord*2.-1.;
  float s=max(exp(-abs(c.x*c.y)*40.)*(1.-length(c)*.9),0.)+exp(-dot(c,c)*12.);
  gl_FragColor=vec4(mix(vC,vec3(1.),.5*exp(-dot(c,c)*10.)),clamp(s*vF,0.,1.));
}`,b_=(e,t,n,r)=>{let i={uT:n};for(let e in r)i[e]={value:r[e]};return new li({uniforms:i,vertexShader:e,fragmentShader:t,transparent:!0,depthWrite:!1,blending:2,side:2})},x_=(e,t,n)=>{let r=new Qr(new Eo(t,t).rotateX(-Math.PI/2),b_(h_,g_,e,n));return r.position.y=-.02,r};function S_(e,t,n,r){let i=new Float32Array(e*3),a=new Float32Array(e*3),o=new Float32Array(e*2),s=new Br;for(let t=0;t<e;t++){let e=r(t);i.set(e[0],t*3),a.set(e[1],t*3),o[t*2]=Math.random(),o[t*2+1]=e[2]}s.setAttribute(`position`,new kr(i,3)),s.setAttribute(`aV`,new kr(a,3)),s.setAttribute(`aS`,new kr(o,2));let c=new Va(s,b_(v_,y_,t,{uG:0,uF:0,uD:1,uP:700,...n}));return c.frustumCulled=!1,c}function C_(e,t,n,r){let i=[],a=[],o=[];for(let s=0;s<=r;s++){let c=s/r,l=(c-.5)*2*e,u=Math.sin(Math.PI*c),d=n*u**.7;for(let e=0;e<2;e++){let n=t-d*(1-e);i.push(Math.sin(l)*n,.25*u,Math.cos(l)*n),a.push(c,e)}if(s<r){let e=s*2;o.push(e,e+1,e+2,e+1,e+3,e+2)}}let s=new Br;return s.setAttribute(`position`,new Mr(i,3)),s.setAttribute(`uv`,new Mr(a,2)),s.setIndex(o),s}function w_(e){let t=[],n=Math.random;function r(n,r,i,a,o){let s=t.find(e=>e.key===n&&!e.o.visible);if(!s){let i={value:0},a=o(i);s={key:n,u:i,o:a,d:r,t:0},e.add(a),t.push(s)}return s.o.position.copy(i).y+=a,s.o.visible=!0,s.u.value=s.t=0,s.o}return{cut(e,t,i){let a=(i%3+3)%3,o=[-.4,.45,.95][a],s=a===1?-1:1,c=r(a,.4,e,[1,1.1,.9][a],e=>{let t=new bi,r=new bi,i=new Qr(C_(1.1,3.6,1.3,40),b_(h_,__,e,{uDir:s})),c=S_(16,e,{uA:m_(16777215),uB:m_(10482943),uD:.4},()=>{let e=(n()-.5)*2,t=3.1+n()*.5,r=1.5+n()*2.5;return[[Math.sin(e)*t,(n()-.5)*.3,Math.cos(e)*t],[Math.sin(e)*r,(n()-.3)*1.5,Math.cos(e)*r],.06+n()*.06]});if(r.rotation.z=o,r.add(i,c),a===2){let n=new Qr(C_(1.24,3.3,.86,42),b_(h_,__,e,{uDir:-s}));n.rotation.z=-o,t.add(n)}return t.add(r),t});c.rotation.y=t},shatter(e){r(`shatter`,.72,e,1.23,e=>{let t=new bi;t.add(S_(32,e,{uA:m_(16763724),uB:m_(10287871),uD:.72,uG:4.2},()=>{let e=n()*6.28,t=n()*2.75;return[[0,0,0],[Math.sin(e)*6*Math.sin(t),Math.cos(t)*6+2,Math.cos(e)*6*Math.sin(t)],.15+n()*.26]}));for(let n of[-1,1]){let r=x_(e,4.4,{uN:1,uA:m_(16771239),uB:m_(11859967)});r.rotation.z=n*.66,t.add(r)}return t})},nova(e){r(`nova`,1.6,e,.05,e=>{let t=new bi,r=new Qr(C_(Math.PI,4.85,1.3,72),b_(h_,__,e,{uDir:1}));r.position.y=1.31,r.rotation.z=.21;let i=new Qr(r.geometry,b_(h_,__,e,{uDir:-1}));return i.position.y=1.33,i.rotation.z=-.21,t.add(r,i),t.add(x_(e,14,{uN:3,uA:m_(9431295),uB:m_(13081599)})),t.add(S_(46,e,{uA:m_(13170943),uB:m_(16767220),uG:-.4,uF:1,uD:1.6},()=>{let e=n()*6.283,t=n()**.6*18;return[[0,.1,0],[Math.cos(e)*t,.6+n()*1.6,Math.sin(e)*t],.22+n()*.2]})),t})},strike(e,t){r(`strike`+t,.55,e,.05,e=>{let r=new bi;return r.add(x_(e,t*2,{uN:2,uA:m_(16721464),uB:m_(9046570)})),r.add(S_(24,e,{uA:m_(16738890),uB:m_(16719432),uG:6,uD:.55},()=>{let e=n()*6.283,r=n()*1.2,i=t*(2+n()*4);return[[0,.3,0],[Math.cos(e)*Math.cos(r)*i,Math.sin(r)*i*1.2,Math.sin(e)*Math.cos(r)*i],.1+n()*.08]})),r.add(S_(1,e,{uA:m_(16777215),uB:m_(16732256),uD:.55},()=>[[0,.5,0],[0,0,0],t*1.6])),r})},tick(e){for(let n=t.length;n--;){let r=t[n];r.o.visible&&(r.t+=e,r.u.value=Math.min(r.t/r.d,1),r.t>=r.d&&(r.o.visible=!1))}}}}var T_=[`あっ、聞こえる？　よかった。私、書記のルミ。朝からずっと、口をぱくぱくさせてたの。`,`海の向こうに、金色の光が見える？　あの潮冠城の王さまが、みんなの声を集めているの。`,`城への風をつなごう。まずは左の道を北へ、潮風の峠を越えたら南の渡り道へ。二つの星門をくぐってね。`],E_=[`王さまね、最後にここに残った夜、私に「おやすみ」って言ったの。私は書き留めるのに夢中で……。`,`朝まで返事を待ってたんだね。……おやすみなさい、王さま。`,`ほら、波の音！　これからは、書く前にちゃんと返事するよ。ありがとう、リュカ。`],D_=e=>document.getElementById(e),O_=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),k_=e=>`<svg viewBox="0 0 48 48" fill="currentColor"><path d="`+e+`"/></svg>`;function A_({scene:e,cam:t,pos:n,player:r,fx:i,state:a,save:o,hud:s,resetInput:c,warp:l,face:u,lookAhead:d,act:f}){D_(`hud`).insertAdjacentHTML(`beforeend`,`
  <div id="duel" hidden><div id="impact"></div>
  <div id="vitals">リュカ<b>100 / 100</b><span><i></i></span></div>
  <div id="arts"><button id="frost" title="氷花 [X]" aria-label="氷花">${k_(`M23 1 L26 1 26 9 31 4 33 7 26 14 26 21 33 17 36 8 39 9 37 15 45 11 47 14 39 19 46 21 45 24 35 21 28 25 35 29 45 26 46 29 39 31 47 36 45 39 37 35 39 41 36 42 33 33 26 29 26 36 33 43 31 46 26 41 26 48 22 48 22 41 17 46 15 43 22 36 22 29 15 33 12 42 9 41 11 35 3 39 1 36 9 31 2 29 3 26 13 29 20 25 13 21 3 24 2 21 9 19 1 14 3 11 11 15 9 9 12 8 15 17 22 21 22 14 15 7 17 4 22 9Z`)}<em hidden></em><kbd>X</kbd><small>氷花</small></button><button id="wave" title="星響き [Q]" aria-label="星響き">${k_(`M24 0 Q27 21 46 24 Q27 27 24 48 Q21 27 2 24 Q21 21 24 0 M39 2 L40 9 46 11 40 13 39 19 37 13 31 11 37 9Z`)}<em hidden></em><kbd>Q</kbd><small>星響き</small></button>
  <button id="slash" title="風切り [左クリック / J]" aria-label="風切り">${k_(`M4 35 Q15 11 44 5 Q26 11 14 29 L30 19 Q24 35 4 35 M18 39 Q36 28 41 14 Q40 32 18 39`)}<kbd>J</kbd><small>風切り</small></button></div></div>`),document.body.insertAdjacentHTML(`beforeend`,`<button id="tale" hidden><b>書記うさぎ・ルミ</b><span></span><i></i></button><button id="leaveTale" aria-label="会話を閉じる" hidden>×</button>`);let p=matchMedia(`(pointer: coarse)`).matches,m=D_(`duel`),h=D_(`tale`),g=D_(`wave`).querySelector(`em`),_=a_(e),v=D_(`frost`).querySelector(`em`);for(let e of[`wave`,`slash`,`frost`])D_(e).onclick=()=>f(e);let y=w_(e),b=f_(e,`lumi`,Sd[0]+2.55,Sd[1]-.94),x=Hg(e,t,a),S=b.p.clone();function C(e,t=``){let n=document.createElement(`div`);return n.className=`nameplate `+t,n.textContent=e,t!==`friend`&&n.insertAdjacentHTML(`beforeend`,`<span><i></i></span>`),n.hidden=!0,m.append(n),n}let w=C(`ルミ`,`friend`),T=[[1,88,28],[1,92,26],[2,87,-18],[2,93,-20],[3,90,-126]].map(([t,n,r],i)=>{let a=t===3,o=i===3,s=f_(e,a?`regent`:o?`drake`:`shade`,n,r),c=[98,98,134,134,680][i],l=C(a?`静寂の王　オルニス`:t===1?`宵の夜梟`:o?`紅翼の仔竜`:`石橋の番梟`,a?`boss`:``);return s.actor.visible=!1,{...s,boss:a,dragon:o,label:l,stage:t,health:c,home:s.p.clone(),hp:c,wait:.82+i%2*.63,wind:0,attack:p_(e,a?3.27:o?2.46:1.98),index:i}}),E=new Qr(new Eo(6,7),new li({transparent:!0,depthWrite:!1,side:2,uniforms:{t:{value:0}},vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;uniform float t;
      void main(){vec2 p=(v-.5)*vec2(1.,1.166);float a=atan(p.y,p.x)+t*.18,d=length(p);
        float ring=1.-smoothstep(.002,.011,abs(d-.33));
        ring+=step(.82,cos(a*18.))*(1.-smoothstep(.015,.04,abs(d-.29)));
        ring+=1.-smoothstep(.001,.012,abs(dot(abs(p),vec2(1.5,1.))-.26));
        float glint=pow(abs(sin(v.x*33.+sin(v.y*6.-t))),12.);
        gl_FragColor=vec4(vec3(.28,.08,.52)+vec3(.69,.5,.6)*ring,.75+.12*glint+.2*ring);}`}));E.position.set(90,7.5,-112.56),e.add(E);let D=100,ee=0,O=0,k=0,te=0,A=0,j=10,ne=-1,M=0,N=!1,re=``,ie=0,ae=0,oe=!1,se=()=>n.x>51,ce=()=>n.x<-97&&n.z>68,le=()=>b.actor.visible&&b.p.distanceTo(n)<4.1;function ue(){E.visible=a.chapter<3,b.p.copy(S),a.chapter>=4&&b.p.set(91.4,4,-129),b.actor.visible=!he&&(a.chapter===0||a.chapter>=4);for(let e of T)e.actor.visible=Dd(a)&&e.stage===(he?3:a.chapter)&&e.hp>0,e.actor.visible||(e.label.hidden=!0,e.attack.mesh.visible=!1,e.wind=0);de()}function de(){if(Od(a)){let e=Fd(n,a.passage),[t,r]=wd[e];a.destination=[t,r,Ed[a.passage]+`へ`,e===Td[a.passage]?`星門をくぐる`:`金の道標をたどる`];return}if(a.chapter===1&&n.z>40&&n.x>50&&n.x<84){a.destination=[90,53,`春風の原へ`,`東の丘を越える`];return}let e=T.filter(e=>e.actor.visible),t=e.sort((e,t)=>O_(n,e.p)-O_(n,t.p))[0]?.p,r=[[S.x,S.z,`潮冠城への旅`,le()?`ルミに話しかける`:`暁の岬のルミへ`],[t?.x,t?.z,`草原に落ちた影`,`夜梟を鎮める　`+(2-e.length)+` / 2`],[t?.x,t?.z,`閉ざされた石橋`,`番梟と仔竜を鎮める　`+(2-e.length)+` / 2`],n.z>-86?[90,-89,`海を渡る鐘の音`,`石橋を渡り、潮冠城へ`]:n.z>-101?[n.x<90?84:96,-102,`潮冠城・泉の広場`,`噴水の脇を通り、城内へ`]:[90,-126,`静寂の謁見室`,`オルニスを鎮める`],[b.p.x,b.p.z,`最後のひとこと`,`ルミに声をかける`],[0,28,`声をさらう王　完`,p?`地図から風待ちの原へ`:`西の草原へ　R で転移`]];a.destination=a.chapter===0||se()?r[he?3:a.chapter]:null}function fe(){a.chapter++,a.pin=null,D=100,o(),ue(),Wm([62,69,74,78,81],.125,.109),s.toast([``,`北の峠へ　・　`+(p?`風のボタンで道案内`:`E で次の道標を向く`),`橋の手前に、もう二つの影が見える`,`封印が解けた　・　石橋を渡ろう`,`声が戻った　・　ルミのもとへ`,`第一話　声をさらう王　完`][a.chapter],3800),a.chapter===5&&(y.nova(b.p),i.burst(b.p.clone().add(H(0,2,0)),16764500,117))}function pe(){ne=-1,D_(`leaveTale`).hidden=!0,h.hidden=!0,D_(`hud`).hidden=!1,c()}function me(){if(!le())return!1;let e=a.chapter===0?T_:a.chapter===4?E_:[`ほら、あの夜の記録。開くと王さまとまた戦えるよ。`];return ne<0&&(c(),s.hideHint(),D_(`hud`).hidden=!0,D_(`leaveTale`).hidden=!1,h.hidden=!1,u(Math.atan2(b.p.x-n.x,b.p.z-n.z))),++ne===e.length?(pe(),a.chapter===5?(he=!0,P(),l(5),s.toast(`追憶　・　静寂の王`)):(fe(),Od(a)&&d(a.destination)),!0):(h.querySelector(`span`).textContent=e[ne],h.querySelector(`i`).textContent=ne+1+` / `+e.length+`　　`+(p?a.chapter===5?`タップで再戦　／　× で戻る`:`タップで次へ　◇`:a.chapter===5?`再戦する　E　／　戻る　Esc`:`次へ　E　◇`),Wm([79,86+ne],.072,.055),!0)}D_(`leaveTale`).onclick=pe,h.onclick=me;let he=!1;function ge(){D=100,ie=O=ee=k=te=ae=A=0,j=10,oe=N=!1}function P(){ge();for(let e of T)e.p.copy(e.home),e.hp=e.health,e.flash.value=e.frostMark.value=0,e.wind=0,e.wait=.79+e.index%2*.58,e.attack.mesh.visible=!1;ue()}let _e=H();function ve(e,n,r){_e.copy(n),_e.y+=r,_e.project(t),e.hidden=_e.z>1||_e.z<0||Math.abs(_e.x)>1.1||Math.abs(_e.y)>1.1,e.style.left=50+_e.x*50+`%`,e.style.top=50-_e.y*50+`%`}function ye(e,t,n){let r=document.createElement(`div`);r.className=`hit`+(n?` art`:``),r.textContent=t,ve(r,e,1.68),r.style.marginLeft=(Math.random()-.5)*68+`px`,m.append(r),setTimeout(()=>r.remove(),900)}function be(){return Math.abs(n.x-90)<10.58&&n.z<-113.31&&n.z>-134.72&&n.y>=3.45&&n.y<13.1}function xe(e){let t=e===`frost`,a=e===`wave`;if(!se()&&!ce()||ne>=0||ie>0||n.y<0||a&&ee>0||t&&O>0)return;if(te>0){ae=.21,oe=e;return}let o=T.filter(e=>e.actor.visible&&(!e.boss||be())&&Math.abs(e.p.y-n.y)<3.3);o.sort((e,t)=>O_(n,e.p)-O_(n,t.p));let c=r.root.rotation.y;if(o.length&&O_(n,o[0].p)<(t?13:7.5)){let e=o[0].p;c=Math.atan2(e.x-n.x,e.z-n.z),u(c)}j>.92&&(A=0);let l=t?4:a?3:A;ae=j=0,te=[.32,.35,.5,.58,.55][l],r.cast(M,l);let d=n;t?(O=6.2,o[0]&&O_(n,o[0].p)<13?d=o[0].p:(d=n.clone().add(H(B(c)*4,0,V(c)*4)),d.y=lm(d.x,d.z)),_.cast(d),Wm([86,93,98,105],.09,.094),i.pulse(d.clone().add(H(0,.4,0)),9558783,4.2)):a?(ee=4.6,y.nova(n),i.pulse(n.clone().add(H(0,.55,0)),8582399,6.3),Wm([62,69,76,81],.086,.11),k=Math.max(k,.35)):(y.cut(n,c,l),A=(A+1)%3),Gm(.12,780+l*250,.275);for(let e of o){let r=e.p,o=O_(r,n),s=(r.x-n.x)*B(c)+(r.z-n.z)*V(c);if(t?O_(r,d)>4.2:o>(a?7:4.04)+(e.boss?.62:0)||!a&&s<o*.1&&o>1.67)continue;let u=!t&&e.frostMark.value>0;u&&(y.shatter(r),Wm([93,100,105],.047,.075)),e.frostMark.value=t?3:0;let f=[24,30,48,78,58][l]+(u?32:0);e.hp=Math.max(0,e.hp-f),t&&!e.boss&&(e.wind=0,e.attack.mesh.visible=!1,e.wait=2.24),e.flash.value=.96,i.burst(r.clone().add(H(0,1.36,0)),a?6815743:16772009,e.hp?12:57),ye(r,u?`砕氷 `+f:f,l>=2||u),Wm([69+l*3,76+l*3],.046,.071),e.hp||(e.actor.visible=!1,e.label.hidden=!0,e.attack.mesh.visible=!1,i.pulse(r.clone().add(H(0,1,0)),16766819,2.2))}o.length&&!T.some(e=>e.actor.visible)&&(he?(he=!1,ge(),ue(),s.toast(`追憶を越えた`)):fe())}function Se(e,t){let r=e.p,a=O_(n,r),o=e.attack,l=a<(e.boss?24:14)&&O_(n,e.home)<19&&n.y>0&&(!e.boss||be());e.frostMark.value=Math.max(0,e.frostMark.value-t);let u=e.boss&&e.hp<e.health*.48;if(l&&(N=!0),l&&a<(e.boss?3.47:2.04)){let i=(e.boss?3.47:2.04)-a,o=Math.min(t*6.4,i),s=(r.x-n.x)/Math.max(.1,a),c=(r.z-n.z)/Math.max(.1,a);r.x+=o*s,r.z+=o*(a<.1?-1:c)}if(!l||!e.wind){let i=l?n:e.home,s=O_(r,i),c=l?e.boss?3.45:2.18:0,d=Math.min(Math.max(0,s-c),t*(u?4.1:3.13));d>0&&(!l||a>(e.boss?3.45:2.18))&&(r.x+=(i.x-r.x)*d/s,r.z+=(i.z-r.z)*d/s),l?a<(e.boss?13:e.dragon?10:5.3)&&(e.wait-=t)<=0&&(e.duration=u?.83:e.dragon?1.04:1.23,e.wind=1,o.show(n.x,n.z),Wm(e.boss?[44,51,56]:[53,60],.105,.097)):(o.mesh.visible=!1,e.wind=0,e.wait=Math.max(e.wait,.68))}else if(e.wind=Math.max(0,e.wind-t/e.duration),o.progress.value=1-e.wind,e.wind===0){e.wait=u?.64:e.boss?1.14:1.67,o.mesh.visible=!1;let t=o.mesh.position;y.strike(t,o.r),e.dragon&&(i.burst(t,16738851,40),i.pulse(t.clone().add(H(0,.19,0)),16733736,o.r)),Gm(.23,286,.47),k<=0&&O_(n,t)<o.r&&n.y-lm(n.x,n.z)<1.07&&(D=Math.max(0,D-(e.boss?u?37:29:e.dragon?21:16)),k=.91,D_(`impact`).animate([{opacity:1},{opacity:0}],480),Wm([40,35],.153,.12),D||(ie=1.4,c(),D_(`vitals`).hidden=!1,s.toast(`風が途切れた……　直前の地点へ`,2600)))}e.boss&&(r.x=wt.clamp(r.x,83,97),r.z=wt.clamp(r.z,-132,-115.7)),r.y=lm(r.x,r.z),e.update(M,t,n,e.wind?1-e.wind:0),e.label.hidden=e.boss?!l:a>23,!e.label.hidden&&!e.boss&&ve(e.label,r,e.size+e.puppet.position.y+.26),e.label.querySelector(`i`).style.transform=`scaleX(`+e.hp/e.health+`)`}function Ce(e,t,r){if(M=e,y.tick(t),_.tick(t),E.material.uniforms.t.value=e,N=!1,m.hidden=!se()&&!ce(),Od(a)){let[e,t]=wd[Td[a.passage]];if(Math.hypot(n.x-e,n.z-t)<4.6&&Math.abs(n.y-lm(e,t))<3.5){let n=Ed[a.passage++];a.pin=null,ue(),o(),s.area(n),s.toast(Dd(a)?`城への風が戻った　・　東の丘の夜梟を鎮めよう`:`北の星門が灯った　・　次は南の渡り道へ`,3600),Wm([72,79,84,88,91],.1,.1),i.burst(H(e,lm(e,t)+1.4,t),16770186,49)}}if(x.update(e,n),ie>0){ie-=t,ie<=0&&(P(),l(a.chapter>=3?5:4));return}b.actor.visible&&b.update(e,t,n),b.actor.visible&&O_(n,b.p)<19?ve(w,b.p,1.63):w.hidden=!0,O=Math.max(0,O-t),ee=Math.max(0,ee-t),k-=t,te-=t,j+=t,ae>0&&(ae-=t,r&&te<=0&&xe(oe));for(let e of T)e.actor.visible&&Se(e,t);de(),a.chapter===3&&n.z<=-86&&n.y>=3.45&&!a.court&&Math.abs(n.x-90)<22&&(a.court=!0,o());let c=be()?`静寂の謁見室`:n.z<=-86&&n.z>=-138&&Math.abs(n.x-90)<=22?`潮冠城`:n.z<=-38&&Math.abs(n.x-90)<=3.7?`白潮の石橋`:`春風の原`;se()&&!Od(a)&&n.y>=3.45&&re!==c&&((re||c!==`春風の原`)&&c!==`静寂の謁見室`&&s.area(c),re=c),D_(`arts`).hidden=!r,D_(`vitals`).hidden=!N&&D===100;let u=D_(`vitals`).querySelector(`b`);u.textContent!==D+` / 100`&&(u.textContent=D+` / 100`),D_(`vitals`).querySelector(`i`).style.transform=`scaleX(`+D/100+`)`,v.hidden=O===0,O&&v.textContent!==O.toFixed(1)&&(v.textContent=O.toFixed(1)),g.hidden=ee===0,ee&&g.textContent!==ee.toFixed(1)&&(g.textContent=ee.toFixed(1))}return ue(),{landmark:()=>x.label(n),cast:xe,talk:me,close:pe,tick:Ce,objective:de,converse(e,r){M=e,y.tick(r),_.tick(r),b.update(e,r,n);let i=n.clone().lerp(b.p,.55).add(H(0,.87,0)),a=H(n.z-b.p.z,0,b.p.x-n.x),o=a.length();o<.1&&a.set(1,0,.4);let s=Math.tan(t.fov*R/360)*t.aspect;a.setLength(Math.max(3.45,(.56*o+.53)/s));let c=i.clone().add(a);c.y=Math.max(lm(c.x,c.z,n.y)+.77,i.y+.88),t.position.lerp(c,1-Math.exp(-r*6.8)),t.lookAt(i)},get talking(){return ne>=0},get fallen(){return ie>0},get cue(){return le()?a.chapter===5?`ルミと話す・再戦`:`ルミと話す`:``},get battle(){return N},get boss(){return N&&(a.chapter===3||he)},get stats(){return{hp:D,skill:ee,chapter:a.chapter,combat:N,lost:ie,enemies:T.filter(e=>e.actor.visible).map(e=>[e.hp,e.p.x,e.p.z,e.wind*(e.duration||0)])}}}}function j_(){return cd(1024,(e,t)=>{e.translate(t/2,0);let n=e.createLinearGradient(0,0,0,t);n.addColorStop(0,`#fffbd9`),n.addColorStop(.042,`#70fff4`),n.addColorStop(.22,`#1ea8b7`),n.addColorStop(.41,`#207fa8`),n.addColorStop(.69,`#294789`),n.addColorStop(.87,`#3871b5`),n.addColorStop(.966,`#5ee3e5`),n.addColorStop(1,`#fffecb`),e.fillStyle=n,e.fillRect(-512,0,t,t);function r(t,n,r=0){r?(e.lineCap=`round`,e.strokeStyle=n,e.lineWidth=r,e.stroke(new Path2D(t))):(e.fillStyle=n,e.fill(new Path2D(t)))}function i(t,n,i,a,o){e.save(),e.translate(t,n),e.scale(i,a),r(`M0 -1 Q.13 -.11 1 0 Q.13 .11 0 1 Q-.13 .11 -1 0 Q-.13 -.11 0 -1`,o),e.restore()}for(let t of[-1,1]){e.save(),e.scale(t,1),r(`M0 0 H512 V160 Q309 75 147 210 Q60 294 0 172Z`,`#b7f1ed78`),r(`M0 52 Q64 233 145 161 T510 53`,`#f9db86`,12),r(`M0 102 C103 551 214 -24 512 183`,`#d9ffea`,6),r(`M0 960 Q56 866 87 705 C179 317 274 766 411 212 Q419 421 369 541 C290 726 177 536 143 705 Q73 947 0 960`,`#37bfc1`),r(`M0 985 Q136 873 154 689 C238 455 371 843 469 222 C421 831 294 737 187 701 Q127 908 0 985`,`#ffe5a1`),r(`M131 895 C196 595 307 971 427 560 Q354 873 214 788 Q179 781 131 895`,`#b1f9ef`),r(`M0 563 Q73 499 62 323 Q30 367 0 348Z`,`#166b83`),r(`M16 819 Q117 547 72 284`,`#f7cc79`,6),r(`M16 831 Q131 549 100 328 C179 186 228 138 353 203`,`#faf5cf`,4),i(211,374,49,129,`#aff9f9`),i(211,374,18,44,`#327eae`),i(138,444,17,61,`#fff8c1`),i(277,329,23,81,`#ffe8a6`),i(349,224,11,37,`#ddffef`),i(92,749,10,35,`#fcf8b4`);for(let t=0;t<86;t++){let n=76+t*57.33%396,r=142+t*173.8%724;e.fillStyle=t%4?`#b8fffdbc`:`#ffea9b`,e.beginPath(),e.ellipse(n,r,1.24+t%4*.87,2.28+t%5*1.4,-.26,0,z),e.fill()}e.restore()}i(0,244,56,143,`#ffdfa5`),i(0,244,31,96,`#f6fff5`),i(0,711,42,149,`#ffdfa5`),i(0,711,24,117,`#91fff9`)})}function M_(e){let t=[],n=[],r=[];for(let e=0;e<2;e++)for(let i=0;i<=76;i++){let a=2*i/76-1,o=Math.abs(a),s=1.79*a,c=1.16-1.58*o**1.25-.131*Math.exp(-o*o*80),l=-1.12+.67*o-.198*B(R*o*1.4)-.176*o**4;for(let u=0;u<=25;u++){let d=u/25,f=c+(l-c)*d,p=Math.sin(R*d)**.61*(.188*Math.exp(-27*o*o)+.068*(1-o)**.57),m=-.201+.107*o**1.91+.042*B(d*R+o*6)+(e?-.81:.67)*p;t.push(s,m,f),n.push((a+1)*.5,1-d);let h=t.length/3-1;if(i&&u){let t=h-25-2,n=h-1,i=h,a=h-25-1;e?r.push(t,i,n,t,a,i):r.push(t,n,i,t,i,a)}}}let i=new Br;i.setAttribute(`position`,new Mr(t,3)),i.setAttribute(`uv`,new Mr(n,2)),i.setIndex(r),i.computeVertexNormals();let a=nd(e,i,new jo({map:j_(),roughness:.57,metalness:.06,side:2}));return a.castShadow=!1,a}function N_(e,t,n,r){e.onBeforeCompile=e=>{e.uniforms.waveTime=Jd,e.uniforms.effort=t,e.uniforms.beat=n,e.uniforms.dusk=Bd,e.vertexShader=`uniform float waveTime,effort,beat;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      float wing=pow(smoothstep(.16,1.91,abs(position.x)),1.47);
      float phase=beat+position.z*1.54-abs(position.x)*1.58;
      float aft=smoothstep(.56,2.44,-position.z);
      transformed.y+=wing*(.206+.32*sin(phase)+.071*sin(phase*1.72));
      transformed.x+=.246*aft*sin(beat+position.z*2.37);
      transformed.y+=aft*(.125+sin(waveTime*3.44+position.z*2.93)*.098);
      transformed.z+=wing*.063*cos(phase);
    `),r&&(e.fragmentShader=`uniform float dusk;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
        float moonlight=smoothstep(.19,.76,diffuseColor.g);
        outgoingLight+=diffuseColor.rgb*(.179+moonlight*(.321+.66*dusk));
        #include <opaque_fragment>`))},e.customProgramCacheKey=()=>r?`tidewing`:`tidecrest`}function P_(e){let t=W(e),n=W(t),r=M_(n),i=W(n),a=`#ffcd69`,o=`#fff6ce`,s=`#33e2df`,c=`#185888`;for(let e of[-1,1]){let n=[[.197*e,-.151,.694],[.285*e,-.14,1.046],[.351*e,-.081,1.211],[.449*e,.048,1.31],[.514*e,.129,1.286]];X(i,c,n,.078,8),X(i,a,n.map(([e,t,n])=>[e,t+.064,n+.022]),.017),K(i,o,e*.491,.103,1.296,.091,.083,.097,12),K(i,s,e*.504,.124,1.339,.069,.08,.082,12),K(i,`#247ea0`,e*.351,-.133,.711,.116,.119,.136,16),K(i,a,e*.389,-.108,.784,.084,.086,.069,16),K(i,`#162654`,e*.405,-.104,.805,.066,.068,.059,16),K(i,`#fffcf0`,e*.435,-.081,.851,.018,.022,.024,10);let r=[[e*.069,-.14,-.81],[e*.129,-.161,-1.07],[e*.232,-.134,-1.391],[e*.143,-.096,-1.91],[e*.385,-.063,-2.293]];X(i,s,r,.029),X(i,o,r.map(([e,t,n])=>[e,t+.02,n]),.012);let l=q(i,a,e*.385,-.058,-2.305,.079,.034,.153);l.rotation.y=-e*.62,q(i,s,e*.394,-.034,-2.346,.052,.032,.101).rotation.y=-e*.62;for(let t=0;t<5;t++){let n=q(i,t===1?o:a,e*(.27+t*.029),-.028-t*.009,.463-t*.147,.022,.015,.052);n.rotation.y=-e*.21}ud(t,3996383,e*.478,.119,1.31,.633)}K(i,c,0,-.183,.68,.317,.138,.441,20),K(i,o,0,-.27,.764,.304,.106,.332,20),q(i,a,0,-.018,.79,.127,.066,.23),q(i,s,0,.024,.78,.085,.046,.165);let l=Y(i,a,0,-.003,0,.331,.018,48);l.rotation.x=R/2;let u=sd(i);u.castShadow=!1;let d={value:0},f={value:0};N_(u.material,f,d,!1),N_(r.material,f,d,!0);let p=0,m=0,h=0;t.visible=!1;function g(e,r,i,a,o,s){let c=Math.min(1,o/11),l=+!!r;if(p+=Math.sign(l-p)*Math.min(e*(r?4.3:2.41),Math.abs(l-p)),t.position.distanceTo(i)>5&&!r&&(p=0),t.visible=s&&p>.01,!t.visible)return;if(d.value+=e*(3.24+1.68*c),f.value=c,r){p<=4.31*e&&(h=a),t.position.copy(i),t.rotation.y=a;let n=Math.atan2(B(a-h),V(a-h)),r=wt.clamp(-n/Math.max(.007,e)*.062,-.264,.264);m+=(r-m)*(1-Math.exp(-9*e)),h=a}let u=1-(1-p)**2;n.rotation.z=m+.034*B(d.value*.71),n.rotation.x=-.013*c+.021*B(d.value),n.position.y=-.31*(1-u),t.scale.set(u,u,u)}return{update:g}}var F_=[`ド`,`レ`,`ミ`,`ファ`,`ソ`,`ラ`,`シ`,`ド`],I_=[`#ffb9a5`,`#ffd495`,`#ffe8a8`,`#cbffbd`,`#87ffe6`,`#a3e2ff`,`#ccbdff`,`#ffc1e3`],L_=[60,62,64,65,67,69,71,72],R_=32;function z_(e){return Array.isArray(e)?e.slice(0,R_).filter(e=>Array.isArray(e)&&e.length===2&&Number.isInteger(e[0])&&e[0]>=0&&e[0]<8&&Number.isFinite(e[1])&&e[1]>=0&&e[1]<=3):[]}function B_(){let e=[];for(let{notes:t}of qp)t.forEach((t,n)=>e.push([[0,1,2,4][t],n?.317:.741]));return[...e,[4,.58],[5,.313],[4,.317],[2,.624],[1,.318],[0,.454],[4,.159],[7,.361]]}function V_(e,t,n,r,i,a,o,s){let c=document.createElement(`div`);c.id=`lyre`,c.hidden=!0,document.body.append(c);let l=document.getElementById(`hud`);c.innerHTML=`<button id="lyreExit">演奏を終える　×</button>
 <div class="scoreboard">
 <strong>天風の竪琴</strong>
 <p></p>
 <div id="strings">${F_.map((e,t)=>`<button style="--glint:`+I_[t]+`" aria-label="`+(t===7?`高いド`:e)+`"><span>`+e+`</span><kbd>`+(t+1)+`</kbd></button>`).join(``)}</div>
 <div id="take"><button id="listen"></button><button id="record"></button><button id="together"></button></div></div>`;let u=c.querySelector(`p`),d=[...c.querySelectorAll(`#strings button`)],f=e=>c.querySelector(`#`+e),p=f(`listen`),m=f(`record`),h=f(`together`),g=Array(8).fill(0),_=!1,v=!1,y=!1,b=0,x=0,S=[],C=[],w=0,T=0;function E(e=``){p.disabled=!!v||!r.tune.length&&!S.length,p.textContent=S.length?`■　停止`:`▷　私の曲`+(r.tune.length?` (`+r.tune.length+`)`:``),m.disabled=S.length>0,m.textContent=v?`■　保存`:`●　`+(r.tune.length?`録り直す`:`録音`),m.classList.toggle(`working`,v),h.disabled=r.songs.length!==3||v||S.length>0,h.textContent=r.songs.length===3?`♫　風の合奏`:`島の歌 `+r.songs.length+` / 3`,u.textContent=e||(v?`録音中　`+C.length+` / 32 音`:r.songs.length===3?`好きな音を重ねよう。島の歌で合奏もできます。`:`自由に弾いてみよう。三つの島の歌を覚えると合奏できます。`)}function D(){_=!0,c.hidden=!1,l.hidden=!0,t.root.visible=!1,t.floatShadow(!1),a(),x=0,v=!1,S=[],C=[],E()}function ee(){v=!1,C.length?(r.tune=C.slice(),i(),E(`「私の曲」に `+r.tune.length+` 音を残しました`)):E(`音がないので、曲は変更していません`),C=[]}function O(){_&&(v&&ee(),c.hidden=!0,l.hidden=!1,t.root.visible=!0,S=[],_=!1,a())}function k(e,t=!0){if(!_)return;zm();let r=performance.now()/1e3;if(t&&v){let t=C.length?Math.min(3,r-b):0;C.push([e,+t.toFixed(3)]),b=r,C.length===R_?ee():E()}$m(L_[e]),n.device.strike(e),o.burst(H(tm.x+(e-3.5)*.31,tm.y+2.01+e*.074,tm.z+.04),I_[e],7),g[e]=.31,d[e].classList.add(`playing`)}function te(e){v||(S.length?(S=[],E()):e&&r.songs.length!==3||(e||r.tune.length)&&(w=T=0,S=e?B_():r.tune.slice(),y=e,e&&s(!1),E(e?`風の合奏　・　ハク、ミオ、ルウと一緒に`:`私の曲　・　再生中`)))}function A(){S.length||(v?ee():(C=[],v=!0,E()))}d.forEach((e,t)=>{e.onpointerdown=e=>{e.preventDefault(),k(t)},e.onclick=e=>{e.detail||k(t)}}),p.onclick=()=>te(!1),m.onclick=A,h.onclick=()=>te(!0),f(`lyreExit`).onclick=O;function j(e){e===`Escape`||e===`KeyE`?O():e===`KeyR`?A():e===`Space`?te(!1):/^Digit[1-8]$/.test(e)&&k(Number(e.slice(-1))-1)}function ne(t){x+=t;let n=e.aspect,r=y&&S.length?.55*B(x*.83):.11*B(x*.43);e.position.set(tm.x+r,tm.y+2.52,tm.z+Math.max(7.91,4.37/n)),e.lookAt(tm.x,tm.y+(innerHeight<460?1.89:2.24),tm.z),e.fov=n<.9?67:57,e.updateProjectionMatrix();for(let e=0;e<8;e++)g[e]>0&&(g[e]-=t,g[e]<=0&&d[e].classList.remove(`playing`));if(S.length){for(T+=t;w<S.length&&T>=S[w][1];){let[e,t]=S[w];T-=t,k(e,!1),y&&[0,4,9,15,18,20].includes(w)&&($m([48,48,50,53,55,48][[0,4,9,15,18,20].indexOf(w)],!0),o.pulse(H(tm.x,tm.y+.36,tm.z),16381362,6)),w++}w===S.length&&T>.72&&(S=[],y?(s(!0),o.burst(H(tm.x,tm.y+4.91,tm.z),16772522,97),E(`島に夕映えが戻った　・　時刻の切り替えに夕景を追加`)):E(`もう一度、弾いてみよう。`))}}return{open:D,close:O,tick:ne,key:j,get active(){return _},get playing(){return!!S.length}}}var H_=`#24aeae`,U_=`#2e406a`,W_=`#fff5d4`,G_=`#bb4247`,K_=`#d19c51`,q_=`#ffcd64`,J_=`#915740`,Y_=`#774138`;function X_(e){let t=4.61;function n(e,n,r=0){let i=z*e,a=R*n,o=(1.02+.08*V(a))*Math.max(.001,B(a))**.77*(1+.024*V(20*i))+r;return[1.815*B(i)*o,t+V(i)*1.65*o,-3.83*V(a)]}let r=[H_,W_,H_,W_,U_,W_,`#d54a48`,W_,H_,W_];for(let t=0;t<20;t++){let i=t/20;for(let a=0;a<28;a++){let o=a/28,s=(a+1)/28;for(let c=0;c<4;c++){let l=i+c/80,u=l+1/80;od(e,a<2||a>=26?K_:a<4||a>=24?U_:a===5||a===22?q_:r[t%10],[n(l,o),n(l,s),n(u,s),n(u,o)])}}X(e,q_,Array.from({length:23},(e,t)=>n(i,t/22,.011)),.017,4)}for(let t of[.21,.24,.5,.76,.79])X(e,t===.5?q_:`#8b5c42`,Array.from({length:33},(e,r)=>n(r/32,t,.017)),t===.5?.041:.022,6);for(let n of[-1,1]){let r=W(e,n*1.899,t,0);r.rotation.y=n*R/2,Y(r,U_,0,0,-.072,.701,.092,36),Y(r,q_,0,0,-.023,.671,.04,36),Y(r,q_,0,0,-.027,.51,.017,32);for(let e=0;e<8;e++){let t=W(r);t.rotation.z=z*e/8,od(t,e%2?q_:U_,[[0,0,0],[.12,.352,-.01],[0,e%2?.636:1.044,-.04],[-.12,.352,-.01]])}K(r,q_,0,0,.02,.269,.269,.12),q(r,H_,0,0,.154,.114,.22,.094);let i=W(e,0,t,3.79*n);i.rotation.x=R/2*n,J(i,U_,0,0,0,.191,.58,.341,12),J(i,q_,0,.207,0,.045,.241,.201,12),q(i,H_,0,.31,0,.066,.19,.067);let a=[[n*.47,t,1.59],[n*1.43,4.596,2.016],[n*2.37,4.470000000000001,3.67],[n*.22,t,3.41]];od(e,G_,a);for(let t=0;t<4;t++)id(e,q_,a[t],a[(t+1)%4],.035)}let i=[[0,5.75,2.2],[0,6.67,2.91],[0,6.75,3.8],[0,4.758,3.12]];od(e,U_,i);for(let t=0;t<4;t++)id(e,q_,i[t],i[(t+1)%4],.038)}function Z_(e){function t(e,t,n){let r=Math.max(1e-4,B(e*R))**.64,i=e*5.77-2.884;return[n*1.056*r*(.38+.62*t),-.992*(1-t)*r+.135*(1-r)-.136,i]}for(let n of[-1,1]){for(let r=0;r<18;r++){let i=r/18,a=(r+1)/18;for(let r=0;r<6;r++){let o=r/6,s=(r+1)/6;od(e,[U_,H_,K_,Y_,J_,Y_][r],[t(i,o,n),t(a,o,n),t(a,s,n),t(i,s,n)])}n===1&&od(e,Y_,[t(i,0,n),t(a,0,n),t(a,0,-n),t(i,0,-n)])}let r=(e,r)=>Array.from({length:17},(i,a)=>{let o=t(a/16,e,n);return o[1]+=r,o});X(e,q_,r(.518,0),.04),X(e,q_,r(1,.077),.063);let i=r(1,.664);X(e,Y_,i,.061);for(let r=0;r<=16;r+=2){let a=t(r/16,1,n),o=i[r];id(e,J_,a,o,.046),K(e,q_,...o,.064,.078,.064,8),r>0&&r<16&&q(e,q_,n*Math.abs(a[0])*.91,a[1]-.293,a[2],.054,.129,.071)}for(let t of[-1,1]){id(e,Y_,[n*.805,.11,t*1.71],[n*1.19,3.543,t*1.849],.057,.027);for(let r of[-1,1])id(e,K_,[n*1.014,.51,t*1.288],[n*1.575,4.71,t*(1.617+r*.547)],.022);let r=W(e,n*.97,.896,t*1.63);J(r,`#fff1ad`,0,0,0,.134,.102,.24,8),J(r,q_,0,.158,0,.034,.175,.099,8),J(r,U_,0,-.149,0,.14,.101,.054,8)}for(let t=0;t<4;t++){let r=-1.1+t*.6,i=[[n*.879,-.4,r],[n*(1.719-.138*t),-.26,r-.16],[n*(3.1-t*.3),-.048,r+.81],[n*1.069,-.44,r+.82]];od(e,t%2?H_:W_,i);for(let t=0;t<4;t++)id(e,q_,i[t],i[(t+1)%4],.016)}}for(let n=0;n<25;n++){let r=(n+.5)/25,i=t(r,1,1)[0];G(e,n%2?`#ae734b`:J_,0,-.083,(r-.5)*5.72,2*i,.161,.225)}let n=W(e,0,.21,-2.741);Y(n,q_,0,.422,0,.411,.049,36),q(n,H_,0,.41,-.074,.183,.47,.129),q(n,q_,0,.41,-.15,.086,.254,.067),G(e,Y_,0,.219,-1.69,.95,.421,.344),Y(e,K_,0,.551,-1.519,.266,.034,24);for(let t=0;t<3;t++){let n=R*t/3;id(e,K_,[-.378*B(n),.551-.378*V(n),-1.52],[.378*B(n),.551+.378*V(n),-1.52],.026)}}function Q_(e){let t=W(e),n=W(t);X_(n),Z_(n);for(let e of[-1,1]){let t=W(n,e*.926,-.073,1.996);t.rotation.x=R/2,J(t,K_,0,0,0,.265,.326,.539,12),J(t,U_,0,.223,0,.279,.293,.169,12),Y(n,q_,e*.926,-.073,2.431,.632,.044,31)}bf(n);let r=[];for(let e of[-1,1]){let n=W(t,.926*e,-.073,2.453);K(n,H_,0,0,.03,.139);for(let e=0;e<3;e++){let t=W(n);t.rotation.z=e*z/3,K(t,W_,0,.331,0,.081,.274,.052,12).rotation.y=.54,K(t,G_,0,.52,.002,.065,.053,.051,9)}sd(n),r.push(n)}let i=ud(t,6553594,0,.64,-2.96,1.94);return{root:t,animate(e,t){for(let n of r)n.rotation.z=e*(t?13:2.6);i.material.opacity=t?.77:.38}}}var $_=e=>{let{x:t,y:n,z:r,dir:i}=em[e];return H(t,n+.119,r+i*5.36)},ev=[$_(0),$_(1)],tv=new io([ev[0],H(-24.61,11.24,-28.36),H(-30.93,15.76,-28.91),H(-38.2,20.6,-26.64),H(-44.1,25.61,-27.61),H(-44.88,28.46,-32.44),H(-40.32,28.91,-35.6),H(-34.7,26.64,-33.59),ev[1]]);tv.arcLengthDivisions=360;var nv=14.2,rv=H(0,1,0),iv=wt.smoothstep;function av(e,t,n){let r=Q_(e),i=r.root,a=t.root.position,o=document.getElementById(`hud`),s=document.createElement(`div`);document.body.append(s),s.id=`voyage`,s.hidden=!0,s.innerHTML=`<button>到着までスキップ　⟫</button><div><small>雲 雀 号</small><strong></strong><span><i></i></span></div>`;let c=s.querySelector(`strong`),l=s.querySelector(`i`),u=H(),d=H(),f=H(),p=!1,m=0,h=0,g,_=0;s.querySelector(`button`).onclick=b;function v(e){if(p)return;let t=1-m,n=em[t];Math.hypot(a.x-n.x,a.z-n.z)<8&&Math.abs(a.y-n.y)<2&&(m=t),i.position.copy(ev[m]),i.position.y+=B(e*1.53)*.084,i.rotation.set(.012*B(e*1.45),m===0?0:R,.018*B(e*1.24)),r.animate(e,!1)}function y(e,t){g=t,m=e,p=!0,h=0,_=m?R:0,c.textContent=m?`桜守の丘へ`:Q.name+`へ`,o.hidden=!0,s.hidden=!1,s.classList.remove(`fade`),l.style.transform=`scaleX(0)`,Wm(m?[88,81,74,69]:[69,74,78,81,86],.147,.12),Gm(.27,740,2.58)}function b(){p&&(p=!1,m=1-m,o.hidden=!1,s.hidden=!0,t.root.rotation.z=t.root.rotation.x=0,g(m),v(h),Wm([74,78,81,88],.12,.095))}function x(e,o){h+=o;let c=Yd(h/nv),p=.5-.5*V(R*c),g=m?1-p:p,v=B(R*c),y=tv.getPointAt(g),x=tv.getTangentAt(g);m&&x.negate(),x.y=0,x.normalize();let S=Math.atan2(-x.x,-x.z),C=Math.atan2(B(S-_),V(S-_));_+=C*(1-Math.exp(-o*4.7)),i.position.copy(y),i.position.y+=B(e*1.71)*.081,i.rotation.order=`YXZ`,i.rotation.set(.043*v+.01*B(e*1.45),_,Yd(C*.36,-.11,.11)+.018*B(e*1.27)),r.animate(e,!0),a.copy(i.position),t.root.rotation.y=_+R+.138*B(e*.98),t.root.rotation.x=i.rotation.x,t.root.rotation.z=i.rotation.z,t.pose(e,o,0,!0,!1,i.position.y,0),t.floatShadow(!1);let w=(m?-1:1)*(.62+iv(c,.106,.63)*.75+.31*B(c*R)),T=8.83+v*3.17;f.set(B(_),0,V(_)),d.crossVectors(rv,f);let E=y.clone().addScaledVector(f,V(w)*T).addScaledVector(d,B(w)*T);if(E.y+=1.86+4.13*v,Math.hypot(E.x-Q.x,E.z-Q.z)<13){let e=Math.atan2(E.x-Q.x,E.z-Q.z);E.x=Q.x+B(e)*13,E.z=Q.z+V(e)*13}u.copy(y),u.y+=2.04+1.03*v,h<o*1.05?n.position.copy(E):n.position.lerp(E,1-Math.exp(-o*6.2)),n.lookAt(u),n.fov=innerWidth>innerHeight?56:72,n.updateProjectionMatrix(),l.style.transform=`scaleX(`+c+`)`,c>.97&&s.classList.add(`fade`),c>=1&&b()}return v(0),{moor:v,tick:x,start:y,finish:b,get active(){return p},get ship(){return i}}}var ov={x:-130,z:-165,span:300},sv=[[-106,100,`暁の岬`],[-101,-22,`潮風の峠`],[54,60,`南の渡り道`],[-86,38,`夕映えの高原`],[-85,-36,`風見の里`],[-55,-25,`青磁の湖`],[90,-145,`潮冠城`],[90,66,`春風の原`],[120,26,`鏡の泉`],[-1,-65,`天環の聖堂`],[-34,-61,Q.name],[-49,-14,`桜守の丘`],[39,-32,`東の石門`],[34,8,`潮騒の風車`],[-3,37,`風待ちの原`],[-47,29,`西の離宮`],[26,56,`麦風の里`]];function cv(){let e=document.createElement(`canvas`),t=n?510:810;e.width=e.height=t;let r=e.getContext(`2d`),i=r.createImageData(t,t),a=i.data,o=ov.span/t,s=(e,t,n)=>e+(t-e)*Yd(n),c=new Float32Array(t);for(let e=0;e<t;e++){let n=0;for(let r=0;r<t;r++){let i=r*o+ov.x,l=e*o+ov.z,u=Z(i,l),d=tf(i,l),f=(e*t+r)*4,p=Yd((u-n+u-c[r])*.59,-.15,.15);n=u,c[r]=u;let m=B(r*11.17+e*24.71)*1.8+V(r*3.1-e*15.9)*2,h,g,_;if(u<0){let t=Math.exp(u*.65),n=Math.sin(u*12);h=s(31,128,t),g=s(109,221,t),_=s(154,211,t);let a=B(.31*i+.22*l+B(l*.47))+V(.18*i-.29*l)+B(.29*l),o=B(u*13.6);h+=a*2+o*1.74,g+=a*3.1+o*2.1,_+=a*3.7,u>-2.6&&u<-.87&&o>.958&&(h+=14,g+=18,_+=14),u>-1.05&&n>.91&&(h+=38,g+=23,_+=22),(r%55==0||e%55==0)&&u<-1.4&&(h+=4,g+=5,_+=6)}else{let e=Yd(u/16),t=p*156-(u%2.75<.12?11:0);if(h=92+68*e+t,g=153+37*e+t,_=94+18*e+t,u<.55||d<.91&&l>-46&&l<48){let e=u<.55?1:Yd((1-d)*3.2);h=s(h,242,e),g=s(g,213,e),_=s(_,148,e)}u<.1&&(h=254,g=249,_=216)}a[f]=h+m,a[f+1]=g+m,a[f+2]=_+m,a[f+3]=255}}r.putImageData(i,0,0),r.translate(t/2,t/2),r.scale(1/o,1/o),r.translate(-20,15),r.fillStyle=`#eedcb9`,r.fillRect(86.5,-88,7,50),r.fillRect(68,-138,44,52),r.fillStyle=`#375f84`,r.fillRect(69,-136,42,23),r.fillStyle=`#59bbc7`,r.beginPath(),r.arc(90,-99.5,4.5,0,z),r.fill();for(let{x:e,z:t,k:n,pink:i}of am)for(let a=0;a<3;a++)r.fillStyle=i?`#d98e98`:`#438468`,r.beginPath(),r.arc(e+B(a*2),t+V(a*2),1.15*n,0,z),r.fill(),r.fillStyle=i?`#ffcaca`:`#68a06b`,r.beginPath(),r.arc(e+B(a*2)-.22,t+V(a*2)-.31,.92*n,0,z),r.fill();for(let[e,t,n,i]of[[4,-53,10.5,2.3],[15,2,2,2],[-32,-8,2,2],[23,46,2,2],[-82,-22,3,2.5],[-90,-26,3,2.5],[-76,-14,3,2.5],[-81,24,3,2.5],[20,8,3,2.5],[-31,1,3,2.5],[16,47,3,2.5]])r.fillStyle=`#8b604b`,r.fillRect(e-n,t-i,n*2,i*2),r.fillStyle=`#ffedc0`,r.fillRect(e-n+.36,t-i+.34,n*2-.76,i*2-.81);for(let e=-3;e<=3;e++){let t=4+e*3.47,n=-52-Math.abs(e)*1.28;r.fillStyle=`#87623c`,r.beginPath(),r.arc(t,n,e===0?3.7:2,0,z),r.fill(),r.fillStyle=`#fff2cd`,r.beginPath(),r.arc(t,n,e===0?3.35:1.7,0,z),r.fill(),r.fillStyle=`#437c8a`,r.beginPath(),r.arc(t,n,e===0?2.5:1.1,0,z),r.fill()}r.save(),r.translate(Q.x,Q.z),r.fillStyle=`#2a516d81`,r.beginPath(),r.arc(1,1,Q.r+.63,0,z),r.fill(),r.fillStyle=`#6bb392`,r.strokeStyle=`#fff0c0`,r.lineWidth=.83,r.beginPath(),r.arc(0,0,Q.r,0,z),r.fill(),r.stroke(),r.strokeStyle=`#fde8b6`,r.lineWidth=.51,r.beginPath(),r.arc(0,0,Q.r-1.4,0,z),r.stroke(),r.fillStyle=`#faf2c0`,r.fillRect(-1.1,3,2.2,7.3),r.beginPath(),r.arc(0,0,5.06,0,z),r.fill(),r.restore(),r.lineWidth=.48,r.strokeStyle=`#faefc9`,r.setLineDash([.84,1.11]),r.beginPath(),r.moveTo(em[0].x,em[0].z),r.bezierCurveTo(-27,-36,-58,-24,em[1].x,em[1].z),r.stroke(),r.setLineDash([]),r.lineWidth=.216;for(let e=0;e<370;e++){let t=140*(.61803399*e%1)-70,n=130*(.754877666*e%1)-68;if(!(Z(t,n)>-3.6||Math.hypot(t-Q.x,n-Q.z)<14)){r.strokeStyle=e%3?`#b8ecdb53`:`#e6f7f884`,r.beginPath(),r.moveTo(t-2,n);for(let e=-2;e<2;e+=2)r.quadraticCurveTo(t+e+1,n+.72,t+e+2,n);r.stroke()}}r.save(),r.translate(138,84),r.strokeStyle=`#ffedb2dd`,r.font=`bold 4px Georgia`,r.textAlign=`center`,r.fillStyle=`#fff1c4`,r.fillText(`N`,0,-11.2);for(let e of[6.9,8.27])r.beginPath(),r.arc(0,0,e,0,z),r.stroke();for(let e=0;e<8;e++){let t=e%2?.84:1.57,n=e%2?5.78:10.2;for(let e of[-1,1])r.fillStyle=e===1?`#efe3b4de`:`#275071ec`,r.beginPath(),r.moveTo(0,-.66),r.lineTo(t*e,-1.4),r.lineTo(0,-n),r.closePath(),r.fill(),r.stroke();r.rotate(z/8)}return r.restore(),e}function lv(e,t,n,r,i,a){let o=e.canvas.width,s=i?o/ov.span:6.1,c=o/2;if(e.save(),e.fillStyle=`#286284`,e.fillRect(0,0,o,o),e.translate(c,c),i?e.translate(-20*s,11*s):e.translate(-t.x*s,-(t.z+4)*s),e.drawImage(a,ov.x*s,(ov.z+4)*s,ov.span*s,ov.span*s),r.chapter===0||Od(r)){e.save(),e.beginPath();let n=r.chapter===0?0:Fd(t,r.passage)-1;for(let t=n;t<wd.length;t++){let[n,r]=wd[t];e.lineTo(n*s,(r+4)*s)}e.strokeStyle=`#70482ab0`,e.lineWidth=i?5:4,e.stroke(),e.strokeStyle=`#fff1a2`,e.lineWidth=i?3:2,e.setLineDash([7,4]),e.stroke(),e.restore()}let l=(t,n,r,a,o=23)=>{e.save(),e.translate(t*s,(n+4)*s),e.font=`bold `+Math.round(o*(i?1.22:1))+`px serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.lineWidth=4,e.strokeStyle=`#243d52`,e.strokeText(r,0,0),e.fillStyle=a,e.fillText(r,0,0),e.restore()};if(i){for(let[t,n,r]of sv)e.save(),e.translate(t*s,(n+4)*s),e.textAlign=`center`,e.textBaseline=`middle`,e.font=`600 21px "Hiragino Mincho ProN",serif`,e.lineWidth=5,e.strokeStyle=`#15375695`,e.strokeText(r,0,0),e.fillStyle=`#fffbed`,e.fillText(r,0,0),e.restore();qp.forEach(({x:e,z:t},n)=>l(e,t,`♫`,r.songs.includes(n)?`#4ffff0`:`#ffb7da`,27)),l(0,28,`⌂`,`white`,31)}if(i||r.chapter<=1){for(let[e,t]of Td.entries())l(...wd[t],`✦`,r.passage>e?`#70ffee`:`#ffdf81`,32);l(90,-124,`♛`,`#ffe585`,36)}l(Q.x,Q.z,`♪`,r.garden?`#9fffff`:`white`,i?35:26);for(let e of em)l(e.x,e.z,`⚓︎`,`#fff3b3`,i?24:22);if(rf.forEach(([e,n],a)=>{!r.got.includes(a)&&(i||Math.hypot(e-t.x,n-t.z)<14)&&l(e,n,`✦`,`#fff5a3`,i?18:16)}),nf.forEach(([e,n],a)=>{let o=r.lit.includes(a);if(!i){let r=e-t.x,i=n-t.z,a=Math.hypot(r,i);if(a>22){if(o)return;e=t.x+r/a*22,n=t.z+i/a*22}}l(e,n,o?`✧`:`◆`,o?`#66fff6`:`#ffce4b`,i?29:24)}),r.destination&&!r.pin){let[e,n]=r.destination,a=e-t.x,o=n-t.z,s=i?1:Math.min(1,20/Math.max(.1,Math.hypot(a,o)));l(t.x+a*s,t.z+o*s,`♢`,`#fff1a1`,i?38:32)}if(r.pin){let[e,n]=r.pin,a=e-t.x,o=n-t.z,s=i?1:Math.min(1,21/Math.max(.01,Math.hypot(a,o)));l(t.x+a*s,t.z+o*s,`◎`,`#84fffc`,32)}e.translate(t.x*s,(t.z+4)*s),e.rotate(-n);let u=e.createRadialGradient(0,0,4,0,0,i?50:92);u.addColorStop(0,`#fffdecaa`),u.addColorStop(1,`#fffdec00`),e.fillStyle=u,e.beginPath(),e.moveTo(0,0),e.arc(0,0,i?50:92,-2.12,-1.02),e.fill(),e.beginPath(),e.moveTo(0,-19),e.lineTo(12,13),e.lineTo(0,7),e.lineTo(-12,13),e.closePath(),e.fillStyle=`#26e9ea`,e.strokeStyle=`#fffeea`,e.lineWidth=4,e.shadowBlur=7,e.shadowColor=`#173e4a`,e.stroke(),e.fill(),e.restore()}function uv(e,t,n){let r=em[0];if(Math.hypot(e-Q.x,t-Q.z)<11||Math.hypot(e-r.x,t-r.z)<4.2)return[r.x,r.z,`桜の船着場`];let i=[...qp.map(({x:e,z:t,name:n})=>[e,t,n]),...nf,...rf.filter((e,t)=>!n.got.includes(t)).map(([e,t])=>[e,t,`星のかけら`])],a=n=>Math.hypot(n[0]-e,n[1]-t),o=i.sort((e,t)=>a(e)-a(t))[0];return a(o)<4.2?o:Math.hypot(e-Qd.x,t-Qd.z)>Qd.r?null:[e,t,`地図の目印`]}var dv=window.asteriaFiles["journal.jpg"],fv={ray:`<path d="M12 7C9 10 6 8 1 6q2 8 9 8l2 3 2-3q7 0 9-8c-5 2-8 4-11 1ZM10 16Q11 20 6 20M14 16q-1 4 4 4"/>`,harp:`<path d="M4 3Q2 18 13 21Q22 19 20 3Q13 10 4 3ZM8 6v12M12 7v13M16 6v13"/>`,bell:`<path d="M4 17q3-2 3-8a5 5 0 0110 0q0 6 3 8H4ZM10 20q2 3 4 0M12 2v2"/>`,wind:`<path d="M2 9h10a3 3 0 1 0-3-3M1 12h18a3 3 0 1 0-3-3M4 15h10a3 3 0 1 1-3 3"/>`,star:`<path fill="currentColor" stroke="none" d="M12 0Q13 10 21 12Q13 14 12 24Q11 14 3 12Q11 10 12 0M20 0L21 3L24 4L21 5L20 8L19 5L16 4L19 3Z"/>`,book:`<path d="M12 6Q7 2 2 4v15q5-2 10 2 5-4 10-2V4q-5-2-10 2v15M6 8l2 .5M16 8.5l2-.5M6 12l2 .5M16 12.5l2-.5"/>`,sound:`<path d="M3 9h4l5-5v16l-5-5H3ZM15 8q4 4 0 8M18 5q7 7 0 14"/>`,mute:`<path d="M3 9h4l5-5v16l-5-5H3ZM16 9l6 6m0-6l-6 6"/>`,compass:`<circle cx="12" cy="12" r="9"/><path fill="currentColor" d="M17 6l-3 8-7 4 3-8Z"/>`,run:`<circle cx="16" cy="4" r="2" fill="currentColor"/><path stroke-width="2.4" d="M5 12l4-5 5 1-4 6 5 2-1 6M14 8l2 4 5-2M10 14l-3 5H2"/>`,jump:`<path stroke-width="2" d="M5 12l7-9 7 9M12 4v14M4 21q8-3 16 0"/>`,glide:`<path d="M12 11Q7 5 1 5q2 5 6 6l-4 1q2 3 7 3l2 5 2-5q5 0 7-3l-4-1q4-1 6-6-6 0-11 6Z"/>`,cross:`<path d="M5 5l14 14M19 5L5 19"/>`,pin:`<path d="M12 1 22 12 12 23 2 12Z"/><path fill="currentColor" d="m12 7 4 5-4 5-4-5Z"/>`,home:`<path d="M2 12 12 3l10 9M5 10v11h14V10M10 20v-6h4v6"/>`},pv=e=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">`+fv[e]+`</svg>`,mv=e=>document.getElementById(e),hv=(e,t,n,r=``)=>`<button id="`+e+`" aria-label="`+n+`" title="`+n+(r?` [`+r+`]`:``)+`">`+pv(t)+(r?`<kbd>`+r+`</kbd>`:``)+`</button>`,gv=[[`W A S D`,`移動`],[`ドラッグ / ← → ↑ ↓`,`視点を回す`],[`ホイール / ピンチ`,`カメラの距離`],[`Shift`,`ダッシュ`],[`Space`,`ジャンプ・空中で滑空切替`],[`E`,`風の導き・鐘・乗り降り`],[`J / Q / X`,`連撃・星響き・氷花`],[`泳いで E`,`星波のエイで波に乗る`],[`M`,`島の地図・転移`],[`F`,`生き物の歌を聴く`],[`T`,`時刻を切り替える`],[`H / Esc`,`旅の手帳・閉じる`],[`R`,`通過地点／風待ちの原に戻る`]];function _v(e,t){let r=cv();document.body.insertAdjacentHTML(`beforeend`,`
 <div id="vignette"></div>
 <main id="hud">
 <button id="map" aria-label="島の地図" title="島の地図 [M]"><canvas width="320" height="320" id="mini"></canvas><b>N</b><kbd>M</kbd></button>
 <button id="quest"><span>${pv(`pin`)}</span><div><strong id="goal"></strong><small id="detail"></small></div></button>
 <nav><div id="counter">${pv(`star`)}<b id="score">0</b><i> / 18</i></div>${hv(`sound`,`sound`,`音の切替`)}${hv(`help`,`book`,`旅の手帳`,`H`)}</nav>
 <div id="place"><small>Ａ Ｓ Ｔ Ｅ Ｒ Ｉ Ａ</small><strong></strong><div>━━━━　✦　━━━━</div></div>
 <div id="toast"></div>
 <div id="stick"><div></div></div>
 <div id="energy"><div>${pv(`wind`)}<span><i></i></span></div></div>
 <div id="actions">${hv(`sprint`,`run`,`ダッシュ`,`Shift`)}${hv(`power`,`wind`,`風の導き`,`E`)}${hv(`jump`,`jump`,`ジャンプ`,`Space`)}</div>
 <button id="context"></button>
 <div id="tutorial"> <kbd>WASD</kbd> 移動　 <kbd>クリック</kbd> 視点操作　<kbd>Esc</kbd> 解除　 <kbd>Space</kbd> ジャンプ　 <kbd>E</kbd> 話す・導き </div>
 </main>
 <aside id="modal" hidden><section><header><h1></h1>${hv(`close`,`cross`,`閉じる`)}</header><div id="content"></div></section></aside>
 `);let i=mv(`mini`).getContext(`2d`),a=mv(`hud`),o=mv(`modal`);for(let t of[`map`,`quest`,`sound`,`help`,`jump`,`power`,`context`,`close`])mv(t).onclick=()=>e(t);o.onclick=t=>{t.target===o&&e(`close`)};let s,c,l=``,u,d;function f(e,t=2750){clearTimeout(s),mv(`toast`).innerHTML=pv(`star`)+e,mv(`toast`).classList.add(`show`),s=setTimeout(()=>mv(`toast`).classList.remove(`show`),t)}function p(e){clearTimeout(c),mv(`place`).querySelector(`strong`).textContent=e,mv(`place`).classList.add(`show`),c=setTimeout(()=>mv(`place`).classList.remove(`show`),3400)}let m=(e,t,n,i,a)=>lv(e,t,n,i,a,r);function h(n,r,i,s){if(o.hidden=!n,a.hidden=!!n,!n)return;o.dataset.mode=n,o.querySelector(`section`).scrollTop=0,o.querySelector(`h1`).textContent=n===`map`?`アステリア群島`:`旅の手帳`;let c=mv(`content`);if(n===`map`){c.innerHTML=`<canvas id="chart" width="920" height="920" aria-label="目的地を選ぶ"></canvas>
      <div id="guideStats"><span>鐘　${s.lit.length} / 3</span><span>星　${s.got.length} / 18</span><span>歌　${s.songs.length} / 3</span></div>
      <div id="legend">${[[`◆`,`風の鐘`,`#ffce4b`],[`✧`,`共鳴済み`,`#66fff6`],[`✦`,`星のかけら`,`#fff5a3`],[`♫`,`島の歌`,`#ffb7da`]].map(([e,t,n])=>`<span><i style="--swatch:`+n+`">`+e+`</i>`+t+`</span>`).join(``)}</div>
      <button id="mapHint"></button><div id="warps"></div>`,m(mv(`chart`).getContext(`2d`),r,i,s,!0);let t=mv(`mapHint`);t.textContent=s.pin?`◎ `+s.pin[2]+` の目印を消す`:`地図を選んで目印を置く`,t.disabled=!s.pin,t.onclick=()=>e(`pin`,null),mv(`chart`).onclick=n=>{let r=mv(`chart`).getBoundingClientRect(),i=uv((n.clientX-r.left)*ov.span/r.width+ov.x,(n.clientY-r.top)*ov.span/r.height+ov.z,s);i?e(`pin`,i):t.textContent=`島の近くを選んでください`},[`風待ちの原`,...nf.map(e=>e[2])].forEach((t,n)=>{let r=document.createElement(`button`);r.disabled=s.passage<2||n>0&&!s.lit.includes(n-1),r.innerHTML=pv(r.disabled?`pin`:n===0?`home`:`bell`)+t,r.onclick=()=>e(`warp`,n-1),mv(`warps`).append(r)});for(let[t,n]of[[4,`春風の原`],[5,`潮冠城前`],[6,s.wings?`桜の船着場`:`翼を探す・桜の船着場`],[7,`暁の岬`],[8,`潮風の峠`]]){let r=document.createElement(`button`);r.innerHTML=pv(`compass`)+n,r.disabled=(t===4||t===6)&&s.passage<2||t===8&&!s.passage||t===5&&(!s.court||s.chapter<3),r.onclick=()=>e(`warp`,t),mv(`warps`).append(r)}let n=document.createElement(`button`);n.id=`dock`,n.innerHTML=pv(`compass`)+`船着場へ案内`,n.onclick=()=>e(`pin`,[em[0].x,em[0].z,em[0].name]),mv(`warps`).append(n);let a=document.createElement(`button`);if(a.id=`garden`,a.innerHTML=pv(s.garden?`wind`:`pin`)+Q.name+(s.garden?``:`（船で開放）`),a.disabled=!s.garden||s.passage<2,a.onclick=()=>e(`warp`,3),mv(`warps`).append(a),s.lit.length===3&&s.wings){let t=document.createElement(`button`);t.id=`course`,t.textContent=`✦　星渡りの航路に挑戦`+(s.best?`　最高 `+s.best+` pt`:``),t.onclick=()=>e(`course`),c.append(t)}}else{if(c.innerHTML=`<div class="illustration"><img src="${dv}" alt="海を見渡す風の旅人リュカ"><h2>風鈴のアステリア</h2></div>
 <div class="tabs"><button class="selected">旅の記録</button><button>操作ガイド</button><button>設定</button></div>
 <div class="chapter"><p>私の名はリュカ。風を運ぶ旅人だ。<br>島から届いた最後の便りには、ひと言だけ。<br>「三つの鐘を鳴らして、空の時計を動かして」</p>
 ${[[`潮騒の風車`,`ずっと止まっていた帆が、一枚ずつ風を拾った。海の向こうで、誰かが同じ旋律を口ずさんでいる。`],[`桜守の丘`,`枝に結ばれた赤い糸。その先で、雲の音庭へ渡る飛行船が待っていた。`],[`天環の聖堂`,`空の時計に針はない。風を運ぶ人が帰るたび、環がひとつ、星を巡る。`]].map(([e,t],n)=>`<div class="memory `+(s.lit.includes(n)?`read`:``)+`">`+pv(`bell`)+`<div><b>`+e+`</b><p>`+(s.lit.includes(n)?t:[`高台を下り、朱色の風車のふもとへ。`,`浅瀬の向こう、桜に囲まれた石の門へ。`,`北の大きな天球儀を目印に、聖堂の庭へ。`][n])+`</p></div></div>`).join(``)}
 <div class="memory ${s.garden?`read`:``}">${pv(`wind`)}<div><b>雲の音庭</b><p>${s.harmony?`風の合奏を奏でると、海の向こうから琥珀色の夕映えが戻ってきた。時刻を変えて、もう一度見に行こう。`:s.garden?`風に触れると、八本の弦が鳴った。島の歌を三つ覚えたら、もう一度弾いてみよう。`:`桜守の丘の石門をくぐり、北の桟橋から飛行船に乗ろう。`}</p></div></div>
 <p class="record">✦　星　${s.got.length} / 18　 ♫　${s.songs.length} / 3　 ${s.lit.length===3?`滑空競技　`+s.best+` pt`:`風の鐘　`+s.lit.length+` / 3`}</p></div>
 <div class="chapter" hidden><p>暁の岬でルミと話し、北の峠と南の渡り道の星門を順にくぐって潮冠城へ。E で次の道標を向きます。画面をクリックして視点操作、Escで解除。左クリックか J で風の連撃、Q で周囲に旋風を放ちます。X の氷花は離れた敵の足元に氷の結晶を咲かせ、小さな敵の攻撃を止めます。青く光る間に風の技を当てると砕氷が発動します。敵が赤い予兆を見せたら範囲の外へ走りましょう。M の地図から春風の原に戻れます。</p><p>桜の船着場から飛行船で雲の音庭へ渡り、宝箱から天青の翼を手に入れましょう。鐘のそばで E を押すと、上昇気流が生まれます。気流の中で跳び、上空でもう一度ジャンプすると滑空できます。道に迷ったら E で風の精スズを呼びましょう。翼を手に入れて三つの鐘を鳴らすと、地図から滑空競技に挑戦できます。</p>
 <div class="keys">${gv.map(([e,t])=>`<div><kbd>`+e+`</kbd>`+t+`</div>`).join(``)}</div>
 <p>深い水で E を押すと「星波のエイ」を呼べます。エイの背からジャンプすると、海上からでも滑空できます。タッチ操作は左側で移動、右側で視点変更。進行はこのブラウザに自動保存されます。</p></div>
 <div class="chapter prefs" hidden>
 <h2>グラフィック</h2>
 <div id="qualities">${[`軽量`,`標準`,`高精細`].map((e,t)=>`<button aria-pressed="`+(ff.level===t)+`">`+e+`</button>`).join(``)}</div>
 <p>軽量では草花、影、水面の描画を軽くします。標準では動作に応じて解像度を調整します。高精細では遠くの草花や建物の陰影も緻密に描きます。</p>
 <h2>リュカの姿</h2>
 <div id="models"><button aria-pressed="${t&&!s.classic}" ${t?``:`disabled`}>風の旅人</button><button aria-pressed="${!t||s.classic}">クラシック</button></div>
 ${t?``:`<p>風の旅人を読み込めなかったため、クラシックで表示しています。</p>`}
 <h2>サウンド</h2>
 <div class="mix">${[[`score`,`音楽`],[`effects`,`効果音・環境音`]].map(([e,t])=>`<label><span>`+t+`</span><input type="range" value="`+Pm[e]+`" min="0" max="100" data-mix="`+e+`" aria-label="`+t+`"><output>`+Pm[e]+`</output></label>`).join(``)}</div>
 <button id="volume"></button>
 <p>設定はこのブラウザに保存されます。</p>
 </div>
 <div class="row"><button id="time">朝と宵を切替</button><button id="back">旅を続ける</button></div>`,s.lit.length===3){let t=document.createElement(`button`);t.id=`replay`,t.textContent=`▷　星渡りの鯨をもう一度見る`,t.onclick=()=>e(`replay`),c.querySelector(`.chapter`).append(t)}s.harmony&&(mv(`time`).textContent=`朝・宵・夕映え`);let n=c.querySelector(`.record`),r=document.createElement(`p`);if(r.className=`benefit`,r.textContent=s.got.length<6?`星を6個集めると、風の精スズが旅のお供に。`:s.got.length<12?`星を12個集めると、新しい装い「夜凪」が届きます。`:s.got.length<18?`すべての星を集めると、滑空中に風を呼んで上昇できます。`:`星渡りの加護　滑空中は体力が減らず、E で上昇できます。`,n.after(r),s.got.length>=12){let t=document.createElement(`button`);t.id=`dress`,t.textContent=s.azure?`朱風に着替える`:`夜凪に着替える`,t.onclick=()=>e(`dress`),r.append(t)}let i=[...c.querySelectorAll(`#models button`)];i.forEach((t,n)=>t.onclick=()=>{e(`model`,!!n),i.forEach((e,t)=>e.setAttribute(`aria-pressed`,n===t))});let a=[...c.querySelectorAll(`#qualities button`)];a.forEach((e,t)=>e.onclick=()=>{window.dispatchEvent(new CustomEvent(`asteria-quality`,{detail:t})),a.forEach((e,n)=>e.setAttribute(`aria-pressed`,n===t))});for(let e of c.querySelectorAll(`[data-mix]`))e.oninput=()=>{let t=e.dataset.mix;Lm(t,Number(e.value)),e.nextElementSibling.value=Pm[t]};let o=()=>mv(`volume`).innerHTML=pv(Bm()?`sound`:`mute`)+(Bm()?` 音をオフにする`:` 音をオンにする`);mv(`volume`).onclick=()=>{e(`sound`),o()},o();let l=c.querySelectorAll(`.tabs button`);l.forEach((e,t)=>e.onclick=()=>{l.forEach((e,n)=>e.classList.toggle(`selected`,t===n)),c.querySelectorAll(`.chapter`).forEach((e,n)=>e.hidden=t!==n)}),mv(`time`).onclick=()=>e(`time`),mv(`back`).onclick=()=>e(`close`)}}let g=0;function _(e,t,r,o,s,c,f,p,h,_){(!n||performance.now()>=g)&&(m(i,e,t,r,!1),g=performance.now()+70);let v=r.pin?null:r.destination,y=Math.round(v?Math.hypot(v[0]-e.x,v[1]-e.z):p),b=[r.lit.length,r.got.length,y,r.pin?.[2],v?.[2],v?.[3],Bm()].join();if(l!==b){l=b,mv(`sound`).innerHTML=pv(Bm()?`sound`:`mute`),mv(`score`).textContent=r.got.length;let e=r.lit.length===3;mv(`goal`).textContent=v?v[2]:r.pin?r.pin[2]:e?`星の歌が響く島`:`風の鐘を鳴らす`,mv(`detail`).textContent=v?v[3]+`　・　`+y+` m`:r.pin?`目印まで　`+Math.round(p)+` m`:e?r.got.length===18?`すべての星が空に還った`:`星のかけら　`+r.got.length+` / 18`:r.lit.length+` / 3　・　最寄りの鐘まで `+Math.round(p)+` m`}let x=c&&!f&&r.wings?`glide`:`jump`;x!==u&&(mv(`jump`).innerHTML=pv(x)+`<kbd>Space</kbd>`,u=x);let S=h||(o>=0?r.lit.includes(o)?`上昇気流に乗る`:`風の鐘を鳴らす`:``);if(S!==d){mv(`context`).hidden=!S,mv(`context`).innerHTML=`<kbd>E</kbd> `+S;let e=S.includes(`エイ`)?`ray`:S.includes(`竪琴`)?`harp`:S.includes(`鐘`)?`bell`:`wind`;a.classList.toggle(`surfing`,!!_);let t=S||`風の導き`;mv(`power`).setAttribute(`aria-label`,t),mv(`power`).title=t+` [E]`,mv(`power`).innerHTML=pv(e)+`<kbd>E</kbd>`,d=S}mv(`energy`).style.opacity=+(s<.999),mv(`energy`).querySelector(`i`).style.transform=`scaleX(`+s+`)`}return{toast:f,area:p,open:h,update:_,hideHint:()=>mv(`tutorial`).style.opacity=0}}function vv(e,t,n,r,i,a,o){let s=$p(e),c=document.createElement(`div`),l=document.createElement(`button`);l.id=`call`,l.hidden=!0,document.getElementById(`hud`).append(l),document.body.append(c),c.id=`music`,c.hidden=!0,c.innerHTML=`<button id="leaveSong">${pv(`cross`)}</button><section><h2></h2><p></p>
 <div class="steps"></div>
 <div class="notes">${[`ド`,`レ`,`ミ`,`ソ`].map((e,t)=>`<button style="--note:`+[`#a13c40`,`#186874`,`#35588d`,`#694381`][t]+`">`+pv(`bell`)+e+`<kbd>`+(t+1)+`</kbd></button>`).join(``)}</div><button id="repeatSong">もう一度聴く</button><button id="songDone">旅に戻る</button></section>`;let u=[...c.querySelectorAll(`.notes button`)],d=c.querySelector(`p`),f=c.querySelector(`.steps`),p=c.querySelector(`#leaveSong`),m=c.querySelector(`#repeatSong`),h=c.querySelector(`#songDone`),g=[72,74,76,79],_=!1,v=-1,y=-1,b=0,x=0,S=null,C=0,w=`idle`,T=0,E=-10,D=e=>{E=b;let t=u[e];t.classList.remove(`tone`),t.offsetWidth,t.classList.add(`tone`),Wm([g[e]],.1,.2)};function ee(){_&&(c.hidden=!0,_=!1,document.getElementById(`hud`).hidden=!1,i(),Wm([76,72],.08,.06))}function O(){_&&(x=0,T=0,w=`listen`,C=b+.72,m.hidden=!0,h.hidden=!0,d.textContent=qp[y].phrase,f.innerHTML=S.map(()=>`<span>・</span>`).join(``),c.querySelector(`.notes`).classList.add(`listening`))}function k(){v<0||(y=v,_=!0,S=qp[y].notes,c.hidden=!1,l.hidden=!0,document.getElementById(`hud`).hidden=!0,i(),c.querySelector(`h2`).textContent=qp[y].name,O())}function te(e){if(w===`win`){D(e);return}if(w!==`echo`)return;if(D(e),S[T]!==e){w=`retry`,C=b+1.06,d.textContent=`少し違うみたい。もう一度、ゆっくり聴いてみよう。`;return}let t=f.children[T++];if(t.textContent=e+1,t.classList.add(`hit`),T!==S.length)return;n.songs.includes(y)||n.songs.push(y),r(),w=`win`,h.hidden=!1,m.hidden=!1,d.textContent=qp[y].ending;let i=s[y].root.position.clone().add(H(0,.83,0));o.burst(i,16768630,45),o.pulse(i),Wm([60,67,72,76,79,84],.125,.15),n.songs.length===3&&(d.textContent+=`　三つの島の歌がそろった！`,Wm([72,74,76,79,81,83,86,88,91],.25,.115))}function A(e,r,i,a){b=e;let o=-1;if(s.forEach(({root:t,update:s},c)=>{t.position.distanceTo(i)<2.93&&a&&(o=c),s(e,r,i,_&&y===c,n.songs.includes(c),_&&y===c?Math.sin(Math.PI*Math.min(1,(e-E)/.34)):0)}),o!==v&&!_&&(v=o,v>=0&&(l.innerHTML=`<kbd>F</kbd>　`+qp[v].name+`の歌`)),l.hidden=_||v<0,!_)return;let u=s[y].root.position;if(t.position.copy(u).add(H(.17,1.06,2.84)),t.lookAt(u.x,u.y+.32,u.z),t.fov=innerWidth<innerHeight?51:innerHeight<530?52:42,t.updateProjectionMatrix(),e<C)return;if(w===`retry`){O();return}if(w!==`listen`)return;if(x===S.length){w=`echo`,m.hidden=!1,d.textContent=`聴いた順に鈴を鳴らそう。数字キーでも演奏できるよ。`,c.querySelector(`.notes`).classList.remove(`listening`);return}D(S[x]);let p=f.children[x];p.textContent=S[x]+1,x++,C=b+.61}function j(e){e===`Escape`&&ee(),e===`KeyF`&&O(),/^Digit[1-4]$/.test(e)&&te(e.at(-1)-1),e===`Enter`&&w===`win`&&ee()}return l.onclick=()=>{a.hideHint(),k()},u.forEach((e,t)=>e.onclick=()=>te(t)),h.onclick=p.onclick=ee,m.onclick=O,{tick:A,key:j,open:k,get active(){return _},get near(){return v}}}var yv=[[4,31,-40],[6,24,-27],[13,17,-15],[25,15,-2],[30,17,13],[22,26,29],[4,28,36],[-14,22,31],[-27,17,20],[-32,13,5],[-22,21,-10],[-9,15,-15],[4,11,-12],[14,10,-18],[15,20,-32],[7,31,-44],[4,34,-54],[0,31,-66]],bv=[0,1.8,3.3,1.7,-1.1,-3.1,-2.1,.6,3.2,.7,-2.4,-3.2,-1,2.7,1.5,-1.4,-3.2,-.4,2.8,0];function xv(e,t,n,r){let i=new io(yv.map(e=>H(...e)),!1,`catmullrom`,.46);i.arcLengthDivisions=900;let a=i.getLength(),o=H(0,1,0),s=W(e);s.visible=!1;let c=new Tr({color:16771235,vertexColors:!0,side:2}),l=W(s);for(let[e,t,n]of[[2.19,.06,`#ffd568`],[2.04,.022,`#ffffe6`],[2.33,.025,`#fffad7`]])Y(l,n,0,0,0,e,t,52);for(let e=0;e<12;e++){let t=W(l);t.rotation.z=e*R/6,q(t,e%3?`#ffde78`:`#fff9e1`,0,2.19,0,.12,e%3?.18:.52,.09)}let u=sd(l).geometry;s.remove(l);let d=bv.map((e,t)=>{let n=.053+.889*t/(bv.length-1),r=i.getPointAt(n),a=i.getTangentAt(n),l=H().crossVectors(a,o).normalize(),d=W(s);d.position.copy(r).addScaledVector(l,e),d.position.y+=1.12,d.lookAt(d.position.clone().add(a));let f=nd(d,u,c);f.castShadow=!1;let p=ud(d,16763975,0,0,0,4.34);return p.material.opacity=.46,{g:d,x:e,u:n,m:f,shine:p}}),f=document.createElement(`div`);f.id=`race`,f.innerHTML=`<b>星渡りの航路</b><span></span><div><i></i></div><small>A・D または左右入力で光の環をくぐる</small><button>中断</button>`,f.hidden=!0,document.getElementById(`hud`).append(f);let p=!1,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0,S=0,C=0,w;f.querySelector(`button`).onclick=()=>{E(),w(!1)};function T(e){w=e,p=!0,m=h=g=_=v=y=b=x=S=C=0,s.visible=!0,document.getElementById(`hud`).classList.add(`flying`),f.hidden=!1,d.forEach(({g:e})=>e.visible=!0),Wm([62,69,74,78,81],.11)}function E(){p=!1,s.visible=!1,f.hidden=!0,document.getElementById(`hud`).classList.remove(`flying`)}function D(e,s,c,l,u,p){S+=e;let T=11.4+Math.min(y,5)*.38;m=Math.min(.99,m+e*T/a),g+=(Yd(s,-1,1)*6.66-g)*(1-Math.exp(-e*9)),h=Yd(h+g*e,-5.2,5.2);let D=i.getTangentAt(m),ee=H().crossVectors(D,o).normalize();c.copy(i.getPointAt(m)).addScaledVector(ee,h),u.copy(D).multiplyScalar(T).addScaledVector(ee,g*.46);let O=i.getPointAt(Math.min(m+.048,1)).sub(c).addScaledVector(ee,h).normalize(),k=Math.atan2(-O.x,-O.z);if(l.yaw+=Math.atan2(B(k-l.yaw),V(k-l.yaw)),l.pitch=Yd(.14-O.y*.74,-.42,.64),l.zoom=6.7,C+=(g*.052-C)*(1-Math.exp(-e*6)),d.forEach(({g:e,m:t,shine:n},r)=>{e.visible=r>=v&&r<v+4,e.visible&&(t.rotation.z=S*.48+r,n.material.opacity=r===v?.48:.17)}),v<d.length&&m>=d[v].u){let e=d[v++],n=Math.abs(h-e.x);n<=2.09?(_++,y++,b=Math.max(y,b),n<.7&&x++,t.burst(e.g.position,n<.7?16771231:7995367,52),Wm([69,76,81].map(e=>e+[0,2,5,7,9][(y-1)%5]),.06,.11),f.querySelector(`small`).textContent=(n<.7?`中心通過　✦　`:`共鳴　`)+y+` 連続`):(y=0,Gm(.15,470,.32),f.querySelector(`small`).textContent=`次の光へ`)}if(f.querySelector(`span`).textContent=_+` / `+d.length,f.querySelector(`i`).style.transform=`scaleX(`+m+`)`,m>=.983){E();let e=_*100+x*25+b*10,t=e>p.best;p.best=Math.max(p.best,e),r(),Wm([62,69,74,76,78,81,86],.17,.18),w(!0),n.area(_===20?`天環の奏者`:_>=15?`風を継ぐ者`:`星渡りの旅人`),n.toast((t?`新記録　`:``)+e+` pt　・　通過 `+_+` / 20　・　最長 `+b+` 連続`,5400)}}return{start:T,tick:D,stop:E,get active(){return p},get roll(){return C},get progress(){return m},get offset(){return h}}}function Sv(e,t,n,r){let i=Math.exp(-n*r);if(t==null){e.p+=e.v*(1-i)/n,e.v*=i;return}let a=e.p-t,o=e.v+n*a;e.p=t+(a+o*r)*i,e.v=(e.v-n*o*r)*i}function Cv(){let e=()=>({p:0,v:0}),t=e(),n=e(),r=e(),i=e(),a=e(),o={x:0,y:0,z:0,yaw:0,bank:0,scale:0},s=0;return(e,c,l,u)=>{if(!(e>0)||!Number.isFinite(e))return o;c&&(!o.scale||Math.hypot(t.p-c.x,n.p-c.y,r.p-c.z)>6)&&(t.p=c.x,n.p=c.y,r.p=c.z,i.p=l,t.v=n.v=r.v=i.v=o.bank=0);let d=u?15:11;Sv(t,c?.x,d,e),Sv(n,c?.y,d,e),Sv(r,c?.z,d,e);let f=l-i.p;Sv(i,i.p+Math.atan2(Math.sin(f),Math.cos(f)),9,e),Sv(a,+!!c,13,e);let p=Math.max(-.41,Math.min(.41,-i.v*.083));return o.bank+=(p-o.bank)*(1-Math.exp(-e*9)),s+=e*3.7,o.x=t.p,o.y=n.p+Math.sin(s)*.066,o.z=r.p,o.yaw=i.p,o.scale=a.p<.002?0:a.p,o}}var wv=window.asteriaFiles["Suzu.glb"];function Tv(e,t){let n=W(e);n.name=`Suzu`,n.visible=!1;let i=Array.from({length:7},(e,t)=>q(n,t%2?`#fff9b1`:`#92ffff`,0,0,0,.014,.032,.015)),a=ud(n,6942719,0,.03,-.16,1.2);a.material.opacity=.55;let o={value:0},s=Cv(),c=!1;new Sf(new rs).setMeshoptDecoder(xp).loadAsync(wv).then(({scene:e})=>{e.rotation.y=-Math.PI/2,e.position.set(0,-.5,.08),e.traverse(e=>{if(!e.isMesh)return;let t=new No({map:r(e.material.map,512)});t.onBeforeCompile=e=>{e.uniforms.flap=o,e.vertexShader=`uniform float flap;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
     #include <begin_vertex>
     float wing=smoothstep(.195,.394,abs(position.z))*(1.-smoothstep(.36,.46,position.y));
     transformed.y+=wing*.112*sin(flap*13.);
     transformed.z+=.064*sin(flap*3.21+position.y*5.)*(1.-smoothstep(-.33,-.13,position.x));
    `),e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
     outgoingLight=.46*outgoingLight+.72*diffuseColor.rgb;
     outgoingLight+=vec3(.048,.12,.13)*pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
     #include <opaque_fragment>
    `)},e.material=t}),n.add(e),c=!0}).catch(()=>console.warn(`スズの代わりに案内灯を表示します。`));let l=0;return{setVisible(e){n.visible=e&&c&&n.scale.x>.001,t.visible=e&&!c&&n.scale.x>.001},tick(e,r,a,u,d,f){if(o.value=e,a){let t=Math.atan2(u.x-a.x,u.z-a.z);l=(f?t:d-.44)+.21*B(e*2.16)}let p=s(r,a,l,f),m=c?n:t;m.position.set(p.x,p.y,p.z),m.rotation.set(.078*B(e*3.2),p.yaw,p.bank+.039*V(e*2.8),`YXZ`),n.scale.setScalar(p.scale*(f?.59:.49)),t.scale.setScalar(p.scale),this.setVisible(!0),n.visible&&i.forEach((t,n)=>{let r=(e*.89+n/7)%1,i=2.4*n+e*1.4;t.position.set(.46*V(i),r-.63,B(i)*.42-.09),t.scale.setScalar(.015*B(Math.PI*r)),t.scale.y*=2})}}}function Ev(e){let t=new pa(new Oo(1,5,3),new Tr({side:2}),230),n=new nr;t.frustumCulled=!1,t.material.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      float depth=-(modelViewMatrix*instanceMatrix[3]).z;
      transformed*=smoothstep(.92,2.6,depth);
    `)},e.add(t);let r=Array.from({length:230},(e,n)=>(t.setColorAt(n,Yu(Qu([`#ffb5c7`,`#ffe6c3`,`#ff819f`,`#fffaff`]))),[U(-16,16),U(-6,11),U(-18,18),U(.54,1.28)])),i=new Br,a=new Float32Array(720);i.setAttribute(`position`,new kr(a,3));let o=new Va(i,new Ia({color:16774040,map:ld,transparent:!0,size:.195,depthWrite:!1,blending:2}));o.frustumCulled=!1,e.add(o);let s=[];for(let t=0;t<19;t++){let t=W(e),n=[];for(let e of[-1,1]){let r=W(t);od(r,`#fff9ed`,[[0,0,.16],[e*.58,.19,.05],[e*1.12,.07,-.27],[e*.48,.16,-.15],[0,0,-.12]]),od(r,`#455173`,[[e*.94,.111,-.173],[e*1.18,.043,-.346],[e*.76,.132,-.19]]),sd(r).castShadow=!1,n.push(r)}K(t,`#fffbee`,0,0,0,.085,.082,.32,7).castShadow=!1,s.push({g:t,wings:n,a:U(0,z),r:U(8,29),y:U(25,38)})}let c=[],l=[];function u(t,n=16768360,r=20){let i=new Float32Array(r*3),a=[],o=new Br;o.setAttribute(`position`,new kr(i,3));for(let e=0;e<r;e++)a.push(H(U(-1,1),U(-.26,1),U(-1,1)).normalize().multiplyScalar(U(.6,2.5)));let s=new Va(o,new Ia({map:ld,size:.39,color:n,transparent:!0,blending:2,depthWrite:!1}));s.position.copy(t),s.frustumCulled=!1,e.add(s),c.push({cloud:s,ps:i,v:a,life:1})}function d(t,n=16774068,r=5){let i=Y(e,new Tr({color:n,transparent:!0,depthWrite:!1}),...t.toArray(),1,.012);i.rotation.x=R/2,i.castShadow=!1,l.push({r:i,life:1,radius:r})}let f=nf.map(([t,n])=>Xh(e,t,Z(t,n),n)),p=W(e),m=[],h=nd(p,new To(.145),new Tr({color:16775898}));h.scale.y=1.42,Y(p,`#ffb340`,0,0,0,.22,.018).rotation.x=.32,ud(p,7340031,0,0,0,1.32);for(let e of[-1,1]){let t=W(p,e*.16,0,0);K(t,`#fffbd8`,e*.103,.033,0,.148,.047,.074).rotation.z=e*.38,K(t,`#61f4fa`,e*.077,-.039,0,.105,.031,.066).rotation.z=-e*.25,m.push(t)}let g=(e,t,n)=>e-Math.round((e-t)/n)*n,_=Tv(e,p);function v(o,u,d,p,h,v=0,y=!1){r.forEach(([e,r,i,s],c)=>{n.position.set(g(e+o*s*1.42,d.x,32),g(r-o*s*.54+B(o+c)*.44,d.y+2,16),g(i+B(o*.4+c)*1.52,d.z,36)),n.rotation.set(o*s+c,o*s*3,c*1.7+o),n.scale.set(.057*s,.009,.026*s),n.updateMatrix(),t.setMatrixAt(c,n.matrix),a[c*3]=g(e*.67+B(o+c),d.x,22),a[c*3+1]=g(r*.52+B(o*1.6+c)*.36,d.y+1,10),a[c*3+2]=g(i*.57,d.z,21)}),t.instanceMatrix.needsUpdate=!0,i.attributes.position.needsUpdate=!0,s.forEach(({g:e,wings:t,a:n,r,y:i},a)=>{let s=n+o*.093;e.position.set(B(s)*r+(a%3-1)*24,i+B(s*2)*2,V(s)*r-20),a%3==2&&(e.position.x+=66,e.position.z+=30),e.position.y=Math.max(e.position.y,Z(e.position.x,e.position.z)+9),Math.hypot(e.position.x+31,e.position.z+48)<17&&(e.position.y=Math.max(36,e.position.y)),e.rotation.y=s+R/2,e.rotation.z=-.19,t[0].rotation.z=.31*B(o*4+a),t[1].rotation.z=-t[0].rotation.z});for(let t=c.length-1;t>=0;t--){let n=c[t];n.life-=u*1.46,n.v.forEach((e,t)=>{n.ps[t*3]+=e.x*u,n.ps[t*3+1]+=e.y*u,n.ps[t*3+2]+=e.z*u}),n.cloud.geometry.attributes.position.needsUpdate=!0,n.cloud.material.opacity=n.life,n.life<=0&&(e.remove(n.cloud),n.cloud.geometry.dispose(),n.cloud.material.dispose(),c.splice(t,1))}for(let t=l.length-1;t>=0;t--){let n=l[t];n.life-=u*.8,n.r.scale.setScalar(.22+n.radius*(1-n.life)),n.r.material.opacity=n.life*(n.radius===5?1:.64),n.life<=0&&(e.remove(n.r),n.r.material.dispose(),l.splice(t,1))}f.forEach((e,t)=>{e.visible=p.includes(t),e.rotation.y=-o*1.76}),_.tick(o,u,h,d,v,y),h&&(m[0].rotation.z=.48*B(o*13),m[1].rotation.z=-m[0].rotation.z)}return{burst:u,pulse:d,update:v,suzu:_}}var Dv=`asteria:journey:1`,Ov={yaw:.085,pitch:.089,zoom:4.45};function kv(){let e;try{e=JSON.parse(localStorage.getItem(Dv))}catch{}let t=(e,t)=>Array.isArray(e)?[...new Set(e.filter(e=>Number.isInteger(e)&&e>=0&&e<t))]:[];return{chapter:Number.isInteger(e?.chapter)&&e.chapter>=0&&e.chapter<=5?e.chapter:0,court:!!e?.court,passage:e?.chapter>=2?2:e?.chapter===1?[0,1].includes(e.passage)?e.passage:2:0,songs:t(e?.songs,3),garden:!!e?.garden,wings:e?.wings===!0,harmony:!!e?.harmony,tune:z_(e?.tune),azure:!!e?.azure,classic:e?.classic===!0,best:Number.isFinite(e?.best)?e.best:0,lit:t(e?.lit,3),got:t(e?.got,18)}}var Av=(e,t,n,r)=>e+(t-e)*(1-Math.exp(-n*r));function jv({scene:e,cam:t,render:n,world:r,player:i}){let a=kv(),o=i.root.position,s=Ev(e),c=P_(e),l=_v(Be,i.available),u=new Set,d=n.domElement,f={...Ov},p={...f},m=H(),h={x:0,z:0},g=new Map,_=a.chapter>=4?[90,-126]:a.chapter===3?a.court?[90,-90]:[90,-36]:a.chapter===2?[90,4]:Dd(a)?[90,53]:kd(a);o.set(_[0],lm(..._),_[1]),Object.assign(f,{yaw:0,zoom:5.2,pitch:a.chapter>=4?.19:.105}),_===Sd&&Object.assign(f,Cd),Od(a)&&a.passage===1&&(f.yaw=-2.25),i.root.rotation.y=R+f.yaw,Object.assign(p,f);let v=1,y=0,b=!1,x=!1,S=!1,C=!1,w=-1,T=1/0,E=0,D=``,ee=!1,O=0,k=a.lit.length===3,te=!1,A=0,j=0,ne=null,M=``,N=0,re=!1,ie=0,ae=!0,oe=0,se=.1,ce=i.root.rotation.y,le=f.zoom,ue=o.y,de=null,fe=null,pe=0,me=0,he=xv(e,s,l,Oe),ge=th(),P=vv(e,t,a,Oe,ze,l,s),_e=Ig(e,a),ve=av(e,i,t),ye=V_(t,i,r,a,Oe,ze,s,e=>{e&&(a.harmony=!0,Oe(),te=!0,k=!1)});function be(){return Se()&&Math.hypot(o.x-tm.x,o.z-tm.z)<3.49}function xe(){return em.findIndex(e=>Math.hypot(o.x-e.x,o.z-e.z)<2.11&&Math.abs(o.y-e.y)<1.12)}function Se(){return!b&&Math.abs(o.y-Q.y)<.41&&Math.hypot(o.x-Q.x,o.z-Q.z)<Q.r+.4}let Ce=()=>a.lit.length===nf.length,we=(e,t)=>lm(e,t,o.y),Te=()=>{document.pointerLockElement===d&&document.exitPointerLock()},Ee=A_({scene:e,cam:t,pos:o,player:i,fx:s,state:a,save:Oe,hud:l,resetInput:ze,warp:Re,lookAhead([e,t]){let n=Math.atan2(o.x-e,o.z-t)-p.yaw;p.yaw+=Math.atan2(B(n),V(n)),p.pitch=.24},face(e){ce=e,i.root.rotation.y=e},act:Be});function De(){i.select(a.classic),i.dress(a.azure&&a.got.length>=12),r.notes.forEach((e,t)=>e.visible=!a.got.includes(t)),r.shrines.forEach(({light:e,bell:t},n)=>{let r=a.lit.includes(n);e.material.color.set(r?5439487:16759094),t.scale.setScalar(r?1.17:1)})}function Oe(){try{localStorage.setItem(Dv,JSON.stringify({...a,pin:void 0,destination:void 0})),ae=!0}catch{ae=!1}De()}function ke(){a.pin&&Math.hypot(o.x-a.pin[0],o.z-a.pin[1])<2.5&&Math.abs(o.y-lm(...a.pin))<3.2&&(a.pin=null,j=0,Wm([74,81],.135,.088)),T=1/0,w=-1,E=-1;let e=a.pin?[a.pin]:Ce()?rf:nf,t=a.pin?[]:Ce()?a.got:a.lit;e.forEach(([e,n],r)=>{if(t.includes(r))return;let i=Math.hypot(o.x-e,o.z-n,o.y-lm(e,n));i<T&&(T=i,E=r)}),nf.forEach(([e,t],n)=>{Math.hypot(o.x-e,o.z-t)<2.5&&Math.abs(o.y-lm(e,t))<3.2&&(w=n)})}function Ae(){x=!1,ze(),k=!0,te=!1,ge.start(()=>{ze(),l.toast(`星渡りの航路が開いた　・　地図から挑戦`,5e3)})}let je=()=>!b&&o.y<-.68,Me=()=>.366+.043*B(A*3.61);function Ne(e=!1){x=!x,oe=O=0,v=1,C=!1;let t=H(o.x,.02,o.z);s.pulse(t,10485503,2.04),s.burst(t,9696767,44),Gm(.17,1320,.56),x?(o.y=Me(),y=0,Wm([62,69,76,81,86],.093,.12),l.hideHint(),l.toast(`星波のエイ　・　ジャンプで空へ`,2700)):(b=!0,y=e?10.9:0,se=0,O=e?.386:0,Wm(e?[74,81,86,90]:[74,69],.108,.105))}function Pe(){if(x||je()){Ne();return}if(!b&&Ee.talk())return;if(!b&&_e.near(o)){a.wings=!0,Oe(),s.pulse(_e.point.clone().add(H(0,.8,0)),16768635,3.1),s.burst(_e.point,9567743,62),Wm([69,76,81,83,88,93],.125,.135),l.toast(`天青の翼を手に入れた　・　空中でもう一度ジャンプで滑空`,5200);return}if(be()){ye.open();return}let e=xe();if(!b&&e>=0)ze(),a.pin=null,m.set(0,0,0),ne=null,j=0,i.root.visible=!0,ve.start(e,Le);else if(a.got.length===18&&S){if(o.y>=36){l.toast(`風の届く高さまで上がった`);return}y=8.2,O=.58,v=1,s.burst(o,10289151,33),s.pulse(o,9829887),Wm([74,81,86],.062)}else if(w!==-1){let e=w,t=r.shrines[e].g;a.lit.includes(e)?Fe():(i.invoke(A,!0),r.shrines[e].resonate(A),a.lit.push(e),Oe(),j=0,s.burst(t.position.clone().add(H(0,2,0)),16772217,88),s.pulse(t.position.clone().add(H(0,.49,0))),Wm([[57,64,69,76],[60,67,72,79],[62,69,74,81]][e],.21,.23),Ce()?Ae():l.toast(e===1?`桜の石門の先に、雲の音庭へ渡る飛行船が見える`:`鐘が響き、風が生まれた　・　ジャンプで上昇`,4150),ke())}else{if(E===-1&&!a.destination){l.toast(`群島の星をすべて見つけた`),Wm([81,86,88]);return}i.invoke(A),j=11,Wm([76,83,88]),s.pulse(o.clone().add(H(0,.29,0)),8650751);let[e,t,n]=a.pin||a.destination||(Ce()?rf:nf)[E],r=Math.atan2(o.x-e,o.z-t);p.yaw+=Math.atan2(B(r-p.yaw),V(r-p.yaw)),p.pitch=.26,l.toast((n||`星のかけら`)+`　・　`+Math.round(Math.hypot(e-o.x,t-o.z))+` m`)}}function Fe(){y=13.6,O=1.16,b=!0,S=!1,v=1,C=!1,se=0,oe=0,Gm(.31,1220,1.4),Wm([69,76,83],.07),s.burst(o,8650751,40),l.toast(a.wings?`もう一度ジャンプで滑空`:`桜の船着場から雲の音庭へ。宝箱に翼が眠っています`,2700)}function Ie(){b&&se<=0?S?(S=!1,O=0,Gm(.11,650,.35)):a.wings?v>.03&&(S=!0,Gm(.23,1280,.66),Wm([83,88],.06,.055)):l.toast(`翼は雲の音庭の宝箱にあります　・　地図から船着場へ`,2800):oe=.16}function Le(e){x=!1,ze();let t=em[e];o.set(t.x,t.y,t.z+(e?-2.33:1.05)),o.y=we(o.x,o.z),Ee.objective(),m.set(0,0,0),y=O=j=oe=0,b=S=!1,v=1,ue=o.y,le=4.5,ce=e?R:0,i.root.rotation.y=ce,Object.assign(f,{yaw:e?0:R,pitch:.107,zoom:4.45}),Object.assign(p,f);let n=e?Q.name:`桜の船着場`;M=n,l.area(n),e&&(a.garden||(a.garden=!0,Oe()),l.toast(a.wings?`竪琴の前で E を押すと、空に音が届く`:`金色の光を目印に、翼の宝箱を開けよう`,3600)),ke(),s.burst(o,10284799,18)}function Re(e){if(!Dd(a)&&e===-1&&(e=a.passage?8:7),e===8&&!a.passage||!Dd(a)&&e!==7&&e!==8)return;if(x=!1,e===6){Be(`close`),Le(0),ce=i.root.rotation.y=R,f.yaw=p.yaw=0;return}if(e===3&&a.garden){Be(`close`),Le(1);return}let[t,n,r]=e===8?[...wd[Td[0]],`潮風の峠`]:e===7?[...Sd,`暁の岬`]:e===4?[90,53,`春風の原`]:e===5&&a.chapter>=3?[90,-90,`潮冠城`]:nf[e]||[0,28,`風待ちの原`],c=e===-1||e>=4?n:n+1.86;a.pin=null,o.set(t,lm(t,c),c),Ee.objective(),m.set(0,0,0),y=O=j=oe=0,b=S=!1,ue=o.y,v=1,Object.assign(f,e===8?{yaw:-2.16,pitch:.18,zoom:5.2}:e===7?Cd:e>=4?{yaw:0,pitch:.105,zoom:5.2}:Ov),ce=i.root.rotation.y=R+f.yaw,Object.assign(p,f),Be(`close`),l.area(r),Wm([64,71,76]),s.burst(o,16777215,36),ke()}function ze(){Te(),u.clear(),ee=!1,h.x=h.z=0,de=null,g.clear(),fe=null,pe=0,document.querySelector(`#stick div`).style.transform=``,document.getElementById(`stick`).removeAttribute(`style`),document.getElementById(`sprint`).classList.remove(`active`)}function Be(e,t){if(e!==`sound`&&zm(),!Ee.fallen){if(Ee.talking)e===`power`&&Ee.talk();else if(e===`pin`){if(a.pin=t,Be(`close`),ke(),a.pin){let[e,t,n]=a.pin;j=12;let r=Math.atan2(o.x-e,o.z-t)-p.yaw;p.yaw+=Math.atan2(B(r),V(r)),p.pitch=.23,Wm([76,81,86]),l.toast(n+`　・　`+Math.round(T)+` m`)}}else e===`model`&&i.available?(a.classic=t,Oe(),Wm([69,76],.07,.044)):e===`dress`&&a.got.length>=12?(a.azure=!a.azure,Oe(),Be(`close`),s.burst(o.clone().add(H(0,1,0)),9498367,48),Wm([76,83,88])):e===`replay`&&Ce()?(Be(`close`),Ae()):e===`course`&&Ce()&&a.wings?(x=!1,Be(`close`),ze(),b=S=!0,ne=null,j=0,v=1,y=O=0,he.start(()=>{i.root.rotation.z=0,Re(-1)}),he.tick(0,0,o,p,m,a),ue=o.y,Object.assign(f,p)):he.active||(e===`time`?(a.harmony&&k?(te=!0,k=!1):te?(te=!1,k=!1):k=!k,Be(`close`),Wm(te?[64,67,71,74]:k?[74,81,86]:[86,81,74]),l.toast(te?`琥珀の夕映え`:k?`星降る宵`:`光の朝`)):e===`sound`?Vm():e===`close`||e===`map`||e===`help`?(D=e===`close`||D===e?``:e,ze(),l.open(D,o,f.yaw,a),Wm([D?79:74],.1,.055)):e===`warp`?Re(t):D||(e!==`slash`&&e!==`wave`&&e!==`frost`||x||S||je()||Ee.cast(e),e===`jump`&&Ie(),(e===`power`||e===`context`||e===`quest`)&&Pe()))}}let Ve={Space:`jump`,KeyE:`power`,KeyJ:`slash`,KeyQ:`wave`,KeyX:`frost`,KeyT:`time`,KeyM:`map`,KeyH:`help`,Escape:`close`};window.addEventListener(`keydown`,e=>{e.metaKey||e.ctrlKey||e.altKey||e.target?.type===`range`&&e.code.startsWith(`Arrow`)||([`Space`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`].includes(e.code)&&e.preventDefault(),e.repeat||Ee.fallen||(Ee.talking?(e.preventDefault(),e.code===`Escape`?Ee.close():[`KeyE`,`Enter`,`Space`].includes(e.code)&&Ee.talk()):e.code===`Escape`&&document.pointerLockElement===d?Te():ye.active?(e.preventDefault(),ye.key(e.code)):P.active?(e.preventDefault(),P.key(e.code)):ve.active?[`Escape`,`Space`,`Enter`].includes(e.code)&&ve.finish():e.code===`KeyF`&&!D&&!ge.active&&!he.active?(zm(),P.open()):ge.active?[`Escape`,`Space`,`Enter`].includes(e.code)&&ge.stop():(zm(),he.active?e.code===`Escape`?(he.stop(),i.root.rotation.z=0,Re(-1)):u.add(e.code):e.code===`Escape`?D?Be(`close`):performance.now()-Ke>200&&Be(`help`):D?Ve[e.code]===D&&Be(`close`):(u.add(e.code),Ve[e.code]&&Be(Ve[e.code]),e.code===`KeyR`&&Re(-1)))))}),window.addEventListener(`keyup`,e=>u.delete(e.code)),window.addEventListener(`focus`,Zm),window.addEventListener(`blur`,()=>{ze(),Qm()}),document.addEventListener(`visibilitychange`,()=>{document.hidden||Zm(),document.hidden&&(ze(),Qm())});let He=document.getElementById(`sprint`);He.onpointerdown=e=>{zm(),ee=!0,He.setPointerCapture(e.pointerId),He.classList.add(`active`)},He.onpointerup=He.onpointercancel=()=>{ee=!1,He.classList.remove(`active`)};let Ue=()=>document.pointerLockElement===d,We=()=>!D&&!ge.active&&!he.active&&!P.active&&!ye.active&&!Ee.talking&&!ve.active,Ge=!1,Ke=-1e3;document.addEventListener(`pointerlockchange`,()=>{g.clear(),fe=null,Ue()||(Ke=performance.now())}),document.addEventListener(`pointerlockerror`,()=>{Ge=!0,l.toast(`視点をドラッグで操作　・　J で攻撃`)}),document.addEventListener(`mousemove`,e=>{Ue()&&We()&&(p.yaw-=e.movementX*.0032,p.pitch=Yd(p.pitch+e.movementY*.003,-.49,1.21))}),d.onpointerdown=e=>{if(zm(),e.pointerType===`mouse`&&We()){if(Ue()){(e.button===0||e.button===2)&&Be(e.button===0?`slash`:`wave`);return}if(e.button===0&&d.requestPointerLock&&!Ge&&performance.now()-Ke>1e3){try{d.requestPointerLock()?.catch(()=>{Ge=!0})}catch{Ge=!0}if(!Ge)return}}if(d.setPointerCapture(e.pointerId),e.pointerType!==`mouse`&&(he.active||e.clientX<innerWidth*.42)&&de===null){de=e.pointerId;let t=document.getElementById(`stick`);t.style.left=e.clientX-53+`px`,t.style.top=e.clientY-53+`px`,t.style.transform=`none`}else g.set(e.pointerId,[e.clientX,e.clientY]),fe=e.pointerId,pe=0},d.onpointermove=e=>{if(de===e.pointerId){let t=document.getElementById(`stick`).getBoundingClientRect(),n=e.clientX-t.left-53,r=e.clientY-t.top-53,i=Math.max(38,Math.hypot(n,r));h.x=n/i,h.z=r/i,document.querySelector(`#stick div`).style.transform=`translate(`+h.x*34+`px,`+h.z*34+`px)`;return}if(!g.has(e.pointerId))return;let[t,n]=g.get(e.pointerId);if(g.set(e.pointerId,[e.clientX,e.clientY]),g.size===2){let[e,t]=g.values(),n=Math.hypot(e[0]-t[0],e[1]-t[1]);pe&&(p.zoom=Yd(p.zoom+(pe-n)*.022,1.45,10)),pe=n}else fe===e.pointerId&&!he.active&&(p.yaw-=(e.clientX-t)*.005,p.pitch=Yd(p.pitch+(e.clientY-n)*.0045,-.49,1.21))},d.onpointerup=d.onpointercancel=e=>{de===e.pointerId?(de=null,h.x=h.z=0,document.querySelector(`#stick div`).style.transform=``,document.getElementById(`stick`).removeAttribute(`style`)):(g.delete(e.pointerId),pe=0,fe=[...g.keys()][0])},d.onwheel=e=>{e.preventDefault(),p.zoom=Yd(p.zoom+e.deltaY*.006,1.45,10)},d.oncontextmenu=e=>e.preventDefault();let qe=e=>Number(u.has(e));function Je(e){A+=e;let t=qe(`KeyD`)-qe(`KeyA`)+h.x,n=qe(`KeyS`)-qe(`KeyW`)+h.z;if(Ee.fallen){m.set(0,0,0);return}if(he.active){he.tick(e,t,o,p,m,a),he.active&&(i.root.rotation.y=Math.atan2(m.x,m.z),i.root.rotation.z=he.roll);return}Math.hypot(t,n)>.1&&l.hideHint();let c=Z(o.x,o.z)<-.45&&!b&&o.y<.1,u=(ee||qe(`ShiftLeft`)||qe(`ShiftRight`))&&!C&&v>0,d=x?u?13.8:10.42:S?8.4:c?3.1:u?8.45:4.12,g=H(t,0,n);if(g.length()>1&&g.normalize(),S&&g.length()<.1&&(g.z=-1),g.applyAxisAngle(H(0,1,0),f.yaw),m.lerp(g.multiplyScalar(d),1-Math.exp(-e*(x?5.1:b?5.6:u?8.4:14))),m.length()>.15){let t=Math.atan2(m.x,m.z);ce+=Math.atan2(B(t-ce),V(t-ce))*(1-Math.exp(-e*14)),i.root.rotation.y=ce}se=b?Math.max(0,se-e):.105,oe>0&&se>0&&(x?Ne(!0):w>=0&&a.lit.includes(w)?Fe():(y=7.4,b=!0,se=oe=0,Gm(.13,890,.29))),oe=Math.max(0,oe-e),o.addScaledVector(m,e),dm(o,a.chapter<3);let _=Math.hypot(o.x-Qd.x,o.z-Qd.z);_>Qd.r-5&&!re&&(re=!0,l.toast(`外海への風が強い　・　島へ戻ろう`)),_<Qd.r-10&&(re=!1),_>Qd.r&&(o.x=Qd.x+(o.x-Qd.x)*Qd.r/_,o.z=Qd.z+(o.z-Qd.z)*Qd.r/_);let T=we(o.x,o.z);x&&T>-.163&&(Ne(),y=m.length()>5?3.23:1.12,m.clampLength(0,7.7));let D=x?Me():T;if(O=Math.max(0,O-e),b?(y-=e*(O>0?3.9:S?8:20),S&&(y=Math.max(y,-1.37)),o.y+=y*e,o.y<=D&&(y<-4&&(Gm(.22,D<0?1800:480,.24),s.burst(o,16770990,9)),o.y=D,b=S=!1,y=O=0)):o.y-D>.23?(b=!0,y=0):o.y=D,S||u&&g.length()>1&&!b&&!c?v-=e*(S?a.got.length===18?0:.052:.124):b||(v+=e*.21),v=Yd(v),v||(C=!0,S=!1),v>.29&&(C=!1),x&&m.length()>2&&A-N>.22){let e=o.clone().addScaledVector(m,-.069);e.y=.054,s.burst(e,11270653,7),N=A}if(c&&A-N>(m.length()>1?.29:1.21)&&(s.pulse(H(o.x,.025,o.z),10153983,1.28),m.length()>1&&s.burst(H(o.x,.02,o.z),10418938,6),N=A),ke(),r.notes.forEach((e,t)=>{if(!e.visible||e.position.distanceToSquared(o.clone().add(H(0,.91,0)))>1.63)return;a.got.push(t),a.got.length===12&&(a.azure=!0),Oe(),s.burst(e.position),v=1,Wm([76,81,88].map(e=>e+[0,2,5,7][t%4]));let n={6:`風の精スズが仲間になった`,12:`新しい装い「夜凪」　・　手帳で着替え`,18:`星渡りの加護　・　滑空中に E で上昇`}[a.got.length];n&&(Wm([69,74,76,81,86],.16),s.pulse(o),s.burst(e.position,8387327,63)),l.toast(n||`星のかけら　`+a.got.length+` / 18`,n?4800:1900)}),A>6&&l.hideHint(),Se()&&M!==Q.name&&(M=Q.name,l.area(M),a.garden||(a.garden=!0,Oe(),l.toast(`雲の音庭　・　転移地点を発見`,4300))),w!==-1&&M!==nf[w][2]&&(M=nf[w][2],l.area(M)),j-=e,(j>0||a.pin)&&(E!==-1||a.destination)){let[e,t]=a.pin||a.destination||(Ce()?rf:nf)[E];ne=H(e-o.x,0,t-o.z).clampLength(0,3.35).add(o),ne.x+=.78*V(f.yaw),ne.z-=.78*B(f.yaw),ne.y=Math.max(o.y,Z(ne.x,ne.z))+1.65+.11*B(A*4)}else if(a.got.length>=6&&!S){let e=H(.85+.17*B(A*1.6),1.75+.16*B(A*2.3),.25+.12*V(A*1.26)).applyAxisAngle(H(0,1,0),f.yaw);ne=o.clone().add(e)}else ne=null;!ae&&A-ie>5&&(l.toast(`このブラウザでは進行を保存できません`),ie=A,ae=!0)}function Ye(e){if(_e.tick(A,e,o),Ee.talking)return A+=e,oe=j=0,m.set(0,0,0),i.root.visible=!0,i.pose(A,e,0,!0,!1,we(o.x,o.z),0,!1),s.update(A,e,o,a.lit,null),Ee.converse(A,e),A;if(Im(k,te),r.device.tick(A,e),ve.active)return A+=e,ve.tick(A,e),s.update(A,e,o,a.lit,null),Xm(4,!0,!1,!1,!1,a.lit.length),A;if(ve.moor(A),ye.active)return A+=e,ye.tick(e),s.update(A,e,o,a.lit,null),Xm(0,!1,!1,!1,!0,a.lit.length),A;if(P.active)return A+=e,i.root.visible=!1,i.floatShadow(!1),s.update(A,e,o,a.lit,null),P.tick(A,e,o,!0),Xm(0,!1,!1,!1,!0,a.lit.length),A;P.tick(A,e,o,!D&&!ge.active&&!he.active&&!b&&!x);let n=!1;if(!D&&!ge.active){p.yaw+=(qe(`ArrowLeft`)-qe(`ArrowRight`))*e*1.96,p.pitch=Yd(p.pitch+(qe(`ArrowDown`)-qe(`ArrowUp`))*e*1.36,-.49,1.21);let t=Math.ceil(e/.012);for(let n=0;n<t;n++)Je(e/t);if(he.active||Ee.tick(A,e,!x&&!S&&!je()),n=i.pose(A,e,m.length(),!b,S,we(o.x,o.z),y,x),n&&m.length()>6&&!b&&!x&&o.y>0&&s.burst(o.clone().addScaledVector(m,-.038),16772528,4),s.update(A,e,o,a.lit,ne,f.yaw,!!(a.pin||j>0)),!he.active){let e=b?-1:xe(),t=x?`エイから降りる`:je()?`星波のエイに乗る`:!b&&_e.near(o)?`翼の宝箱を開ける`:be()?`天風の竪琴を弾く`:e===0?`雲の音庭へ飛ぶ`:e===1?`桜守の丘に戻る`:``;l.update(o,f.yaw,a,w,v,b,S,T,t||(b?``:Ee.cue),x)}}if(Xm(m.length(),S,!b&&!D&&!ge.active,o.y<0||x,!!D||ge.active,a.lit.length,n),ge.active&&(A+=e,s.update(A,e,o,a.lit,null)),ge.tick(e,t,D),ge.active)return c.update(e,!1,o,ce,0,!1),A;for(let t in f)f[t]=Av(f[t],p[t],15,e);ue=Av(ue,Math.max(-.75,o.y),b?16:13,e);let{yaw:u,pitch:d,zoom:h}=f,g=H(o.x,ue+Math.min(1.57,1.04+h*.105),o.z),_=Ee.battle,C=_&&Ee.boss;me=Av(me,+!!x,8,e);let E=pm(g,u,d+.121*me+(_?.194:0),h+(S?.93:1.938*me)+(C?2.88:_?1.84:0),le,e);return le=E.range,t.position.copy(E.position),t.lookAt(g),i.root.visible=le>.78,s.suzu.setVisible(!0),c.update(D?0:e,x,o,i.root.rotation.y,m.length(),!0),x&&i.floatShadow(!1),t.fov=Av(t.fov,(innerWidth<innerHeight?66:53)+(m.length()>6?4:0),4,e),t.updateProjectionMatrix(),Ee.landmark(),A}return De(),ke(),{update:Ye,story:Ee,draw:()=>n.render(e,t),state:a,race:he,ferry:ve,lyre:ye,get sunset(){return te},film:ge,song:P,get night(){return k},view:f,targetView:p,action:Be,warp:Re,get stats(){return{energy:v,glide:S,riding:x,air:b,near:w,vy:y,dist:T,speed:m.length(),modal:D,time:A}}}}var Mv=`#fff2da`,Nv=`#ffbe51`,Pv=`#153c68`,Fv=`#48dfe6`,Iv=(e,t,n)=>[V(e)*t,n,B(e)*t];function Lv(e){let t=W(e),n=(e,n,r,i,a=r,o=48)=>J(t,e,0,n,0,r,a,i,o),r=(e,n,r,i)=>Y(t,e,0,n,0,r,i,64).rotation.x=R/2;n(Mv,.15,4.5,.3),n(Mv,.45,4.3,.3,4.4),n(Mv,.8,4.1,.4,4.25),n(Pv,1,3.95,.1),r(Mv,1.1,4.1,.2),r(Nv,1.32,4.1,.06),n(Mv,1.85,.8,1.7,1.1,24),r(Nv,1.1,1.1,.07),r(Nv,2.65,.85,.07),n(Mv,2.9,1.95,.4,1.3,40),n(Pv,3.08,1.85,.04),r(Mv,3.2,1.95,.1),r(Nv,3.31,1.95,.04),n(Mv,3.75,.3,1.3,.5,16),K(t,Nv,0,3.7,0,.45,.3,.45),n(Mv,4.55,1.05,.3,.45,32),n(Pv,4.67,.95,.04,.95,32),r(Nv,4.72,1.05,.07),K(t,Nv,0,4.75,0,.16,.1,.16);for(let e=0;e<36;e++)J(t,Nv,...Iv(e*z/36,4.2,.8),.05,.05,.4,5);for(let e=0;e<12;e++)J(t,Nv,...Iv(e*z/12,.97,1.85),.05,.05,1.5,5);for(let e=0;e<8;e++){let n=e*z/8,r=n+R/8;K(t,Nv,...Iv(n,2,3.3),.24,.18,.24),id(t,Nv,Iv(n,2,3.3),Iv(n,2.3,3.26),.07,.1),X(t,Nv,[Iv(n,1.95,3.2),Iv(n,1.8,3.6),Iv(n,1.9,3.9)],.05),X(t,`#a1faff`,Array.from({length:9},(e,t)=>{let r=t/8;return Iv(n,2.3+1.4*r,3.28-2.16*r+6.4*r*(1-r))}),.025,5),J(t,Fv,...Iv(r,1.95,3.5),0,.12,.6,5),J(t,Fv,...Iv(r,.75,4.95),0,.1,.5,5)}sd(t,new jo({vertexColors:!0,roughness:.45,side:2}));let i=W(e),a=cd(256,e=>{let t=e.createRadialGradient(128,128,0,128,128,128);t.addColorStop(0,`rgba(72,223,230,.95)`),t.addColorStop(.6,`rgba(30,140,205,.85)`),t.addColorStop(1,`rgba(21,60,104,.9)`),e.fillStyle=t,e.fillRect(0,0,256,256),e.strokeStyle=`rgba(255,242,218,.55)`,e.lineWidth=3,e.setLineDash([22,14]);for(let t=24;t<128;t+=20)e.lineDashOffset=t*3,e.beginPath(),e.arc(128,128,t,0,z),e.stroke()});a.center.set(.5,.5);let o=new Tr({map:a,transparent:!0,depthWrite:!1}),s=new Ka(1,48).rotateX(-R/2);for(let[e,t]of[[1.11,3.95],[3.14,1.85],[4.72,.95]]){let n=new Qr(s,o);n.position.y=e,n.scale.setScalar(t),i.add(n)}let c=new Qr(new qa(.08,.3,1,14,1,!0).translate(0,.5,0),new Tr({color:Fv,transparent:!0,opacity:.35,depthWrite:!1,blending:2,side:2}));c.position.y=4.74,i.add(c);let l=ud(i,Fv,0,6.3,0,1.4);ud(i,Mv,0,4.9,0,1.8);let u=new pa(new To(1),new Tr({transparent:!0,depthWrite:!1,blending:2}),314),d=new nr,f=[Yu(Mv),Yu(Fv),Yu(Nv),Yu(Fv)],p=[],m=[];for(let e=0;e<314;e++)p.push(U(-1,1)),m.push(U(-1,1)),u.setColorAt(e,Qu(f));return u.frustumCulled=!1,i.add(u),e=>{let t=0,n=e=>{d.scale.setScalar(e),d.updateMatrix(),u.setMatrixAt(t,d.matrix)};for(let r=0;r<8;r++){let i=r*z/8,a=V(i),o=B(i);for(let r=0;r<28;r++,t++){let i=(e*.45+r/28)%1,s=2.3+1.4*i,c=p[t]*.06*(1+2*i);d.position.set(a*s-o*c,3.28-2.16*i+6.4*i*(1-i)+m[t]*.04,o*s+a*c),n(.05*(.7+.5*B(e*18+t*5.3))*Math.min(1,(1-i)*10))}}for(let r=0;r<90;r++,t++){let i=(e*.55+r/90)%1,a=.6*i*(p[t]*.5+.5),o=m[t]*R;d.position.set(V(o)*a,4.76+7.4*i*(1-i),B(o)*a),n(.055*(.7+.5*B(e*16+t*3.1)))}u.instanceMatrix.needsUpdate=!0;let r=1+.1*B(e*9);c.scale.set(r,1.5+.25*B(e*4),r),l.scale.setScalar(1.3+.2*B(e*5)),o.opacity=.9+.08*B(e*2),a.rotation=e*.12}}function Rv(e){let t=`#efe6d2`,n=`#c9d3d9`,r=`#9aa6ae`,i=`#d4af37`,a=`#2ec4b6`,o=W(e);ad(o,t,[[0,1.33,0,1.15,1.05],[0,1.7,0,.95,.88],[0,2.5,0,.7,.62],[0,3.2,0,.48,.4],[0,3.8,0,.52,.4],[0,4.4,0,.58,.36],[0,4.7,0,.52,.3],[0,4.95,0,.17,.17],[0,5.25,0,.15,.15]],36),ad(o,i,[[0,1.33,0,1.18,1.08],[0,1.52,0,1.12,1.02]],36),ad(o,i,[[0,3.1,0,.5,.42],[0,3.4,0,.5,.42]],36),ad(o,i,[[0,4.62,0,.56,.36],[0,4.78,0,.5,.31]],36),K(o,a,0,4.45,.36,.09,.09,.05);for(let e=0;e<28;e++){let r=e*z/28;id(o,e%2?t:n,[B(r)*1.13,1.55,V(r)*1.03],[B(r)*.5,3.15,V(r)*.42],.09,.03)}for(let e=0;e<16;e++){let r=e*z/16;K(o,e%2?n:t,B(r)*1.2,1.45,V(r)*1.1,.22,.14,.22,8)}K(o,t,0,5.62,.06,.36,.44,.38,24),K(o,t,0,5.3,.2,.18,.15,.18),K(o,t,0,5.55,.4,.05,.07,.06),K(o,`#b9a9a0`,0,5.38,.37,.07,.02,.03);for(let e of[-1,1])K(o,r,e*.14,5.68,.412,.08,.015,.02),K(o,r,e*.14,5.76,.39,.1,.012,.02),X(o,n,[[0,6,.25],[e*.25,5.95,.38],[e*.4,5.7,.3],[e*.45,5.4,.15]],.06);K(o,n,0,5.72,-.08,.42,.46,.43,24);for(let e=0;e<18;e++){let r=(e/17-.5)*.8,i=.05*B(e*8.7);X(o,e%2?n:t,[[r,5.95,-.05],[r*1.2-.05,5.3,-.42],[r*1.3-.3,4.4,-.6+i],[r*1.2-.6,3.5,-.75],[r-.95,2.8,-.85+i]],.09)}Y(o,i,0,5.98,.02,.38,.03).rotation.x=R/2,id(o,i,[0,6,.2],[0,6.6,.18],.08,.01);for(let e of[-1,1])id(o,i,[e*.18,6,.2],[e*.28,6.35,.17],.06,.01),id(o,i,[e*.32,5.95,.12],[e*.5,6.2,.05],.05,.01);K(o,a,0,5.98,.39,.06),id(o,t,[.6,4.55,0],[.85,3.95,.35],.14,.12),id(o,t,[.85,3.95,.35],[.55,4.25,.9],.18,.07),od(o,n,[[.85,3.95,.35],[1.15,3.1,.3],[.8,2.6,.35],[.7,3.4,.4]]),K(o,t,.55,4.27,.93,.08),id(o,t,[-.6,4.55,0],[-.75,3.7,.15],.14,.12),id(o,t,[-.75,3.7,.15],[-.55,3.1,.6],.2,.09),K(o,t,-.55,3.05,.62,.08),id(o,i,[.55,4.22,.93],[.55,3.98,.9],.015),ad(o,a,[[.55,3.45,.9,.2,.2],[.55,3.55,.9,.17,.17],[.55,3.75,.9,.13,.13],[.55,3.93,.9,.05,.05],[.55,3.97,.9,.01,.01]],20),Y(o,i,.55,3.45,.9,.2,.02).rotation.x=R/2,K(o,i,.55,3.42,.9,.04),K(o,a,.55,4,.9,.045),od(o,t,[[.53,3.4,.9],[.57,3.4,.9],[.57,2.9,.9],[.53,2.9,.9]]);let s=(e,t,n,r,i,a,s,c)=>{let l=t*V(a),u=B(a),d=n+l*s/2,f=r+u*s/2;od(o,e,[[n,r,i],[d-u*c,f+l*c,i-.03],[n+l*s,r+u*s-.08*s,i-.08],[d+u*c,f-l*c,i-.03]])};for(let e of[-1,1]){for(let r=0;r<4;r++)for(let i=0;i<14;i++){let a=1.25-i*2.1/13,o=Math.min(2.5,(1.65+.2*B(2*a))/Math.max(.3,V(a)))*[1,.72,.48,.28][r];s((i+r)%2?t:n,e,e*.4,4.4,-.9+r*.1,a,o,.2-r*.03)}X(o,i,[[e*.4,4.4,-.6],[e*.9,5.5,-.7],[e*1.7,5.6,-.7],[e*2.1,5,-.72]],.05)}for(let e of[-1,1])X(o,a,[[e*.4,4.7,.25],[e*.7,4.3,-.2],[e*1,3.6,-.8],[e*1.5,3.1,-1.2]],.04)}var zv=`#f3ead6`,Bv=`#e2d2ae`,Vv=`#e2b542`,Hv=`#1e4db7`,Uv=`#b7633a`,Wv=`#33e0d0`;function Gv(e,t,n,r,i,a){G(e,Vv,t,n,r+.05,i+.45,a+.4,.1),K(e,Vv,t,n+a/2+.2,r+.05,(i+.45)/2,i*.95,.05),G(e,Wv,t,n,r+.1,i,a,.1),K(e,Wv,t,n+a/2,r+.1,i/2,i*.9,.04)}function Kv(e,t,n,r,i,a,o,s,c,l){let u=W(e,t,0,n),d=r*.62,f=a+c,p=f+.55;G(u,zv,0,(i+a)/2,0,r,a-i,r),i||G(u,Bv,0,.6,0,r+1,1.2,r+1),G(u,Bv,0,a,0,r+.7,.6,r+.7),G(u,Vv,0,a-.9,0,r+.3,.25,r+.3);for(let e of[-1,1])for(let t of[-1,1]){let n=(a-i)*.7;G(u,Bv,e*r/2,i+n/2,t*r/2,.9,n,.9),J(u,Uv,e*r/2,i+n+.8,t*r/2,0,.55,1.6,6)}for(let e=i+3;e<a-5;e+=6)for(let t of r>4?[-r*.22,r*.22]:[0])Gv(u,t,e+1.6,r/2,.9,3);J(u,zv,0,a+.3+c/2,0,d*.7,d*.7,c,s),J(u,Vv,0,f+.4,0,d*1.04,d*1.04,.3,s),J(u,Hv,0,p+o/2,0,0,d,o,s);for(let e of[.3,.6])J(u,Vv,0,p+o*e,0,d*(1-e-.05)+.08,d*(1-e+.05)+.08,o*.1,s);K(u,Vv,0,p+o+.1,0,.4,.4,.4),J(u,Uv,0,p+o+l/2,0,0,.22,l,6)}function qv(e){let t=W(e);for(let[e,n,r,i,a,o,s,c,l]of[[0,-11,7,11,30,11.05,8,2,2.4],[7,-4.5,3.2,11,20,7,6,2.5,2.2],[7,-18.5,3.2,11,17,6,8,2,2.2],[16.5,2,5,0,24,10.5,8,3,2.2],[17.5,-12,5,0,19,9,6,2,2.2],[19,-20,4,0,26,9,12,2.5,2.2]])for(let u of e?[-1,1]:[1])Kv(t,u*e,n,r,i,a,o,s,c,l);Y(t,Vv,0,36,-15,6.5,.2,48),Y(t,`#ffe08a`,0,36,-15.6,5.2,.12,40);for(let e of[-1,1]){G(t,zv,e*3.6,3.5,.65,1.1,7,1.2),G(t,Vv,e*3.6,.3,.75,1.5,.6,1.4),G(t,Vv,e*3.6,7.15,.7,1.4,.3,1.3);for(let n=0;n<7;n++){let r=3*(1-(n/7)**2),i=7.3+n*.55;G(t,n%2?Bv:zv,e*(r+4.15)/2,i,.65,4.15-r,.55,1),G(t,Vv,e*(r+.1),i,1.2,.2,.55,.3)}}G(t,Vv,0,10.6,.65,1.3,.9,.7),Gv(t,0,8.7,.32,1.2,2);for(let e of[-1,1]){for(let n of[5.1,8,10.7])G(t,zv,e*n,5.25,.65,.6,10.5,1.2);G(t,Vv,e*7.65,7.65,.55,7.1,.3,1);for(let n of[6.55,9.35])Gv(t,e*n,3.8,.32,1.5,3.2),Gv(t,e*n,9,.32,.8,1.2);G(t,zv,e*13,4.5,-9.5,3,9,21),G(t,Vv,e*13,9.1,-9.5,3.6,.3,21.6),G(t,Hv,e*13,9.95,-9.5,3.4,1.4,21.4),Gv(t,e*13,4.5,1,.8,3.2)}G(t,Vv,0,10.75,.6,22.6,.4,1),[[18,11,6,1.6],[13,17,4,1.4],[8,21,3.5,1.2]].forEach(([e,n,r,i])=>{G(t,zv,0,n+r/2,.2,e,r,i),G(t,Vv,0,n+r,.2,e+.6,.35,i+.4)}),J(t,Hv,0,27.95,.2,0,5.2,7,8),J(t,Uv,0,32.2,.2,0,.22,2,6),K(t,Vv,0,31.4,.2,.4,.4,.4);for(let e of[-1,1])G(t,Bv,e*9.3,13,.2,1.2,4,1.2),J(t,Hv,e*9.3,16.25,.2,0,.9,2.5,6),K(t,Vv,e*9.3,17.7,.2,.3,.3,.3);K(t,Wv,0,14,1,2.6,2.6,.1),Y(t,Vv,0,14,1.05,2.75,.22,40),Y(t,Vv,0,14,1.12,1.7,.1,32),G(t,Vv,0,14,1.1,.12,3.4,.1),G(t,Vv,0,14,1.1,3.4,.12,.1);for(let e=0;e<12;e++){let n=e*Math.PI/6;K(t,Vv,Math.cos(n)*2.25,14+Math.sin(n)*2.25,1.2,.14,.14,.1)}G(t,Vv,0,14.8,1.25,.22,1.7,.1),G(t,Vv,.6,14,1.25,1.2,.28,.1),K(t,Vv,0,14,1.3,.35,.35,.15)}var Jv=`#ffefd1`,Yv=`#f9bf57`,Xv=`#254173`,Zv=`#a49690`,Qv=`#39cfcd`;function $v(e){let t=W(e,90,4,-113),n=W(t),r=W(t),i=W(t),a=(e,t,n,r,i=13,a=4)=>im.push({x:90+e,z:t-113,w:n/2,d:r/2,r:Math.hypot(n,r)/2,cos:1,sin:0,kind:`house`,y:a,h:i,top:a+i});qv(i);for(let e of[-1,1]){for(let t of[3.41,5.18,7.93,10.7]){G(i,Xv,e*t,5.36,1.28,.17,9.57,.21);for(let n of[.5,1,7,9.68,10.42])G(i,Yv,e*t,n,1.31,.76,.19,.45),q(i,Qv,e*t,n+.34,1.34,.22,.34,.22)}for(let t of[4.38,6.92]){let n=W(i,e*t,14.1,1.27);G(n,Xv,0,0,0,1.62,4.58,.22),G(n,Xv,0,-2.24,0,1.15,1.15,.2).rotation.z=R*.25;for(let e of[-1,1])G(n,Yv,e*.71,0,.14,.045,4.5,.062);G(n,Yv,0,2.35,0,2.1,.16,.33),q(n,Yv,0,.2,.19,.58,1.68,.15),q(n,Qv,0,.2,.27,.29,.8,.12),Y(n,Yv,0,.2,.32,.54,.04);for(let e=0;e<3;e++)q(n,Jv,0,-1.58-e*.29,.19,.11,.14,.1)}for(let t=0;t<3;t++){let n=(1.2+t*1.8)*e;G(i,Xv,n,18.94,1,.97,2.95,.2),q(i,Qv,n,18.95,1.11,.36,1.72,.16),Y(i,Yv,n,19.05,1.25,.52,.065)}for(let[t,n]of[[6.55,3.81],[9.35,3.81]])G(i,Yv,t*e,n,.52,.06,4.91,.11),G(i,Yv,t*e,n,.52,1.52,.09,.11)}bf(i),G(r,Zv,0,-3.07,1,44,6,52),G(r,Jv,0,-.14,1,44.2,.26,52.2),G(r,Xv,0,-.68,1,44.3,.33,52.3);for(let e=0;e<22;e++)for(let t=0;t<26;t++)G(r,(e+t)%2?`#ded5bd`:`#ece0ca`,e*2-21,-.04,t*2-24,1.987,.08,1.987);G(r,Zv,0,-.56,51,7.4,1,48);for(let e=0;e<48;e++)G(r,e%2?`#e2cfb3`:`#e8dac4`,0,-.065,e+27.5,7.4,.13,.987);for(let e of[-1,1]){G(r,Xv,e*2.79,.006,51,.18,.012,48),G(r,Yv,e*2.62,.008,51,.047,.014,48),G(r,Jv,e*3.48,.76,51,.32,.16,48),a(e*3.55,51,.31,48,.93);for(let t=0;t<=48;t++)G(r,Jv,e*3.48,.35,27+t,.18,.7,.27);for(let n=0;n<=6;n++){let i=27+8*n;if(G(r,Jv,e*3,-3,i,1.4,5.7,1.5),G(r,Jv,e*3.43,.65,i,.72,1.3,.72),G(r,Xv,e*3.43,1.34,i,.87,.14,.87),J(r,Yv,e*3.43,1.72,i,.065,.15,.7,8),q(r,Qv,e*3.43,2.19,i,.19,.39,.19),ud(t,6750194,e*3.43,2.2,i,1.15),n<6)for(let t=0;t<14;t++){let n=R*(t+.5)/14;G(r,t===6||t===7?Yv:Jv,e*3.17,-4.75+3.6*B(n),i+4+3.68*V(n),.93,.68,.87).rotation.x=n}}for(let t of[e*13,e*18])for(let e=0;e<3;e++){let n=5+8*e;J(r,Jv,t,.3,n,1.38,1.65,.6,12),J(r,`#597853`,t,.64,n,1.25,1.27,.15,12),J(r,`#28695e`,t,2.76,n,.08,1.21,4.4,10),J(r,`#4e9864`,t,3.82,n,.03,.84,3.79,10),om(90+t,n-113,1.32,5,4)}G(r,Jv,e*21.79,.55,1,.43,1.1,52),a(e*21.79,1,.43,52,1.2),G(r,Jv,e*12.8,.54,26.8,18.4,1.08,.4),a(e*12.8,26.8,18.4,.4,1.2),a(e*16.5,-11,11,22,25),a(e*16.5,2,5.6,5.6,24),a(e*6.9,.64,8,.9,10),G(n,Jv,e*11,5.5,-11,.6,11,22),G(n,Jv,e*7,5.5,0,8,11,.63),a(e*7,0,8,.68),G(n,Yv,e*2.83,.04,-10,.11,.04,20);for(let r=0;r<4;r++){let i=-2.4-r*5.45,a=e*8.9;om(90+a,i-113,.78,11,4),J(n,Jv,a,5.25,i,.48,.64,10.5,12);for(let e of[.35,1.1,8.38,9.64,10.22])J(n,e===1.1||e===8.38?Yv:Xv,a,e,i,.81,.82,.23,12);G(n,Xv,e*10.6,5,i,.18,8,3.61);for(let t=-1;t<=1;t++)G(n,t===0?`#83e5fb`:`#5e9de7`,e*10.49,4.92,i+t,.09,6.42-Math.abs(t),.82),q(n,Yv,e*10.36,4.92,i+t,.123,1,.23);ud(t,8712191,e*10.24,5,i,4),e===1&&G(n,Xv,0,9.96,i,18,.51,.65),e===1&&G(n,Yv,0,9.61,i,18,.12,.75)}}G(n,Jv,0,9,0,6,4,.65),G(n,Xv,0,10.76,-11,22,.4,22),G(n,`#2e5387`,0,5.5,-22,22,11,.54),a(0,-22,44,.61),G(n,`#354b8a`,0,.014,-10,5.55,.028,20);for(let e of[-1,1]){for(let t=0;t<22;t++){let r=-t*.878-.41;G(n,Yv,e*2.47,.041,r,.13,.017,.13).rotation.y=R*.25}G(n,Yv,e*2.28,.041,-10,.034,.016,19.9);for(let r=0;r<4;r++){let i=-2.42-r*5.45;for(let t=0;t<8;t++){let r=(t+.5)*R/16;G(n,Jv,e*(8.94-4.76*(1-V(r))),6.3+3.7*B(r),i,.78,1.18,.64).rotation.z=e*r,G(n,Yv,e*(8.41-4.47*(1-V(r))),6.3+3.12*B(r),i,.138,1.06,.68).rotation.z=e*r}let a=6.2*e;J(n,Xv,a,1.36,i,.13,.32,2.72,8),J(n,Yv,a,2.67,i,.53,.17,.48,8),q(n,Qv,a,3.23,i,.31,.64,.31),ud(t,8183807,a,3.21,i,1.9),om(a+90,i-113,.34,3.81,4)}}for(let e of[3.97,4.21,4.73])Y(n,Yv,0,.057,-12,e,.028,72).rotation.x=R/2;for(let e=0;e<24;e++){let t=e*z/24,r=W(n,0,.052,-12);r.rotation.y=t,q(r,Yv,0,0,4.46,.12,.027,e%3?.25:.83)}for(let e of[1.93,2.35,3.75,4.18])Y(n,Yv,0,5.5,-21.5,e,.078);for(let e=0;e<12;e++){let t=W(n,0,5.5,-21.42);t.rotation.z=z*e/12,q(t,Yv,0,3,0,.24,e%3?.62:1.4,.12)}q(n,Qv,0,5.5,-21.44,1,1.88,.35),ud(t,4848127,0,5.5,-20.96,5);for(let e of[-1,1]){let n=W(r,e*6.6,0,5);om(90+e*6.6,-108,1.47,6,4),n.rotation.y=-e*.32;for(let e=0;e<4;e++)G(n,e===2?Yv:Zv,0,.2+e*.32,0,2.64-.28*e,.37,2.64-.28*e);Rv(n),ud(t,6094819,e*6.6+.55,3.63,5.87,1.02)}let o=W(t,0,0,13.5);om(90,-99.5,4.48,5,4);let s=Lv(o);for(let e=0;e<32;e++){let t=W(r,0,.045,13.5);t.rotation.y=z*e/32,q(t,e%2?Qv:Yv,0,0,4.85,.19,.023,e%4==0?.59:.29)}for(let e of[4.6,5.29])Y(r,Yv,0,.056,13.5,e,.035,96).rotation.x=R/2;return bf(r),bf(n),(e,t)=>{o.visible=Math.hypot(t.x-90,t.z+99.5)<106,o.visible&&s(e)}}var ey=.423,ty=.373,ny=.098,ry=wt.smoothstep;function iy(e,t,n,r){let i=(t,n)=>lm(t,n,e.position.y),a=H(),o=H(),s=new kn,c=0,l=1/0,u=1/0,d=r.geometry.attributes.position;d.setUsage(Ye);for(let e of n)e.pitch=e.roll=0,e.planted=!1;function f(e,t,n,r){o.copy(e).applyMatrix4(s).sub(t.position);let i=Math.max(.44,Math.hypot(o.z,o.y)),a=Math.acos(Yd((i*i-ey*ey-ty*ty)/(2*ey*ty),-.76,.999)),c=Math.atan2(-o.z,-o.y)-Math.atan2(ty*B(a),ey+ty*V(a));t.rotation.x+=(Yd(c,-1.39,.91)-t.rotation.x)*r,n.rotation.x+=(a-n.rotation.x)*r}return(r,o,p,m,h,g,_)=>{let v=(1-m)*(1-h),y=e.position,b=e.rotation.y,x=B(b),S=V(b),C=!1;if(v>.04){let e=(i(y.x+S*.11,y.z-x*.11)-i(y.x-S*.11,y.z+x*.11))*.5;c+=(Math.min(.113,Math.abs(e))*(1-p*.63)-c)*(1-Math.exp(-r*18)),t.position.y-=v*(.015+c+p*(.043+.032*Math.abs(V(o))))}t.updateWorldMatrix(!0,!1),s.copy(t.matrixWorld).invert();for(let e of n){let{s:n,hip:s,knee:c,ankle:l}=e,u=Math.atan2(-n*B(o),-n*V(o)),d=v*(1-ry(Math.abs(u),.54,1.48)*p),h=p>.52&&v>.67&&u>-.87&&u<.85;if(h&&!e.planted&&(C=!0),e.planted=h,d>.012){let t=Yd(g/(5.5+g*1.2),.28,.53),o=-Yd(u,-1.06,1.09)*t*p+.029*n*(1-p),l=y.x+x*o+S*.102*n,m=y.z+S*o-x*.102*n,h=i(l+x*.168,m+S*.168),v=i(l-x*.071,m-S*.071),b=i(l-S*.052,m+x*.052),C=i(l+S*.052,m-x*.052),w=Yd(h*.29+v*.71-_,-.226,.214);a.set(l,_+ny+w,m),f(a,s,c,d);let T=1-Math.exp(-r*28);e.pitch+=(Yd(-Math.atan((h-v)/.239),-.59,.62)-e.pitch)*T,e.roll+=(Yd(Math.atan((C-b)/.104),-.38,.38)-e.roll)*T}let b=e.pitch-s.rotation.x-c.rotation.x-t.rotation.x;if(l.rotation.x=Yd(b,-.96,.91)*d+(1-d)*(.09*m-.19*p),l.rotation.z=(e.roll-t.rotation.z)*d,v>.5){l.localToWorld(a.set(0,-.098,.051));let e=i(a.x,a.z);if(e>a.y+.004){let t=Math.min(.29,e-a.y);l.getWorldPosition(a),a.y+=t;let n=s.rotation.x+c.rotation.x;f(a,s,c,v),l.rotation.x+=n-s.rotation.x-c.rotation.x}}}if(Math.abs(l-y.x)+Math.abs(u-y.z)>.012){for(let e=0;e<d.count;e++){let t=d.getX(e),n=-d.getY(e);d.setZ(e,i(y.x+t,y.z+n)-_)}d.needsUpdate=!0,l=y.x,u=y.z}return C}}var ay=`#ffc968`,oy=`#fff1b1`,sy=`#17bdbb`,cy=`#147e92`,ly=`#232447`,uy=`#fff6de`;function dy(e,t,n,r,i,a,o){od(e,t,[[n,r+o,i],[n-a,r,i],[n,r-o,i],[n+a,r,i]])}function fy(e,t,n,r,i,a=1){let o=W(e,t,n,r);o.rotation.y=a===1?0:R,Y(o,oy,0,0,0,i,.0046,28),Y(o,ay,0,0,.001,i*.81,.0027,24);for(let e=0;e<4;e++){let t=W(o);t.rotation.z=e*R*.5,q(t,ay,0,i*1.04,0,.011,e%2?i*.53:i*.72,.009),q(t,oy,0,i,.005,.006,i*.39,.007)}q(o,cy,0,0,.006,i*.51,i*.82,.017),q(o,sy,0,0,.012,i*.41,i*.6,.015),q(o,oy,-.007,.009,.024,.006,.013,.004)}function py(e){fy(e,0,.452,.188,.046),fy(e,0,.446,-.247,.049,-1),fy(e,0,.095,.152,.037);for(let t of[-1,1]){for(let n=0;n<2;n++)X(e,n?oy:ay,[[t*.022,.485+.015*n,.164],[t*.09,.486+.014*n,.143],[t*.152,.506+.014*n,.112],[t*.19,.529+.01*n,.048]],n?.002:.004);for(let n=0;n<3;n++){let r=W(e,t*(.051+.023*n),.332+n*.028,.166-.014*n);r.rotation.y=t*(.29+.12*n),r.rotation.z=-t*.21,dy(r,n===1?oy:uy,0,0,.003,.009,.028),q(r,ay,0,0,.007,.005,.013,.004)}X(e,oy,[[t*.045,.295,.158],[t*.056,.236,.117],[t*.088,.171,.087],[t*.116,.136,.057]],.0034),X(e,cy,[[t*.055,.296,.155],[t*.068,.238,.111],[t*.098,.177,.082]],.004);for(let n=0;n<3;n++)K(e,ay,t*(.066+n*.026),.106,.125-.013*n,.007,.007,.007,8);if(t<0){let t=[];for(let n=0;n<13;n++){let r=n/12,i=.15+r*1.47,a=[-.229*B(i),.074-.113*B(R*r),.207*V(i)];t.push(a),K(e,n%3?ay:oy,...a,.006,.009,.006,7)}X(e,ay,t,.0029,4),Y(e,ay,-.177,-.067,.143,.029,.003,21),q(e,sy,-.177,-.067,.146,.012,.028,.009)}}for(let t=0;t<4;t++){let n=.354-t*.051,r=[.168,.156,.128,.114][t];q(e,t===0?sy:ay,0,n,r,t===0?.015:.008,t===0?.025:.012,.009)}}function my(e,t,n){let r=W(e,n*.082,-.064,0);r.rotation.y=n*R/2,Y(r,ay,0,0,.007,.04,.005,24);for(let e=0;e<5;e++){let t=W(r);t.rotation.z=e*z/5,q(t,oy,0,.039,.009,.009,.024,.006)}q(r,ay,0,0,.021,.023,.044,.009),q(r,cy,0,0,.026,.017,.036,.008);for(let t of[-1,1])X(e,cy,[[n*.025,.027,t*.04],[n*.049,-.046,t*.078],[n*.052,-.098,t*.079],[n*.031,-.15,t*.066]],.004),X(e,ay,[[n*.014,.022,t*.048],[n*.033,-.059,t*.089],[n*.032,-.108,t*.091],[n*.017,-.152,t*.068]],.0037);for(let e=0;e<6;e++){let n=W(t);n.rotation.y=e*R/3,X(n,ay,[[0,-.04,.062],[-.019,-.086,.066],[0,-.15,.094]],.003,4),X(n,cy,[[0,-.08,.067],[.021,-.137,.084],[0,-.164,.094]],.0036,4),q(n,oy,0,-.207,.094,.009,.018,.006)}J(t,ay,0,-.05,0,.06,.063,.007,16)}function hy(e){function t(e,t,n=0){let r=.019*V(e*16)*t*t,i=.154+.176*t**.94+r+n;return[B(e)*i,.065-.335*t+.018*t*t*V(e*16),V(e)*i*.86]}for(let n=0;n<16;n++){let r=z*n/16,i=(e,n,i)=>t(r+e*z/16,n,i),a=n%2==0?[`#2b3a63`,`#344976`,`#283864`]:[`#1e294d`,`#263355`,`#192443`],o=[0,.31,.6,.67,.69,.765,.781,.902,.918,1];for(let t=0;t<o.length-1;t++){let n=o[t],r=o[t+1];for(let o=0;o<4;o++){let s=o*.25,c=s+.25;od(e,t===3||t===5?ay:t===4?cy:t===7?oy:t===8?uy:a[o===0?1:o===3?2:0],[i(s,n),i(c,n),i(c,r),i(s,r)])}}if(!(n%2)){for(let t of[-1,1])X(e,ay,[i(.01*t,.01,.005),i(.062*t,.3,.004),i(.19*t,.555,.006),i(.02*t,.68,.004)],.0032,4),X(e,oy,[i(t*.24,.804,.004),i(t*.102,.89,.005),i(0,.918,.004)],.0029,4);let t=W(e,...i(0,.533,.006));t.rotation.y=r,t.rotation.x=-.44,dy(t,ay,0,0,.006,.018,.038),dy(t,sy,0,0,.008,.011,.026);let n=W(e,...i(0,.843,.006));n.rotation.y=r,n.rotation.x=-.44,dy(n,ay,0,0,.009,.013,.021)}}let n=J(e,ly,0,-.099,0,.142,.306,.343,32);n.scale.z=.84;let r=Fp(e,!1).geometry.attributes.position,i=r.array.slice(),a=new Float32Array(r.count*3);for(let e=0;e<r.count;e++){let t=r.getX(e),n=r.getY(e),i=r.getZ(e),o=Math.max(0,(.06-n)/.34);a[e*3]=o*o,a[e*3+1]=Math.min(1,Math.abs(i)*4.8),a[e*3+2]=Math.min(1,Math.abs(t)*8)}return r.setUsage(Ye),(e,t,n,o)=>{for(let s=0;s<i.length;s+=3){let c=i[s],l=i[s+2],u=a[s],d=a[s+1],f=a[s+2],p=c>0?n[1].hip.rotation.x:n[0].hip.rotation.x,m=Math.max(0,-Math.sign(l)*p-.23)*d*(.95+.16*f);r.array[s]=c*(1+(.072*t+.051*o)*u),r.array[s+1]=i[s+1]+u*(.035*m+.008*d*t),r.array[s+2]=l+u*(Math.sign(l)*(.186*m+.042*t*d+.013*o)-.012*B(e*2.65+c*8))}r.needsUpdate=!0}}var gy=`#ffce6c`,_y=`#fff6f3`,vy=`#dcd4ef`;function yy(e){for(let t of[-1,1]){for(let n=0;n<5;n++){let r=.23*n+.06;ad(e,n%2?`#eee5f6`:_y,[[t*(B(r)*.194+.03),-.254+n*.023,-V(r)*.214-.053,.001,.001],[t*B(r)*.208,-.116,-V(r)*.232-.05,.037,.03],[t*B(r+.12)*.226,.006,-V(r+.12)*.237-.041,.058,.04],[t*B(r)*.177,.164,-V(r)*.186-.043,.062,.05],[t*B(r)*.096,.264,-V(r)*.11-.032,.041,.026],[0,.3,-.022,.009,.014]],12)}X(e,gy,[[t*.197,.14,-.159],[t*.166,.097,-.223],[t*.095,.061,-.295],[0,.039,-.325]],.009);for(let n=0;n<5;n++){let r=t*(.041+n*.03),i=.046+n*.012,a=-.32+n*.017;K(e,n%2?`#fff3d0`:`#f6eaff`,r,i,a,.021,.014,.015,8).rotation.z=t*.48}}let t=W(e,0,.043,-.334);Y(t,gy,0,0,0,.053,.007,24);for(let e=0;e<4;e++){let n=W(t);n.rotation.z=e*R*.5,q(n,gy,0,.035,0,.019,.05,.012)}q(t,`#14c6dc`,0,0,-.011,.026,.037,.016),X(t,gy,[[0,-.052,0],[.001,-.089,.002],[0,-.107,.005]],.004),q(t,`#ec5850`,0,-.128,.006,.015,.03,.011)}function by(e,t,n){let r=(e,n)=>[e*(.038+.038*B(n*1.75))+.081*B(n*4.4),-t*n+.052*Math.abs(e)*n,-.094*B(n*3.46)+.033*B(n*8+e)*n];for(let t=0;t<28;t++){let n=t/28,i=(t+1)/28;for(let a=0;a<6;a++){let o=a/3-1,s=o+1/3;od(e,t===25||t===23?gy:a===0||a===5?`#ed4f38`:a<3?`#d6233d`:`#e83141`,[r(o,n),r(s,n),r(s,i),r(o,i)])}}for(let t of[-1,1])X(e,gy,Array.from({length:14},(e,n)=>r(t*.92,n/13)),.004,4),X(e,`#fff2c5`,[r(0,.805),r(t*.39,.727),r(0,.668)],.006,5);q(e,gy,...r(0,.735),.014,.036,.017),Fp(e,!1)}function xy(e,t){ad(e,vy,[[t*.003,-.665,-.155,.001,.001],[t*.075,-.491,-.082,.064,.065],[t*.102,-.253,-.05,.085,.076],[t*.07,-.103,-.043,.08,.068],[0,0,0,.05,.061]]);for(let n=0;n<6;n++){let r=(n-2.5)*.033,i=B(n*7.6),a=[vy,`#f5ebfa`,`#fff7ef`][n%3];ad(e,a,[[t*(.02+r+.061*i),-.735+.057*i,-.197+.039*i,.001,.001],[t*(.045+r+.024*i),-.589+.022*i,-.137+.021*i,.024,.02],[t*(.11+r),-.405,-.111+.017*i,.034,.031],[t*(.092+r),-.206,-.092+.009*i,.035,.039],[t*(.035+r*.36),-.067,-.054,.036,.03],[0,0,0,.015,.025]],10)}for(let n=0;n<3;n++){let r=(n-1)*.058;X(e,_y,[[t*.04,-.057,-.065],[t*(.114+r),-.242,-.14],[t*(.091+r),-.457,-.145],[t*(.039+r),-.608,-.166],[t*(.022+r),-.719,-.185]],.005)}}function Sy(e,t,n){let r=[];e.traverse(e=>{if(!e.isMesh||r.some(t=>t.attr===e.geometry.attributes.position))return;let t=e.geometry.attributes.position;t.setUsage(Ye),r.push({attr:t,source:t.array.slice()})});let i=new Float32Array(258);return(e,a)=>{for(let r=0;r<129;r++){let o=r/128,s=e*(3.6+a*.4)-o*7+t*.91;i[r*2]=o*o*n*(B(s)+.34*B(s*1.58)),i[r*2+1]=o*o*n*(.56*V(s)+.36*V(s*1.65))}for(let{attr:e,source:t}of r){let n=e.array;for(let e=0;e<n.length;e+=3){let r=Math.min(128,Math.max(0,Math.round(-t[e+1]*128)))*2;n[e]=t[e]+i[r],n[e+2]=t[e+2]+i[r+1]}e.needsUpdate=!0}}}function Cy(e,t){return cd(e===1||t?1024:512,(n,r)=>{n.translate(r*.5,r*.5),n.scale(r/440,r/440);let i=(e,t,r,i=1)=>{let a=new Path2D(e);t&&(n.fillStyle=t,n.fill(a)),r&&(n.strokeStyle=r,n.lineWidth=i,n.stroke(a))},a=(e,t,r)=>{let i=n.createLinearGradient(0,e,0,t);for(let[e,t]of r)i.addColorStop(e,t);return i},o=(e,t,r,i,a)=>{n.fillStyle=a,n.beginPath(),n.ellipse(e,t,r,i,0,0,z),n.fill()},s=(e,t,r,i,a)=>{n.save(),n.translate(e,t),n.scale(r,i);let o=n.createRadialGradient(0,0,0,0,0,1);o.addColorStop(0,a),o.addColorStop(1,`rgba(255,142,133,0)`),n.fillStyle=o,n.fillRect(-1,-1,2,2),n.restore()};n.lineJoin=n.lineCap=`round`,n.fillStyle=a(-20,210,[[0,`#ffc8b1`],[.14,`#ffe1ca`],[.36,`#ffead8`],[.85,`#ffe6d1`],[1,`#fac3b3`]]),n.fillRect(-220,-220,440,440);for(let r of[-1,1]){n.save(),n.scale(r,1),s(112,93,63,29,`#ff787474`),s(93,27,70,49,`#df6c6747`);for(let e=0;e<4;e++)i(`M`+(92+e*8)+` `+(95-e*.91)+`l3 -6`,null,`#cf685c75`,1.63);if(i(`M36 -23 Q84 -53 133 -29 Q91 -45 44 -19 Q36 -17 36 -23`,`#92596b`),i(`M45 -26 Q84 -48 121 -33`,null,`#bb7681`,1.2),t&&s(106,87,69,29,`#f9516144`),n.translate(82,41),t===`smile`){i(`M-47 16 Q-15 -32 41 -7 L53 -12 L47 -3 L59 -3 Q52 3 45 5 L53 11 Q43 10 34 5 Q-9 -17 -44 17Z`,`#321f38`),i(`M-37 -1 Q-18 -20 8 -17`,null,`#b56d78`,1.78),i(`M12 16 Q32 21 41 12`,null,`#d1857a`,1.55),o(33,11,3.6,2.4,`#fff8ea`),n.restore();continue}if(!e){i(`M-45 6 Q-5 26 47 2 L56 -3 Q52 6 47 8 Q50 8 56 7 Q52 13 43 14 Q-7 32 -45 6`,`#412335`),i(`M-35 1 Q-4 10 32 1`,null,`#d68579`,1.6),n.restore();continue}let c=9-45*e,l=24-36*e,u=`M-51 `+l+` Q-13 `+(c-13)+` 48 `+(c+14)+` Q47 30 19 39 Q-5 47 -32 34 Q-47 25 -51 `+l;n.save(),n.clip(new Path2D(u)),n.fillStyle=a(-33,41,[[0,`#87708b`],[.36,`#e3d9e3`],[.47,`#fffdf4`],[1,`#fff9f4`]]),n.fillRect(-63,-55,130,110),n.translate(-4,0),o(0,2,35.2,43,`#1f1b37`),o(0,1,32,40,a(-31,41,[[0,`#201837`],[.29,`#2a2a53`],[.54,`#095674`],[.71,`#009d9b`],[.84,`#39dec9`],[1,`#cbffe5`]])),o(0,-6,15.8,26,`#181a3d`),o(0,-9,10,19,`#1d203d`),i(`M-28 11 Q0 39 28 11 Q7 50 -20 28Z`,`#63f6dd85`);for(let e=-8;e<=8;e++){let t=e*.152,n=25+B(e*51)*4;i(`M`+B(t)*n+` `+V(t)*(n+5)+` l`+B(t)*2+` `+V(t)*4,null,`#ecffce8e`,1.45)}o(-r*12,-15,9.3,8.6,`#fffef1`),o(-r*22,-5,2.7,2.6,`#ffffff`),o(r*21,16,5,4.8,`#f2fff2`),o(r*13,23,2.3,2,`#fffcbe`),i(`M2 9 L3 14 L8 15 L3 16 L2 22 L1 16 L-4 15 L1 14Z`,`#ebffcc`),n.restore(),i(`M-52 `+(l+9)+` Q-16 `+(c-29)+` 42 `+(c+3)+` Q51 `+(c+7)+` 60 `+(c-4)+` Q57 `+(c+7)+` 50 `+(c+10)+` L61 `+(c+8)+` Q58 `+(c+15)+` 50 `+(c+17)+` L41 20 Q38 `+(c+15)+` 35 `+(c+11)+` Q-13 `+(c-9)+` -52 `+(l+9),`#2c1b32`),i(`M-46 `+(l-3)+` Q-11 `+(c-24)+` 26 `+(c-4),null,`#67415b`,1.1),i(`M26 36 Q35 32 40 24 Q38 34 26 36`,`#6d3942`),i(`M39 30 l5 1 -8 3`,`#8a4947`),i(`M-32 `+(c-3)+` Q-1 `+(c-17)+` 24 `+(c-11),null,`#bd777d`,1.5),n.restore()}s(0,93,20,12,`#f6917e58`),i(`M0 85 l3 9 -5 1`,`#dd887e`),o(-1,85,2.4,1.75,`#fffefa`),s(0,142,30,10,`#db6f6336`),t===`wave`?(i(`M-25 131 Q-1 135 25 130 Q18 152 0 152 Q-18 151 -25 131`,`#9b434f`,`#883d4b`,1.57),i(`M-16 144 Q-3 136 15 144 Q-1 158 -16 144`,`#ff9288`),i(`M-20 132 Q1 135 19 131 Q14 137 -1 137 Q-15 136 -20 132`,`#fff9ea`)):t===`smile`?(i(`M-31 130 Q-3 148 30 129`,null,`#a74348`,2.94),i(`M-8 146 Q-2 147 6 145`,null,`#fffbec`,2.1)):(i(`M-26 136 Q-22 134 -18 137 Q-7 142 -3 141 M2 141 Q14 141 24 134`,null,`#913e47`,2.45),i(`M-5 147 Q1 148 6 146`,null,`#fffbec`,2))})}function wy(e){let t=[[-.206,.005,.126,.007],[-.198,.039,.105,.039],[-.169,.096,.064,.099],[-.124,.15,.035,.153],[-.077,.183,.02,.179],[-.023,.194,.006,.197],[.04,.197,0,.2],[.103,.181,-.01,.19],[.16,.14,-.02,.158],[.212,.051,-.025,.04]],n=[],r=[],i=[],a=[],o=Yu(`#ffdbbf`);for(let e=0;e<(t.length-1)*5;e++){let s=Math.floor(e/5),c=e/5-s,[l,u,d,f]=t[s].map((e,n)=>e+(t[s+1][n]-e)*c);for(let t=0;t<=96;t++){let s=z*t/96,c=B(s)*u,p=Math.exp(-((c/.021)**2)-((l+.087)/.034)**2)*.011,m=d+V(s)*f+(V(s)>0?p:0);n.push(c,l,m),r.push(V(s)>0?.5+c/.44:.018,.5+l/.44),a.push(o.r,o.g,o.b);let h=e*97+t;t&&e&&i.push(h-96-2,h-96-1,h,h-96-2,h,h-1)}}let s=new Br;for(let[e,t,i]of[[`position`,n,3],[`uv`,r,2],[`color`,a,3]])s.setAttribute(e,new Mr(t,i));s.setIndex(i),s.computeVertexNormals();let c=[Cy(0),Cy(.44),Cy(1)],l=new Tr({map:c[2]});l.onBeforeCompile=e=>{e.uniforms.dusk=Bd,e.uniforms.amber=Vd,e.vertexShader=`varying vec3 faceNormal;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
faceNormal=normalMatrix*normal;`),e.fragmentShader=`varying vec3 faceNormal;uniform float dusk,amber;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
   vec3 n=normalize(faceNormal);
   float k=smoothstep(-.43,-.28,dot(n,normalize(vec3(-.55,.38,.74))));
   outgoingLight*=mix(vec3(.91,.72,.77),vec3(1.),k);
   outgoingLight*=mix(vec3(1.),vec3(1.012,.913,.865),smoothstep(0.,1.,amber));
   outgoingLight*=mix(vec3(1.),vec3(.79,.73,.95),smoothstep(0.,1.,dusk));
   #include <opaque_fragment>
   `)};let u=nd(e,s,l);return u.receiveShadow=!1,Ip(e,u),e=>(e===3&&(c[3]??=Cy(0,`smile`)),e===4&&(c[4]??=Cy(1,`wave`)),l.map=c[e],l.map)}var Ty=`#fff5f1`,Ey=`#d7d0ec`,Dy=`#f5ecf8`,Oy=`#ffbe52`;function ky(e,t,n,r=0){let i=[];for(let e=0;e<n.length-1;e++){let t=n[e-1]||n[e],r=n[e],a=n[e+1],o=n[e+2]||a;for(let e=0;e<4;e++){let n=e/4,s=r.map((e,r)=>.5*(2*e+(-t[r]+a[r])*n+(2*t[r]-5*e+4*a[r]-o[r])*n*n+(-t[r]+3*e-3*a[r]+o[r])*n*n*n));s[3]=Math.max(6e-4,s[3]),s[4]=Math.max(6e-4,s[4]),i.push(s)}}i.push(n.at(-1));let a=ad(e,t,i,14),o=a.geometry.attributes.position;for(let e=0;e<o.count;e++){let[t,n,a]=i[Math.floor(e/14)],s=o.getX(e)-t,c=o.getZ(e)-a;o.setXYZ(e,t+s*V(r)+c*B(r),n,a-s*B(r)+c*V(r))}a.geometry.computeVertexNormals()}function Ay(e){let t=W(e);K(t,`#b8b3da`,0,.034,-.072,.224,.25,.202,38),K(t,Ty,0,.138,-.035,.224,.169,.218,38),yy(t);for(let e of[-1,1]){K(t,`#ffdac1`,.193*e,-.05,.01,.033,.053,.036),ky(t,Ey,[[e*.146,-.292,-.029,.001,.001],[e*.216,-.133,-.043,.071,.041],[e*.22,.049,-.04,.073,.031],[e*.17,.18,-.048,.101,.05],[e*.086,.257,-.075,.053,.034],[0,.293,-.05,.028,.016]],e*1.56),ky(t,Dy,[[e*.182,-.247,.041,.001,.001],[e*.224,-.101,.046,.066,.034],[e*.207,.09,.054,.075,.037],[e*.152,.206,.042,.086,.049],[e*.053,.282,.005,.048,.031],[0,.301,-.02,.013,.012]],e*1.21),ky(t,Ty,[[e*.143,-.336,.164,.001,.001],[e*.184,-.267,.151,.032,.023],[e*.204,-.137,.123,.053,.037],[e*.197,.03,.121,.052,.032],[e*.166,.14,.116,.052,.036],[e*.084,.257,.061,.053,.027],[e*.01,.301,-.01,.017,.016]],e*.67),ky(t,Dy,[[e*.175,-.303,.166,.001,.001],[e*.206,-.249,.124,.019,.011],[e*.223,-.14,.103,.023,.016],[e*.225,.042,.082,.032,.021],[e*.172,.172,.086,.044,.027],[e*.109,.227,.083,.037,.025]],e*.93),X(t,Oy,[[e*.229,.042,.092],[e*.241,.122,.002],[e*.183,.19,-.096],[e*.13,.21,-.16]],.009);let n=W(t,.245*e,.049,.082);n.rotation.y=e*1.05;for(let e=0;e<5;e++){let t=W(n);t.rotation.z=z*e/5,K(t,Oy,0,.037,0,.021,.033,.009,12),K(t,`#d13348`,0,.035,.009,.018,.029,.008,12),K(t,`#ff9c76`,0,.025,.016,.007,.014,.004,9)}K(n,Oy,0,0,.019,.019),q(n,`#3af2dd`,0,0,.035,.012,.016,.011),X(n,Oy,[[.008,-.028,0],[0,-.088,.014],[-.012,-.112,.027]],.003),K(n,Ty,-.012,-.108,.027,.009),q(n,`#1899a1`,-.012,-.14,.028,.012,.031,.012),Rp(t,e)}ky(t,Dy,[[-.149,-.021,.155,.001,.001],[-.156,.04,.14,.041,.029],[-.134,.149,.123,.055,.052],[-.071,.245,.082,.069,.042],[.006,.29,.017,.054,.018],[.019,.301,-.009,.018,.011]],-.58),ky(t,Ty,[[.17,-.057,.156,.001,.001],[.15,.034,.155,.041,.029],[.132,.12,.144,.058,.034],[.098,.211,.117,.072,.033],[.065,.273,.05,.061,.025],[.016,.303,-.023,.027,.01]],.61),ky(t,Ey,[[.036,.017,.212,.001,.001],[.074,.089,.19,.051,.028],[.064,.175,.162,.059,.02],[.031,.261,.092,.049,.026],[.025,.294,.007,.026,.011]],.28),ky(t,Ty,[[.108,.009,.206,.001,.001],[.103,.078,.198,.035,.029],[.107,.16,.162,.05,.027],[.084,.235,.103,.034,.022],[.035,.29,.033,.04,.011],[.014,.303,-.017,.012,.007]],.37),ky(t,Ty,[[-.115,.003,.198,.001,.001],[-.079,.055,.201,.045,.035],[-.054,.151,.174,.079,.047],[-.034,.236,.113,.071,.036],[.01,.291,.031,.052,.018],[.023,.306,-.03,.018,.004]],-.22),ky(t,Dy,[[-.051,.011,.237,.001,.001],[-.018,.058,.228,.045,.025],[.019,.145,.195,.068,.029],[.026,.227,.123,.067,.028],[.017,.29,.042,.046,.018],[.009,.307,-.029,.011,.007]]),ky(t,Ty,[[-.018,-.043,.224,.001,.001],[.026,.031,.222,.032,.017],[.05,.121,.204,.044,.028],[.051,.207,.148,.051,.024],[.02,.28,.068,.029,.014],[.013,.305,-.016,.012,.009]]),X(t,Ty,[[.017,.277,.011],[.053,.349,-.024],[.151,.354,-.055],[.19,.318,-.082]],.009);let n=Fp(t);n.receiveShadow=!1;let{position:r,color:i}=n.geometry.attributes;for(let e=0;e<r.count;e++){if(i.getZ(e)<.65||i.getX(e)<.4)continue;r.getX(e);let t=r.getY(e);r.getZ(e);let n=Math.min(1,Math.max(0,(.19-t)*2.2));i.setXYZ(e,i.getX(e)*(1-.18*n),i.getY(e)*(1-.15*n),i.getZ(e)*(1+.075*n))}let a=wy(e);return(e,t)=>{if(t===`smile`)return a(3);if(t===`wave`)return a(4);let n=Math.min(Math.abs(e%5.31-2.315),Math.abs(e%7.62-4.96));return a(n<.042?0:n<.08?1:2)}}var jy=`#ffdcc8`,My=`#182042`,Ny=`#314274`,Py=`#ffbd52`,Fy=`#fff9ea`,Iy=`#15979f`,Ly=`#de3741`,Ry=`#ff5537`;function zy(e,t,n,r,i){q(e,Py,t,n,r,i,i*1.38,i*.5),q(e,`#31e5e4`,t,n,r+Math.sign(r)*i*.23,i*.72,i*1.06,i*.49)}function By(e,t){let n=W(e),r=W(n,0,.91,0),i=W(r),a=W(r,0,.745,.017),o=W(r),s=[],c=[],l=[],u=[],d=[],f=[];a.scale.set(.827,.85,.86);let p=Ay(a),m;function h(e,t){m=p(e,t)}h(0),J(i,jy,0,.525,0,.077,.09,.21),ad(i,My,[[0,-.03,0,.171,.121],[0,.142,0,.127,.104],[0,.233,0,.137,.105],[0,.355,.022,.19,.142],[0,.452,0,.209,.111],[0,.492,0,.092,.091]]);for(let e of[-1,1])od(i,Fy,[[e*.165,.459,.069],[e*.023,.315,.17],[e*.068,.174,.098],[e*.156,.274,.086]]),X(i,Py,[[e*.166,.46,.076],[e*.039,.314,.171],[e*.09,.171,.087]],.008),X(i,Py,[[e*.163,.462,-.072],[e*.105,.35,-.111],[0,.18,-.111]],.008);for(let[e,t,n,r]of[[.129,.143,.116,Py],[.107,.15,.118,`#623c43`],[.067,.155,.124,Py]])J(i,r,0,e,0,t,t+.008,e===.107?.05:.017,30).scale.z=n/t;zy(i,0,.094,.124,.047),K(i,Ly,0,.485,0,.208,.073,.157),K(i,Ry,0,.519,.01,.173,.051,.139),zy(i,0,.456,.159,.052);for(let e of[-1,1]){let t=K(i,Ly,.085*e,.445,-.159,.118,.065,.052);t.rotation.z=e*.46,K(i,`#a22143`,.11*e,.446,-.188,.073,.033,.025).rotation.z=e*.46}zy(i,0,.442,-.218,.056),py(i),zp(i),Fp(i);let g=hy(o);for(let e of[-1,1]){f.push({piece:Lp(r,e),s:e});let t=W(r,e*.099,0,0),n=W(t),i=W(t,0,-.423,0),o=W(i);ad(n,`#303251`,[[0,-.452,0,.061,.062],[0,-.363,0,.072,.075],[0,-.137,0,.096,.103],[0,0,0,.086,.094]]),J(n,My,0,-.377,0,.089,.069,.149,24),J(n,Iy,0,-.351,0,.087,.085,.012,24),J(n,Py,0,-.332,0,.087,.085,.006,24),J(n,Py,0,-.303,0,.091,.09,.014),Fp(n),K(o,My,0,0,0,.066,.071,.069),ad(o,My,[[0,-.402,0,.054,.068],[0,-.318,0,.049,.056],[0,-.13,-.012,.068,.081],[0,0,0,.062,.065]]);for(let e of[-.108,-.31,-.36])J(o,e===-.36?Ly:Py,0,e,-.006,.071,.07,.02);let p=W(i,0,-.373,0);K(p,`#37243b`,0,-.025,.047,.071,.067,.131),K(p,`#171832`,0,-.068,.051,.073,.03,.132),G(p,Py,0,-.063,-.027,.101,.052,.07),zy(o,0,-.096,.069,.026),X(o,Py,[[0,-.108,-.09],[e*.035,-.21,-.07],[0,-.334,-.071]],.004),q(o,Py,0,-.164,-.095,.023,.044,.012),q(o,Iy,0,-.164,-.101,.014,.035,.01);for(let e=0;e<3;e++)G(o,Py,0,-.32-e*.025,.066,.074,.009,.011);Fp(o),X(p,Py,[[e*.064,-.032,.013],[e*.067,-.04,.081],[e*.043,-.032,.151],[0,-.02,.169]],.004),q(p,Iy,0,.014,.121,.015,.011,.022),Fp(p),s.push({hip:t,knee:i,ankle:p,s:e});let m=W(r,e*.195,.421,0),h=W(m),g=W(m,0,-.276,0);K(h,Fy,0,-.073,0,.088,.119,.096),J(h,Ny,0,-.204,0,.065,.046,.172);for(let e of[-.131,-.169])J(h,Py,0,e,0,.078,.073,.015);q(h,Iy,e*.083,-.074,0,.02,.047,.034),ad(g,Fy,[[0,-.244,0,.084,.08],[0,-.18,0,.089,.094],[0,-.08,0,.055,.062],[0,.017,0,.049,.05]]),J(g,Iy,0,-.213,0,.094,.09,.041),J(g,Py,0,-.239,0,.091,.09,.014),K(g,Ny,0,.009,0,.049,.051,.049),J(g,My,0,-.248,0,.08,.076,.008,24),J(g,Py,0,-.253,0,.045,.042,.009,20);for(let e=0;e<6;e++){let t=W(g);t.rotation.y=e*R/3,q(t,Py,0,-.176,.088,.018,.036,.013),q(t,Iy,0,-.167,.096,.011,.021,.008)}my(h,g,e),Fp(h),Fp(g);let _=W(g,0,-.249,0);K(_,My,0,-.044,0,.028,.057,.053);for(let t=0;t<4;t++){let n=W(_,0,-.078,.032-t*.022),r=[.033,.038,.035,.029][t];n.rotation.x=(t-1.28)*.147,n.rotation.z=-e*.067,K(n,My,0,-r*.78,0,.012,r,.0116,12),K(n,`#344069`,0,-r*1.41,0,.011,r*.63,.011,12)}K(_,My,-e*.011,-.062,.056,.017,.042,.016).rotation.x=-.59,q(_,Py,e*.026,-.054,0,.006,.026,.016),q(_,Iy,e*.029,-.054,0,.005,.019,.011),Fp(_),c.push({s:e,arm:m,fore:g,hand:_});let v=W(r,e*.043,.444,-.175);by(W(v),e>0?.91:.77,e),l.push({tail:v,s:e});let y=W(a,e*.169,-.064,-.156),b=W(y);xy(b,e),J(b,Py,0,-.035,-.009,.073,.084,.056),Fp(b),u.push({lock:y,s:e}),d.push(ch(r,e))}let _=[...l.map(({tail:e,s:t})=>Sy(e,t,.135)),...u.map(({lock:e,s:t})=>Sy(e,t,.091)),...f.map(({piece:e,s:t})=>Sy(e,t,.039))],v=W(n);v.add(...d);let y=t?.({root:n,body:r,head:a,legs:s,arms:c}),b=Fg(v),x=Lg(c.find(e=>e.s===-1).hand),S=nd(e,new Eo(1.22,.71,6,4),new Tr({map:cd(96,(e,t)=>{let n=e.createRadialGradient(48,48,0,48,48,48);n.addColorStop(0,`#212245bb`),n.addColorStop(1,`#20234000`),e.fillStyle=n,e.fillRect(0,0,t,t)}),transparent:!0,depthWrite:!1}));S.rotation.x=-R/2,S.castShadow=!1;let C=iy(n,r,s,S),w=0;function T(e){v.position.copy(r.position),v.quaternion.copy(r.quaternion),r.visible||y.update(w,A,M,oe,re,te,e,m)}let E=-20,D=0,ee=-20,O=-20,k=0,te=0,A=0,j=0,ne=0,M=0,N=0,re=0,ie=R,ae=0,oe=0,se=!0;function ce(e,t,i,p,m,v,ce,le=!1){w=e,k=i<.18&&p&&v>0?k+t:0;let ue=n.rotation.y-ie;ie=n.rotation.y,re+=(Math.max(-.31,Math.min(.31,Math.atan2(B(ue),V(ue))/Math.max(.005,t)*.047))*A-re)*(1-Math.exp(-t*8)),!se&&p&&(ae=1),se=p,ae*=Math.exp(-t*10),r.rotation.z=-re*(1-M*.6)+B(e*1.21)*.014,h(e);let de=1-Math.exp(-t*12);A+=(Math.min(1,i/4)-A)*de;let fe=wt.smoothstep(i,4.2,7.5)*(p&&!le?1:0);ne=Math.max(ne*Math.exp(-t*6),fe-j),j+=(fe-j)*(1-Math.exp(-t*10)),M+=(Number(m)-M)*de,N+=(Number(!p)-N)*de,oe+=((p&&!le?wt.smoothstep(-v,.51,1.21):0)-oe)*de,_.forEach(t=>t(e,A)),te+=t*(5.5+i*1.2)*A;let pe=le?0:A*(1-N)*(1-oe),me=B(e*2.42);r.position.y=.91-.083*ae+.009*me+.054*pe*(.42-Math.abs(V(te))),r.position.y+=oe*(.022+.132*A+.034*B(e*4.47)),r.rotation.x=(.07+.414*j+.19*ne)*A+.33*M+.12*ae+oe*(.29+.46*A+.064*B(e*4.47)),r.position.z=-.32*oe*A,r.rotation.y=B(te)*.022*pe,a.rotation.x=-r.rotation.x*.78+.033*me,a.rotation.y=re*.62-r.rotation.y+.078*B(e*.94)*(1-A),o.rotation.x=-.045*A,o.rotation.z=.049*pe*B(te);for(let{hip:e,knee:t,s:n}of s){let r=B(te)*n;e.rotation.x=(-r*(.51+.38*j)-.085-.376*j-.225*j*Math.max(0,r))*pe-.21*ae+N*(n*.41-.06+.19*M),t.rotation.x=.045+.49*ae+pe*(.18+.18*j+(.47+.82*j)*Math.max(0,n*V(te)))+N*(.69-.25*n)}let he=!le&&C(t,te,A,N,oe,i,v);if(le){let t=B(e*3.61);r.rotation.x=.058+.082*A,r.rotation.y=.194,r.position.y=.846+.009*t,a.rotation.x=-.07;for(let{s:e,hip:n,knee:i,ankle:a}of s)n.rotation.x=-.425+e*.226+.031*t,i.rotation.x=.603-.055*t,a.rotation.x=-n.rotation.x-i.rotation.x-r.rotation.x,a.rotation.z=-r.rotation.z}g(e,pe,s,N);for(let{arm:t,fore:n,s:r}of c){t.rotation.x=.1+B(te)*r*(.41+.37*j)*pe+(.16+.33*j)*A,t.rotation.z=r*(.18+.042*me+N*.69+M*.57),n.rotation.x=-.21-(.22+.71*j)*pe-.24*N;let i=B(e*4.47);t.rotation.z+=r*oe*(1.13+.21*V(e*4.47)),t.rotation.y=oe*r*(-.23+.84*i),n.rotation.x+=oe*(-.44-.32*i),le&&(t.rotation.x=.127+r*.197,t.rotation.z=r*(.683+.569*A+.094*B(e*3.51+r))+re*.43,n.rotation.x=-.332)}let ge=(t,n)=>B(R*wt.clamp((e-t)/n,0,1))**2,P=ge(ee,1.52)*(1-N),_e=ge(O,1.23)*(1-N),ve=B(R*wt.clamp((k%19-6.5)/3.62,0,1))**2,ye=B(R*wt.clamp((k%19-11.5)/4.8,0,1))**2;a.rotation.y+=.46*ve-.47*ye+.13*_e,a.rotation.z=.11*ve+.054*_e-.09*ye,a.rotation.x-=.23*P+.29*ye-.08*ve,r.rotation.y+=.136*ve-.12*ye;for(let{s:e,arm:t,fore:n}of c)t.rotation.x-=1.46*P,t.rotation.z+=e*.52*P,n.rotation.x-=.53*P,e===1&&(t.rotation.x-=1.19*_e+.51*ve,t.rotation.z+=.64*_e+.78*ve,n.rotation.x-=.47*_e+.79*ve,n.rotation.z=.23*_e+.32*ve);let be=wt.clamp((e-E)/(D>=3?.71:D===2?.54:.38),0,1),xe=B(R*be)**.72*(1-oe)*!le;if(xe>.001){let e=D===1?-1:1,t=xe*(be-.42)*e;r.rotation.y+=t*1.64,r.rotation.x+=xe*(D>=3?-.21:.17),a.rotation.y-=t*1.04;for(let{s:n,arm:r,fore:i}of c){let a=D>=2||n===e;r.rotation.x+=(a?-1.59:.71)*xe,r.rotation.z+=n*xe*(a?.59:.34),r.rotation.y+=a?t*2.18:0,i.rotation.x-=xe*.32}}for(let{piece:t,s:n}of f)t.rotation.z=re*.46+n*(.055+.036*B(e*2.8+n)),t.rotation.x=.047+.64*A+.18*pe*B(te)*n+.046*B(e*2.26+n)+.14*M;for(let{tail:t,s:n}of l)t.rotation.z=re*.8+n*(.56+.11*B(e*3+n))+.155*B(e*2.4)+.31,t.rotation.x=.52+A*.96-.62*oe+.13*B(e*4+n)+.13*M;for(let{lock:t,s:n}of u)t.rotation.x=.17+.55*A+.083*B(e*4+n),t.rotation.z=re*.64+n*(.21+.08*B(e*2.9))+.065*B(te)*pe;let Se=Math.max(0,1-(e-E)*2.5),Ce=M>.01||oe>.1||le;x(e,Se,A,Ce),y?.staff(e,Se,A,Ce),T();let we=b(e,M);return d.forEach(t=>{t.position.set(0,.42,-.15),t.visible=!we&&M>.01,t.scale.y=t.scale.z=M,t.scale.x=Math.sign(t.scale.x)*Math.max(.001,M),t.rotation.x=-.32+B(e*3)*.04}),S.position.set(n.position.x,v+.024,n.position.z),S.visible=n.visible&&v>-.33&&n.position.y-v<2.9,S.material.opacity=Math.max(0,1-(n.position.y-v)*.35),he}let le=[],ue=new Set;n.traverse(e=>{let t=e.geometry?.attributes.color;if(!t||ue.has(t))return;ue.add(t);let n=t.array.slice();for(let e=0;e<n.length;e+=3){let[t,r,i]=[n[e],n[e+1],n[e+2]];t>.34&&t>r*3.8&&r<.16&&i<.18?(n[e]=.09*t,n[e+1]=.37*t,n[e+2]=.9*t):i>t*1.55&&i>r*1.45&&t<.12&&(n[e]=i*.65,n[e+1]=r*.74,n[e+2]=i*1.34)}le.push({colors:t,alt:n,normal:t.array.slice()})});function de(e){y?.dress(e);for(let{colors:t,alt:n,normal:r}of le)t.array.set(e?n:r),t.needsUpdate=!0}return{root:n,pose:ce,dress:de,floatShadow(e){S.visible=e},available:!!y,select(e){r.visible=e||!y,y&&(y.group.visible=!r.visible),T()},cast(e,t){E=e,D=t,k=0},invoke(e,t=!1){t?ee=e:O=e}}}var Vy=window.asteriaFiles["Ryuka.glb"];function Hy(e,t,n){r(e,1536);let i=new No({map:e});return i.onBeforeCompile=e=>{Object.assign(e.uniforms,{azure:t,dusk:Bd,amber:Vd,expression:n}),e.vertexShader=`varying vec3 bindPoint;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 bindPoint=position;`),e.fragmentShader=`uniform float azure,dusk,amber; uniform sampler2D expression; varying vec3 bindPoint;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
    vec3 dye=diffuseColor.rgb;
    // Map the original drawn expressions onto the moving facial surface in
    // bind space. Mask out the stepped fringe, cheek locks and earrings.
    vec3 p=bindPoint;
    float jaw=mix(.026,.046,smoothstep(.812,.846,p.y));
    float cheek=smoothstep(.043,.058,p.z)*(1.-smoothstep(jaw,jaw+.0025,abs(p.x)));
    cheek*=smoothstep(.812,.827,p.y)*(1.-smoothstep(.875,.884,p.y));
    float bangs=smoothstep(.847,.855,p.y)*smoothstep(.096,.100,p.z);
    float fringe=smoothstep(.870,.875,p.y)*smoothstep(.025,.102,dye.b-dye.r)*smoothstep(.4,.62,dye.b);
    vec2 inkUv=vec2(.5+p.x/.145,.5+(p.y-.875)/.142);
    vec3 ink=texture2D(expression,inkUv).rgb;
    float paint=cheek*(1.-max(bangs,fringe));
    dye=mix(dye,ink,paint);
    float scarlet=smoothstep(.04,.17,dye.r-2.55*dye.g-.75*dye.b);
    float nightBlue=smoothstep(.012,.066,dye.b-dye.r*.92-dye.g*.43)*(1.-smoothstep(.11,.3,dye.b));
    dye=mix(dye,vec3(.04,.42,.97)*dye.r,scarlet*azure);
    dye=mix(dye,vec3(.83,.35,1.22)*dye.b,nightBlue*azure);
    diffuseColor.rgb=dye;`).replace(`#include <opaque_fragment>`,`
    float skin=max(cheek,smoothstep(.795,.824,bindPoint.y)*smoothstep(.069,.092,bindPoint.z));
    float hit=dot(reflectedLight.directDiffuse/(dye+.004),vec3(.31,.55,.14));
    float band=smoothstep(.084,.18,hit);
    vec3 key=mix(vec3(.77,.79,.97),vec3(1.16,1.09,1.01),band);
    key=mix(key,vec3(1.14,1.02,.99),.84*skin);
    key*=mix(vec3(1.),vec3(1.03,.73,.69),amber*.75);
    key*=mix(vec3(1.),vec3(.47,.57,.95),dusk);
    float rim=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
    vec3 edge=mix(vec3(.66,.81,1.),vec3(1.,.65,.34),amber);
    outgoingLight=dye*key*.89+.17*outgoingLight;
    outgoingLight=mix(outgoingLight,dye*key*.98,paint);
    outgoingLight+=edge*pow(rim,4.)*(.045+.16*band)*(1.-.8*skin);
    #include <opaque_fragment>`)},i}function Uy(e,t){let n=W(e,0,.063,-.087);n.scale.setScalar(.34),fy(n,0,0,0,.054,-1);for(let e of[-1,1]){X(n,`#c47632`,[[0,0,0],[e*.072,.023,.005],[e*.134,.065,.033],[e*.194,.098,.104]],.008);for(let t=1;t<=5;t++){let r=t*.027;q(n,t%2?`#ffdb81`:`#fffbc9`,e*r,r*(.15+2*r),r*r*1.6-.004,.021,.012,.012).rotation.z=e*.48}}X(n,`#ffa951`,[[0,-.04,0],[0,-.085,.002],[0,-.12,.016]],.004),q(n,`#07b8c9`,0,-.126,.014,.014,.031,.012),Fp(n,!1);let r=W(t,0,.212,-.07);r.scale.setScalar(.42),K(r,`#aa552e`,0,0,.016,.057,.06,.026),fy(r,0,0,0,.05,-1);for(let e of[-1,1])X(r,`#ffcb66`,[[0,-.012,.004],[e*.061,.001,.009],[e*.1,.019,.023]],.006);Fp(r,!1)}async function Wy(){let{scene:e}=await new Sf(new rs).loadAsync(Vy),t=e.getObjectByName(`Ryuka`);if(!t?.isSkinnedMesh||t.skeleton.bones.length!==24)throw Error(`Ryuka rig`);let n={value:0},r={value:null};t.material=Hy(t.material.map,n,r),t.castShadow=t.receiveShadow=!0,t.frustumCulled=!1;let i=e=>t.skeleton.getBoneByName(e),a=i(`Waist`),o=i(`Head`);Uy(o,a);let s=1.924;return e.scale.setScalar(s),e.position.z=-.04*s,({root:t,body:c,head:l,legs:u,arms:d})=>{t.add(e);let f=new Tt,p=H(1,0,0),m,h=u.map(({s:e,hip:t,knee:n,ankle:r},a)=>{let o=t=>i((e===1?`Left`:`Right`)+t),{arm:u,fore:h,hand:_}=d[a],v=o(`Arm`),y=o(`Elbow`),b=o(`Hand`),x=e=>new Tt().setFromAxisAngle(H(0,0,1),Math.atan2(e.position.x,-e.position.y)),S=x(y),C=S.clone().invert(),w=x(b),T=w.clone().invert();if(e===-1){let e=new bi;e.quaternion.copy(w),b.add(e),m=Lg(e,1/s)}let E=o(`Thigh`),D=o(`Knee`),ee=o(`Boot`),O=o(`Ponytail`),k=o(`Ribbon`),te=o(`RibbonTip`),A=o(`Coat`),j=o(`Pleat`),ne=new Tt;return(i,a,o,s,d,m,x)=>{let M=B(i*2.23+e),N=B(i*3.27+e*1.35),re=a*(1-.72*s),ie=x===`wave`&&e<0;if(v.quaternion.copy(u.quaternion).multiply(ne.setFromAxisAngle(g,e*(ie?0:.103*(1-o)*(1-s)))).multiply(C),y.quaternion.copy(S).multiply(h.quaternion).multiply(T),b.quaternion.copy(w).multiply(_.quaternion).multiply(T),x===`smile`&&e===1&&(v.rotation.set(-.46,-.19,.41),v.quaternion.multiply(C),y.rotation.set(-2.08,.13,-.54),y.quaternion.premultiply(S).multiply(T),b.rotation.set(-.35,-.06,.02),b.quaternion.premultiply(w).multiply(T)),E.quaternion.copy(t.quaternion),a>.001&&o<.1&&s<.1&&Math.abs(c.rotation.y)<.18){let e=ne.copy(c.quaternion).invert().multiply(f.setFromAxisAngle(p,c.rotation.x)).multiply(t.quaternion);E.quaternion.slerp(e,a)}D.quaternion.copy(n.quaternion),ee.quaternion.copy(r.quaternion),O.rotation.set(.03+.25*re+.038*N,.31*l.rotation.y,e*.045*M+.19*d),k.rotation.set(.13+.46*re+.14*o+.07*N,.08*N,e*.058*M+d*.42),te.rotation.set(.035+.18*re+.092*B(i*3.83+e),.07*M,.075*N),A.rotation.set(.022+.28*re+.115*re*B(m)*e+.026*M,.018*N,e*(.009+.033*re)+d*.12),j.rotation.x=.81*t.rotation.x,j.rotation.z=e*(.064*a+.023*M)}}),g=H(0,0,1);return{group:e,staff:m,dress(e){n.value=Number(e)},update(e,t,n,i,u,d,f,p){r.value=p,a.position.y=.538+(c.position.y-.895)/s,a.position.z=.04+c.position.z/s,a.quaternion.copy(c.quaternion),o.quaternion.copy(l.quaternion);for(let r of h)r(e,t,n,i,u,d,f)}}}}var Gy=document.getElementById(`veil`),Ky=window.asteriaBoot;await Ky.step(75,`描画環境を確認しています`);var qy=document.createElement(`canvas`);if(!qy.getContext(`webgl2`,{antialias:!n,powerPreference:`high-performance`}))throw Ky.fail(`WebGL 2 を利用できません。ブラウザのハードウェアアクセラレーションを確認してください。`),Error(`WebGL 2 unavailable`);var Jy=new Ju({canvas:qy,antialias:!n,powerPreference:`high-performance`});Jy.shadowMap.enabled=!0,Jy.shadowMap.type=n?1:2,document.body.prepend(Jy.domElement);var Yy=new wi,Xy=new mi(53,1,.045,520);Yy.background=Yu(`#9ce2ff`),Yy.fog=new Ci(`#9cd8ff`,.00915);var Zy=new Ds(16772550,2.83);Zy.castShadow=!0,Zy.shadow.mapSize.set(2048,2048),Object.assign(Zy.shadow.camera,{left:-19,right:19,top:19,bottom:-19,near:.5,far:90}),Zy.shadow.normalBias=.019,Zy.shadow.bias=-24e-5;var Qy=new ps(13953023,12234973,1.47);Zy.shadow.camera.updateProjectionMatrix(),Yy.add(Zy,Zy.target,Qy);var $y=pf(Jy,Xy,Zy);is.onError=()=>{Ky.fail(`空の画像を読み込めませんでした。`)};var eb=Wy().catch(e=>(console.warn(`リュカを従来モデルで表示します。`,e),null));await Ky.step(79,`海と大地を描いています`);var{sky:tb,ground:nb,reflect:rb}=of(Yy);await Ky.step(85,`草原と森を育てています`);var ib=Ng(Yy),ab=Dh(Yy);await Ky.step(89,`リュカを迎えています`);var ob=By(Yy,await eb),sb=ob.root.position;sb.set(0,Z(0,28),28),ob.root.rotation.y=R,await Ky.step(92,`潮冠城を築いています`);var cb=vm(Yy,nb),lb=$v(Yy);gd(nb.material);var ub=jv({scene:Yy,cam:Xy,render:Jy,world:ib,player:ob}),db=Wd(Yy,Zy,Qy,ib.windows),fb=yh(Yy),pb=cf(Yy);await Ky.step(97,`光と風を整えています`);var mb=performance.now(),hb=-1/0;function gb(e){if(document.hidden||n&&ub.stats.modal&&e-hb<90){mb=e,requestAnimationFrame(gb);return}hb=e;let t=Math.max(0,Math.min(.075,(e-mb)*.001));mb=e;let r=ub.update(t);Jd.value=r,db(r,t,ub.night,ub.state.lit.length===3,sb,ub.sunset),cb(r,Xy),lb(r,Xy.position),fb(ub.film.time,t,ub.state.lit.length===3),Zy.position.copy(sb).add(H(-27,32-Vd.value*22,-22-Vd.value*8)),Zy.target.position.copy(sb),tb.position.copy(Xy.position),ib.update(r),ab(Xy,sb),pb(r,t,sb,Xy),dd.value.copy(sb),dd.value.y+=1.218,(!ob.root.visible||ub.film.active||ub.ferry.active)&&(dd.value.y=-1e3),fd.value=r,pd.value=1-Bd.value-.46*Vd.value,$y(t,ub.stats.speed>1,ub.stats.air),rb(Jy,Yy,Xy,sb,n&&ff.level<2?0:ff.level,ff.scale,ob.root.visible&&!ub.stats.air,ub.stats.riding&&ob.root.visible,ob.root.rotation.y,ub.stats.speed),ub.draw(),Gy.isConnected&&tb.material.uniforms.map.value.image&&Ky.finish(),requestAnimationFrame(gb)}requestAnimationFrame(gb);