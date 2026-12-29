(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var sr=`attached`,bs=1e3,uu=1001,du=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,ee=1028,O=1029,k=1030,A=1031,te=1033,j=33776,M=33777,N=33778,ne=33779,re=35840,P=35841,ie=35842,ae=35843,oe=36196,se=37492,ce=37496,le=37488,ue=37489,de=37490,fe=37491,pe=37808,me=37809,he=37810,ge=37811,_e=37812,ve=37813,ye=37814,be=37815,xe=37816,Se=37817,Ce=37818,we=37819,Te=37820,Ee=37821,et=36492,tt=36494,nt=36495,rt=36283,it=36284,at=36285,ot=36286,st=2300,ct=2301,lt=2302,F=2303,ut=2400,dt=2401,ft=2402,I=3200,pt=`srgb`,mt=`srgb-linear`,L=`linear`,ht=`srgb`,gt=7680,_t=35044,vt=2e3;function yt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var bt={};function xt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function St(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=St(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=St(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Ct(...e){let t=e.join(` `);t in bt||(bt[t]=!0,R(...e))}var wt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Tt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Et=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),en=1234567,tn=Math.PI/180,nn=180/Math.PI;function rn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Et[e&255]+Et[e>>8&255]+Et[e>>16&255]+Et[e>>24&255]+`-`+Et[t&255]+Et[t>>8&255]+`-`+Et[t>>16&15|64]+Et[t>>24&255]+`-`+Et[n&63|128]+Et[n>>8&255]+`-`+Et[n>>16&255]+Et[n>>24&255]+Et[r&255]+Et[r>>8&255]+Et[r>>16&255]+Et[r>>24&255]).toLowerCase()}function an(e,t,n){return Math.max(t,Math.min(n,e))}function on(e,t){return(e%t+t)%t}function sn(e,t,n){return(1-n)*e+n*t}function cn(e){return 2**Math.floor(Math.log2(e))}function ln(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function un(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ln(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function dn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ln(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var fn={DEG2RAD:tn,RAD2DEG:nn,generateUUID:rn,clamp:an,euclideanModulo:on,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:sn,damp:function(e,t,n,r){return sn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(on(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(en=e);let t=en+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*tn},radToDeg:function(e){return e*nn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:cn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:R(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:dn,denormalize:un},B=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=an(this.x,e.x,t.x),this.y=an(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=an(this.x,e,t),this.y=an(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(an(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(an(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(an(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=an(this.x,e.x,t.x),this.y=an(this.y,e.y,t.y),this.z=an(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=an(this.x,e,t),this.y=an(this.y,e,t),this.z=an(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(an(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mn.copy(this).projectOnVector(e),this.sub(mn)}reflect(e){return this.sub(mn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(an(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mn=new V,hn=new pn,H=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Ct(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(gn.makeScale(e,t)),this}rotate(e){return Ct(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(gn.makeRotation(-e)),this}translate(e,t){return Ct(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(gn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gn=new H,_n=new H().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vn=new H().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),yn=function(){let e={enabled:!0,workingColorSpace:mt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=bn(e.r),e.g=bn(e.g),e.b=bn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=xn(e.r),e.g=xn(e.g),e.b=xn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?L:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[mt]:{primaries:t,whitePoint:r,transfer:L,toXYZ:_n,fromXYZ:vn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:pt},outputColorSpaceConfig:{drawingBufferColorSpace:pt}},[pt]:{primaries:t,whitePoint:r,transfer:ht,toXYZ:_n,fromXYZ:vn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:pt}}}),e}();function bn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function xn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Sn,Cn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Sn===void 0&&(Sn=yt(`canvas`)),Sn.width=e.width,Sn.height=e.height;let t=Sn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Sn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=yt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=bn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(bn(t[e]/255)*255):t[e]=bn(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},wn=0,Tn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wn++}),this.uuid=rn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(En(r[t].image)):e.push(En(r[t]))}else e=En(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function En(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Cn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var er=0,tr=new V,nr=class e extends Tt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=uu,i=uu,a=s,o=l,c=T,d=u,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:er++}),this.uuid=rn(),this.name=``,this.source=new Tn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=f,this.format=c,this.internalFormat=null,this.type=d,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new H,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tr).x}get height(){return this.source.getSize(tr).y}get depth(){return this.source.getSize(tr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bs:e.x-=Math.floor(e.x);break;case uu:e.x=e.x<0?0:1;break;case du:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case bs:e.y-=Math.floor(e.y);break;case uu:e.y=e.y<0?0:1;break;case du:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};nr.DEFAULT_IMAGE=null,nr.DEFAULT_MAPPING=300,nr.DEFAULT_ANISOTROPY=1;var rr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=an(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=an(this.x,e.x,t.x),this.y=an(this.y,e.y,t.y),this.z=an(this.z,e.z,t.z),this.w=an(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=an(this.x,e,t),this.y=an(this.y,e,t),this.z=an(this.z,e,t),this.w=an(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(an(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ir=class extends Tt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new rr(0,0,e,t),this.scissorTest=!1,this.viewport=new rr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new nr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Tn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ar=class extends ir{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},or=class extends nr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=uu,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends nr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=uu,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},cr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/lr.setFromMatrixColumn(e,0).length(),i=1/lr.setFromMatrixColumn(e,1).length(),a=1/lr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dr,e,fr)}lookAt(e,t,n){let r=this.elements;return hr.subVectors(e,t),hr.lengthSq()===0&&(hr.z=1),hr.normalize(),pr.crossVectors(n,hr),pr.lengthSq()===0&&(Math.abs(n.z)===1?hr.x+=1e-4:hr.z+=1e-4,hr.normalize(),pr.crossVectors(n,hr)),pr.normalize(),mr.crossVectors(hr,pr),r[0]=pr.x,r[4]=mr.x,r[8]=hr.x,r[1]=pr.y,r[5]=mr.y,r[9]=hr.y,r[2]=pr.z,r[6]=mr.z,r[10]=hr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],ee=r[13],O=r[2],k=r[6],A=r[10],te=r[14],j=r[3],M=r[7],N=r[11],ne=r[15];return i[0]=a*x+o*T+s*O+c*j,i[4]=a*S+o*E+s*k+c*M,i[8]=a*C+o*D+s*A+c*N,i[12]=a*w+o*ee+s*te+c*ne,i[1]=l*x+u*T+d*O+f*j,i[5]=l*S+u*E+d*k+f*M,i[9]=l*C+u*D+d*A+f*N,i[13]=l*w+u*ee+d*te+f*ne,i[2]=p*x+m*T+h*O+g*j,i[6]=p*S+m*E+h*k+g*M,i[10]=p*C+m*D+h*A+g*N,i[14]=p*w+m*ee+h*te+g*ne,i[3]=_*x+v*T+y*O+b*j,i[7]=_*S+v*E+y*k+b*M,i[11]=_*C+v*D+y*A+b*N,i[15]=_*w+v*ee+y*te+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,ee=d*g-f*h,O=_*ee-v*D+y*E+b*T-x*w+S*C;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/O;return e[0]=(o*ee-s*D+c*E)*k,e[1]=(r*D-n*ee-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*ee-c*w)*k,e[5]=(t*ee-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=lr.set(r[0],r[1],r[2]).length(),o=lr.set(r[4],r[5],r[6]).length(),s=lr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ur.copy(this);let c=1/a,l=1/o,u=1/s;return ur.elements[0]*=c,ur.elements[1]*=c,ur.elements[2]*=c,ur.elements[4]*=l,ur.elements[5]*=l,ur.elements[6]*=l,ur.elements[8]*=u,ur.elements[9]*=u,ur.elements[10]*=u,t.setFromRotationMatrix(ur),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=vt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=vt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},lr=new V,ur=new cr,dr=new V(0,0,0),fr=new V(1,1,1),pr=new V,mr=new V,hr=new V,gr=new cr,_r=new pn,vr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(an(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-an(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(an(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-an(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(an(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-an(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _r.setFromEuler(this),this.setFromQuaternion(_r,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vr.DEFAULT_ORDER=`XYZ`;var yr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},br=0,xr=new V,Sr=new pn,Cr=new cr,wr=new V,Tr=new V,Er=new V,ei=new pn,ti=new V(1,0,0),ni=new V(0,1,0),ri=new V(0,0,1),ii={type:`added`},ai={type:`removed`},oi={type:`childadded`,child:null},si={type:`childremoved`,child:null},ci=!0,li=!0,ui=class e extends Tt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:br++}),this.uuid=rn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new vr,r=new pn,i=new V(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new cr},normalMatrix:{value:new H}}),this.matrix=new cr,this.matrixWorld=new cr,this.matrixAutoUpdate=ci,this.matrixWorldAutoUpdate=li,this.matrixWorldNeedsUpdate=!1,this.layers=new yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.multiply(Sr),this}rotateOnWorldAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.premultiply(Sr),this}rotateX(e){return this.rotateOnAxis(ti,e)}rotateY(e){return this.rotateOnAxis(ni,e)}rotateZ(e){return this.rotateOnAxis(ri,e)}translateOnAxis(e,t){return xr.copy(e).applyQuaternion(this.quaternion),this.position.add(xr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ti,e)}translateY(e){return this.translateOnAxis(ni,e)}translateZ(e){return this.translateOnAxis(ri,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Cr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wr.copy(e):wr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cr.lookAt(Tr,wr,this.up):Cr.lookAt(wr,Tr,this.up),this.quaternion.setFromRotationMatrix(Cr),r&&(Cr.extractRotation(r.matrixWorld),Sr.setFromRotationMatrix(Cr),this.quaternion.premultiply(Sr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?z(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ii),oi.child=e,this.dispatchEvent(oi),oi.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ai),si.child=e,this.dispatchEvent(si),si.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Cr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Cr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Cr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ii),oi.child=e,this.dispatchEvent(oi),oi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,e,Er),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,ei,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ct(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ci}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ct(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ci=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ct(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),li}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ct(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),li=e}};ui.DEFAULT_UP=new V(0,1,0);var di=class extends ui{constructor(){super(),this.isGroup=!0,this.type=`Group`}},fi={type:`move`},pi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new di,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new di,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new di,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(fi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new di;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},mi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},hi={h:0,s:0,l:0},gi={h:0,s:0,l:0};function _i(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var U=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=yn.workingColorSpace){return this.r=e,this.g=t,this.b=n,yn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=yn.workingColorSpace){if(e=on(e,1),t=an(t,0,1),n=an(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=_i(i,r,e+1/3),this.g=_i(i,r,e),this.b=_i(i,r,e-1/3)}return yn.colorSpaceToWorking(this,r),this}setStyle(e,t=pt){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pt){let n=mi[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bn(e.r),this.g=bn(e.g),this.b=bn(e.b),this}copyLinearToSRGB(e){return this.r=xn(e.r),this.g=xn(e.g),this.b=xn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pt){return yn.workingToColorSpace(vi.copy(this),e),Math.round(an(vi.r*255,0,255))*65536+Math.round(an(vi.g*255,0,255))*256+Math.round(an(vi.b*255,0,255))}getHexString(e=pt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yn.workingColorSpace){yn.workingToColorSpace(vi.copy(this),t);let n=vi.r,r=vi.g,i=vi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=yn.workingColorSpace){return yn.workingToColorSpace(vi.copy(this),t),e.r=vi.r,e.g=vi.g,e.b=vi.b,e}getStyle(e=pt){yn.workingToColorSpace(vi.copy(this),e);let t=vi.r,n=vi.g,r=vi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(hi),this.setHSL(hi.h+e,hi.s+t,hi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(hi),e.getHSL(gi),hi.s===0&&(hi.h=gi.h),gi.s===0&&(gi.h=hi.h);let n=sn(hi.h,gi.h,t),r=sn(hi.s,gi.s,t),i=sn(hi.l,gi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vi=new U;U.NAMES=mi;var yi=class extends ui{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vr,this.environmentIntensity=1,this.environmentRotation=new vr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},bi=new V,xi=new V,Si=new V,Ci=new V,wi=new V,Ti=new V,Ei=new V,ea=new V,ta=new V,na=new V,ra=new rr,ia=new rr,aa=new rr,oa=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),bi.subVectors(e,t),r.cross(bi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){bi.subVectors(r,t),xi.subVectors(n,t),Si.subVectors(e,t);let a=bi.dot(bi),o=bi.dot(xi),s=bi.dot(Si),c=xi.dot(xi),l=xi.dot(Si),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ci)!==null&&Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Ci)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Ci.x),s.addScaledVector(a,Ci.y),s.addScaledVector(o,Ci.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ra.setScalar(0),ia.setScalar(0),aa.setScalar(0),ra.fromBufferAttribute(e,t),ia.fromBufferAttribute(e,n),aa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ra,i.x),a.addScaledVector(ia,i.y),a.addScaledVector(aa,i.z),a}static isFrontFacing(e,t,n,r){return bi.subVectors(n,t),xi.subVectors(e,t),bi.cross(xi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bi.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),bi.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;wi.subVectors(r,n),Ti.subVectors(i,n),ea.subVectors(e,n);let s=wi.dot(ea),c=Ti.dot(ea);if(s<=0&&c<=0)return t.copy(n);ta.subVectors(e,r);let l=wi.dot(ta),u=Ti.dot(ta);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(wi,a);na.subVectors(e,i);let f=wi.dot(na),p=Ti.dot(na);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ti,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Ei.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Ei,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(wi,a).addScaledVector(Ti,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},sa=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(la.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(la.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=la.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,la):la.fromBufferAttribute(r,t),la.applyMatrix4(e.matrixWorld),this.expandByPoint(la);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ua.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ua.copy(e.boundingBox)),ua.applyMatrix4(e.matrixWorld),this.union(ua)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,la),la.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(_a),va.subVectors(this.max,_a),da.subVectors(e.a,_a),fa.subVectors(e.b,_a),pa.subVectors(e.c,_a),!Sa(xa,da,fa,pa,va)))return!1;ma.subVectors(fa,da),ha.subVectors(pa,fa),ga.subVectors(da,pa);let t=[0,-ma.z,ma.y,0,-ha.z,ha.y,0,-ga.z,ga.y,ma.z,0,-ma.x,ha.z,0,-ha.x,ga.z,0,-ga.x,-ma.y,ma.x,0,-ha.y,ha.x,0,-ga.y,ga.x,0];return Sa(t,da,fa,pa,va)?(ya.crossVectors(ma,ha),t=[ya.x,ya.y,ya.z],Sa(t,da,fa,pa,va)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,la).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(la).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ca[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ca[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ca[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ca[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ca[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ca[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ca[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ca[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ca)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ca=[new V,new V,new V,new V,new V,new V,new V,new V],la=new V,ua=new sa,da=new V,fa=new V,pa=new V,ma=new V,ha=new V,ga=new V,_a=new V,va=new V,ya=new V,ba=new V,xa=[1,0,0,0,1,0,0,0,1];function Sa(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ba.fromArray(e,a);let o=i.x*Math.abs(ba.x)+i.y*Math.abs(ba.y)+i.z*Math.abs(ba.z),s=t.dot(ba),c=n.dot(ba),l=r.dot(ba);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Ca=new V,wa=new B,Ta=0,Ea=class extends Tt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ta++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=_t,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:ln(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyMatrix3(e),this.setXY(t,wa.x,wa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ca.fromBufferAttribute(this,t),Ca.applyMatrix3(e),this.setXYZ(t,Ca.x,Ca.y,Ca.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ca.fromBufferAttribute(this,t),Ca.applyMatrix4(e),this.setXYZ(t,Ca.x,Ca.y,Ca.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ca.fromBufferAttribute(this,t),Ca.applyNormalMatrix(e),this.setXYZ(t,Ca.x,Ca.y,Ca.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ca.fromBufferAttribute(this,t),Ca.transformDirection(e),this.setXYZ(t,Ca.x,Ca.y,Ca.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?un(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?dn(e,this.array):Math.round(e*t)}},eo=class extends Ea{constructor(e,t,n){super(new Uint16Array(e),t,n)}},to=class extends Ea{constructor(e,t,n){super(new Uint32Array(e),t,n)}},W=class extends Ea{constructor(e,t,n){super(new Float32Array(e),t,n)}},no=new sa,ro=new V,io=new V,ao=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?no.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ro.subVectors(e,this.center);let t=ro.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ro,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(io.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ro.copy(e.center).add(io)),this.expandByPoint(ro.copy(e.center).sub(io)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},oo=0,so=new cr,co=new ui,lo=new V,uo=new sa,fo=new sa,po=new V,mo=new V,ho=new V,go=class e extends Tt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:oo++}),this.uuid=rn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?to:eo)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new H().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return so.makeRotationFromQuaternion(e),this.applyMatrix4(so),this}rotateX(e){return so.makeRotationX(e),this.applyMatrix4(so),this}rotateY(e){return so.makeRotationY(e),this.applyMatrix4(so),this}rotateZ(e){return so.makeRotationZ(e),this.applyMatrix4(so),this}translate(e,t,n){return so.makeTranslation(e,t,n),this.applyMatrix4(so),this}scale(e,t,n){return so.makeScale(e,t,n),this.applyMatrix4(so),this}lookAt(e){return co.lookAt(e),co.updateMatrix(),this.applyMatrix4(co.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lo).negate(),this.translate(lo.x,lo.y,lo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new W(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];uo.setFromBufferAttribute(n),this.morphTargetsRelative?(mo.addVectors(this.boundingBox.min,uo.min),ho.addVectors(this.boundingBox.max,uo.max),this.boundingBox.expandByPoint(mo),this.boundingBox.expandByPoint(ho)):(this.boundingBox.expandByPoint(uo.min),this.boundingBox.expandByPoint(uo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ao);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);else if(e){let n=this.boundingSphere.center;if(uo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];fo.setFromBufferAttribute(n),this.morphTargetsRelative?(mo.addVectors(uo.min,fo.min),ho.addVectors(uo.max,fo.max),uo.expandByPoint(mo),uo.expandByPoint(ho)):(uo.expandByPoint(fo.min),uo.expandByPoint(fo.max))}uo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)po.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(po));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)po.fromBufferAttribute(a,t),o&&(lo.fromBufferAttribute(e,t),po.add(lo)),r=Math.max(r,n.distanceToSquared(po))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Ea(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let l=new V,u=new V,d=new V,f=new B,p=new B,m=new B,h=new V,g=new V;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new V,b=new V,x=new V,S=new V;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Ea(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)po.fromBufferAttribute(e,t),po.normalize(),e.setXYZ(t,po.x,po.y,po.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Ea(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},_o=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=_t,this.updateRanges=[],this.version=0,this.uuid=rn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=vo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=vo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function vo(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=rn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var yo=new V,bo=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:ln(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)yo.fromBufferAttribute(this,t),yo.applyMatrix4(e),this.setXYZ(t,yo.x,yo.y,yo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yo.fromBufferAttribute(this,t),yo.applyNormalMatrix(e),this.setXYZ(t,yo.x,yo.y,yo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yo.fromBufferAttribute(this,t),yo.transformDirection(e),this.setXYZ(t,yo.x,yo.y,yo.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){xt(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Ea(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){xt(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?un(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?dn(e,this.data.array):Math.round(e*t)}},xo=new V,So=new V,Co=new H,wo=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=xo.subVectors(n,t).cross(So.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(xo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Co.getNormalMatrix(e),r=this.coplanarPoint(xo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},To=0,Eo=class extends Tt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:To++}),this.uuid=rn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new U(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gt,this.stencilZFail=gt,this.stencilZPass=gt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new U().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new wo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new B().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new B().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},es=class extends Eo{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new U(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ts,ns=new V,rs=new V,is=new V,as=new B,os=new B,ss=new cr,cs=new V,ls=new V,us=new V,ds=new B,fs=new B,ps=new B,ms=class extends ui{constructor(e=new es){if(super(),this.isSprite=!0,this.type=`Sprite`,ts===void 0){ts=new go;let e=new _o(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);ts.setIndex([0,1,2,0,2,3]),ts.setAttribute(`position`,new bo(e,3,0,!1)),ts.setAttribute(`uv`,new bo(e,2,3,!1))}this.geometry=ts,this.material=e,this.center=new B(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&z(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),rs.setFromMatrixScale(this.matrixWorld),ss.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),is.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&rs.multiplyScalar(-is.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;hs(cs.set(-.5,-.5,0),is,a,rs,r,i),hs(ls.set(.5,-.5,0),is,a,rs,r,i),hs(us.set(.5,.5,0),is,a,rs,r,i),ds.set(0,0),fs.set(1,0),ps.set(1,1);let o=e.ray.intersectTriangle(cs,ls,us,!1,ns);if(o===null&&(hs(ls.set(-.5,.5,0),is,a,rs,r,i),fs.set(0,1),(o=e.ray.intersectTriangle(cs,us,ls,!1,ns))===null))return;let s=e.ray.origin.distanceTo(ns);s<e.near||s>e.far||t.push({distance:s,point:ns.clone(),uv:oa.getInterpolation(ns,cs,ls,us,ds,fs,ps,new B),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function hs(e,t,n,r,i,a){as.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?os.copy(as):(os.x=a*as.x-i*as.y,os.y=i*as.x+a*as.y),e.copy(t),e.x+=os.x,e.y+=os.y,e.applyMatrix4(ss)}var gs=new V,_s=new V,vs=new V,ys=new V,t=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gs.copy(this.origin).addScaledVector(this.direction,t),gs.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){_s.copy(e).add(t).multiplyScalar(.5),vs.copy(t).sub(e).normalize(),ys.copy(this.origin).sub(_s);let i=e.distanceTo(t)*.5,a=-this.direction.dot(vs),o=ys.dot(this.direction),s=-ys.dot(vs),c=ys.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(_s).addScaledVector(vs,d),f}intersectSphere(e,t){if(e.radius<0)return null;gs.subVectors(e.center,this.origin);let n=gs.dot(this.direction),r=gs.dot(gs)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,gs)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,ee,O,k,A,te,j;if(y>=b&&y>=x?(w=s,D=u,k=p,j=g,s>=0?(S=c,C=l,T=d,E=f,ee=m,O=h,A=_,te=v):(S=l,C=c,T=f,E=d,ee=h,O=m,A=v,te=_)):b>=x?(w=c,D=d,k=m,j=_,c>=0?(S=l,C=s,T=f,E=u,ee=h,O=p,A=v,te=g):(S=s,C=l,T=u,E=f,ee=p,O=h,A=g,te=v)):(w=l,D=f,k=h,j=v,l>=0?(S=s,C=c,T=u,E=d,ee=p,O=m,A=g,te=_):(S=c,C=s,T=d,E=u,ee=m,O=p,A=_,te=g)),w===0)return null;let M=S/w,N=C/w,ne=1/w,re=T-M*D,P=E-N*D,ie=ee-M*k,ae=O-N*k,oe=A-M*j,se=te-N*j,ce=oe*ae-se*ie,le=re*se-P*oe,ue=ie*P-ae*re;if(r){if(ce<0||le<0||ue<0)return null}else if((ce<0||le<0||ue<0)&&(ce>0||le>0||ue>0))return null;let de=ce+le+ue;if(de===0)return null;let fe=ne*(ce*D+le*k+ue*j);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xs=class extends Eo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ss=new cr,Cs=new t,ws=new ao,Ts=new V,Es=new V,ec=new V,tc=new V,nc=new V,rc=new V,ic=new V,ac=new B,oc=new B,sc=new B,cc=new rr,lc=new rr,uc=new V,dc=new V,G=class extends ui{constructor(e=new go,t=new xs){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){lc.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(cc.fromBufferAttribute(a[e],t),o?lc.addScaledVector(cc,r):lc.addScaledVector(cc.sub(n),r))}n.add(lc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ws.copy(n.boundingSphere),ws.applyMatrix4(i),Cs.copy(e.ray).recast(e.near),ws.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(ws,Ts)===null||Cs.origin.distanceToSquared(Ts)>(e.far-e.near)**2)||(Ss.copy(i).invert(),Cs.copy(e.ray).applyMatrix4(Ss),(n.boundingBox===null||Cs.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Cs)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=fc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=fc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=fc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=fc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function fc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,Es),e.getVertexAttribute(`position`,c,ec),e.getVertexAttribute(`position`,l,tc);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;dc.copy(s),dc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(dc);return c<n.near||c>n.far?null:{distance:c,point:dc.clone(),object:e}}(e,t,n,r,Es,ec,tc,uc);if(u){let t=new V;oa.getBarycoord(uc,Es,ec,tc,t),i&&(e.getVertexAttribute(`uv`,s,ac),e.getVertexAttribute(`uv`,c,oc),e.getVertexAttribute(`uv`,l,sc),u.uv=new B().addScaledVector(ac,t.x).addScaledVector(oc,t.y).addScaledVector(sc,t.z)),a&&(e.getVertexAttribute(`uv1`,s,ac),e.getVertexAttribute(`uv1`,c,oc),e.getVertexAttribute(`uv1`,l,sc),u.uv1=new B().addScaledVector(ac,t.x).addScaledVector(oc,t.y).addScaledVector(sc,t.z)),o&&(e.getVertexAttribute(`normal`,s,nc),e.getVertexAttribute(`normal`,c,rc),e.getVertexAttribute(`normal`,l,ic),u.normal=new V().addScaledVector(nc,t.x).addScaledVector(rc,t.y).addScaledVector(ic,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new V,materialIndex:0};oa.getNormal(Es,ec,tc,n.normal),u.face=n,u.barycoord=t}return u}var pc=new rr,mc=new rr,hc=new rr,gc=new rr,_c=new rr,vc=new V,yc=new ao,bc=new cr,xc=new t,Sc=class extends G{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=sr,this.bindMatrix=new cr,this.bindMatrixInverse=new cr,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new sa),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,vc),this.boundingBox.expandByPoint(vc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ao),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,vc),this.boundingSphere.expandByPoint(vc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yc.copy(this.boundingSphere),yc.applyMatrix4(r),e.ray.intersectsSphere(yc)!==!1&&(bc.copy(r).invert(),xc.copy(e.ray).applyMatrix4(bc),this.boundingBox===null||xc.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,xc))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(_c.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,_c),n.x=_c.x,n.y=_c.y,n.z=_c.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new rr,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():R(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;mc.fromBufferAttribute(r.attributes.skinIndex,e),hc.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(pc.copy(t),t.set(0,0,0,0)):(pc.set(t.x,t.y,t.z,1),t.set(0,0,0)),pc.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=hc.getComponent(e);if(r!==0){let i=mc.getComponent(e);gc.copy(pc).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(gc,r)}}return t.isVector4&&(t.w=pc.w),t.applyMatrix4(this.bindMatrixInverse)}},Cc=class extends ui{constructor(){super(),this.isBone=!0,this.type=`Bone`}},wc=class extends nr{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Tc=new cr,Ec=new cr,el=class e{constructor(e=[],t=[]){this.uuid=rn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){R(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new cr)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new cr;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:Ec;Tc.multiplyMatrices(i,t[r]),Tc.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new wc(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(R(`Skeleton: No bone found with UUID:`,r),i=new Cc),this.bones.push(i),this.boneInverses.push(new cr().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},tl=class extends Ea{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},nl=new cr,rl=new cr,il=[],al=new sa,ol=new cr,sl=new G,cl=new ao,ll=class extends G{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new tl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ol)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new sa),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,nl),al.copy(e.boundingBox).applyMatrix4(nl),this.boundingBox.union(al)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ao),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,nl),cl.copy(e.boundingSphere).applyMatrix4(nl),this.boundingSphere.union(cl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(sl.geometry=this.geometry,sl.material=this.material,sl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cl.copy(this.boundingSphere),cl.applyMatrix4(n),e.ray.intersectsSphere(cl)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,nl),rl.multiplyMatrices(n,nl),sl.matrixWorld=rl,sl.raycast(e,il);for(let e=0,n=il.length;e<n;e++){let n=il[e];n.instanceId=i,n.object=this,t.push(n)}il.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new tl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new wc(new Float32Array(r*this.count),r,this.count,ee,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ul=new ao,dl=new B(.5,.5),fl=new V,pl=class{constructor(e=new wo,t=new wo,n=new wo,r=new wo,i=new wo,a=new wo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ul.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ul.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ul)}intersectsSprite(e){return ul.center.set(0,0,0),ul.radius=.7071067811865476+dl.distanceTo(e.center),ul.applyMatrix4(e.matrixWorld),this.intersectsSphere(ul)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(fl.x=r.normal.x>0?e.max.x:e.min.x,fl.y=r.normal.y>0?e.max.y:e.min.y,fl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(fl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ml=new cr,hl=class e{constructor(){this.coordinateSystem=vt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ml.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new pl),n[e].setFromProjectionMatrix(ml,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new pl),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},gl=class extends Eo{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new U(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_l=new cr,vl=new t,yl=new ao,bl=new V,xl=class extends ui{constructor(e=new go,t=new gl){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yl.copy(n.boundingSphere),yl.applyMatrix4(r),yl.radius+=i,e.ray.intersectsSphere(yl)===!1)return;_l.copy(r).invert(),vl.copy(e.ray).applyMatrix4(_l);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);bl.fromBufferAttribute(l,n),Sl(bl,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)bl.fromBufferAttribute(l,a),Sl(bl,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Sl(e,t,n,r,i,a,o){let s=vl.distanceSqToPoint(e);if(s<n){let n=new V;vl.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Cl=class extends nr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wl=class extends nr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Tl=class extends nr{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Tn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},El=class extends Tl{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},eu=class extends nr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},tu=class e extends go{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new W(c,3)),this.setAttribute(`normal`,new W(l,3)),this.setAttribute(`uv`,new W(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},nu=class e extends go{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new V,g=new V;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new W(o,3)),this.setAttribute(`normal`,new W(s,3)),this.setAttribute(`uv`,new W(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ru=class e extends go{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new V,l=new B;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new W(a,3)),this.setAttribute(`normal`,new W(o,3)),this.setAttribute(`uv`,new W(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},iu=class e extends go{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new V,_=new V,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new W(u,3)),this.setAttribute(`normal`,new W(d,3)),this.setAttribute(`uv`,new W(f,2));function _(n){let i=p,a=new B,m=new V,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},au=class e extends iu{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ou=class e extends go{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new V,r=new V,i=new V;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new V;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new V;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new V,t=new V,n=new V,r=new V,o=new B,s=new B,c=new B;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new W(i,3)),this.setAttribute(`normal`,new W(i.slice(),3)),this.setAttribute(`uv`,new W(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},su=class e extends ou{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},cu=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){R(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new B:new V);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,r=[],i=[],a=[],o=new V,s=new cr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new V)}i[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(an(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(an(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},lu=class extends cu{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new B){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},n=class extends lu{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function r(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var fu=new V,pu=new V,mu=new r,hu=new r,gu=new r,_u=class extends cu{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new V){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(pu.subVectors(n[0],n[1]).add(n[0]),s=pu);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(fu.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=fu),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),mu.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),hu.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),gu.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(mu.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),hu.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),gu.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(mu.calc(o),hu.calc(o),gu.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function vu(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function yu(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function bu(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var xu=class extends cu{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(bu(e,n.x,r.x,i.x,a.x),bu(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Su=class extends cu{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(bu(e,n.x,r.x,i.x,a.x),bu(e,n.y,r.y,i.y,a.y),bu(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Cu=class extends cu{constructor(e=new B,t=new B){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new B){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wu=class extends cu{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new V){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tu=class extends cu{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=this.v0,r=this.v1,i=this.v2;return t.set(yu(e,n.x,r.x,i.x),yu(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Eu=class extends cu{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=this.v0,r=this.v1,i=this.v2;return t.set(yu(e,n.x,r.x,i.x),yu(e,n.y,r.y,i.y),yu(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ed=class extends cu{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new B){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(vu(a,o.x,s.x,c.x,l.x),vu(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this}},td=Object.freeze({__proto__:null,ArcCurve:n,CatmullRomCurve3:_u,CubicBezierCurve:xu,CubicBezierCurve3:Su,EllipseCurve:lu,LineCurve:Cu,LineCurve3:wu,QuadraticBezierCurve:Tu,QuadraticBezierCurve3:Eu,SplineCurve:ed}),nd=class extends cu{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new td[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new td[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},rd=class extends nd{constructor(e){super(),this.type=`Path`,this.currentPoint=new B,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Cu(this.currentPoint.clone(),new B(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Tu(this.currentPoint.clone(),new B(e,t),new B(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new xu(this.currentPoint.clone(),new B(e,t),new B(n,r),new B(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new ed([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new lu(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},id=class extends rd{constructor(e){super(e),this.uuid=rn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new rd().fromJSON(n))}return this}};function ad(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=od(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=od(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(_d(o))}i.sort(pd);for(let e=0;e<i.length;e++)n=md(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return cd(a,o,n,s,c,l,0),o}function od(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=tf(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=tf(i/r|0,e[i],e[i+1],a);return a&&Sd(a,a.next)&&(nf(a),a=a.next),a}function sd(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Sd(n,n.next)||xd(n.prev,n,n.next)===0)){if(nf(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function cd(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=gd(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?ud(e,r,i,a):ld(e))t.push(c.i,e.i,l.i),nf(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=dd(sd(e),t),cd(e,t,n,r,i,a,2)):o===2&&fd(e,t,n,r,i,a):cd(sd(e),t,n,r,i,a,1);break}}}function ld(e){let t=e.prev,n=e.next;if(xd(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&yd(r,o,i,s,a,c,p.x,p.y)&&xd(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ud(e,t,n,r){let i=e.prev,a=e.next;if(xd(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=gd(f,p,t,n,r),_=gd(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&yd(o,l,s,u,c,d,v.x,v.y)&&xd(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&yd(o,l,s,u,c,d,y.x,y.y)&&xd(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&yd(o,l,s,u,c,d,v.x,v.y)&&xd(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&yd(o,l,s,u,c,d,y.x,y.y)&&xd(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function dd(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Sd(r,i)&&Cd(r,n,n.next,i)&&Ed(r,i)&&Ed(i,r)&&(t.push(r.i,n.i,i.i),nf(n),nf(n.next),n=e=i),n=n.next}while(n!==e);return sd(n)}function fd(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&bd(o,e)){let s=ef(o,e);o=sd(o,o.next),s=sd(s,s.next),cd(o,t,n,r,i,a,0),cd(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function pd(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function md(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Sd(e,n))return n;do{if(Sd(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&vd(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Ed(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&hd(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=ef(n,e);return sd(r,r.next),sd(n,n.next)}function hd(e,t){return xd(e.prev,e,t.prev)<0&&xd(t.next,e,e.next)<0}function gd(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function _d(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function vd(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function yd(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&vd(e,t,n,r,i,a,o,s)}function bd(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Cd(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(Ed(e,t)&&Ed(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(xd(e.prev,e,t.prev)||xd(e,t.prev,t))||Sd(e,t)&&xd(e.prev,e,e.next)>0&&xd(t.prev,t,t.next)>0)}function xd(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Sd(e,t){return e.x===t.x&&e.y===t.y}function Cd(e,t,n,r){let i=Td(xd(e,t,n)),a=Td(xd(e,t,r)),o=Td(xd(n,r,e)),s=Td(xd(n,r,t));return!!(i!==a&&o!==s||i===0&&wd(e,n,t)||a===0&&wd(e,r,t)||o===0&&wd(n,e,r)||s===0&&wd(n,t,r))}function wd(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Td(e){return e>0?1:e<0?-1:0}function Ed(e,t){return xd(e.prev,e,e.next)<0?xd(e,t,e.next)>=0&&xd(e,e.prev,t)>=0:xd(e,t,e.prev)<0||xd(e,e.next,t)<0}function ef(e,t){let n=rf(e.i,e.x,e.y),r=rf(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function tf(e,t,n,r){let i=rf(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function nf(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function rf(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var af=class{static triangulate(e,t,n=2){return ad(e,t,n)}},of=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];sf(e),cf(n,e);let a=e.length;t.forEach(sf);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,cf(n,t[e]);let o=af.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function sf(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function cf(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var lf=class e extends ou{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},uf=class e extends ou{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},df=class e extends go{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new W(p,3)),this.setAttribute(`normal`,new W(m,3)),this.setAttribute(`uv`,new W(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ff=class e extends go{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new V,p=new B;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new W(s,3)),this.setAttribute(`normal`,new W(c,3)),this.setAttribute(`uv`,new W(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},pf=class e extends go{constructor(e=new id([new B(0,.5),new B(-.5,-.5),new B(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new W(r,3)),this.setAttribute(`normal`,new W(i,3)),this.setAttribute(`uv`,new W(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;of.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];of.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=of.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}},mf=class e extends go{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new V,d=new V,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new W(p,3)),this.setAttribute(`normal`,new W(m,3)),this.setAttribute(`uv`,new W(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},hf=class e extends go{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new V,f=new V,p=new V;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new W(c,3)),this.setAttribute(`normal`,new W(l,3)),this.setAttribute(`uv`,new W(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function gf(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(vf(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(vf(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function _f(e){let t={};for(let n=0;n<e.length;n++){let r=gf(e[n]);for(let e in r)t[e]=r[e]}return t}function vf(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function yf(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:yn.workingColorSpace}var bf={clone:gf,merge:_f},xf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Cf=class extends Eo{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xf,this.fragmentShader=Sf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gf(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new U().setHex(r.value);break;case`v2`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new rr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new cr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},wf=class extends Cf{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Tf=class extends Eo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new U(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ef=class extends Eo{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vr,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ep=class extends Eo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=I,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},tp=class extends Eo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function np(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function rp(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var ip=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ap=class extends ip{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ut,endingEnd:ut}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case dt:i=e,o=2*t-n;break;case ft:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case dt:a=e,s=2*n-t;break;case ft:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},op=class extends ip{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},sp=class extends ip{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},cp=class extends ip{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=dp(n,t,g,y,r);i[p]=lp(x,o,_,b,m)}return i}};function lp(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function up(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function dp(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=lp(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=up(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var fp=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=np(t,this.TimeBufferType),this.values=np(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:np(e.times,Array),values:np(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),rp(e.settings)&&(n.settings={inTangents:np(e.settings.inTangents,Array),outTangents:np(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new sp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new op(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ap(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new cp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case st:t=this.InterpolantFactoryMethodDiscrete;break;case ct:t=this.InterpolantFactoryMethodLinear;break;case lt:t=this.InterpolantFactoryMethodSmooth;break;case F:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return st;case this.InterpolantFactoryMethodLinear:return ct;case this.InterpolantFactoryMethodSmooth:return lt;case this.InterpolantFactoryMethodBezier:return F}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;rp(this.settings)&&(pp(this.settings.inTangents,e),pp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;rp(this.settings)&&(mp(this.settings.inTangents,e),mp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===lt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,rp(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function pp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function mp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}fp.prototype.ValueTypeName=``,fp.prototype.TimeBufferType=Float32Array,fp.prototype.ValueBufferType=Float32Array,fp.prototype.DefaultInterpolation=ct;var hp=class extends fp{constructor(e,t,n){super(e,t,n)}};hp.prototype.ValueTypeName=`bool`,hp.prototype.ValueBufferType=Array,hp.prototype.DefaultInterpolation=st,hp.prototype.InterpolantFactoryMethodLinear=void 0,hp.prototype.InterpolantFactoryMethodSmooth=void 0;var gp=class extends fp{constructor(e,t,n,r){super(e,t,n,r)}};gp.prototype.ValueTypeName=`color`;var _p=class extends fp{constructor(e,t,n,r){super(e,t,n,r)}};_p.prototype.ValueTypeName=`number`;var vp=class extends ip{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)pn.slerpFlat(i,0,a,c-o,a,c,s);return i}},yp=class extends fp{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new vp(this.times,this.values,this.getValueSize(),e)}};yp.prototype.ValueTypeName=`quaternion`,yp.prototype.InterpolantFactoryMethodSmooth=void 0;var bp=class extends fp{constructor(e,t,n){super(e,t,n)}};bp.prototype.ValueTypeName=`string`,bp.prototype.ValueBufferType=Array,bp.prototype.DefaultInterpolation=st,bp.prototype.InterpolantFactoryMethodLinear=void 0,bp.prototype.InterpolantFactoryMethodSmooth=void 0;var xp=class extends fp{constructor(e,t,n,r){super(e,t,n,r)}};xp.prototype.ValueTypeName=`vector`;var Sp={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Cp(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Cp(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Cp(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var wp=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},Tp=class{constructor(e){this.manager=e===void 0?wp:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Tp.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var Ep=new WeakMap,em=class extends Tp{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Sp.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=Ep.get(a);e===void 0&&(e=[],Ep.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=yt(`img`);function s(){l(),t&&t(this);let n=Ep.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}Ep.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),Sp.remove(`image:${e}`);let n=Ep.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}Ep.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Sp.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},tm=class extends Tp{constructor(e){super(e)}load(e,t,n,r){let i=new nr,a=new em(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},nm=class extends ui{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new U(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},rm=class extends nm{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(ui.DEFAULT_UP),this.updateMatrix(),this.groundColor=new U(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},im=new cr,am=new V,om=new V,sm=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new B(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new cr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pl,this._frameExtents=new B(1,1),this._viewportCount=1,this._viewports=[new rr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;am.setFromMatrixPosition(e.matrixWorld),t.position.copy(am),om.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(om),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){im.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(im,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(im)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},cm=new V,lm=new pn,um=new V,dm=class extends ui{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new cr,this.projectionMatrix=new cr,this.projectionMatrixInverse=new cr,this.coordinateSystem=vt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(cm,lm,um),um.x===1&&um.y===1&&um.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cm,lm,um.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(cm,lm,um),um.x===1&&um.y===1&&um.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cm,lm,um.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},fm=new V,pm=new B,mm=new B,hm=class extends dm{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=nn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(tn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nn*2*Math.atan(Math.tan(tn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fm.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fm.x,fm.y).multiplyScalar(-e/fm.z),fm.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fm.x,fm.y).multiplyScalar(-e/fm.z)}getViewSize(e,t){return this.getViewBounds(e,pm,mm),t.subVectors(mm,pm)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(tn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},gm=class extends sm{constructor(){super(new hm(90,1,.5,500)),this.isPointLightShadow=!0}},_m=class extends nm{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new gm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},vm=class extends dm{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ym=class extends sm{constructor(){super(new vm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bm=class extends nm{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ui.DEFAULT_UP),this.updateMatrix(),this.target=new ui,this.shadow=new ym}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},xm=-90,Sm=1,Cm=class extends ui{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new hm(xm,Sm,e,t);r.layers=this.layers,this.add(r);let i=new hm(xm,Sm,e,t);i.layers=this.layers,this.add(i);let a=new hm(xm,Sm,e,t);a.layers=this.layers,this.add(a);let o=new hm(xm,Sm,e,t);o.layers=this.layers,this.add(o);let s=new hm(xm,Sm,e,t);s.layers=this.layers,this.add(s);let c=new hm(xm,Sm,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},wm=class extends hm{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Tm=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Em.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Em(){this._document.hidden===!1&&this.reset()}var eh=RegExp(`[\\[\\]\\.:\\/]`,`g`),th=`[^\\[\\]\\.:\\/]`,nh=`((?:WC+[\\/:])*)`.replace(`WC`,th),rh=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,th),ih=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,th),ah=RegExp(`^`+nh+`([^\\[\\]:\\/]+)?`+rh+ih+`$`),oh=[`material`,`materials`,`bones`,`map`],sh=[`__proto__`,`constructor`,`prototype`],ch=class{constructor(e,t,n){let r=n||lh.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},lh=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(eh,``)}static parseTrackName(e){let t=ah.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);oh.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(sh.includes(r)||sh.includes(n.objectIndex)||sh.includes(i)||sh.includes(a)){z(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){z(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){z(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function uh(e,t,n,r){let i=function(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case C:return e*t;case ee:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case te:return e*t*4/i.components*i.byteLength;case j:case M:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case N:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case P:case ae:return Math.max(e,16)*Math.max(t,8)/4;case re:case ie:return Math.max(e,8)*Math.max(t,8)/2;case oe:case se:case le:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ce:case de:case fe:case pe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case et:case tt:case nt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case rt:case it:return Math.ceil(e/4)*Math.ceil(t/4)*8;case at:case ot:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}lh.Composite=ch,lh.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},lh.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},lh.prototype.GetterByBindingType=[lh.prototype._getValue_direct,lh.prototype._getValue_array,lh.prototype._getValue_arrayElement,lh.prototype._getValue_toArray],lh.prototype.SetterByBindingTypeAndVersioning=[[lh.prototype._setValue_direct,lh.prototype._setValue_direct_setNeedsUpdate,lh.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[lh.prototype._setValue_array,lh.prototype._setValue_array_setNeedsUpdate,lh.prototype._setValue_array_setMatrixWorldNeedsUpdate],[lh.prototype._setValue_arrayElement,lh.prototype._setValue_arrayElement_setNeedsUpdate,lh.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[lh.prototype._setValue_fromArray,lh.prototype._setValue_fromArray_setNeedsUpdate,lh.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function dh(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function fh(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var K={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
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
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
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
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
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
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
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
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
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
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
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
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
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
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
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
#include <envmap_physical_pars_fragment>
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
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
#include <envmap_physical_pars_fragment>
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
	#include <premultiplied_alpha_fragment>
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
}`},ph=class extends ar{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Cl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new tu(5,5,5),i=new Cf({name:`CubemapFromEquirect`,uniforms:gf(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new G(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new Cm(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},mh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Cm(1,10,null),this._boxMesh=new G(new tu(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=vh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_h(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_h(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function hh(e,t,n){return new ph(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:mt,depthBuffer:n})}function gh(e,t,n){return new Cf({name:e,uniforms:t,vertexShader:K.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function _h(e){return gh(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function vh(e){return gh(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var yh=256,bh=256,xh=512,Sh=class{constructor(e){this._cubeMapGenerator=new mh(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(cn(6/i),16),yh),o=Math.min(2*a,bh),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=hh(a,!1,!1),n.texture.minFilter=s);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=gh(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(cn(n),bh),xh);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=hh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},q={common:{diffuse:{value:new U(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new H}},envmap:{envMap:{value:null},envMapRotation:{value:new H},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new H}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new H}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new H},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new H},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new H},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new H}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new H}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new H}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new U(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new U(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0},uvTransform:{value:new H}},sprite:{diffuse:{value:new U(0xffffff)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}}},Ch={basic:{uniforms:_f([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:K.meshbasic_vert,fragmentShader:K.meshbasic_frag},lambert:{uniforms:_f([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new U(0)},envMapIntensity:{value:1}}]),vertexShader:K.meshlambert_vert,fragmentShader:K.meshlambert_frag},phong:{uniforms:_f([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new U(0)},specular:{value:new U(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:K.meshphong_vert,fragmentShader:K.meshphong_frag},standard:{uniforms:_f([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new U(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag},toon:{uniforms:_f([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new U(0)}}]),vertexShader:K.meshtoon_vert,fragmentShader:K.meshtoon_frag},matcap:{uniforms:_f([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:K.meshmatcap_vert,fragmentShader:K.meshmatcap_frag},points:{uniforms:_f([q.points,q.fog]),vertexShader:K.points_vert,fragmentShader:K.points_frag},dashed:{uniforms:_f([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:K.linedashed_vert,fragmentShader:K.linedashed_frag},depth:{uniforms:_f([q.common,q.displacementmap]),vertexShader:K.depth_vert,fragmentShader:K.depth_frag},normal:{uniforms:_f([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:K.meshnormal_vert,fragmentShader:K.meshnormal_frag},sprite:{uniforms:_f([q.sprite,q.fog]),vertexShader:K.sprite_vert,fragmentShader:K.sprite_frag},background:{uniforms:{uvTransform:{value:new H},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:K.background_vert,fragmentShader:K.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new H}},vertexShader:K.backgroundCube_vert,fragmentShader:K.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:K.cube_vert,fragmentShader:K.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:K.equirect_vert,fragmentShader:K.equirect_frag},distance:{uniforms:_f([q.common,q.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:K.distance_vert,fragmentShader:K.distance_frag},shadow:{uniforms:_f([q.lights,q.fog,{color:{value:new U(0)},opacity:{value:1}}]),vertexShader:K.shadow_vert,fragmentShader:K.shadow_frag}};Ch.physical={uniforms:_f([Ch.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new H},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new H},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new H},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new H},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new H},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new H},sheen:{value:0},sheenColor:{value:new U(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new H},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new H},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new H},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new H},attenuationDistance:{value:0},attenuationColor:{value:new U(0)},specularColor:{value:new U(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new H},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new H},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new H}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag};var wh={r:0,b:0,g:0},Th=new cr,Eh=new H;Eh.set(-1,0,0,0,1,0,0,0,1);function eg(e,t,n,r,i,a){let o=new U(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new Sh(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(wh,yf(e)),n.buffers.color.setClear(wh.r,wh.g,wh.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new G(new tu(1,1,1),new Cf({name:`BackgroundCubeMaterial`,uniforms:gf(Ch.backgroundCube.uniforms),vertexShader:Ch.backgroundCube.vertexShader,fragmentShader:Ch.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Th.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Eh),l.material.toneMapped=yn.getTransfer(i.colorSpace)!==ht,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new G(new df(2,2),new Cf({name:`BackgroundMaterial`,uniforms:gf(Ch.background.uniforms),vertexShader:Ch.background.vertexShader,fragmentShader:Ch.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=yn.getTransfer(i.colorSpace)!==ht,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function tg(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function ng(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function rg(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(R(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function ig(e){let t=this,n=null,r=0,i=!1,a=!1,o=new wo,s=new H,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ag=256,og=3,sg=20,cg=256,lg=16,ug=3,dg=new V,fg=new U,pg=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new mh(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=dg}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(fg));let h=new Cm(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ag,cn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?ag:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=hh(e,!1,!1),n=Math.log2(e)-og;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hh(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=gh(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cg}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=gh(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:lg}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/lg);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-ug)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(cg*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=gh(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${sg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function mg(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new pg(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new pg(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new ph(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function hg(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Ct(`WebGLRenderer: `+e+` extension not supported.`),t}}}function gg(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?to:eo)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function _g(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function vg(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r)}}}}function yg(e,t,n){let r=new WeakMap,i=new rr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new or(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new B(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function bg(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var xg={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Sg(e,t,n,r,i,a){let o=new ar(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new go;u.setAttribute(`position`,new W([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new W([0,2,0,0,2,0],2));let d=new wf({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new G(u,d),p=new vm(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new ar(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new ar(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Tl(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},yn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=xg[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Cg=new nr,wg=new Tl(1,1),Tg=new El(1),Eg=new or,e_=new e,t_=new Cl,n_=[],r_=[],i_=new Float32Array(16),a_=new Float32Array(9),o_=new Float32Array(4);function s_(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=n_[i];if(a===void 0&&(a=new Float32Array(i),n_[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function c_(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function l_(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function u_(e,t){let n=r_[t];n===void 0&&(n=new Int32Array(t),r_[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function d_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function f_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(c_(n,t))return;e.uniform2fv(this.addr,t),l_(n,t)}}function p_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(c_(n,t))return;e.uniform3fv(this.addr,t),l_(n,t)}}function m_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(c_(n,t))return;e.uniform4fv(this.addr,t),l_(n,t)}}function h_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(c_(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),l_(n,t)}else{if(c_(n,r))return;o_.set(r),e.uniformMatrix2fv(this.addr,!1,o_),l_(n,r)}}function g_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(c_(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),l_(n,t)}else{if(c_(n,r))return;a_.set(r),e.uniformMatrix3fv(this.addr,!1,a_),l_(n,r)}}function __(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(c_(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),l_(n,t)}else{if(c_(n,r))return;i_.set(r),e.uniformMatrix4fv(this.addr,!1,i_),l_(n,r)}}function v_(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function y_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(c_(n,t))return;e.uniform2iv(this.addr,t),l_(n,t)}}function b_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(c_(n,t))return;e.uniform3iv(this.addr,t),l_(n,t)}}function x_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(c_(n,t))return;e.uniform4iv(this.addr,t),l_(n,t)}}function S_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function C_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(c_(n,t))return;e.uniform2uiv(this.addr,t),l_(n,t)}}function w_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(c_(n,t))return;e.uniform3uiv(this.addr,t),l_(n,t)}}function T_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(c_(n,t))return;e.uniform4uiv(this.addr,t),l_(n,t)}}function E_(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function e1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?E_(wg):Cg,n.setTexture2D(t||a,i)}function t1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||e_,i)}function n1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?E_(Tg):t_,n.setTextureCube(t||a,i)}function r1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Eg,i)}function i1(e,t){e.uniform1fv(this.addr,t)}function a1(e,t){let n=s_(t,this.size,2);e.uniform2fv(this.addr,n)}function o1(e,t){let n=s_(t,this.size,3);e.uniform3fv(this.addr,n)}function s1(e,t){let n=s_(t,this.size,4);e.uniform4fv(this.addr,n)}function c1(e,t){let n=s_(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function l1(e,t){let n=s_(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function u1(e,t){let n=s_(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function d1(e,t){e.uniform1iv(this.addr,t)}function f1(e,t){e.uniform2iv(this.addr,t)}function p1(e,t){e.uniform3iv(this.addr,t)}function m1(e,t){e.uniform4iv(this.addr,t)}function h1(e,t){e.uniform1uiv(this.addr,t)}function g1(e,t){e.uniform2uiv(this.addr,t)}function _1(e,t){e.uniform3uiv(this.addr,t)}function v1(e,t){e.uniform4uiv(this.addr,t)}function y1(e,t,n){let r=this.cache,i=t.length,a=u_(n,i),o;c_(r,a)||(e.uniform1iv(this.addr,a),l_(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?E_(wg):Cg;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function b1(e,t,n){let r=this.cache,i=t.length,a=u_(n,i);c_(r,a)||(e.uniform1iv(this.addr,a),l_(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||e_,a[e])}function x1(e,t,n){let r=this.cache,i=t.length,a=u_(n,i),o;c_(r,a)||(e.uniform1iv(this.addr,a),l_(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?E_(Tg):t_;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function S1(e,t,n){let r=this.cache,i=t.length,a=u_(n,i);c_(r,a)||(e.uniform1iv(this.addr,a),l_(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Eg,a[e])}var C1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return d_;case 35664:return f_;case 35665:return p_;case 35666:return m_;case 35674:return h_;case 35675:return g_;case 35676:return __;case 5124:case 35670:return v_;case 35667:case 35671:return y_;case 35668:case 35672:return b_;case 35669:case 35673:return x_;case 5125:return S_;case 36294:return C_;case 36295:return w_;case 36296:return T_;case 35678:case 36198:case 36298:case 36306:case 35682:return e1;case 35679:case 36299:case 36307:return t1;case 35680:case 36300:case 36308:case 36293:return n1;case 36289:case 36303:case 36311:case 36292:return r1}}(t.type)}},w1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return i1;case 35664:return a1;case 35665:return o1;case 35666:return s1;case 35674:return c1;case 35675:return l1;case 35676:return u1;case 5124:case 35670:return d1;case 35667:case 35671:return f1;case 35668:case 35672:return p1;case 35669:case 35673:return m1;case 5125:return h1;case 36294:return g1;case 36295:return _1;case 36296:return v1;case 35678:case 36198:case 36298:case 36306:case 35682:return y1;case 35679:case 36299:case 36307:return b1;case 35680:case 36300:case 36308:case 36293:return x1;case 36289:case 36303:case 36311:case 36292:return S1}}(t.type)}},T1=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},E1=/(\w+)(\])?(\[|\.)?/g;function e0(e,t){e.seq.push(t),e.map[t.id]=t}function t0(e,t,n){let r=e.name,i=r.length;for(E1.lastIndex=0;;){let a=E1.exec(r),o=E1.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){e0(n,l===void 0?new C1(s,e,t):new w1(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new T1(s),e0(n,e)),n=e}}}var n0=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);t0(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function r0(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var i0=37297,a0=0,o0=new H;function s0(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var c0={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},l0=new V;function u0(e){return e!==``}function d0(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function f0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var p0=/^[ \t]*#include +<([\w\d./]+)>/gm;function m0(e){return e.replace(p0,h0)}function h0(e,t){let n=K[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return m0(n)}var g0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _0(e){return e.replace(g0,v0)}function v0(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function y0(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var b0={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},x0={302:`ENVMAP_MODE_REFRACTION`},S0={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function C0(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return b0[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:x0[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:S0[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(u0).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(u0).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(u0).join(`
`)).length>0&&(g+=`
`)):(h=[y0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(u0).join(`
`),g=[y0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:K.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=c0[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,K.colorspace_pars_fragment,function(e,t){let n=function(e){yn._getMatrix(o0,yn.workingColorSpace,e);let t=`mat3( ${o0.elements.map(e=>e.toFixed(4))} )`;switch(yn.getTransfer(e)){case L:return[t,`LinearTransferOETF`];case ht:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(yn.getLuminanceCoefficients(l0),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${l0.x.toFixed(4)}, ${l0.y.toFixed(4)}, ${l0.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(u0).join(`
`)),o=m0(o),o=d0(o,n),o=f0(o,n),s=m0(s),s=d0(s,n),s=f0(s,n),o=_0(o),s=_0(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=r0(i,i.VERTEX_SHADER,v),x=r0(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=s0(i,b,`vertex`),n=s0(i,x,`fragment`);z(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new n0(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,i0)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=a0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var w0=0,T0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new E0(e),t.set(e,n)),n}},E0=class{constructor(e){this.id=w0++,this.code=e,this.usedTimes=0}};function ev(e,t,n,r,i,a){let o=new yr,s=new T0,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,ee,O,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=Ch[S];D=e.vertexShader,ee=e.fragmentShader}else{D=i.vertexShader,ee=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,N=!!i.map,ne=!!i.matcap,re=!!x,P=re&&x.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=fe&&!!i.anisotropyMap,xe=pe&&!!i.clearcoatMap,Se=pe&&!!i.clearcoatNormalMap,Ce=pe&&!!i.clearcoatRoughnessMap,we=me&&!!i.diffuseRoughnessMap,Te=_e&&!!i.iridescenceMap,Ee=_e&&!!i.iridescenceThicknessMap,et=ve&&!!i.sheenColorMap,tt=ve&&!!i.sheenRoughnessMap,nt=!!i.specularMap,rt=!!i.specularColorMap,it=!!i.specularIntensityMap,at=ye&&!!i.transmissionMap,ot=ye&&!!i.thicknessMap,st=!!i.gradientMap,ct=!!i.alphaMap,lt=i.alphaTest>0,F=!!i.alphaHash,ut=!!i.extensions,dt=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(dt=e.toneMapping);let ft=P?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,I={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:ee,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:yn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:N,matcap:ne,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:P,envMapMaxLod:P?ft.length-1:null,envMapSize:P?ft[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:be,clearcoat:pe,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:we,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:ve,sheenColorMap:et,sheenRoughnessMap:tt,specularMap:nt,specularColorMap:rt,specularIntensityMap:it,transmission:ye,transmissionMap:at,thicknessMap:ot,gradientMap:st,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ct,alphaTest:lt,alphaHash:F,combine:i.combine,mapUv:N&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:et&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:tt&&p(i.sheenRoughnessMap.channel),specularMapUv:nt&&p(i.specularMap.channel),specularColorMapUv:rt&&p(i.specularColorMap.channel),specularIntensityMapUv:it&&p(i.specularIntensityMap.channel),transmissionMapUv:at&&p(i.transmissionMap.channel),thicknessMapUv:ot&&p(i.thicknessMap.channel),alphaMapUv:ct&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(se||fe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(N||ct),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:dt,decodeVideoTexture:N&&i.map.isVideoTexture===!0&&yn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&yn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ut&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ut&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return I.vertexUv1s=c.has(1),I.vertexUv2s=c.has(2),I.vertexUv3s=c.has(3),c.clear(),I},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=Ch[t];n=bf.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new C0(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function tv(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function nv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function rv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function iv(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||nv),r.length>1&&r.sort(t||rv),i.length>1&&i.sort(t||rv)}}}function av(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new iv,e.set(t,[i])):n>=r.length?(i=new iv,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function ov(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new V,color:new U};break;case`SpotLight`:n={position:new V,direction:new V,color:new U,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new U,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new U,groundColor:new U};break;case`RectAreaLight`:n={color:new U,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}var sv=0;function cv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function lv(e){let t=new ov,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new V,a=new cr,o=new cr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(cv);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=sv++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function uv(e){let t=new lv(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function dv(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new uv(e),t.set(n,[a])):r>=i.length?(a=new uv(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var fv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,mv=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],hv=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],gv=new cr,_v=new V,vv=new V;function yv(e,t,n){let r=new pl,a=new B,o=new B,c=new rr,l=new ep,u=new tp,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new Cf({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:fv,fragmentShader:pv}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new go;y.setAttribute(`position`,new Ea(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new G(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){R(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new ar(a.x,a.y,{format:k,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new Tl(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new ph(a.x),p.map.depthTexture=new El(a.x,h)):(p.map=new ar(a.x,a.y),p.map.depthTexture=new Tl(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),_v.setFromMatrixPosition(d.matrixWorld),e.position.copy(_v),vv.copy(e.position),vv.add(mv[t]),e.up.copy(hv[t]),e.lookAt(vv),e.updateMatrixWorld(),n.makeTranslation(-_v.x,-_v.y,-_v.z),gv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(gv,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new ar(a.x,a.y,{format:k,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function bv(e,t){let n=new function(){let t=!1,n=new rr,r=null,i=new rr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?oe(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=wt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?oe(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new U(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,O=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,A=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),k=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(te)[1]),k=A>=1);let j=null,M={},N=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new rr().fromArray(N),P=new rr().fromArray(ne);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),oe(e.DEPTH_TEST),r.setFunc(3),de(!1),fe(1),oe(e.CULL_FACE),ue(0);function oe(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function se(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ce={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ce[103]=e.MIN,ce[104]=e.MAX;let le={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(se(e.BLEND),p=!1);else if(p===!1&&(oe(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ce[n],ce[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(le[r],le[i],le[o],le[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function de(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function fe(t){t===0?se(e.CULL_FACE):(oe(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function pe(t,n,i){t?(oe(e.POLYGON_OFFSET_FILL),(D!==n||ee!==i)&&(D=n,ee=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):se(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:oe,disable:se,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ue,setMaterial:function(t,a){t.side===2?se(e.CULL_FACE):oe(e.CULL_FACE);let o=t.side===1;a&&(o=!o),de(o),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),pe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:de,setCullFace:fe,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:pe,setScissorTest:function(t){t?oe(e.SCISSOR_TEST):se(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+O-1),j!==t&&(e.activeTexture(t),j=t)},bindTexture:function(t,n,r){r===void 0&&(r=j===null?e.TEXTURE0+O-1:j);let i=M[r];i===void 0&&(i={type:void 0,texture:void 0},M[r]=i),(i.type!==t||i.texture!==n)&&(j!==r&&(e.activeTexture(r),j=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=M[j];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){P.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),P.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},j=null,M={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new U(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,re.set(0,0,e.canvas.width,e.canvas.height),P.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function xv(e,t,n,r,u,d,f){let p=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,m=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),h=new B,g=new WeakMap,_=new Set,v,y=new WeakMap,b=new Set,x=new FinalizationRegistry(e=>b.delete(e)),S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):yt(`canvas`)}function w(e,t,n){let r=1,i=Se(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);v===void 0&&(v=C(n,a));let o=t?C(n,a):v;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function E(t){e.generateMipmap(t)}function ee(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?L:yn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,b.add(t),x.register(e,t,t)}function j(e){let t=r.get(e).__ref;t!==void 0&&(b.delete(t),x.unregister(t))}function M(e){ne(e.target)}function N(e){re(e.target)}function ne(e){e.removeEventListener(`dispose`,M),j(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=y.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&P(e),Object.keys(i).length===0&&y.delete(n)}r.remove(e)}(e),e.isVideoTexture&&g.delete(e),e.isHTMLTexture&&_.delete(e)}function re(t){t.removeEventListener(`dispose`,N),j(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ne(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),f.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function P(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=y.get(i);delete a[n.__cacheKey],f.memory.textures--}let ie=0;function ae(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=f.render.frame;g.get(e)!==t&&(g.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{pe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function oe(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=de(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=yn.getPrimaries(yn.workingColorSpace),r=i.colorSpace===``?null:yn.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=w(i.image[e],!0,u.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=xe(i,m[e]);let h=m[0],g=d.convert(i.format,i.colorSpace),_=d.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=A(i,h),C;if(ue(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=k(i.format===D,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let a=C[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(C=i.mipmaps,y&&b){C.length>0&&S++;let t=Se(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}T(i)&&i.mipmapsAutoUpdate===!0&&E(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let se={[bs]:e.REPEAT,[uu]:e.CLAMP_TO_EDGE,[du]:e.MIRRORED_REPEAT},ce={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},le={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ue(n,o){let s=o.magFilter,c=o.minFilter;if(o.type===1015&&o.format!==1026&&o.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((s!==1003||c!==1003&&c!==1004)&&Ct(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),s=i,c=c!==1003&&c!==1006&&o.mipmaps.length>0?a:i),e.texParameteri(n,e.TEXTURE_WRAP_S,se[o.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,se[o.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,se[o.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ce[s]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ce[c]),o.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,le[o.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(o.magFilter===1003||o.minFilter!==1005&&o.minFilter!==1008||o.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(o.anisotropy>1||r.get(o).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(o.anisotropy,u.getMaxAnisotropy())),r.get(o).__currentAnisotropy=o.anisotropy}}}function de(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,M),te(n));let i=n.source,a=y.get(i);a===void 0&&(a={},y.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},f.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&P(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function fe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function pe(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=de(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=yn.getPrimaries(yn.workingColorSpace),r=i.colorSpace===``?null:yn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=w(i.image,!1,u.maxTextureSize);r=xe(i,r);let f=d.convert(i.format,i.colorSpace),p=d.convert(i.type),m=O(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);ue(o,i);let h,g=i.mipmaps,v=i.isVideoTexture!==!0,y=l.__version===void 0||s===!0,b=c.dataReady,x=A(i,r);if(i.isDepthTexture)m=k(i.format===D,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(g.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=fe(n.start,r.width,4),c=fe(t.start,r.width,4);n.start<=i+1&&a===c&&fe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,a=g.length;t<a;t++)if(h=g[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=uh(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=uh(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),_.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of _)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(v&&y){let t=Se(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=Se(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);T(i)&&i.mipmapsAutoUpdate===!0&&E(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function me(t,i,a,o,s,c){let l=d.convert(a.format,a.colorSpace),u=d.convert(a.type),f=O(a.internalFormat,l,u,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,f,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,f,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),be(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,ye(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function he(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;be(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=d.convert(a.format,a.colorSpace),s=d.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);be(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ge(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?oe(i.depthTexture,0):ae(i.depthTexture,0);let l=s.__webglTexture,u=ye(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)be(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)be(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function _e(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ge(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ge(i.__webglFramebuffer[0],t,0):ge(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),he(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),he(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ve=[];function ye(e){return Math.min(u.maxSamples,e.samples)}function be(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function xe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(yn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function Se(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(h.width=e.naturalWidth||e.width,h.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(h.width=e.displayWidth,h.height=e.displayHeight):(h.width=e.width,h.height=e.height),h}this.allocateTextureUnit=function(){let e=ie;return e>=u.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+u.maxTextures),ie+=1,e},this.resetTextureUnits=function(){ie=0},this.getTextureUnits=function(){return ie},this.setTextureUnits=function(e){ie=e},this.setTexture2D=ae,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=oe,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&me(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&_e(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,N),te(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,f.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),f.memory.textures++)}if(t.samples>0&&be(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=d.convert(r.format,r.colorSpace),o=d.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=ye(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),he(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),ue(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)me(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else me(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);T(i)?E(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),ue(l,o),me(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),T(o)&&E(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),ue(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)me(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else me(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);T(i)?E(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&_e(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(T(a)&&a.mipmapsAutoUpdate===!0){let t=ee(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),E(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(be(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),m===!0&&(ve.length=0,ve.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ve.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ve))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&m){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=me,this.useMultisampledRTT=be,this.dispose=function(){for(let e of b){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?re(t):ne(t))}b.clear(),_.clear()}}function Sv(e,t){return{convert:function(n,r=``){let i,a=yn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var Cv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wv=`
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

}`,Tv=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new eu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Cf({vertexShader:Cv,fragmentShader:wv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new G(new df(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ev=class extends Tt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new Tv,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],ee=new B,O=null,k=null,A=new hm;A.viewport=new rr;let te=new hm;te.viewport=new rr;let j=[A,te],M=new wm,N=null,ne=null;function re(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function P(){r.removeEventListener(`select`,re),r.removeEventListener(`selectstart`,re),r.removeEventListener(`selectend`,re),r.removeEventListener(`squeeze`,re),r.removeEventListener(`squeezestart`,re),r.removeEventListener(`squeezeend`,re),r.removeEventListener(`end`,P),r.removeEventListener(`inputsourceschange`,ie);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}N=null,ne=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(ee.width,ee.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}function ie(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ae(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new pi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new pi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new pi,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,re),r.addEventListener(`selectstart`,re),r.addEventListener(`selectend`,re),r.addEventListener(`squeeze`,re),r.addEventListener(`squeezestart`,re),r.addEventListener(`squeezeend`,re),r.addEventListener(`end`,P),r.addEventListener(`inputsourceschange`,ie),y.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(ee),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new ar(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new Tl(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new ar(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),se.setContext(r),se.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=te.near=A.near=t,M.far=te.far=A.far=n,(N!==M.near||ne!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),N=M.near,ne=M.far),M.layers.mask=e.layers.mask|6,A.layers.mask=M.layers.mask&-5,te.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;ae(M,i);for(let e=0;e<a.length;e++)ae(a[e],i);M.projectionMatrix.copy(A.projectionMatrix),M.projectionMatrixInverse.copy(A.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=nn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,M,i)},this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let oe=null,se=new dh;se.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=j[n];o===void 0&&(o=new hm,o.layers.enable(n),o.viewport=new rr,j[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new eu,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}oe&&oe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){oe=e},this.dispose=function(){}}},ey=new cr,ty=new H;ty.set(-1,0,0,0,1,0,0,0,1);function ny(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(ey.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(ty),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,yf(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function ry(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var iy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ay=null,oy=class{constructor(e={}){let{canvas:t=function(){let e=yt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:g=!1,outputBufferType:x=u}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([te,A,O]),T=new Set([u,h,p,b,v,y]),E=new Uint32Array(4),D=new Int32Array(4),ee={textures:[],min:[],max:[],resolution:[],intensity:[]},j=null,M=null,N=[],ne=[],re=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,ie=!1,ae=null,oe=null,se=null,ce=null;this._outputColorSpace=pt;let le=0,ue=0,de=null,fe=-1,pe=null,me=new rr,he=new rr,ge=null,_e=new U(0),ve=0,ye=t.width,be=t.height,xe=1,Se=null,Ce=null,we=new rr(0,0,ye,be),Te=new rr(0,0,ye,be),Ee=!1,et=new pl,tt=new hl,nt=!1,rt=!1,it=new cr,at=new V,ot=new rr,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function lt(){return de===null?xe:1}let F=n;function ut(e,n){return t.getContext(e,n)}let dt,ft,I,mt,L,ht,gt,_t,bt,St,Ct,wt,Tt,Et,en,tn,nn,rn,an,on,sn,cn,ln;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:m};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,fn,!1),t.addEventListener(`webglcontextrestored`,B,!1),t.addEventListener(`webglcontextcreationerror`,pn,!1),F===null){let t=`webgl2`;if((F=ut(t,e))===null)throw ut(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}un()}catch(e){throw t.removeEventListener(`webglcontextlost`,fn,!1),t.removeEventListener(`webglcontextrestored`,B,!1),t.removeEventListener(`webglcontextcreationerror`,pn,!1),z(`WebGLRenderer: `+e.message),e}function un(){dt=new hg(F),dt.init(),sn=new Sv(F,dt),ft=new rg(F,dt,e,sn),I=new bv(F,dt),ft.reversedDepthBuffer&&g&&I.buffers.depth.setReversed(!0),oe=F.createFramebuffer(),se=F.createFramebuffer(),ce=F.createFramebuffer(),mt=new vg(F),L=new tv,ht=new xv(F,dt,I,L,ft,sn,mt),gt=new mg(P),_t=new fh(F),cn=new tg(F,_t),bt=new gg(F,_t,mt,cn),St=new bg(F,bt,_t,cn,mt),rn=new yg(F,ft,ht),en=new ig(L),Ct=new ev(P,gt,dt,ft,cn,en),wt=new ny(P,L),Tt=new av,Et=new dv(dt),nn=new eg(P,gt,I,St,S,c),tn=new yv(P,St,ft),ln=new ry(F,mt,ft,I),an=new ng(F,dt,mt),on=new _g(F,dt,mt),mt.programs=Ct.programs,P.capabilities=ft,P.extensions=dt,P.properties=L,P.renderLists=Tt,P.shadowMap=tn,P.state=I,P.info=mt}C!==1009&&(re=new Sg(C,t.width,t.height,o,r,i));let dn=new Ev(P,F);function fn(e){e.preventDefault(),xt(`WebGLRenderer: Context Lost.`),ie=!0}function B(){xt(`WebGLRenderer: Context Restored.`),ie=!1;let e=mt.autoReset,t=tn.enabled,n=tn.autoUpdate,r=tn.needsUpdate,i=tn.type;un(),mt.autoReset=e,tn.enabled=t,tn.autoUpdate=n,tn.needsUpdate=r,tn.type=i}function pn(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function mn(e){let t=e.target;t.removeEventListener(`dispose`,mn),function(e){(function(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){Ct.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&Ct.releaseShaderCache(e)})(e),L.remove(e)}(t)}function hn(e,t,n,r){ae!==null&&e.isNodeMaterial&&ae.setObject(r,e),nt===!0&&en.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,En(e,t,r),e.side=0,e.needsUpdate=!0,En(e,t,r),e.side=2):En(e,t,r)}this.xr=dn,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=dt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=dt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(e){e!==void 0&&e!==xe&&(xe=e,this.setSize(ye,be,!1))},this.getSize=function(e){return e.set(ye,be)},this.setSize=function(e,n,r=!0){dn.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(ye=e,be=n,t.width=Math.floor(e*xe),t.height=Math.floor(n*xe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),re!==null&&re.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ye*xe,be*xe).floor()},this.setDrawingBufferSize=function(e,n,r){ye=e,be=n,xe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),re!==null&&re.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}re.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(me)},this.getViewport=function(e){return e.copy(we)},this.setViewport=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),I.viewport(me.copy(we).multiplyScalar(lt()).round())},this.getScissor=function(e){return e.copy(Te)},this.setScissor=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),I.scissor(he.copy(Te).multiplyScalar(lt()).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(e){I.setScissorTest(Ee=e)},this.setOpaqueSort=function(e){Se=e},this.setTransparentSort=function(e){Ce=e},this.getClearColor=function(e){return e.copy(nn.getClearColor())},this.setClearColor=function(){nn.setClearColor(...arguments)},this.getClearAlpha=function(){return nn.getClearAlpha()},this.setClearAlpha=function(){nn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(de!==null){let t=de.texture.format;e=w.has(t)}if(e){let e=de.texture.type,t=T.has(e),n=nn.getClearColor(),r=nn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,F.clearBufferuiv(F.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,F.clearBufferiv(F.COLOR,0,D))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ae=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,fn,!1),t.removeEventListener(`webglcontextrestored`,B,!1),t.removeEventListener(`webglcontextcreationerror`,pn,!1),re!==null&&re.dispose(),nn.dispose(),Tt.dispose(),Et.dispose(),ht.dispose(),L.dispose(),gt.dispose(),St.dispose(),bt.dispose(),cn.dispose(),ln.dispose(),Ct.dispose(),dn.dispose(),dn.removeEventListener(`sessionstart`,gn),dn.removeEventListener(`sessionend`,_n),vn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=st);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=st),ht.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=de===null?P.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:yn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=gt.get(r.envMap||o,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,g=0;r.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(g=P.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=L.get(r),x=M.state.lights;if(nt===!0&&(rt===!0||e!==pe)){let t=e===pe&&r.id===fe;en.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==en.numPlanes||b.numIntersection!==en.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===Tn(M.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==g)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=En(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,g):En(r,t,i),ae&&r.isNodeMaterial&&ae.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),A=b.uniforms;if(I.useProgram(w.program)&&(D=E=T=!0),r.id!==fe&&(fe=r.id,E=!0),T||pe!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(F,`projectionMatrix`,e.projectionMatrix),O.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(F,at.setFromMatrixPosition(e.matrixWorld)),ft.logarithmicDepthBuffer&&O.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),pe!==e&&(pe=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(F,`sunShadowMap`,x.state.sunShadowMap,ht),x.state.directionalShadowMap.length>0&&O.setValue(F,`directionalShadowMap`,x.state.directionalShadowMap,ht),x.state.spotShadowMap.length>0&&O.setValue(F,`spotShadowMap`,x.state.spotShadowMap,ht),x.state.pointShadowMap.length>0&&O.setValue(F,`pointShadowMap`,x.state.pointShadowMap,ht)),i.isSkinnedMesh){O.setOptional(F,i,`bindMatrix`),O.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(F,`boneTexture`,e.boneTexture,ht))}i.isBatchedMesh&&(O.setOptional(F,i,`batchingTexture`),O.setValue(F,`batchingTexture`,i._matricesTexture,ht),O.setOptional(F,i,`batchingIdTexture`),O.setValue(F,`batchingIdTexture`,i._indirectTexture,ht),O.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(F,`batchingColorTexture`,i._colorsTexture,ht));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&rn.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=(ay===null&&(ay=new wc(iy,16,16,k,_),ay.name=`DFG_LUT`,ay.minFilter=s,ay.magFilter=s,ay.wrapS=uu,ay.wrapT=uu,ay.generateMipmaps=!1,ay.needsUpdate=!0),ay)),E){if(O.setValue(F,`toneMappingExposure`,P.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,D),a&&r.fog===!0&&wt.refreshFogUniforms(A,a),wt.refreshMaterialUniforms(A,r,xe,be,M.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=ee,t=0;for(let n of M.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution,A.probesIntensity.value=e.intensity}n0.upload(F,er(b),A,ht)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(n0.upload(F,er(b),A,ht),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(F,`center`,i.center),O.setValue(F,`modelViewMatrix`,i.modelViewMatrix),O.setValue(F,`normalMatrix`,i.normalMatrix),O.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ln.update(n,w),ln.bind(n,w)}}return w}(e,t,n,r,i);I.setMaterial(r,o);let l=n.index,u=1;if(r.wireframe===!0){if((l=bt.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;cn.setup(i,r,c,n,l);let g,v=an;if(l!==null&&(g=_t.get(l),(v=on).setIndex(g)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*lt()),v.setMode(F.LINES)):v.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*lt()),i.isLineSegments?v.setMode(F.LINES):i.isLineLoop?v.setMode(F.LINE_LOOP):v.setMode(F.LINE_STRIP)}else i.isPoints?v.setMode(F.POINTS):i.isSprite&&v.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(dt.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?_t.get(l).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),ae!==null&&ae.renderStart(e,t,n),M=Et.get(n),M.init(t),ne.push(M),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),M.setupLights(),ae!==null&&ae.updateLights(M.state.lightsArray),rt=this.localClippingEnabled,(nt=en.init(this.clippingPlanes,rt))===!0&&en.setGlobalState(this.clippingPlanes,t),ae!==null&&tn.render(M.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];hn(o,n,t,e),r.add(o)}else hn(i,n,t,e),r.add(i)}}),M=ne.pop(),ae!==null&&ae.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}dt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let H=null;function gn(){vn.stop()}function _n(){vn.start()}let vn=new dh;function bn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)M.pushLight(e),e.castShadow&&M.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?tt:et;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ot.setFromMatrixPosition(e.matrixWorld).applyMatrix4(it);let i=St.update(e),a=e.material;a.visible&&j.push(e,i,a,n,ot.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?tt:et;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=St.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ot.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ot.copy(e.boundingSphere.center)),ot.applyMatrix4(e.matrixWorld).applyMatrix4(it)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&j.push(e,i,c,n,ot.z,s,t)}}else a.visible&&j.push(e,i,a,n,ot.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)bn(i[e],t,n,r)}function xn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;M.setupLightsView(n),nt===!0&&en.setGlobalState(P.clippingPlanes,n),r&&I.viewport(me.copy(r)),i.length>0&&Cn(i,t,n),a.length>0&&Cn(a,t,n),o.length>0&&Cn(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function Sn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[r.id]===void 0){let e=dt.has(`EXT_color_buffer_half_float`)||dt.has(`EXT_color_buffer_float`);M.state.transmissionRenderTarget[r.id]=new ar(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,ft.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:yn.workingColorSpace})}let a=M.state.transmissionRenderTarget[r.id],o=r.viewport||me;a.setSize(o.z*P.transmissionResolutionScale,o.w*P.transmissionResolutionScale);let s=P.getRenderTarget(),c=P.getActiveCubeFace(),d=P.getActiveMipmapLevel();P.setRenderTarget(a),P.getClearColor(_e),(ve=P.getClearAlpha())<1&&P.setClearColor(0xffffff,.5),P.clear(),ct&&nn.render(n);let f=P.toneMapping;P.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),M.setupLightsView(r),nt===!0&&en.setGlobalState(P.clippingPlanes,r),Cn(e,n,r),ht.updateMultisampleRenderTarget(a),ht.updateRenderTargetMipmap(a),dt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,wn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ht.updateMultisampleRenderTarget(a),ht.updateRenderTargetMipmap(a))}P.setRenderTarget(s,c,d),P.setClearColor(_e,ve),p!==void 0&&(r.viewport=p),P.toneMapping=f}function Cn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&wn(o,t,n,s,l,c)}}function wn(e,t,n,r,i,a){ae!==null&&i.isNodeMaterial&&ae.setObject(e,i),e.onBeforeRender(P,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(P,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=2):P.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(P,t,n,r,i,a)}function Tn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function En(e,t,n){t.isScene!==!0&&(t=st);let r=L.get(e),i=M.state.lights,a=M.state.shadowsArray,o=i.state.version,s=Ct.getParameters(e,i.state,a,t,n,M.state.lightProbeGridArray),c=Ct.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=gt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,mn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return tr(e,s),d}else s.uniforms=Ct.getUniforms(e),ae!==null&&e.isNodeMaterial&&ae.build(e,n,s),e.onBeforeCompile(s,P),d=Ct.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=en.uniform),tr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Tn(M.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function er(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=n0.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function tr(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function nr(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ft.textureFormatReadable(e.format),t.__typeReadable=ft.textureTypeReadable(e.type)),t}vn.setAnimationLoop(function(e){H&&H(e)}),typeof self<`u`&&vn.setContext(self),this.setAnimationLoop=function(e){H=e,dn.setAnimationLoop(e),e===null?vn.stop():vn.start()},dn.addEventListener(`sessionstart`,gn),dn.addEventListener(`sessionend`,_n),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ie===!0)return;ae!==null&&ae.renderStart(e,t);let n=dn.enabled===!0&&dn.isPresenting===!0,r=re!==null&&(de===null||n)&&re.begin(P,de);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),dn.enabled===!0&&dn.isPresenting===!0&&(re===null||re.isCompositing()===!1)&&(dn.cameraAutoUpdate===!0&&dn.updateCamera(t),t=dn.getCamera()),e.isScene===!0&&e.onBeforeRender(P,e,t,de),M=Et.get(e,ne.length),M.init(t),M.state.textureUnits=ht.getTextureUnits(),ne.push(M),it.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?tt.setFromArrayCamera(t):et.setFromProjectionMatrix(it,vt,t.reversedDepth),rt=this.localClippingEnabled,nt=en.init(this.clippingPlanes,rt),j=Tt.get(e,N.length),j.init(),N.push(j),this.info.render.frame++,dn.enabled===!0&&dn.isPresenting===!0){let e=P.xr.getDepthSensingMesh();e!==null&&bn(e,t,-1/0,P.sortObjects)}bn(e,t,0,P.sortObjects),j.finish(),ae!==null&&ae.updateLights(M.state.lightsArray),P.sortObjects===!0&&j.sort(Se,Ce),(ct=dn.enabled===!1||dn.isPresenting===!1||dn.hasDepthSensing()===!1)&&nn.addToRenderList(j,e),this.info.autoReset===!0&&this.info.reset(),nt===!0&&en.beginShadows();let i=M.state.shadowsArray;if(tn.render(i,e,t),nt===!0&&en.endShadows(),(r&&re.hasRenderPass())===!1){let n=j.opaque,r=j.transmissive;if(M.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Sn(n,r,e,i[t]);ct&&nn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];xn(j,e,n,n.viewport)}}else r.length>0&&Sn(n,r,e,t),ct&&nn.render(e),xn(j,e,t)}de!==null&&ue===0&&(ht.updateMultisampleRenderTarget(de),ht.updateRenderTargetMipmap(de)),r&&re.end(P),e.isScene===!0&&e.onAfterRender(P,e,t),cn.resetDefaultState(),fe=-1,pe=null,ne.pop(),ne.length>0?(M=ne[ne.length-1],ht.setTextureUnits(M.state.textureUnits),nt===!0&&en.setGlobalState(P.clippingPlanes,M.state.camera)):M=null,N.pop(),j=N.length>0?N[N.length-1]:null,ae!==null&&ae.renderEnd()},this.getActiveCubeFace=function(){return le},this.getActiveMipmapLevel=function(){return ue},this.getRenderTarget=function(){return de},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){de=e,le=t,ue=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),me.copy(e.viewport),he.copy(e.scissor),ge=e.scissorTest,I.viewport(me),I.scissor(he),I.setScissorTest(ge),fe=-1;return}if(o.__webglFramebuffer===void 0)ht.setupRenderTarget(e);else if(o.__hasExternalTextures)ht.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ht.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ht.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,me.copy(e.viewport),he.copy(e.scissor),ge=e.scissorTest}else me.copy(we).multiplyScalar(xe).round(),he.copy(Te).multiplyScalar(xe).round(),ge=Ee;if(n!==0&&(r=oe),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(me),I.scissor(he),I.setScissorTest(ge),i){let r=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=L.get(e.textures[r]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}fe=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=nr(o);if(u.__formatReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,sn.convert(c),sn.convert(l),a)}finally{I.bindFramebuffer(F.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let f=nr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,sn.convert(u),sn.convert(d),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),I.bindFramebuffer(F.READ_FRAMEBUFFER,o);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(p),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ht.setTexture2D(e,0),I.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=sn.convert(t.format),_=sn.convert(t.type),v;t.isData3DTexture?(ht.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ht.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(ht.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,se),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,ce);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&ht.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ht.setTextureCube(e,0):e.isData3DTexture?ht.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ht.setTexture2DArray(e,0):ht.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){le=0,ue=0,de=null,I.reset(),cn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return vt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yn._getDrawingBufferColorSpace(e),t.unpackColorSpace=yn._getUnpackColorSpace()}},sy=class extends yi{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new tu;e.deleteAttribute(`uv`);let t=new Tf({side:1}),n=new Tf,r=new _m(0xffffff,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new G(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new ll(e,n,6),o=new ui;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new G(e,cy(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new G(e,cy(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new G(e,cy(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new G(e,cy(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new G(e,cy(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new G(e,cy(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function cy(e){return new Ef({color:0,emissive:0xffffff,emissiveIntensity:e})}var ly={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},uy=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},dy=new vm(-1,1,1,-1,0,1),fy=new class extends go{constructor(){super(),this.setAttribute(`position`,new W([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new W([0,2,0,0,2,0],2))}},py=class{constructor(e){this._mesh=new G(fy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,dy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},my=class extends uy{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Cf?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=bf.clone(e.uniforms),this.material=new Cf({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new py(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},hy=class extends uy{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},gy=class extends uy{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},_y=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new B);this._width=n.width,this._height=n.height,t=new ar(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:_}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new my(ly),this.copyPass.material.blending=0,this.timer=new Tm}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}hy!==void 0&&(r instanceof hy?n=!0:r instanceof gy&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new B);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},vy=class extends uy{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new U}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},yy={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new U(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},by=class e extends uy{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new B(256,256):new B(e.x,e.y),this.clearColor=new U(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new ar(i,a,{type:_,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new ar(i,a,{type:_,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new ar(i,a,{type:_,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=yy;this.highPassUniforms=bf.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Cf({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new B(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=bf.clone(ly.uniforms),this.blendMaterial=new Cf({uniforms:this.copyUniforms,vertexShader:ly.vertexShader,fragmentShader:ly.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new U,this._oldClearAlpha=1,this._basic=new xs,this._fsQuad=new py(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new B(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?t.setRenderTarget(null):t.setRenderTarget(r),this._fsQuad.render(t),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new Cf({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new B(.5,.5)},direction:{value:new B(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Cf({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};by.BlurDirectionX=new B(1,0),by.BlurDirectionY=new B(0,1);var xy={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},Sy=class extends uy{constructor(){super(),this.isOutputPass=!0,this.uniforms=bf.clone(xy.uniforms),this.material=new wf({name:xy.name,uniforms:this.uniforms,vertexShader:xy.vertexShader,fragmentShader:xy.fragmentShader}),this._fsQuad=new py(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},yn.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Cy={studioName:`Cosmik Studio`,projects:[{id:`capesearch`,name:`CapeSearch`,slot:1,url:`https://capesearch.net/`,style:`voxel`,logo:`/studio/capesearch.png`,accent:`#4ade80`,accent2:`#60a5fa`,wall:`#1b2745`,capes:[{name:`MineCon 2011`,image:`/studio/capes/minecon-2011.png`},{name:`Migrator`,image:`/studio/capes/migrator.png`},{name:`Cherry Blossom`,image:`/studio/capes/cherry-blossom.png`},{name:`15th Anniversary`,image:`/studio/capes/15th-anniversary.png`},{name:`MineCon 2016`,image:`/studio/capes/minecon-2016.png`}],workers:[{name:`Pixel`,role:`Pages and design`},{name:`Stitch`,role:`Capes and data`},{name:`Redstone`,role:`API and database`},{name:`Scout`,role:`Bugs and testing`}]},{id:`cosmikdev`,name:`Cosmik.dev`,slot:7,url:`https://cosmik.dev/`,style:`space`,logo:`/studio/cosmik.png`,accent:`#c04bff`,accent2:`#3fe066`,wall:`#1a1433`,workers:[{name:`Nova`,role:`Pages and design`},{name:`Orbit`,role:`Worker and storage`},{name:`Comet`,role:`Chat and streaming`},{name:`Luna`,role:`Bugs and testing`}]},{id:`graphics`,name:`Graphic Studio`,slot:2,engine:`chatgpt`,style:`art`,accent:`#ff4f8b`,accent2:`#ffd23f`,wall:`#f4f1ec`,workers:[{name:`Sketch`,role:`Logos and icons`},{name:`Hue`,role:`Banners and posters`},{name:`Render`,role:`Game and 3D art`},{name:`Texture`,role:`Textures and patterns`}]}]};function wy(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new go;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Ty(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Ty(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function Ty(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?g:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new Ea(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var Ey=new V;function e2(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;Ey.copy(t),Ey[r]=0,Ey.normalize();let l=.5*o/(o+s),u=1-Ey.angleTo(e)/c;return Math.sign(Ey[n])===1?u*l:s/(o+s)+l+l*(1-u)}var t2=class e extends tu{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new V,c=new V,l=new V(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new V,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=e2(m,c,`z`,`y`,i,n),f[a+1]=1-e2(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-e2(m,c,`z`,`y`,i,n),f[a+1]=1-e2(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-e2(m,c,`x`,`z`,i,e),f[a+1]=e2(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-e2(m,c,`x`,`z`,i,e),f[a+1]=1-e2(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-e2(m,c,`x`,`y`,i,e),f[a+1]=1-e2(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=e2(m,c,`x`,`y`,i,e),f[a+1]=1-e2(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},n2={solid:(e=>new Tf({vertexColors:!0,...e}))({roughness:1,metalness:1}),glow:new xs({vertexColors:!0}),glass:new Tf({color:0xcfe8f2,roughness:.05,metalness:.1,transparent:!0,opacity:.085,envMapIntensity:.7,depthWrite:!1,side:2})},r2={matte:[.85,0],satin:[.42,0],metal:[.28,.9]};n2.solid.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec2 finish; varying vec2 vFinish;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vFinish = finish;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vFinish;`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = vFinish.x;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = vFinish.y;`)};var i2=new cr,a2=new pn,o2=new vr,J=(e=0,t=0,n=0,r=0,i=0,a=0)=>new cr().compose(new V(e,t,n),new pn().setFromEuler(new vr(i,r,a,`YXZ`)),new V(1,1,1)),s2={1:new tu(1,1,1,3,3,3),2:new tu(1,1,1,5,5,5)},c2=(e,t,n,r)=>{let i=r<.035?1:2,a=s2[i],o=new t2(e,t,n,i,r),s=new go,c=a.index.array,l=a.attributes.position.count;for(let e of[`position`,`normal`]){let t=o.attributes[e].array,n=new Float32Array(l*3);for(let e=0;e<c.length;e++)for(let r=0;r<3;r++)n[c[e]*3+r]=t[e*3+r];s.setAttribute(e,new Ea(n,3))}return s.setIndex(Array.from(c))},l2=class{constructor(e=null){this.m=new cr,this.buckets={},this.colliders=e}at(e,t){let n=this.m;this.m=n.clone().multiply(e),t(this.m),this.m=n}geo(e,t,n,r=0,i=0,a=0,o=0,s=0,c=0){n.index||n.setIndex(Array.from({length:n.attributes.position.count},(e,t)=>t)),n.deleteAttribute(`uv`);let l=new U(t);e===`glow`&&l.multiplyScalar(this.glow||1.8);let u=n.attributes.position.count,d=new Float32Array(u*3);for(let e=0;e<u;e++)d.set([l.r,l.g,l.b],e*3);n.setAttribute(`color`,new Ea(d,3)),a2.setFromEuler(o2.set(s,o,c,`YXZ`)),n.applyMatrix4(i2.compose(new V(r,i,a),a2,new V(1,1,1)).premultiply(this.m));let f=r2[e];if(f){let e=new Uint8Array(u*2);for(let t=0;t<u;t++)e[t*2]=f[0]*255,e[t*2+1]=f[1]*255;n.setAttribute(`finish`,new Ea(e,2,!0))}return(this.buckets[f?`solid`:e]||=[]).push(n),this}box(e,t,n,r,i,a,o,s,c,l,u){return this.geo(e,t,new tu(n,r,i),a,o,s,c,l,u)}rbox(e,t,n,r,i,a,o,s,c,l,u,d){return this.geo(e,t,c2(n,r,i,Math.min(a,n/2.01,r/2.01,i/2.01)),o,s,c,l,u,d)}cyl(e,t,n,r,i,a,o,s,c=20,l,u,d){return this.geo(e,t,new iu(n,r,i,c),a,o,s,l,u,d)}sph(e,t,n,r,i,a,o=1,s=1,c=1){return this.geo(e,t,new mf(n,...n<.05?[10,7]:n<.13?[14,9]:[18,12]).scale(o,s,c),r,i,a)}cap(e,t,n,r,i,a,o,s,c,l){return this.geo(e,t,new nu(n,r,n<.03?2:3,n<.03?7:10),i,a,o,s,c,l)}solid(e,t,n,r,i=0){let a=this.m.clone().multiply(J(n,0,r,i)).elements;return this.colliders.push({x:a[12],z:a[14],c:a[0],s:-a[2],hw:e/2,hd:t/2,r:Math.hypot(e,t)/2,wall:!!this.walls,top:this.top,clear:!!this.clear}),this}build({cast:e=!0}={}){let t=new di;for(let[n,r]of Object.entries(this.buckets)){let i=new G(wy(r),n2[n]);i.castShadow=e&&n!==`glow`&&n!==`glass`,i.receiveShadow=n!==`glow`&&n!==`glass`,n===`glass`&&(i.renderOrder=5),i.matrixAutoUpdate=!1,t.add(i)}return this.buckets={},t}};function u2(e,t,n){let r=null;for(let i=0;i<2;i++)for(let i of e){if(i.off||i.top!==void 0&&t.y>i.top-.06)continue;let e=t.x-i.x,a=t.z-i.z;if(Math.abs(e)>i.r+n||Math.abs(a)>i.r+n)continue;let o=e*i.c-a*i.s,s=e*i.s+a*i.c,c=Math.max(-i.hw,Math.min(i.hw,o)),l=Math.max(-i.hd,Math.min(i.hd,s)),u=o-c,d=s-l,f=Math.hypot(u,d);if(f>=n)continue;if(f>1e-6){let e=(n-f)/f;u*=e,d*=e}else{let e=i.hw-Math.abs(o)+n,t=i.hd-Math.abs(s)+n;e<t?(u=Math.sign(o||1)*e,d=0):(u=0,d=Math.sign(s||1)*t)}let p=u*i.c+d*i.s,m=-u*i.s+d*i.c;t.x+=p,t.z+=m,r={x:p,z:m}}return r}function d2(e,t,n,r){let i=document.createElement(`canvas`);i.width=e,i.height=t,n(i.getContext(`2d`),e,t);let a=new wl(i);return a.colorSpace=pt,a.anisotropy=8,r&&(a.wrapS=a.wrapT=bs,a.repeat.set(r,r)),a}var Y=`"Figtree Variable", "Segoe UI", sans-serif`;function f2(e,t,{color:n=`#ffffff`,weight:r=800,glow:i=1,width:a}={}){let o=document.createElement(`canvas`).getContext(`2d`);o.font=`${r} 120px ${Y}`;let s=Math.ceil(o.measureText(e).width)+24,c=d2(s,160,t=>{t.font=o.font,t.fillStyle=n,t.textBaseline=`middle`,t.fillText(e,12,84)}),l=a?Math.min(1,a/(t*s/160)):1,u=new G(new df(t*s/160*l,t*l),new xs({map:c,transparent:!0,depthWrite:!1,color:new U(i,i,i)}));return u.renderOrder=3,u}function p2(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var m2=(e,t,n)=>{let r=K[e];r.split(t).length===2?K[e]=r.replace(t,()=>n):console.warn(`Lighting shortcut not applied: ${e}`)};m2(`lights_fragment_begin`,/(pointLight = pointLights\[ i \];[\s\S]*?)(RE_Direct\([^;]*;)/.exec(K.lights_fragment_begin)?.[0]||`?`,(/(pointLight = pointLights\[ i \];[\s\S]*?)(RE_Direct\([^;]*;)/.exec(K.lights_fragment_begin)||[]).slice(1).join(`if ( directLight.visible ) `)),m2(`lights_pars_begin`,`vec3 lVector = pointLight.position - geometryPosition;`,`vec3 lVector = pointLight.position - geometryPosition; if ( dot( lVector, lVector ) > pointLight.distance * pointLight.distance ) { light.color = vec3( 0.0 ); light.direction = vec3( 0.0, 1.0, 0.0 ); light.visible = false; return; }`),m2(`lights_fragment_maps`,`vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );`,`#ifdef FAST
			vec3 iblRadiance = metalnessFactor > 0.5 ? getIBLRadiance( geometryViewDir, geometryNormal, material.roughness ) : envIrradiance * RECIPROCAL_PI;
		#else
			vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif`),m2(`lights_fragment_maps`,`irradiance += getIBLIrradiance( geometryNormal );`,`vec3 envIrradiance = getIBLIrradiance( geometryNormal ); irradiance += envIrradiance;`);var h2={value:4},g2=(e,t,n,r,i,a)=>{let o=(e[0]-i)*n+(e[1]-a)*r,s=(t[0]-i)*n+(t[1]-a)*r;if(o<.001&&s<.001)return null;if(o>=0&&s>=0)return[e,t];let c=o/(o-s),l=[e[0]+(t[0]-e[0])*c,e[1]+(t[1]-e[1])*c];return o<0?[l,t]:[e,l]};function _2(e,t,n,r,i){return e.map((a,o)=>{if(o===r)return!0;let s=a;if(r>=0){let[t,i]=e[r],a=(t[0]+i[0])/2-n.x,o=(t[1]+i[1])/2-n.z;for(let e of[t,i]){let t=-(e[1]-n.z),r=e[0]-n.x;t*a+r*o<0&&(t=-t,r=-r),s&&=g2(...s,t,r,n.x,n.z)}if(!s)return!1}return i.every(e=>s.some(([n,r])=>e.normal.x*n+e.normal.z*r+e.constant+Math.max(0,e.normal.y*t)>=0))})}var v2=[{dpr:1.5,px:9e6,fancy:!0,shadow:2048,every:1},{dpr:1,px:21e5,fancy:!0,shadow:2048,every:2},{dpr:1,px:16e5,fancy:!1,shadow:1024,every:3},{dpr:1,px:1e6,fancy:!1,shadow:1024,every:4},{dpr:1,px:62e4,fancy:!1,shadow:1024,every:8},{dpr:1,px:36e4,fancy:!1,shadow:512,every:12}],y2=v2.length-1,b2=e=>/swiftshader|llvmpipe|basic render|software/i.test(e),x2=class{#e=0;#t=0;#n=3;#r=0;#i=0;#a=0;#o=0;#s=0;constructor(e,t,n=0){this.tier=e,this.change=t,this.top=n}rest(e=2){this.#n=Math.max(this.#n,e),this.#e=this.#t=0}#c(e){this.tier=Math.max(0,Math.min(y2,e)),this.#r=0,this.#n=1.2,this.change(this.tier)}tick(e){if(e>.5)return;if(this.#s>0&&(this.#s-=e),this.#n>0){this.#n-=e;return}if(this.#e+=e,this.#t++,this.#e<1.5)return;let t=this.#e/this.#t;this.#e=this.#t=0;let n=this.tier<2?.02:.025;if(this.#i&&(this.#a=t>this.#i*.93&&t>n?this.#a+1:0,this.#i=0,this.#a>=2))this.#a=0,this.#s=60,this.#c(this.tier-2);else if(t>n){if(this.#r=0,this.#o){this.top=this.tier+1,this.#o=0,this.#c(this.tier+1);return}this.tier<y2&&this.#s<=0&&(this.#i=t,this.#c(this.tier+1))}else this.#o&&++this.#o>6&&(this.#o=0),this.#r=t>.02?0:this.#r+1.5,this.#r>20&&this.tier>this.top&&(this.#c(this.tier-1),this.#o=1)}},S2=`
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
uniform int layers;
float fbm(vec2 p){ float a=.5, s=0.; for(int i=0;i<layers;i++){ s+=a*noise(p); p=p*2.03+7.1; a*=.5; } return s; }`,C2={value:0},w2=(e,t,n={},r={})=>new Cf({vertexShader:`uniform float t;
`+e,fragmentShader:`uniform float t;
`+S2+t.replace(/}\s*$/,`
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`),uniforms:{t:C2,layers:h2,...n},...r}),T2=`varying vec2 vUv; varying vec3 vP; void main(){ vUv=uv; vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,E2={clown:{body:`#ff7a1a`,stripe:`#ffffff`,fin:`#ff9d3c`,len:.3,tall:.15},tang:{body:`#1f63ff`,stripe:`#0b1f66`,fin:`#ffd22e`,len:.36,tall:.2},lemon:{body:`#ffe04a`,stripe:`#fff3a8`,fin:`#ffc21a`,len:.28,tall:.19},angel:{body:`#e9edf5`,stripe:`#2b2f3d`,fin:`#ffcf5a`,len:.32,tall:.3},neon:{body:`#25d7ff`,stripe:`#ff3b5c`,fin:`#bdf4ff`,len:.14,tall:.045},koi:{body:`#fff4ea`,stripe:`#ff5a1f`,fin:`#ffe3d1`,len:.62,tall:.15}},e4={},t4=new Tf({vertexColors:!0,roughness:.35,side:2,emissive:0xffffff,emissiveIntensity:.04});function n4(e){if(e4[e])return e4[e];let t=E2[e],n=(e,t)=>{let n=e.attributes.position,r=new Float32Array(n.count*3),i=new U;for(let e=0;e<n.count;e++)i.set(t(n.getX(e),n.getY(e),n.getZ(e))),r.set([i.r,i.g,i.b],e*3);return e.setAttribute(`color`,new Ea(r,3)),e},r=n(new mf(.5,28,14).scale(t.tall*.55,t.tall,t.len),(n,r,i)=>{let a=i/t.len;return a<-.3&&a>-.38&&Math.abs(r)<t.tall*.22&&Math.abs(n)>t.tall*.1?`#10131a`:e===`neon`?r<0&&a>0?t.stripe:t.body:e===`koi`?Math.sin(a*13+n*20)>.25&&r>-.02?t.stripe:t.body:Math.abs(a+.16)<.05||Math.abs(a-.14)<.06?t.stripe:t.body}),i=new id;i.moveTo(0,0),i.quadraticCurveTo(t.len*.28,t.tall*.62,t.len*.42,t.tall*.58),i.quadraticCurveTo(t.len*.28,0,t.len*.42,-t.tall*.58),i.quadraticCurveTo(t.len*.28,-t.tall*.62,0,0);let a=n(new pf(i,6).rotateY(-Math.PI/2),()=>t.fin),o=new id;o.moveTo(-t.len*.25,0),o.quadraticCurveTo(0,t.tall*(e===`angel`?1.1:.55),t.len*.3,t.tall*.12),o.lineTo(t.len*.2,0);let s=n(new pf(o,6).rotateY(-Math.PI/2).translate(0,t.tall*.36,0),()=>t.fin);return e4[e]={body:wy([r.toNonIndexed(),s.toNonIndexed()]),tail:a,len:t.len}}var r4=class e{constructor(e,t,{speed:n=.55}={}){this.group=new di,this.spot=t,this.flakes=[],this.shoals=Object.fromEntries([...new Set(e)].map(t=>{let n=n4(t),r=e.filter(e=>e===t).length;return[t,[n.body,n.tail].map(e=>{let t=new ll(e,t4,r);return t.frustumCulled=!1,this.group.add(t),t})]}));let r={};this.fish=e.map((e,i)=>{let a=n4(e),o=new ui,s=new ui,c=r[e]=(r[e]??-1)+1;return s.position.z=a.len*.44,o.position.copy(t()),o.rotation.order=`YXZ`,{g:o,tail:s,kind:e,n:c,goal:t(),v:new V,speed:n*(.7+i*.37%.6),ph:i*1.7,wait:0}})}update(t,n){let r=e.d||=new V;for(let e of this.fish){let i=null,a=1/0;for(let t of this.flakes){let n=t.p.distanceToSquared(e.g.position);n<a&&(a=n,i=t)}i&&(e.goal.copy(i.p),a<.03&&(i.eaten=!0,e.gulp=.25)),e.gulp>0&&(e.gulp-=t,e.g.scale.setScalar(1+Math.sin(Math.max(0,e.gulp)/.25*Math.PI)*.18)),r.subVectors(e.goal,e.g.position);let o=r.length();o<.3&&!i&&e.goal.copy(this.spot()),r.multiplyScalar(e.speed*(i?2.6:1)*Math.min(1,o*(i?6:2))/(o||1)),e.v.lerp(r,Math.min(1,t*1.6)),e.g.position.addScaledVector(e.v,t);let s=e.v.length();if(s>.03){let n=Math.atan2(-e.v.x,-e.v.z),r=Math.atan2(Math.sin(n-e.g.rotation.y),Math.cos(n-e.g.rotation.y));e.g.rotation.y+=r*Math.min(1,t*4),e.g.rotation.x=Math.asin(Math.max(-.5,Math.min(.5,e.v.y/s)))}e.tail.rotation.y=Math.sin(n*(6+s*12)+e.ph)*.5,e.g.updateMatrix(),e.tail.updateMatrix();let[c,l]=this.shoals[e.kind];c.setMatrixAt(e.n,e.g.matrix),l.setMatrixAt(e.n,e.tail.matrix.premultiply(e.g.matrix))}for(let e in this.shoals)for(let t of this.shoals[e])t.instanceMatrix.needsUpdate=!0}};function i4(e,{w:t=13,h:n=2.45,d:r=1.7,x:i=0,y:a=.6,z:o=0}){let s=new di,c=p2(21),l=a,u=a+n;s.position.set(i,0,o),e.box(`satin`,`#22262c`,t+.3,a,r+.1,i,a/2,o);let d=new l2().box(`satin`,`#22262c`,t+.3,.1,.14,0,.05,.02).box(`satin`,`#22262c`,t+.3,.16,.14,0,.08,r-.02).box(`glass`,`#fff`,t,.03,r-.2,0,.05,r/2);for(let e=0;e<=4;e++)d.box(`satin`,`#22262c`,.12,.09,r-.1,(e/4-.5)*(t+.18),.05,r/2);(d=d.box(`metal`,`#8d959e`,.7,.04,.05,0,.08,r+.07).build()).position.set(0,u,-r/2),s.add(d);let f=new G(new df(t,r).rotateX(-Math.PI/2),new Tf({color:8379637,transparent:!0,opacity:.35,roughness:.05,side:2,depthWrite:!1}));f.position.y=u-.07,s.add(f),e.box(`glow`,`#a8e8ff`,t-.2,.03,.05,i,a-.06,o+r/2+.06);for(let s of[-1,1]){e.box(`glass`,`#fff`,.04,n,r,i+s*(t/2+.05),a+n/2,o);for(let c of[-1,1])e.box(`satin`,`#22262c`,.15,n,.12,i+s*(t/2+.075),a+n/2,o+c*(r/2-.02))}e.solid(t+.3,r+.2,i,o);let p=new l2,m=[`#ff6f91`,`#ff9671`,`#c86bff`,`#ffd05c`,`#4be3c1`];p.box(`matte`,`#e2cfa2`,t,.18,r-.05,0,l+.09,0);for(let e=0;e<16;e++)p.sph(`matte`,[`#77808c`,`#5f6873`,`#8d8577`][e%3],.16+c()*.3,(c()-.5)*t*.94,l+.2,(c()-.4)*-r*.6,1.3,.8,1);for(let e=0;e<17;e++){let n=(c()-.5)*t*.92,r=-.15-c()*.45,i=m[e%5];if(e%3)for(let e=0;e<6;e++)p.cap(`satin`,i,.035+c()*.03,.25+c()*.5,n+(c()-.5)*.3,l+.42,r+(c()-.5)*.2,0,(c()-.5)*.8,(c()-.5)*1.1);else p.sph(`matte`,i,.24+c()*.12,n,l+.27,r,1,.8,1).sph(`matte`,i,.16,n+.28,l+.22,r+.05)}for(let e of[-1,1])p.cyl(`matte`,`#b9b3a4`,.13,.16,1.1,2.6+e*.6,l+.7,-.1,10);p.box(`matte`,`#b9b3a4`,1.7,.2,.36,2.6,l+1.3,-.1),s.add(p.build({cast:!1}));let h=new G(new df(t,n),w2(T2,`
    varying vec2 vUv; uniform float w;
    void main(){ vec2 p=vUv*vec2(9.,2.4);
      vec3 c=mix(vec3(.01,.10,.24), vec3(.05,.48,.70), pow(vUv.y,1.3));
      float ca=pow(1.-abs(fbm(p*1.6+vec2(t*.13,t*.09))-fbm(p*1.6-vec2(t*.11,-t*.07)))*2.2, 9.);
      float ray=smoothstep(.45,.9,fbm(vec2((vUv.x*w+vUv.y*1.2)*1.4+t*.08, t*.05)))*vUv.y;
      gl_FragColor=vec4(c+ca*.10*vUv.y+ray*vec3(.10,.26,.30),1.); }`,{w:{value:t}}));h.position.set(0,a+n/2,-r/2+.03),s.add(h);let g=[];for(let e=0;e<26;e++){let n=.6+c()*1.6,r=new df(.09,n,1,8).translate(0,n/2,0),i=(c()-.5)*t*.95,a=-.2-c()*.5,o=c()-.5,s=r.attributes.position.count;r.setAttribute(`root`,new W(Array.from({length:s},()=>[i,a,o,e*1.3]).flat(),4)),g.push(r)}let _=new G(wy(g),w2(`attribute vec4 root; varying float vY; void main(){ vY=position.y; vec3 p=position; p.x+=sin(t*1.3+p.y*2.4+root.w)*.13*p.y; float c=cos(root.z), s=sin(root.z);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(root.x+p.x*c+p.z*s, p.y+${(l+.15).toFixed(3)}, root.y-p.x*s+p.z*c, 1.); }`,`varying float vY; void main(){ gl_FragColor=vec4(mix(vec3(.02,.22,.10),vec3(.22,.62,.22),vY*.5),1.); }`,{},{side:2}));_.frustumCulled=!1,s.add(_);let v=new r4([...[,,,,,].fill(`clown`),...[,,,,,].fill(`tang`),...[,,,,].fill(`lemon`),...[,,,,].fill(`angel`),...Array(12).fill(`neon`)],()=>new V((Math.random()-.5)*(t-.9),l+.55+Math.random()*(n-.95),(Math.random()-.5)*(r-.75)));s.add(v.group);let y=new ll(new mf(1,8,6),new Tf({color:0xdff8ff,transparent:!0,opacity:.45,roughness:.05}),60);y.frustumCulled=!1,s.add(y);let b=Array.from({length:60},(e,t)=>({x:[-4.6,.4,5][t%3]+(c()-.5)*.25,z:-.3+c()*.3,p:c(),s:.012+c()*.025})),x=new G(new df(t,n),new Tf({color:6277354,transparent:!0,opacity:.13,roughness:.03,depthWrite:!1}));x.position.set(0,a+n/2,r/2+.03),x.renderOrder=6,s.add(x);let S=new cr,C=new ll(new tu(.05,.012,.04),new Tf({roughness:.8,emissive:0xffffff,emissiveIntensity:.12}),44);C.frustumCulled=!1,s.add(C);for(let e=0;e<44;e++)C.setMatrixAt(e,S.makeScale(0,0,0)),C.setColorAt(e,new U([`#ff7a2f`,`#e8402f`,`#ffc23d`,`#7fbf3f`][e%4]));let w=[],T=0,E=0,D=new pn,ee=new vr,O=new V(1,1,1);return{group:s,top:u,busy:()=>w.length>0,feed(e,t){E=3.4,w=Array.from({length:44},(n,i)=>({i,wait:.55+i*.022,u:0,from:e.clone(),to:new V(t+(Math.random()-.5)*3,u-.07,(Math.random()-.3)*(r-.8)),p:e.clone(),ph:Math.random()*6,fall:.16+Math.random()*.14,wet:!1,eaten:!1}))},update(e,t){E=Math.max(0,E-e),T+=(+(E>0)-T)*Math.min(1,e*7),d.rotation.x=-.72*T;for(let n of w)(n.wait-=e)>0||(n.wet?(n.p.y-=n.fall*e,n.p.x+=Math.sin(t*2.2+n.ph)*.1*e,n.p.y<l+.22&&(n.eaten=!0)):(n.u=Math.min(1,n.u+e/.75),n.p.lerpVectors(n.from,n.to,n.u),n.p.y+=4*n.u*(1-n.u)*.3,n.u===1&&(n.wet=!0,n.i%6==0&&this.onplop?.(n.p))),D.setFromEuler(ee.set(t*2+n.ph,n.ph,t*1.6)),C.setMatrixAt(n.i,n.eaten?S.makeScale(0,0,0):S.compose(n.p,D,O)));w.length&&(C.instanceMatrix.needsUpdate=!0,w=w.filter(e=>!e.eaten)),v.flakes=w.filter(e=>e.wet),v.update(e,t);for(let e of v.flakes)e.eaten&&(C.setMatrixAt(e.i,S.makeScale(0,0,0)),C.instanceMatrix.needsUpdate=!0);b.forEach((e,r)=>{let i=(t*.22+e.p)%1;S.makeScale(e.s,e.s,e.s).setPosition(e.x+Math.sin(t*3+r)*.04,l+.2+i*(n-.25),e.z),y.setMatrixAt(r,S)}),y.instanceMatrix.needsUpdate=!0}}}var a4={rx:5.6,rz:3.7},o4=(e,t)=>{let n=Math.atan2(t,e);return Math.hypot(e/a4.rx,t/a4.rz)/(1+.1*Math.sin(n*3+1)+.05*Math.sin(n*5))},s4=(e,t)=>o4(e,t)<.97;function c4(e,t){let n=Math.hypot(e,t);return-.02+(Math.sin(e*.9+1)*Math.cos(t*.8)*.1+.1)*fn.smoothstep(o4(e,t),1.05,1.5)*(1-fn.smoothstep(n,8.4,10))-.85*(1-fn.smoothstep(o4(e,t),.55,1.08))}var l4={len:5.2,w:1.05},u4=(e,t)=>Math.abs(e)<l4.w+.1&&Math.abs(t)<l4.len?.05+.95*(Math.cos(t/l4.len*Math.PI)*.5+.5):-1/0,d4=()=>{let e=[],t=[];for(let n=0;n<=12;n++){let r=n/12,i=Math.sin(Math.min(1,r*1.15+.08)*Math.PI)*.3+.01,a=.55*Math.sin(r*2)-r*r*1.5,o=n%2?1:.62;if(e.push(-i*o,a-.1*o,-r*2.3,0,a,-r*2.3,i*o,a-.1*o,-r*2.3),n<12){let e=n*3;t.push(e,e+1,e+3,e+1,e+4,e+3,e+1,e+2,e+4,e+2,e+5,e+4,e+3,e+1,e,e+3,e+4,e+1,e+4,e+2,e+1,e+4,e+5,e+2)}}let n=new go;return n.setAttribute(`position`,new W(e,3)),n.setIndex(t),n.computeVertexNormals(),n},f4=`studio.frames`,p4,m4=()=>p4||=d2(512,384,(e,t,n)=>{e.fillStyle=`#f4f1ea`,e.fillRect(0,0,t,n),e.strokeStyle=`#cfc8b8`,e.lineWidth=4,e.setLineDash([16,12]),e.strokeRect(40,40,t-80,n-80),e.fillStyle=`#8d8675`,e.textAlign=`center`,e.font=`700 44px ${Y}`,e.fillText(`Empty frame`,t/2,n/2-4),e.font=`500 28px ${Y}`,e.fillText(`Press E to hang a picture`,t/2,n/2+42)}),h4=e=>`/api/studio/image?url=${encodeURIComponent(e)}`;async function g4(e){let t=await fetch(h4(e));if(!t.ok)throw Error((await t.json().catch(()=>null))?.error||`That picture could not be loaded.`);let n=await t.blob();if(/gif|webp|png/.test(n.type)&&`ImageDecoder`in window)try{let e=new ImageDecoder({data:await n.arrayBuffer(),type:n.type});if(await e.tracks.ready,e.tracks.selectedTrack.frameCount>1)return await _4(e);e.close()}catch{}let r=await createImageBitmap(n).catch(()=>{throw Error(`That link is not a picture this browser can show.`)}),i=Math.min(1,2048/Math.max(r.width,r.height)),a=document.createElement(`canvas`);return a.width=Math.max(1,Math.round(r.width*i)),a.height=Math.max(1,Math.round(r.height*i)),a.getContext(`2d`).drawImage(r,0,0,a.width,a.height),r.close(),{canvas:a,stop(){}}}async function _4(e){let t=e.tracks.selectedTrack.frameCount,n=(await e.decode({frameIndex:0})).image,r=Math.min(1,1024/Math.max(n.displayWidth,n.displayHeight)),i=document.createElement(`canvas`);i.width=Math.max(1,Math.round(n.displayWidth*r)),i.height=Math.max(1,Math.round(n.displayHeight*r));let a=i.getContext(`2d`);a.drawImage(n,0,0,i.width,i.height);let o=0,s=0,c=!1,l=!1;return n.close(),{canvas:i,stop(){l=!0,e.close()},tick(n){if(c||l||n<o)return!1;c=!0,s=(s+1)%t,e.decode({frameIndex:s}).then(({image:e})=>{a.clearRect(0,0,i.width,i.height),a.drawImage(e,0,0,i.width,i.height),o=n+Math.max(.03,(e.duration||1e5)/1e6),e.close(),this.dirty=!0}).catch(()=>{l=!0}).finally(()=>{c=!1})}}}var v4=new Tf({color:1908515,roughness:.35,metalness:.4}),y4=class{constructor(e,t,n,r){this.id=e,this.w0=n,this.h0=r,this.data=null,this.pic=null,this.error=``,this.group=new di,this.group.applyMatrix4(t),this.bars=new G(new go,v4),this.bars.castShadow=!0,this.group.add(this.bars),this.back=new G(new df(1,1),new xs({color:1118742})),this.back.position.z=.015,this.face=new G(new df(1,1),new xs({map:m4(),color:0xd8d8d8})),this.face.position.z=.022,this.group.add(this.back,this.face),this.pos=new V().setFromMatrixPosition(this.group.matrix.copy(t)),this.normal=new V(0,0,1).transformDirection(t),this.layout()}get w(){return this.data?.w||this.w0}get h(){return this.data?.h||this.h0}layout(){let{w:e,h:t}=this,n=.055;this.bars.geometry.dispose(),this.bars.geometry=wy([[0,t/2+n/2,e+n*2,n],[0,-t/2-n/2,e+n*2,n],[-e/2-n/2,0,n,t],[e/2+n/2,0,n,t]].map(([e,t,n,r])=>new tu(n,r,.07).translate(e,t,.035))),this.back.scale.set(e,t,1);let r=e,i=t,a=this.face.material.map;a.repeat.set(1,1),a.offset.set(0,0);let o=this.pic?.canvas;if(o){let n=o.width/o.height,s=e/t,c=this.data?.fit||`fill`;c===`fill`&&(n>s?(a.repeat.x=s/n,a.offset.x=(1-a.repeat.x)/2):(a.repeat.y=n/s,a.offset.y=(1-a.repeat.y)/2)),c===`whole`&&(n>s?i=e/n:r=t*n)}this.face.scale.set(r,i,1),this.back.visible=r<e||i<t}async set(e){let t=e?.url||``,n=t===this.shown&&this.pic;if(this.data=e,n)this.layout();else if(this.shown=t,this.error=``,!t)this.#e(null);else try{let e=await g4(t);if(this.shown!==t){e.stop();return}this.#e(e)}catch(e){if(this.shown===t)throw this.#e(null),this.shown=null,this.error=e.message,e}}#e(e){this.pic?.stop(),this.face.material.map!==p4&&this.face.material.map.dispose(),this.pic=e;let t=m4();e&&(t=new wl(e.canvas),t.colorSpace=pt,t.anisotropy=8),this.face.material.map=t,this.face.material.needsUpdate=!0,this.layout()}update(e){this.pic?.tick&&(this.pic.dirty&&(this.pic.dirty=!1,this.face.material.map.needsUpdate=!0),this.pic.tick(e))}},b4=new class{all=(()=>{try{return JSON.parse(localStorage.getItem(f4))||{}}catch{return{}}})();put(e,t){return this.all[e]={...t,at:Date.now()},this.#e(),this.#t().then(e=>(e&&this.onsaved?.(),e))}async sync(){let e=await fetch(`/api/studio/frames`);if(!e.ok)return!1;let{frames:t={}}=await e.json(),n=!1;if(this.readOnly)return this.all=t,!0;for(let e of new Set([...Object.keys(t),...Object.keys(this.all)]))(t[e]?.at||0)>=(this.all[e]?.at||0)?this.all[e]=t[e]:n=!0;return this.#e(),n&&await this.#t(),!0}#e(){try{localStorage.setItem(f4,JSON.stringify(this.all))}catch{}}async#t(){return!!(await fetch(`/api/studio/frames`,{method:`PUT`,headers:{"Content-Type":`application/json`},body:JSON.stringify({frames:this.all})}).catch(()=>null))?.ok}},x4=.56,S4=.92,C4=[`#2b1d14`,`#6b4226`,`#d9a441`,`#15161a`,`#a33b2a`,`#8a8f98`,`#4b2e83`,`#e8d3a0`],w4=[`#f1c7a3`,`#d79f74`,`#a86f47`,`#7a4a2c`,`#f6d7bd`],T4=[`Ow! I was mid-commit!`,`My code was compiling!`,`HR will hear about this.`,`Was it the tabs or the spaces?`,`I felt that in production.`,`Unhandled exception!`,`That is NOT agile.`,`My chair! My beautiful chair!`,`Critical hit!`,`Who pushed to me?!`],E4=[`Right. Where was I?`,`Back to work…`,`I am fine. Totally fine.`,`Adding that to the bug list.`,`Worth it for the fresh air.`],e3=e=>{let t=new l2;return e(t),t.build()},t3={order:[`skin`,`hair`,`hairstyle`,`top`,`legs`,`shoes`,`extra`,`cut`,`eyes`],skin:w4,hair:C4,hairstyle:[0,1,2,3,4],top:[`#ff8a5c`,`#f1f1ee`,`#33415c`,`#e07a5f`,`#3d405b`,`#81b29a`,`#4cc8ff`,`#ffd14c`,`#7ee08a`,`#ff7ab8`,`#a58bff`],legs:[`#2b3446`,`#3c3f45`,`#6b5d4d`],shoes:[`#22252b`,`#f3f3f3`],extra:[0,1,2],cut:[0,1],eyes:[`#1b1d22`,`#6b3f22`,`#a9782f`,`#3f9a55`,`#2f86e0`,`#8a98a8`,`#8a4fe0`,`#d8342f`]},n3=e=>(Array.isArray(e)&&e.length===8&&(e=[...e,0]),Array.isArray(e)&&e.length===t3.order.length&&e.every((e,t)=>Number.isInteger(e)&&e>=0&&e<t3[t3.order[t]].length)?e:null),r3=()=>t3.order.map(e=>Math.floor(Math.random()*t3[e].length)),i3=e=>{let t=p2(e*7919+13);return[Math.floor(t()*5),Math.floor(t()*8),Math.floor(t()*4),e%6,e%3,e%2,(e+1)%3,e%2,0]};function a3(e,t,n={}){let r=Array.isArray(e),[i,a,o,s,c,l,u,d,f=0]=r?e:i3(e),p=w4[i],m=C4[a],h=n.top||(s||r?t3.top[s]:t),g=n.legs||t3.legs[c];r&&(t=t3.top[s===1?6:s]);let _=new di,v=(e,t,n,r,i)=>{let a=new di;return a.position.set(t,n,r),i&&a.add(e3(i)),e.add(a),a},y=v(_,0,0,0,e=>{if(e.rbox(`matte`,h,.37,.44,.22,.09,0,.29,0).rbox(`matte`,g,.32,.16,.21,.06,0,.03,0).cyl(`satin`,p,.055,.06,.1,0,.54,0,12),n.vest){e.rbox(`satin`,n.vest,.385,.36,.235,.06,0,.24,0).box(`matte`,h,.1,.17,.01,0,.36,-.117);for(let t of[-1,1])e.box(`satin`,n.tie||`#c0392b`,.05,.04,.02,t*.027,.475,-.118,0,0,t*.3)}else d&&e.rbox(`matte`,h,.26,.12,.17,.05,0,.49,.05)}),b=v(y,0,.58,0,e=>{e.rbox(`satin`,p,.23,.26,.23,.1,0,.12,0).sph(`satin`,p,.022,0,.11,-.12);for(let t of[-1,1])e.sph(`satin`,`#ffffff`,.027,t*.052,.145,-.103,1,1.1,.5).sph(`satin`,t3.eyes[f],f?.0185:.015,t*.052,.145,-.1145,1,1.1,.5).sph(`satin`,`#0c0d10`,.008,t*.052,.145,-.1215,1,1.1,.5).box(`matte`,m,.05,.012,.012,t*.052,.188,-.112).sph(`satin`,p,.03,t*.118,.12,0,.5,1,1);if(e.box(`satin`,`#9c4a3f`,.05,.01,.01,0,.062,-.113),e.rbox(`matte`,m,.25,.1,.25,.05,0,.235,.008).rbox(`matte`,m,.245,.2,.09,.04,0,.15,.085),o===1&&e.rbox(`matte`,m,.26,.34,.1,.05,0,.05,.1),o===2&&e.sph(`matte`,m,.08,0,.32,.04),o===3&&e.rbox(`matte`,m,.2,.1,.05,.02,0,.035,-.09),o===4)for(let t=0;t<72;t++){let n=1-t/71*1.45,r=t*2.39996,i=Math.sqrt(1-n*n),a=Math.sin(r)*i,o=Math.cos(r)*i;o<-.25&&n<.42||e.geo(`matte`,t%3?m:new U(m).offsetHSL(0,0,.035),new mf(.036+t*7%5*.003,8,6),a*.137,.17+n*.125,.012+o*.137)}if(u===1&&!n.top){e.geo(`satin`,`#22252b`,new hf(.135,.014,6,20,Math.PI),0,.14,.01);for(let n of[-1,1])e.cyl(`satin`,t,.045,.045,.035,n*.138,.12,.01,14,0,0,Math.PI/2)}else if(u===2)for(let t of[-1,1])e.geo(`satin`,`#22252b`,new hf(.036,.006,6,18),t*.052,.145,-.124)}),x=e=>{let t=v(y,e*.225,.46,0,e=>e.cap(`matte`,h,.052,.2,0,-.12,0));return[t,v(t,0,-.27,0,e=>e.cap(`satin`,p,.04,.17,0,-.1,0).sph(`satin`,p,.047,0,-.235,0,1,1.15,.7))]},S=e=>{let t=v(_,e*.095,0,0,e=>e.cap(`matte`,g,.075,.3,0,-.2,0));return[t,v(t,0,-.42,0,e=>e.cap(`matte`,g,.06,.28,0,-.18,0).rbox(`satin`,t3.shoes[l],.1,.08,.25,.03,0,-.42,-.05))]};return _.rotation.order=`YXZ`,{root:_,torso:y,head:b,L:x(-1),R:x(1),LL:S(-1),RL:S(1)}}function o3(e){let t=[];e.root.traverse(e=>{e.isMesh&&t.push(e)});let n=t.map(e=>e.parent),r=wy(t.map((e,t)=>{let n=e.geometry.attributes.position.count,r=new Uint8Array(n*4),i=new Float32Array(n*4);for(let e=0;e<n;e++)r[e*4]=t,i[e*4]=1;return e.geometry.setAttribute(`skinIndex`,new Ea(r,4)),e.geometry.setAttribute(`skinWeight`,new Ea(i,4)),e.geometry}));for(let e of t)e.removeFromParent(),e.geometry.dispose();let i=new Sc(r,n2.solid);return i.castShadow=i.receiveShadow=!0,i.boundingSphere=new ao(new V(0,.1,0),1.6),e.root.add(i),i.bind(new el(n,n.map(()=>new cr)),new cr),e}var s3={idle:[`Free`,`#8b95a3`],working:[`Working`,`#3fd873`],waiting:[`Needs you`,`#ffb23e`],error:[`Problem`,`#ff6b5e`]},c3=e=>s3[e]||s3.idle,l3=(e,t,n,r,i=9)=>{e[t]+=(n-e[t])*Math.min(1,r*i)},u3=class{constructor(e,t){this.world=e,this.station=t,this.project=t.project,this.id=`${t.project.id}/${t.index}`,this.name=t.worker.name,this.role=t.worker.role,this.status=`idle`,this.line=``,this.lines=[];let n=t.room.m,r=[...this.id].reduce((e,t)=>e*31+t.charCodeAt(0)|0,7)>>>0;this.room=t.room,this.room.shown||=()=>e.rooms[this.room.slot].group.visible,this.inv=n.clone().invert(),this.seed=r%40+t.index,this.f=o3(a3(this.seed,t.project.accent)),this.f.root.position.set(t.x,x4,t.z),t.room.add(this.f.root),this.chair=E8(t.project.style===`space`?`#4a3a78`:t.project.style===`voxel`?`#2f5b46`:`#4a525c`),this.chair.position.set(t.x,0,t.z),t.room.add(this.chair),this.spin=0,this.mode=`sit`,this.time=r%100,this.v=new V,this.pos=new V,this.say=``,this.sayT=0,this.shiftT=0,this.lean=!1,this.c=document.createElement(`canvas`),this.c.width=512,this.c.height=296,this.tex=new wl(this.c),this.tex.colorSpace=pt;let i=new G(new df(.97,.55),new xs({map:this.tex}));i.position.set(t.x,1.2,t.z-.72-.176),t.room.add(i),this.lc=document.createElement(`canvas`),this.lc.width=512,this.lc.height=160,this.lt=new wl(this.lc),this.lt.colorSpace=pt,this.label=new ms(new es({map:this.lt,transparent:!0,depthWrite:!1})),this.label.scale.set(1.25,.39,1),this.label.renderOrder=9,e.root.add(this.label),this.drawT=Math.random(),this.code=Array.from({length:40},(e,t)=>{let n=p2(r+t);return{ind:Math.floor(n()*4),w:Array.from({length:1+Math.floor(n()*4)},()=>[.06+n()*.2,Math.floor(n()*5)])}}),this.drawLabel(),this.drawScreen(0)}where(e){return e.copy(this.f.root.position).applyMatrix4(this.room.m)}set(e,t){if(e===this.status&&t===this.line)return;let n=e!==this.status;this.status=e,this.line=t||``,n&&this.drawLabel()}push(e){this.lines.push(e),this.lines.length>14&&this.lines.shift()}speak(e,t=3){this.say=e,this.sayT=t,this.drawLabel()}punch(e,t=1){if(this.mode!==`sit`&&this.mode!==`walk`)return!1;let n=e.clone().transformDirection(this.inv),r=this.f.root;return this.mode===`sit`&&(this.spin=14+Math.random()*8),this.mode=`fly`,this.t=0,r.position.y=Math.max(r.position.y,.85),this.v.set(n.x*7.5*t,5.1+Math.random(),n.z*7.5*t),this.av=7+Math.random()*5,r.rotation.y=Math.atan2(n.x,n.z),r.rotation.x=0,r.rotation.z=0,this.speak(T4[Math.floor(Math.random()*T4.length)]),!0}#e(e){let t=this.pos.copy(e.position).applyMatrix4(this.room.m),n=this.v.y<=0&&e.position.y<.8?u2(this.world.colliders,t,.3):u2(this.world.walls,t,.3);if(!n)return;e.position.copy(t.applyMatrix4(this.inv));let r=new V(n.x,0,n.z).normalize().transformDirection(this.inv),i=this.v.dot(r);i<0&&(this.v.addScaledVector(r,-1.5*i),i<-2&&this.world.sound(`thud`,t,.6))}#t(){let e=this.f.root.position,t=this.station,n=t.z+.75,r=[-18.9,-22.9,n,-27.6],i=[];if(e.z>-17.2)i.push([0,e.z],[0,-18.9]);else{let t=r.reduce((t,n)=>Math.abs(n-e.z)<Math.abs(t-e.z)?n:t);i.push([e.x,t],[0,t])}i.push([0,n],[t.x,n],[t.x,t.z+.1]),this.path=i,this.legT=0}update(e,t,n,r=!0){if(!r&&this.mode===`sit`&&this.sayT<=0){this.label.visible=!1,this.near=99;return}let i=this.f,a=i.root,o=this.station;if(this.time+=e,this.t+=e,this.mode===`sit`){let t=this.status===`working`,n=this.status===`waiting`;(this.shiftT-=e)<0&&(this.lean=!t&&!this.lean&&Math.random()<.6,this.shiftT=this.lean?4+Math.random()*6:6+Math.random()*14);let r=!n&&!this.lean,s=this.time*(t?19:12),c=!t&&Math.sin(this.time*.9)>.55?0:1;a.position.set(o.x,x4+Math.sin(this.time*1.7)*.003,o.z),l3(a.rotation,`x`,0,e),l3(a.rotation,`z`,0,e),l3(a.rotation,`y`,n?Math.PI*.75:this.lean?Math.sin(this.time*.5)*.35:0,e,3),this.chair.rotation.y=a.rotation.y,l3(i.torso.rotation,`x`,r?-.1:.16,e,4),l3(i.head.rotation,`x`,r?-.06+Math.sin(this.time*.7)*.04:.12,e,4),l3(i.head.rotation,`y`,r?Math.sin(this.time*.43)*.14:Math.sin(this.time*.6)*.5,e,4);for(let[t,a]of[[i.L,-1],[i.R,1]]){let i=r&&c?Math.max(0,Math.sin(s+a*1.4))*.13:0,o=n&&a===1;l3(t[0].rotation,`x`,r?.72:o?2.9:.25,e,7),l3(t[0].rotation,`z`,r?a*-.16:o?.2+Math.sin(this.time*7)*.3:a*.12,e,9),l3(t[1].rotation,`x`,(r?.98:o?.2:1.1)+i,e,24)}for(let t of[i.LL,i.RL])l3(t[0].rotation,`x`,Math.PI/2,e,8),l3(t[1].rotation,`x`,-Math.PI/2-.05,e,8),t[0].rotation.z=0}else if(this.mode===`fly`){if(this.v.y-=14*e,a.position.addScaledVector(this.v,e),a.position.y>4.1&&(a.position.y=4.1,this.v.y=-1),a.rotation.x+=this.av*e,this.#e(a),i.L[0].rotation.set(Math.sin(t*21)*2,0,-1.4),i.R[0].rotation.set(Math.cos(t*19)*2,0,1.4),i.L[1].rotation.x=i.R[1].rotation.x=.5,i.LL[0].rotation.x=Math.sin(t*17)*1.1,i.RL[0].rotation.x=-Math.sin(t*17)*1.1,i.LL[1].rotation.x=i.RL[1].rotation.x=-.7,a.position.y<.2){if(a.position.y=.2,this.world.sound(`thud`,this.where(this.pos),Math.min(1,-this.v.y/6)),this.v.y<-2.6)this.v.y*=-.38,this.v.x*=.62,this.v.z*=.62,this.av*=.5;else{this.mode=`lie`,this.t=0;let e=Math.round((a.rotation.x-Math.PI/2)/(Math.PI*2));a.rotation.x-=e*Math.PI*2}}}else if(this.mode===`lie`){this.v.multiplyScalar(Math.max(0,1-e*5)),this.v.y=0,a.position.addScaledVector(this.v,e),this.#e(a),l3(a.rotation,`x`,Math.PI/2,e,10),a.position.y=.16;for(let[t,n]of[[i.L,-1],[i.R,1]])l3(t[0].rotation,`x`,0,e),l3(t[0].rotation,`z`,n*1.2,e),l3(t[1].rotation,`x`,.2,e);for(let t of[i.LL,i.RL])l3(t[0].rotation,`x`,0,e),l3(t[1].rotation,`x`,-.1,e);i.head.rotation.y=Math.sin(this.time*3)*.3,this.t>1.7&&(this.mode=`rise`,this.t=0)}else if(this.mode===`rise`){let e=Math.min(1,this.t/.8),t=e*e*(3-2*e);a.rotation.x=Math.PI/2*(1-t),a.position.y=.16+.76*t;for(let e of[i.LL,i.RL])e[0].rotation.x=Math.sin(t*Math.PI)*1.2,e[1].rotation.x=-Math.sin(t*Math.PI)*1.5;e===1&&(this.mode=`walk`,this.#t())}else if(this.mode===`walk`){let[t,n]=this.path[0],r=t-a.position.x,o=n-a.position.z,s=Math.hypot(r,o),c=1.9*e;if(this.legT+=e,s<=c||this.legT>14)a.position.x=t,a.position.z=n,this.legT=0,this.path.shift(),this.path.length||(this.mode=`sit`,this.shiftT=9,this.lean=!1,this.spin=0,this.speak(E4[Math.floor(Math.random()*E4.length)],2.4));else{a.position.x+=r/s*c,a.position.z+=o/s*c;let t=Math.atan2(-r,-o);a.rotation.y+=Math.atan2(Math.sin(t-a.rotation.y),Math.cos(t-a.rotation.y))*Math.min(1,e*9)}let l=this.time*9;a.rotation.x=0,a.position.y=S4+Math.abs(Math.cos(l))*.025,i.LL[0].rotation.x=Math.sin(l)*.55,i.RL[0].rotation.x=-Math.sin(l)*.55,i.LL[1].rotation.x=-Math.max(0,-Math.cos(l))*.8-.05,i.RL[1].rotation.x=-Math.max(0,Math.cos(l))*.8-.05,i.L[0].rotation.set(-Math.sin(l)*.5,0,-.08),i.R[0].rotation.set(Math.sin(l)*.5,0,.08),i.L[1].rotation.x=i.R[1].rotation.x=.35,i.torso.rotation.x=-.05,i.head.rotation.set(0,Math.sin(this.time*2)*.25,0)}this.mode!==`sit`&&(this.chair.rotation.y+=this.spin*e,this.spin*=Math.max(0,1-e*.8)),this.sayT>0&&(this.sayT-=e)<=0&&(this.say=``,this.drawLabel()),this.where(this.pos);let s=this.pos.distanceTo(n);this.near=s;let c=s<11;if(c!==this.close){this.close=c;for(let e of[a,this.chair])e.traverse(e=>{e.isMesh&&(e.castShadow=c)})}this.label.visible=s<15,this.label.position.set(this.pos.x,this.pos.y+(this.mode===`fly`||this.mode===`lie`?.75:1.12),this.pos.z),this.label.material.opacity=Math.min(1,(15-s)/4),(this.drawT-=e)<0&&s<16&&(this.drawT=this.status===`working`?.16:.5,this.drawScreen(t))}drawLabel(){let e=this.lc.getContext(`2d`),[t,n]=c3(this.status);e.clearRect(0,0,512,160);let r=!!this.say;e.font=`800 40px ${Y}`;let i=r?e.measureText(this.say).width:Math.max(e.measureText(this.name).width,0);r||(e.font=`600 28px ${Y}`,i=Math.max(i,e.measureText(t).width+28));let a=40;r&&(a=Math.min(40,17600/i),i=Math.min(i,440));let o=i+56,s=256-o/2,c=r?84:112,l=140-c;e.fillStyle=r?`#ffffff`:`rgba(16,19,25,.86)`,e.beginPath(),e.roundRect(s,l,o,c,26),e.fill(),e.beginPath(),e.moveTo(242,139),e.lineTo(270,139),e.lineTo(256,156),e.fill(),e.textAlign=`center`,e.textBaseline=`middle`,e.font=`800 ${a}px ${Y}`,e.fillStyle=r?`#14171d`:`#ffffff`,e.fillText(r?this.say:this.name,256,l+(r?45:40)),r||(e.font=`600 28px ${Y}`,e.fillStyle=n,e.fillText(t,268,l+82),e.beginPath(),e.arc(268-e.measureText(t).width/2-18,l+81,8,0,7),e.fill()),this.lt.needsUpdate=!0}drawScreen(e){let t=this.c.getContext(`2d`),n=[`#8fb7ff`,this.project.accent,`#ffb86b`,`#c9d1dc`,`#ff8fb0`];if(t.fillStyle=`#0e1219`,t.fillRect(0,0,512,296),t.fillStyle=`#1a2029`,t.fillRect(0,0,512,30),[`#ff6b5e`,`#ffc24d`,`#3fd873`].forEach((e,n)=>{t.fillStyle=e,t.beginPath(),t.arc(18+n*18,15,5,0,7),t.fill()}),t.font=`600 15px ${Y}`,t.fillStyle=`#aab4c2`,t.textAlign=`left`,t.textBaseline=`middle`,t.fillText(`${this.name} · ${this.project.name}`,78,16),this.status!==`idle`&&this.lines.length)t.font=`15px Consolas, monospace`,this.lines.slice(-11).forEach((e,n,r)=>{t.fillStyle=n===r.length-1?`#ffffff`:`#93a0b2`,t.fillText(e.slice(0,58),14,52+n*21)}),t.fillStyle=c3(this.status)[1],t.fillRect(0,292,this.status===`working`?512*(e*.35%1):512,4);else if(this.project.engine===`chatgpt`){t.fillStyle=`#f7f4ee`,t.fillRect(0,30,512,266);let e=this.made;if(e){let n=Math.min(512/e.width,266/e.height);t.drawImage(e,(512-e.width*n)/2,30+(266-e.height*n)/2,e.width*n,e.height*n)}else for(let e=0;e<7;e++){let n=p2(this.seed*13+e),r=this.time*(.08+n()*.12)+e;t.fillStyle=[`#ff4f5e`,`#ff9f1c`,`#ffd23f`,`#2ec47a`,`#2d9cdb`,`#8a5cff`][Math.floor(n()*6)],t.globalAlpha=.85,t.beginPath();let i=60+n()*390,a=75+n()*170,o=22+n()*46;e%3?t.arc(i+Math.cos(r)*24,a+Math.sin(r)*14,o,0,7):(t.save(),t.translate(i,a),t.rotate(r),t.rect(-o,-o,o*2,o*2),t.restore()),t.fill()}t.globalAlpha=1}else{let e=Math.floor(this.time*1.1);for(let r=0;r<15;r++){let i=this.code[(r+e)%40],a=44+i.ind*20;t.fillStyle=`#3c4654`,t.fillRect(16,46+r*16,12,4),i.w.forEach(([e,i])=>{t.fillStyle=n[i],t.globalAlpha=.8,t.fillRect(a,44+r*16,e*512*.8,7),a+=e*512*.8+8}),t.globalAlpha=1}}this.tex.needsUpdate=!0}};function d3(e,t,n){let r=e.c.getContext(`2d`),i=e.c.width,a=e.c.height,o=i/1280;if(r.setTransform(1,0,0,1,0,0),r.fillStyle=`#0f131a`,r.fillRect(0,0,i,a),r.setTransform(o,0,0,o,0,0),r.textBaseline=`alphabetic`,r.textAlign=`left`,e.kind===`clock`){let t=new Date;r.textAlign=`center`,r.fillStyle=`#fff`,r.font=`800 260px ${Y}`,r.fillText(t.toLocaleTimeString([],{hour:`numeric`,minute:`2-digit`}),640,430,1180),r.fillStyle=`#9fb0c5`,r.font=`600 62px ${Y}`,r.fillText(t.toLocaleDateString([],{weekday:`long`,month:`long`,day:`numeric`}),640,540),e.tex.needsUpdate=!0;return}let s=t.filter(e=>e.status===`working`).length;r.fillStyle=`#fff`,r.font=`800 58px ${Y}`,r.fillText(`Studio floor`,56,96),r.textAlign=`right`,r.font=`600 34px ${Y}`,r.fillStyle=n?`#3fd873`:`#8b95a3`,r.fillText(n?`${s} of ${t.length} working`:`Claude is not connected`,1224,92);let c=[...new Set(t.map(e=>e.project))],l=1168/Math.max(1,c.length);c.forEach((e,n)=>{let i=56+n*l;r.textAlign=`left`,r.fillStyle=e.accent,r.font=`800 40px ${Y}`,r.fillText(e.name,i,176),t.filter(t=>t.project===e).forEach((e,t)=>{let n=238+t*116,[a,o]=c3(e.status);r.fillStyle=`#19202a`,r.beginPath(),r.roundRect(i,n-36,l-28,102,16),r.fill(),r.fillStyle=o,r.beginPath(),r.arc(i+32,n,10,0,7),r.fill(),r.fillStyle=`#fff`,r.font=`700 32px ${Y}`,r.fillText(e.name,i+56,n+11),r.textAlign=`right`,r.fillStyle=o,r.font=`600 25px ${Y}`,r.fillText(a,i+l-52,n+9),r.textAlign=`left`,r.fillStyle=`#93a0b2`,r.font=`500 24px ${Y}`,r.fillText(e.status!==`idle`&&e.line||e.role,i+56,n+47,l-120)})}),e.tex.needsUpdate=!0}var f3=class extends EventTarget{items=[];#e=new Map;#t=new Map;#n=[];#r=0;constructor(e){super(),this.bridge=e,e.addEventListener(`state`,()=>{if(e.state!==`on`){for(let e of this.#t.values())e.no(Error(`The link to your PC was lost.`));this.#t.clear(),this.#n=[],this.#r=0}})}got(e){if(e.t===`gallery`)this.items=e.first?e.items:[...this.items,...e.items],this.#i();else if(e.t===`made`)this.items=[e.item,...this.items.filter(t=>t.id!==e.item.id)],this.#i();else if(e.t===`pic`){let t=e.id+(e.small?`/s`:``),n=this.#t.get(t);if(!n)return;if(!e.of){this.#a(t),n.no(Error(`That picture is no longer in the folder.`));return}n.parts.push(Uint8Array.from(atob(e.d),e=>e.charCodeAt(0))),n.parts.length===e.of&&(this.#a(t),n.ok({blob:new Blob(n.parts,{type:e.type}),full:e.full}))}}#i(){this.dispatchEvent(new Event(`change`))}#a(e){this.#t.delete(e),this.#r--,this.#o()}#o(){for(;this.#r<3&&this.#n.length;){let{key:e,id:t,small:n,ok:r,no:i}=this.#n.shift();this.bridge.send({t:`pic`,id:t,small:n})?(this.#r++,this.#t.set(e,{parts:[],ok:r,no:i})):i(Error(`Your PC is not connected.`))}}url(e,t=!1){let n=e+(t?`/s`:``),r=this.#e.get(n);return r||(r=new Promise((r,i)=>{this.#n.push({key:n,id:e,small:t,ok:r,no:i}),this.#o()}).then(async({blob:n,full:r})=>{if(t&&r){let t=await createImageBitmap(n),r=Math.min(1,384/Math.max(t.width,t.height)),i=document.createElement(`canvas`);i.width=Math.round(t.width*r),i.height=Math.round(t.height*r);let a=i.getContext(`2d`);a.imageSmoothingQuality=`high`,a.drawImage(t,0,0,i.width,i.height),t.close(),n=await new Promise(e=>i.toBlob(e,`image/webp`,.85)),this.#s(e,n)}return URL.createObjectURL(n)}),this.#e.set(n,r),r.catch(()=>this.#e.delete(n)),r)}async#s(e,t){let n=new Uint8Array(await t.arrayBuffer());if(n.length>1e5)return;let r=``;for(let e of n)r+=String.fromCharCode(e);this.bridge.send({t:`small`,id:e,d:btoa(r)})}async image(e,t=!0){let n=new Image;return n.src=await this.url(e,t),await n.decode(),n}},p3=5190,m3=`studio.code`,h3=`studio.via`,g3=[`localhost`,`127.0.0.1`].includes(location.hostname)&&[`5190`,`5173`].includes(location.port),_3=class extends EventTarget{state=`off`;workers={};remote=`off`;away=!1;site=null;chats=null;account=null;gpt=null;pictures=new f3(this);#e;#t=1500;#n=!1;start(){(g3||localStorage.getItem(m3))&&this.connect()}async look(){if(g3)return null;let e=await fetch(`/api/studio/remote`).catch(()=>null);return this.site=e?.ok?await e.json():null}async#r(){if(g3)return!1;let e=localStorage.getItem(h3)||(localStorage.getItem(m3)?`pc`:``),t=this.failed&&e===`pc`;if(e===`pc`&&!t)return!1;let n=await this.look();return!!n?.online||e===`away`&&!!n?.on}async connect(e){this.#n=!0,clearTimeout(this.timer);let t=this.#e;this.#e=null,t?.close(),this.#a(`connecting`),e&&(this.code=e);let n=this.turn=(this.turn||0)+1,r=await this.#r();if(n!==this.turn)return;let i=!1,a=this.#e=new WebSocket(r?`${location.origin.replace(`http`,`ws`)}/api/studio/remote/link`:`ws://localhost:${p3}/bridge`);this.away=r,a.onopen=()=>{i=!0,a.send(JSON.stringify({t:`hello`,code:this.code||localStorage.getItem(m3)||``}))},a.onmessage=e=>{a===this.#e&&this.#s(JSON.parse(e.data))},a.onclose=()=>{a===this.#e&&(this.failed=!i&&!r,this.state!==`code`&&this.#a(`off`),this.#n&&this.state!==`code`&&(this.timer=setTimeout(()=>this.connect(),this.#t=Math.min(2e4,this.#t*1.6))))}}send(e){return this.state===`on`&&(this.#e.send(JSON.stringify(e)),!0)}#i;async setRemote(e){let t=async e=>{let t=await fetch(`/api/studio/remote`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify({hash:e})}).catch(()=>null);if(!t?.ok)throw Error(`That did not work. Reload the page and try again.`);this.site=await t.json()};e?(await t(await new Promise((e,t)=>{this.#i=e,setTimeout(()=>t(Error(`Restart Start Studio on your PC, then try again.`)),5e3),this.send({t:`remote`,do:`prepare`})||t(Error(`Connect Claude first.`))})),this.send({t:`remote`,do:`confirm`})):(this.send({t:`remote`,do:`off`}),await t(null))}#a(e,t=``){this.state=e,this.detail=t,this.dispatchEvent(new Event(`state`))}#o(e){this.dispatchEvent(new CustomEvent(`worker`,{detail:e}))}#s(e){if(e.t===`gallery`||e.t===`made`||e.t===`pic`)this.pictures.got(e);else if(e.t===`gpt`)this.gpt=e.gpt,this.#a(`on`);else if(e.t===`chats`)this.chats=e.chats,this.dispatchEvent(new Event(`chats`));else if(e.t===`code`)this.code=``,localStorage.removeItem(m3),this.#a(`code`,e.message);else if(e.t===`welcome`){this.code&&=(localStorage.setItem(m3,this.code),``),this.failed=!1,g3||localStorage.setItem(h3,this.away?`away`:`pc`),this.remote=e.remote||`off`,this.#t=1500,this.workers=e.workers,this.account=e.account,this.gpt=e.gpt||null,this.#a(`on`);for(let t in e.workers)this.#o(t)}else if(e.t===`remote`)this.remote=e.state,this.dispatchEvent(new Event(`remote`));else if(e.t===`remotekey`)this.#i?.(e.hash);else if(e.t===`account`)this.account=e.account,this.#a(`on`);else if(e.t===`worker`)this.workers[e.id]={...this.workers[e.id],...e.data},this.#o(e.id);else if(e.t===`item`){let t=this.workers[e.id],n=t.log.findIndex(t=>t.id===e.item.id);n<0?t.log.push(e.item):t.log[n]={...t.log[n],...e.item},t.log.length>200&&t.log.shift(),this.#o(e.id)}}};function X(e,t={},...n){let r=document.createElement(e);for(let[e,n]of Object.entries(t))e===`class`?r.className=n:e.startsWith(`on`)?r.addEventListener(e.slice(2),n):e in r&&e!==`list`?r[e]=n:r.setAttribute(e,n);return r.append(...n.flat().filter(e=>e!=null&&e!==!1)),r}var v3=class{constructor(e){this.game=e;let t=this.root=document.getElementById(`ui`);this.aim=X(`div`,{id:`aim`,hidden:!0}),this.prompt=X(`div`,{id:`prompt`,hidden:!0}),this.place=X(`div`,{id:`place`}),this.toastEl=X(`div`,{id:`toast`,role:`status`,hidden:!0}),this.flashEl=X(`div`,{id:`flash`}),this.link=X(`button`,{id:`link`,hidden:!0,onclick:()=>e.open(`connect`)}),this.#n(),this.#i(),t.append(this.micEl,this.chatEl,this.flashEl,this.aim,this.prompt,this.place,this.link,this.toastEl),t.addEventListener(`keydown`,t=>{t.stopPropagation(),t.key===`Escape`&&(this.typing?this.stopTyping():this.panel?this.close():this.cover&&this.started&&e.play())}),e.bridge.addEventListener(`state`,()=>{this.showLink(),this.panel?.onstate&&this.panel.onstate()}),e.net.addEventListener(`change`,()=>this.panel?.onnet?.()),e.net.addEventListener(`over`,()=>this.over()),e.bridge.pictures.addEventListener(`change`,()=>this.panel?.onpics?.()),e.bridge.addEventListener(`chats`,()=>this.panel?.onchats?.()),e.bridge.addEventListener(`remote`,()=>this.panel?.onnet?.()),e.bridge.addEventListener(`worker`,e=>this.panel?.onworker?.(e.detail)),this.showLink()}showChips(e){let t=this.game.bank;this.chips||(this.chips=X(`div`,{id:`chips`}),this.root.append(this.chips),t.addEventListener(`change`,()=>this.showChips(!this.chips.hidden))),this.chips.hidden=!e,this.chips.textContent=`${t.shown.toLocaleString(`en-US`,{style:`currency`,currency:`USD`,maximumFractionDigits:0})} in chips`}openTable(e,t,n,r){let i=X(`section`,{class:`panel mid table`,ariaLabel:e},this.#t(e,t),n);return i.onclose=r,this.#e(i,n.querySelector(`button:not(:disabled)`)),i}showLink(){let e={on:[`Claude connected`,`#3fd873`],connecting:[`Connecting…`,`#ffb35c`],code:[`Enter your code`,`#ffb35c`],off:[`Connect Claude`,`#a3aebd`]}[this.game.bridge.state];this.link.replaceChildren(X(`i`),e[0]),this.link.firstChild.style.color=e[1]}setPrompt(e){let t=JSON.stringify(e);t!==this.pk&&(this.pk=t,this.prompt.hidden=!e,this.aim.classList.toggle(`on`,!!e),e&&this.prompt.replaceChildren(...e.map(([e,t])=>X(`span`,{},X(`kbd`,{},e),t))))}setPlace(e){e!==this.pt&&(this.pt=e,this.place.textContent=e,this.place.style.opacity=1,clearTimeout(this.ptT),this.ptT=setTimeout(()=>{this.place.style.opacity=0},3200))}toast(e,t=4){this.toastEl.textContent=e,this.toastEl.hidden=!1,clearTimeout(this.tt),this.tt=setTimeout(()=>{this.toastEl.hidden=!0},t*1e3)}flash(e){let t=this.flashEl;t.style.transition=`none`,t.style.background=e,t.style.opacity=.85,t.offsetWidth,t.style.transition=``,t.style.opacity=0}#e(e,t){this.panel?.remove(),this.panel=e,this.root.append(e),this.aim.hidden=!0,this.setPrompt(null),this.link.hidden=!0,(t||e.querySelector(`button`)).focus()}close(e=!0){let t=this.panel;t&&(this.panel=null,t.remove(),t.onclose?.(),e&&this.game.play())}#t(e,t,...n){return X(`div`,{class:`head`},X(`div`,{class:`grow`},X(`h2`,{},e),t&&X(`div`,{class:`dim`},t)),...n,X(`button`,{class:`x`,ariaLabel:`Close`,onclick:()=>this.close()},`×`))}#n(){let e=X(`div`,{class:`lines`,role:`log`,ariaLabel:`Chat`}),t=X(`input`,{type:`text`,maxLength:200,placeholder:`Say something`,ariaLabel:`Chat message`,autocomplete:`off`,onblur:()=>this.stopTyping(),onkeydown:e=>{if(e.key===`Tab`&&e.preventDefault(),e.key!==`Enter`||e.isComposing)return;let n=t.value.trim();n&&!this.game.net.say(n)?this.toast(`You are not connected right now. Try again in a moment.`):(t.value=``,this.stopTyping())}});this.chatEl=X(`div`,{id:`chat`},e,X(`div`,{class:`typebox`},t)),this.chatBox=t,this.chatLog=e,this.game.net.addEventListener(`say`,({detail:t})=>{let n=e.scrollHeight-e.scrollTop-e.clientHeight<40;for(e.append(X(`p`,{class:t.note?`note`:t.mine?`mine`:``},X(`b`,{},t.name),` ${t.text}`));e.children.length>100;)e.firstChild.remove();(n||!this.typing)&&(e.scrollTop=e.scrollHeight),t.mine||this.game.sound?.play(`plop`,.5),this.#r()})}#r(){this.chatEl.classList.add(`new`),clearTimeout(this.ct),this.ct=setTimeout(()=>this.chatEl.classList.remove(`new`),9e3)}startTyping(){let e=this.game.net;!e.on||!e.friends.size?this.toast(this.game.guest?`Nobody else is here yet.`:e.invite?`Nobody has joined yet.`:`Chat opens when friends join. Invite them from the studio computer.`):(this.typing=!0,this.chatEl.classList.add(`open`),this.chatBox.focus(),this.chatLog.scrollTop=this.chatLog.scrollHeight)}stopTyping(){this.typing&&(this.typing=!1,this.chatEl.classList.remove(`open`),this.chatBox.blur(),this.chatLog.scrollTop=this.chatLog.scrollHeight,this.chatLog.childElementCount&&this.#r())}#i(){let e=this.game.voice,t=X(`i`),n=X(`span`),r=this.micEl=X(`button`,{id:`mic`,hidden:!0,onclick:()=>e.toggle()},X(`kbd`,{},`V`),n,t),i=()=>{r.hidden=!e.possible&&!e.on,r.classList.toggle(`on`,e.live),r.setAttribute(`aria-pressed`,String(e.on)),n.textContent=e.busy?`Opening your mic…`:e.live?e.hold?`Talking`:`Mic on`:e.hold?`Hold to talk`:`Mic off`,e.live||(t.style.transform=``)};e.addEventListener(`change`,i),e.addEventListener(`level`,()=>{t.style.transform=`scale(${1+Math.min(1,e.level*2)})`}),i()}title(e){if(this.cover)return;this.started=e;let t=this.game,n=t.settings,r=t.guest,i=(e,r,i)=>X(`input`,{type:`range`,min:r,max:i,step:.05,value:n[e],ariaLabel:e,oninput:n=>t.set(e,+n.target.value)}),a=r&&!e&&X(`input`,{type:`text`,maxLength:20,placeholder:`Your nickname`,ariaLabel:`Your nickname`,autocomplete:`off`,onkeydown:e=>{e.key===`Enter`&&o.click()}}),o=X(`button`,{class:`btn go`,onclick:async()=>{if(!a){t.play();return}let e=a.value.trim();if(!e)a.focus();else{o.disabled=!0;try{await t.net.join(e),t.play()}catch{o.disabled=!1}}}},e?`Keep playing`:r?`Join`:`Walk in`);this.cover=X(`div`,{class:`cover`},X(`h1`,{},e?`Paused`:`Cosmik Studio`),!e&&X(`p`,{class:`lead`},r?`You have been invited in. Pick a nickname for this visit and have a look around.`:`Your projects, each with its own room and its own team. Walk up to someone and give them work.`),X(`div`,{class:`row`},a&&X(`div`,{style:`width:240px`},a),o,!r&&X(`a`,{class:`btn`,href:`/home`},`Back to Cosmik.dev`)),X(`div`,{class:`keys`},...[[`W A S D`,`walk`],[`Shift`,`run`],[`Space`,`jump`],...r?[]:[[`Click`,`talk to someone`]],[`F`,r?`punch a worker`:`punch them`],[`E`,`use things`],[`T`,`chat with friends`],[`V`,`talk to friends`],[`0 1 2 3`,`pick a floor in the elevator`],[`Esc`,`pause`]].map(([e,t])=>X(`span`,{},X(`kbd`,{},e),t))),X(`div`,{class:`opts`},X(`span`,{},`Sound`),i(`volume`,0,1),X(`span`,{},`Friends' voices`),i(`voice`,0,1),X(`span`,{},`Voice key (V)`),X(`select`,{ariaLabel:`Voice key`,onchange:e=>t.set(`talk`,e.target.value)},...[[`toggle`,`Press to switch on and off`],[`hold`,`Hold to talk`]].map(([e,t])=>X(`option`,{value:e,selected:(n.talk||`toggle`)===e},t))),X(`span`,{},`Mouse speed`),i(`mouse`,.2,2.5),X(`span`,{},`Graphics`),X(`select`,{ariaLabel:`Graphics`,onchange:e=>t.set(`quality`,e.target.value)},...[[`auto`,`Automatic`],[`high`,`Best looking`],[`medium`,`Balanced`],[`low`,`Fastest`]].map(([e,t])=>X(`option`,{value:e,selected:n.quality===e},t))))),this.aim.hidden=!0,this.link.hidden=!0,this.setPrompt(null),this.root.append(this.cover),(a||o).focus()}playing(){this.cover&&this.chatLog.childElementCount&&this.#r(),this.cover?.remove(),this.cover=null,this.started=!0,this.panel&&this.close(!1),this.aim.hidden=!1,this.link.hidden=this.game.guest,document.activeElement?.blur()}over(){this.game.halt(),this.panel?.remove(),this.panel=null,this.cover?.remove(),this.cover=X(`div`,{class:`cover`},X(`h1`,{},`That is a wrap`),X(`p`,{class:`lead`},`This visit has ended. Ask for a new link to come back.`)),this.started=!1,this.aim.hidden=this.link.hidden=!0,this.setPrompt(null),this.root.append(this.cover)}#a(){let e=this.game.net,t=X(`div`,{class:`friends`}),n=X(`p`,{class:`err`,role:`alert`}),r=()=>{if(this.game.me.local){t.replaceChildren(X(`h3`,{},`Friends`),X(`p`,{class:`dim`},`To invite friends, open the studio on cosmik.dev.`));return}let r=!!e.invite,i=X(`button`,{class:`switch`,role:`switch`,"aria-checked":String(r),ariaLabel:`Let friends join`,onclick:async()=>{i.disabled=!0,n.textContent=``;try{await e.setInvite(!r)}catch(e){n.textContent=e.message,i.disabled=!1}}}),a=r&&X(`input`,{type:`text`,readOnly:!0,value:e.invite.link,ariaLabel:`Invite link`,onfocus:e=>e.target.select()}),o=r&&X(`button`,{class:`btn go`,onclick:async()=>{try{await navigator.clipboard.writeText(e.invite.link),o.textContent=`Copied`}catch{a.focus()}}},`Copy link`),s=[...e.friends.values()].map(e=>e.name);t.replaceChildren(...[X(`div`,{class:`row`},X(`h3`,{class:`grow`},`Let friends join`),i),r?X(`div`,{class:`row`},X(`div`,{class:`grow`},a),o):X(`p`,{class:`dim`},`Makes a temporary link. Friends can walk around with you, but cannot use Claude, see your chats or change pictures.`),r&&X(`p`,{class:`dim`},`${s.length?`Here now: ${s.join(`, `)}.`:`Nobody has joined yet.`} Switching this off ends the link and sends everyone out. It also ends by itself 10 minutes after you leave.`),n].filter(Boolean))};return r(),t.draw=r,t}#o(){let e=this.game.bridge,t=X(`div`,{class:`friends`}),n=X(`p`,{class:`err`,role:`alert`}),r=()=>{if(g3){t.replaceChildren(X(`h3`,{},`Use from other computers`),X(`p`,{class:`dim`},`To switch this on, open the studio on cosmik.dev in a browser on this PC.`));return}let i=e.state===`on`?e.remote!==`off`:!!e.site?.on,a=i||e.state===`on`&&!e.away,o=X(`button`,{class:`switch`,role:`switch`,disabled:!a,"aria-checked":String(i),ariaLabel:`Use from other computers`,onclick:async()=>{o.disabled=!0,n.textContent=``;try{await e.setRemote(!i)}catch(e){n.textContent=e.message}r()}}),s=i?e.state===`on`?e.away?`You are connected to your PC through Cosmik.dev. Switching this off ends this connection, and it can only be switched on again from your PC.`:e.remote===`on`?`On. On another computer, log in to Cosmik.dev, open the studio and type the code from the Start Studio window. This PC has to stay on and awake, with Start Studio open.`:`Connecting to Cosmik.dev…`:e.site?.online?`On, and your PC is reachable. Choose Connect Claude and type your Studio code.`:`On, but your PC cannot be reached right now. Check that it is on and awake, with Start Studio open.`:a?`Lets you give your workers jobs from any computer where you are logged in to Cosmik.dev and have typed your Studio code.`:`Switch this on from your PC, with Claude connected.`;t.replaceChildren(X(`div`,{class:`row`},X(`h3`,{class:`grow`},`Use from other computers`),o),X(`p`,{class:`dim`},s),n)};return r(),!g3&&e.state!==`on`&&e.look().then(r),t.draw=r,t}#s(e){let t=this.game.bridge,n=e?.project.engine===`chatgpt`;if(t.state===`on`&&n)return!t.gpt||!t.workers[e.id]?X(`div`,{class:`body`},X(`p`,{},`Close the Start Studio window on your PC and open it again to bring in the Graphic Studio.`)):t.gpt.signedIn===!1?X(`div`,{class:`body`},X(`p`,{},t.away?`ChatGPT is not signed in on your PC. You can only sign in from there.`:`ChatGPT is not signed in on this PC.`),!t.away&&X(`button`,{class:`btn go`,onclick:()=>{t.send({t:`signin-gpt`}),this.toast(`Finish signing in on the page that just opened.`)}},`Sign in to ChatGPT`)):null;if(t.state===`on`)return t.account?.signedIn===!1?X(`div`,{class:`body`},X(`p`,{},`The helper is running, but Claude is not signed in on this PC.`),X(`button`,{class:`btn go`,onclick:()=>{t.send({t:`signin`}),this.toast(`Finish signing in on the page that just opened.`)}},`Sign in to Claude`)):null;if(g3)return X(`div`,{class:`body`},X(`p`,{},`The helper program has stopped. Open "Start Studio" in the CosmikStudio folder and this will reconnect by itself.`),X(`div`,{},X(`button`,{class:`btn go`,onclick:()=>t.connect()},`Try again`)));let r=X(`input`,{type:`text`,placeholder:`Code from the Studio window`,autocomplete:`off`,spellcheck:!1,ariaLabel:`Code`});return X(`form`,{class:`body`,onsubmit:e=>{e.preventDefault(),r.value.trim()&&t.connect(r.value.trim())}},X(`p`,{},t.site?.on&&!t.site.online?`Your PC cannot be reached right now. Check that it is on and awake, with Start Studio open.`:`Claude works on the project files on your PC, so your PC needs to be on.`),X(`ol`,{class:`steps`},X(`li`,{},`On your PC, open "Start Studio" in the CosmikStudio folder.`),X(`li`,{},`Type the code it shows. You only do this once in each browser.`),X(`li`,{},t.site?.online?`That is it. Your PC is reachable from here.`:`If the browser asks to reach your local network, allow it.`)),t.detail&&X(`p`,{class:`err`},t.detail),X(`div`,{class:`row`},X(`div`,{class:`grow`},r),X(`button`,{class:`btn go`,disabled:t.state===`connecting`},t.state===`connecting`?`Connecting…`:`Connect`)))}openConnect(){let e=()=>{let t=this.game.bridge,n=this.#s(),r=X(`section`,{class:`panel side auto`,ariaLabel:`Claude connection`},this.#t(t.state===`on`&&!n?`Claude is connected`:`Connect Claude`),n||X(`div`,{class:`body`},X(`p`,{},`Walk up to anyone at a desk and click them to give them work.`)));return r.onstate=()=>this.#e(e(),(r.contains(document.activeElement)&&document.activeElement.tagName,null)),r},t=e();this.#e(t,t.querySelector(`input`))}openWorker(e,t){let n=e.project.engine===`chatgpt`,r=this.game.bridge,i=X(`span`,{class:`pill`}),a=X(`div`,{class:`log`,role:`log`}),o=X(`div`),s=X(`textarea`,{rows:3,placeholder:n?`What should ${e.name} make?`:`What should ${e.name} do?`,ariaLabel:`Message ${e.name}`}),c=X(`button`,{class:`btn go`},`Send`),l=X(`button`,{class:`btn`,onclick:()=>r.send({t:`stop`,id:e.id})},`Stop`),u=X(`button`,{class:`chat`,onclick:()=>{n?r.send({t:`reset`,id:e.id}):ee(!0)}}),d=X(`div`,{class:`chats`,hidden:!0}),f=null,p=X(`div`,{class:`using`,hidden:!0}),m=e=>{f=e,p.hidden=!e,p.replaceChildren(...e?[this.#c(e.id),X(`span`,{class:`grow`},`Working from this picture`),X(`button`,{type:`button`,class:`btn quiet`,onclick:()=>m(null)},`Remove`)]:[])},h=X(`form`,{class:`say`,onsubmit:t=>{t.preventDefault();let n=s.value.trim();n&&r.send({t:`say`,id:e.id,text:n,pic:f?.id})&&(s.value=``,m(null))}},p,s,X(`div`,{class:`row`,style:`justify-content:flex-end`},l,c)),g=X(`div`);s.addEventListener(`keydown`,e=>{e.key===`Enter`&&!e.shiftKey&&!e.isComposing&&(e.preventDefault(),h.requestSubmit())});let _=X(`section`,{class:`panel side`,ariaLabel:e.name},this.#t(e.name,`${e.role}, ${e.project.name}`,i),u,d,a,o,g,h),v=new Map,y=e=>{if(e.kind===`me`)return X(`div`,{class:`me`},e.pic&&this.#c(e.pic),X(`p`,{},e.text));if(e.kind===`image`)return e.pic?X(`button`,{class:`made`,ariaLabel:`Open the picture: ${e.text}`,onclick:()=>this.openGallery(e.pic)},this.#c(e.pic,e.text)):X(`p`,{class:`note ${e.state===`bad`?`bad`:``}`},e.state===`bad`&&e.text===`Making a picture…`?`That picture was not finished.`:e.text);if(e.kind===`text`)return X(`p`,{},...e.text.split(/\*\*([^*\n]+)\*\*/).map((e,t)=>t%2?X(`strong`,{},e):e));if(e.kind===`note`)return X(`p`,{class:`note ${e.bad?`bad`:``}`},e.text);let t=e.state===`run`,n=[e.detail,e.output].filter(Boolean).join(`

`);return X(`div`,{},X(`div`,{class:`act ${t?`run`:e.state===`bad`?`bad`:``}`},X(`b`,{},t?`●`:e.state===`bad`?`✕`:`✓`),X(`span`,{},e.text)),n&&X(`details`,{},X(`summary`,{},`Details`),X(`pre`,{},n)))},b=()=>{let t=r.workers[e.id],s=r.state===`on`&&t,[c,f]=c3(s?t.status:`idle`);i.style.color=f,i.replaceChildren(X(`i`),c);let p=a.scrollHeight-a.scrollTop-a.clientHeight<60;if(s&&t.log.length){a.querySelector(`.empty`)?.remove();let e=new Set(t.log.map(e=>e.id));for(let[t,n]of v)e.has(t)||(n.el.remove(),v.delete(t));for(let e of t.log){let t=JSON.stringify(e),n=v.get(e.id);if(n?.sig===t)continue;let r=y(e);if(n){let e=n.el.querySelector(`details`)?.open;n.el.replaceWith(r),e&&r.querySelector(`details`)&&(r.querySelector(`details`).open=!0)}else a.append(r);v.set(e.id,{el:r,sig:t})}}else v.clear(),a.replaceChildren(X(`p`,{class:`empty`},s&&n?`${e.name} is free. Describe a picture and ChatGPT makes it, usually in under a minute. Everything is kept in the gallery.`:s?`${e.name} is free. Whatever you ask for is done for real in the ${e.project.name} files on your PC.`:`${e.name} has nothing to show until ${n?`your PC`:`Claude`} is connected.`));p&&(a.scrollTop=a.scrollHeight);let m=JSON.stringify(s?t.asks:[]);m!==o.sig&&(o.sig=m,o.replaceChildren(...(s?t.asks:[]).map(t=>X(`div`,{class:`ask`},X(`strong`,{},t.title),X(`pre`,{},t.text),X(`div`,{class:`row`},X(`button`,{class:`btn go`,onclick:()=>r.send({t:`answer`,id:e.id,ask:t.id,allow:!0})},`Allow once`),X(`button`,{class:`btn`,onclick:()=>r.send({t:`answer`,id:e.id,ask:t.id,allow:!1})},`No`)))))),l.hidden=!s||t.status===`idle`||t.status===`error`,u.hidden=!s||!d.hidden||n&&!t.log.length,u.disabled=s&&(t.status===`working`||t.status===`waiting`),u.title=u.disabled?`You can switch chats when this work is done.`:``,u.replaceChildren(X(`span`,{class:`dim`},`Chat`),X(`strong`,{},s&&t.chat?.title||(s&&t.log.length?`This conversation`:`New conversation`)),X(`span`,{class:`more`},n?`Start a new one`:`Change`))},x=()=>{let t=this.#s(e);g.replaceChildren(...t?[t]:[]),h.hidden=!!t||!d.hidden,t&&ee(!1),b()},S=X(`input`,{type:`text`,placeholder:`Search your chats`,ariaLabel:`Search your chats`,autocomplete:`off`,oninput:()=>D()}),C=X(`div`,{class:`found`}),w=X(`div`,{class:`tabs`,role:`group`,ariaLabel:`Which chats to show`}),T=()=>{let e=localStorage.getItem(`studio.chatview`);return e?e===`pinned`:(r.chats||[]).some(e=>e.pinned)};d.append(X(`div`,{class:`row`},X(`div`,{class:`grow`},S),X(`button`,{class:`btn`,onclick:()=>ee(!1)},`Cancel`)),w,C);let E=e=>{let t=(Date.now()-e)/6e4;return t<2?`active just now`:t<60?`${Math.round(t)} min ago`:t<1440?`${Math.round(t/60)} h ago`:new Date(e).toLocaleDateString([],{month:`short`,day:`numeric`})},D=()=>{let t=S.value.trim().toLowerCase(),n=(r.chats||[]).filter(e=>e.title.toLowerCase().includes(t)),i=Object.fromEntries(this.game.workers.map(e=>[e.project.id,e.project.name])),a=r.workers[e.id]?.chat?.id,o=t=>{let n=this.game.workers.filter(e=>r.workers[e.id]?.chat?.id===t.id).map(e=>e.name);return X(`div`,{class:`pickrow ${t.id===a?`cur`:``}`},X(`button`,{class:`grow pickme`,onclick:()=>{r.send({t:`use`,id:e.id,chat:t.id}),ee(!1)}},X(`strong`,{},t.title),X(`span`,{},[i[t.project],E(t.at),n.length&&`open with ${n.join(`, `)}`].filter(Boolean).join(`, `))),!s&&t.pinned&&X(`span`,{class:`pin`},`Pinned`))},s=T(),c=(r.chats||[]).filter(e=>e.pinned).length,l=n.filter(e=>e.pinned),u=s?[]:n.filter(e=>!e.pinned),d=C.scrollTop;w.replaceChildren(...[[`pinned`,`Pinned${c?` (${c})`:``}`],[`all`,`All chats`]].map(([e,t])=>X(`button`,{"aria-pressed":String(s===(e===`pinned`)),onclick:()=>{localStorage.setItem(`studio.chatview`,e),D(),C.scrollTop=0,w.children[e===`pinned`?0:1].focus()}},t))),C.replaceChildren(...[!t&&X(`button`,{class:`btn`,onclick:()=>{r.send({t:`reset`,id:e.id}),ee(!1)}},`Start a new conversation`),!s&&l.length&&X(`h3`,{},`Pinned`),...l.map(o),u.length&&X(`h3`,{},l.length?`Other chats`:`Your chats`),...u.map(o),!(l.length+u.length)&&X(`p`,{class:`dim`},r.chats?s&&!c?`Nothing is pinned yet. Pin a chat in the Claude app and it shows up here.`:s&&n.length?`No pinned chat matches that. Try All chats.`:`No chats match that.`:`Loading your chats…`)].filter(Boolean)),C.scrollTop=d},ee=e=>{d.hidden!==!e&&(d.hidden=!e,a.hidden=o.hidden=h.hidden=e,u.hidden=e,e?(S.value=``,D(),r.send({t:`chats`}),S.focus()):(a.scrollTop=a.scrollHeight,b(),r.state===`on`&&s.focus()))};_.onchats=()=>{d.hidden||D()},_.onworker=t=>{t===e.id&&b()},_.onstate=x,t&&m(t),x(),this.#e(_,h.hidden?g.querySelector(`input`):s),a.scrollTop=a.scrollHeight}#c(e,t=``,n=!0){let r=X(`img`,{alt:t,draggable:!1});return this.game.bridge.pictures.url(e,n).then(e=>{r.src=e}).catch(()=>{r.alt=`This picture could not be loaded.`}),r}openGallery(e){let t=this.game.bridge,n=t.pictures,r=X(`div`,{class:`body gallery`}),i=e=>new Date(e).toLocaleString([],{month:`short`,day:`numeric`,hour:`numeric`,minute:`2-digit`}),a=X(`input`,{type:`text`,placeholder:`Search by what you asked for`,ariaLabel:`Search pictures`,autocomplete:`off`,oninput:()=>p()}),o=X(`div`,{class:`cards`}),s=new Map,c=e||null,l=0,u=X(`section`,{class:`panel mid wide`,ariaLabel:`Gallery`},this.#t(`Gallery`,`Every picture made in the Graphic Studio.`),r),d=new IntersectionObserver(e=>{for(let t of e)t.isIntersecting&&(d.unobserve(t.target),t.target.prepend(this.#c(t.target.dataset.id)))},{root:u,rootMargin:`300px`});u.onclose=()=>d.disconnect();let f=e=>{let t=s.get(e.id);return t||(t=X(`button`,{class:`card`,onclick:()=>{l=u.scrollTop,c=e.id,h(),u.scrollTop=0}},X(`strong`,{},e.title),X(`span`,{},`${e.by}, ${i(e.at)}`)),t.dataset.id=e.id,d.observe(t),s.set(e.id,t)),t},p=()=>{let e=a.value.trim().toLowerCase(),r=n.items.filter(t=>!e||`${t.ask} ${t.by}`.toLowerCase().includes(e));o.replaceChildren(...r.length?r.map(f):[X(`p`,{class:`dim`},t.state===`on`?n.items.length?`No picture matches that.`:`Nothing has been made yet. Ask someone in the Graphic Studio for a picture.`:`Your pictures are on your PC. Connect to it to see them.`)])},m=e=>{let t=n.items.indexOf(e),r=e=>{let r=n.items[t+e];return X(`button`,{class:`btn`,disabled:!r,onclick:()=>{c=r.id,h()}},e<0?`Newer`:`Older`)},a=this.game.workers.filter(e=>e.project.engine===`chatgpt`),o=X(`button`,{class:`btn go`,onclick:async()=>{o.disabled=!0;try{let t=X(`a`,{href:await n.url(e.id),download:e.file});document.body.append(t),t.click(),t.remove()}catch(e){this.toast(e.message)}o.disabled=!1}},`Download`);return[X(`div`,{class:`row`},X(`button`,{class:`btn`,onclick:()=>{c=null,h(),u.scrollTop=l}},`All pictures`),X(`div`,{class:`grow`}),r(-1),r(1)),X(`div`,{class:`big`},this.#c(e.id,e.title,!1)),X(`div`,{},X(`p`,{class:`asked`},e.ask),X(`p`,{class:`dim`},`${e.by}, ${i(e.at)}`)),X(`div`,{class:`row wrap`},o,X(`span`,{class:`dim`},`Ask for changes:`),...a.map(t=>X(`button`,{class:`btn`,onclick:()=>{this.game.goTo(t),this.openWorker(t,e)}},t.name))),e.prompt&&X(`details`,{},X(`summary`,{},`The full description ChatGPT used`),X(`pre`,{},e.prompt))].filter(Boolean)},h=()=>{let e=c&&n.items.find(e=>e.id===c);e?r.replaceChildren(...m(e)):(c=null,r.replaceChildren(a,o),p())};u.onpics=()=>{c||p()},u.onstate=()=>{c||p()},h(),this.#e(u,c?r.querySelector(`button`):a)}openFrame(e){let t=e.data?{...e.data}:null,n={url:``,fit:`fill`,w:e.w0,h:e.h0,...e.data};n.w||=e.w0,n.h||=e.h0;let r=X(`input`,{type:`url`,placeholder:`https://…`,value:n.url,autocomplete:`off`,spellcheck:!1,ariaLabel:`Picture link`}),i=X(`p`,{class:`err`,role:`alert`}),a=X(`div`,{class:`body`,style:`padding:0`}),o=X(`button`,{class:`btn go`},`Hang it`),s={},c={},l=!!e.pic,u,d=()=>{clearTimeout(u),u=setTimeout(async()=>{await b4.put(e.id,{...n})||this.toast(`Saved in this browser only. The server could not be reached.`)},350)},f=()=>{e.data={...n},e.layout();for(let e of[`w`,`h`])s[e].textContent=`${n[e].toFixed(1)} m`,c[e].value=n[e];d()},p=(e,t,r)=>(c[e]=X(`input`,{type:`range`,min:.4,max:r,step:.05,value:n[e],ariaLabel:t,oninput:t=>{n[e]=+t.target.value,f()}}),s[e]=X(`span`,{},`${n[e].toFixed(1)} m`),[X(`span`,{},t),c[e],s[e]]),m=X(`div`,{class:`seg`,role:`group`,ariaLabel:`How the picture fits`},...[[`fill`,`Fill frame`],[`whole`,`Show it all`],[`stretch`,`Stretch`]].map(([e,t])=>X(`button`,{type:`button`,"aria-pressed":String(n.fit===e),onclick:t=>{n.fit=e,[...m.children].forEach(e=>e.setAttribute(`aria-pressed`,String(e===t.target))),f()}},t)));a.append(m,X(`div`,{class:`sizes`},...p(`w`,`Width`,4),...p(`h`,`Height`,3)),X(`div`,{class:`row`},X(`button`,{type:`button`,class:`btn`,onclick:()=>{let t=e.pic?.canvas;if(!t)return;let r=t.width/t.height,i=n.w*n.h;n.w=Math.min(4,Math.max(.4,Math.sqrt(i*r))),n.h=Math.min(3,Math.max(.4,n.w/r)),n.w=Math.min(4,n.h*r),f()}},`Shape frame to picture`),X(`button`,{type:`button`,class:`btn`,onclick:()=>{n.w=e.w0,n.h=e.h0,f()}},`Original size`)),X(`div`,{},X(`button`,{type:`button`,class:`btn quiet`,onclick:()=>{e.set(null),b4.put(e.id,{url:``}),this.close()}},`Take the picture down`))),a.hidden=!l;let h=X(`form`,{class:`body`,noValidate:!0,onsubmit:async s=>{s.preventDefault();let c=r.value.trim();if(c){/^[a-z]+:/i.test(c)||(c=`https://${c}`),i.textContent=``,o.disabled=!0,o.textContent=`Loading…`;try{n.url=c,await e.set({...n}),l=!0,a.hidden=!1,d()}catch(r){i.textContent=r.message,n.url=t?.url||``,t?.url&&e.set(t).catch(()=>{})}o.disabled=!1,o.textContent=`Hang it`}}},X(`div`,{class:`row`},X(`div`,{class:`grow`},r),o),i,a);this.#e(X(`section`,{class:`panel side auto`,ariaLabel:`Picture frame`},this.#t(`Picture frame`,`Paste a link to any picture.`),h),r),r.select()}openCloset(){let e=function(e){let t=X(`div`,{class:`looks`}),n=()=>{let r=document.activeElement?.dataset?.pick;t.replaceChildren(...T3.flatMap(([t,r])=>{let i=t3.order.indexOf(r),a=t3[r];return[X(`span`,{},t),X(`div`,{class:`picks`,role:`group`,ariaLabel:t},...a.map((o,s)=>{let c=w3[r]?.[s],l=X(`button`,{type:`button`,class:c?`word`:`dab`,"aria-pressed":String(e.look[i]===s),ariaLabel:c||`${t} ${s+1} of ${a.length}`,style:c?``:`background:${o}`,onclick:()=>{let t=[...e.look];t[i]=s,e.set(t),n()}},c||``);return l.dataset.pick=`${r}${s}`,l}))]})),r&&t.querySelector(`[data-pick="${r}"]`)?.focus()};return n(),{rows:t,shuffle:()=>{e.set(r3()),n()}}}(this.game.wardrobe),t=this.game.preview=new C3(this.game.wardrobe),n=X(`section`,{class:`panel side auto closet`,ariaLabel:`Closet`},this.#t(`Closet`,`This is you. Friends see you like this too. Drag to turn.`),X(`div`,{class:`body`},X(`div`,{class:`dressing`},t.el,e.rows),X(`div`,{class:`row`},X(`button`,{class:`btn go`,onclick:()=>this.close()},`Done`),X(`button`,{class:`btn`,onclick:e.shuffle},`Surprise me`))));n.onclose=()=>{this.game.preview=null,t.stop()},this.#e(n,null)}openOverview(){this.game.bridge;let e=X(`div`,{class:`body`}),t=this.#a(),n=this.#o(),r=X(`section`,{class:`panel mid`,ariaLabel:`Studio computer`},this.#t(`Studio computer`,`Pick someone to walk over and talk to them.`),e,t,n);r.onnet=()=>{t.draw(),n.draw()};let i=()=>{let t=[...new Set(this.game.workers.map(e=>e.project))],n=this.#s();e.replaceChildren(X(`div`,{class:`team`},...t.map(e=>X(`div`,{},X(`h3`,{},e.name),...this.game.workers.filter(t=>t.project===e).map(e=>{let[t,n]=c3(e.status);return X(`button`,{class:`mate`,onclick:()=>{this.game.goTo(e),this.openWorker(e)}},X(`span`,{class:`pill`,style:`float:right;color:${n}`},X(`i`),t),X(`strong`,{},e.name),X(`span`,{},e.status!==`idle`&&e.line||e.role))})))),...n?[X(`div`,{},X(`button`,{class:`btn go`,onclick:()=>this.openConnect()},`Connect Claude`))]:[],X(`div`,{},X(`button`,{class:`btn`,onclick:()=>this.openGallery()},`Open the picture gallery`)))};r.onworker=i,r.onstate=()=>{i(),n.draw()},i(),this.#e(r)}},y3=`studio.look`,b3=class extends EventTarget{constructor(){super();let e;try{e=n3(JSON.parse(localStorage.getItem(y3)))}catch{}this.look=e||r3(),e||this.#e()}#e(){localStorage.setItem(y3,JSON.stringify(this.look))}set(e){this.look=e,this.#e(),this.dispatchEvent(new Event(`change`))}},x3=1.62,S3=-.38,C3=class{#e=null;#t=0;#n=0;#r=null;constructor(e){this.w=e;let t=this.el=X(`canvas`,{width:420,height:640,class:`you`,role:`img`,ariaLabel:`Your character`});this.scene=new yi,this.scene.background=new U(`#1e242e`),this.cam=new hm(24,.65625,.1,20),this.cam.position.set(0,1.25,4.75),this.cam.lookAt(0,.98,0);let n=new bm(`#fff3e2`,1.5);n.position.set(2,3,4),this.scene.add(new rm(`#eaf4ff`,`#8d93a5`,1),n),this.dress=()=>{this.#i();let t=this.#e=o3(a3(e.look,`#ffffff`));t.root.position.y=.94,t.L[0].rotation.z=-.12,t.R[0].rotation.z=.12,this.scene.add(t.root)},this.dress(),e.addEventListener(`change`,this.dress),t.addEventListener(`pointerdown`,e=>{this.#r=e.clientX,t.setPointerCapture(e.pointerId)}),t.addEventListener(`pointermove`,e=>{this.#r!==null&&(this.#n+=(e.clientX-this.#r)*.012,this.#r=e.clientX)}),t.addEventListener(`pointerup`,()=>{this.#r=null})}#i(){this.#e&&(this.scene.remove(this.#e.root),this.#e.root.traverse(e=>{e.geometry?.dispose(),e.skeleton?.dispose()}))}draw(e,t,n){this.#r===null&&(this.#t+=t),this.#e.root.rotation.y=Math.PI+this.#n+Math.sin(this.#t*.8)*.75,this.scene.environment=n,this.scene.environmentIntensity=.35;let r=e.getSize(this.size||=new B),i=e.getPixelRatio(),a=Math.min(1,r.x*i/420,r.y*i/640),o=Math.floor(420*a),s=Math.floor(640*a);e.setRenderTarget(null),e.setViewport(0,0,o/i,s/i),e.setScissor(0,0,o/i,s/i),e.setScissorTest(!0),e.render(this.scene,this.cam),e.setScissorTest(!1),e.setViewport(0,0,r.x,r.y),this.el.getContext(`2d`).drawImage(e.domElement,0,e.domElement.height-s,o,s,0,0,420,640)}stop(){this.w.removeEventListener(`change`,this.dress),this.#i(),this.#e=null}},w3={hairstyle:[`Short`,`Long`,`Bun`,`Beard`,`Curly`],cut:[`Plain`,`Hoodie`],extra:[`Nothing`,`Headphones`,`Glasses`]},T3=[[`Skin`,`skin`],[`Hair`,`hairstyle`],[`Hair color`,`hair`],[`Eyes`,`eyes`],[`Top`,`cut`],[`Top color`,`top`],[`Pants`,`legs`],[`Shoes`,`shoes`],[`Extra`,`extra`]],E3=V,e6=Math.PI*2,t6=(e,t,n,r)=>{for(let i=0;i<22;i++){let a=i*2.4,o=n+(r-n)*i/21;e.cyl(`metal`,`#dfe5ea`,.001,.011,.075,Math.sin(a)*(t+.03),o,Math.cos(a)*(t+.03),7,a,Math.PI/2)}},n6=[{name:`Spiked bat`,verb:`Swing`,kind:`swing`,reach:3,power:1.4,hurt:2,wait:.5,sound:`punch`,build:e=>{e.cyl(`satin`,`#b97a45`,.052,.021,.8,0,.34,0,16).sph(`satin`,`#b97a45`,.052,0,.74,0,1,.5,1).cyl(`matte`,`#23262b`,.026,.024,.24,0,0,0,12).sph(`satin`,`#8a5730`,.034,0,-.13,0,1,.5,1),t6(e,.045,.42,.72)}},{name:`Blaster`,verb:`Shoot`,kind:`gun`,reach:60,power:1.15,hurt:1,wait:.28,sound:`shot`,tip:[0,.075,-.33],build:e=>{e.rbox(`satin`,`#6b4226`,.04,.15,.06,.015,0,-.03,.02,0,.25).rbox(`metal`,`#aab3bd`,.042,.07,.2,.012,0,.07,-.06).cyl(`metal`,`#c9a24b`,.036,.036,.08,0,.068,-.06,12,0,Math.PI/2).cyl(`metal`,`#8f98a3`,.017,.017,.2,0,.078,-.23,12,0,Math.PI/2).box(`satin`,`#ff5a3c`,.008,.018,.012,0,.103,-.32).box(`metal`,`#8f98a3`,.012,.03,.02,0,.115,.035).geo(`metal`,`#8f98a3`,new hf(.022,.005,6,14),0,.015,-.045,Math.PI/2)}},{name:`Big hammer`,verb:`Smash`,kind:`smash`,reach:3.4,power:1.2,hurt:3,wait:.9,sound:`boom`,build:e=>{e.cyl(`satin`,`#8a5730`,.022,.022,.95,0,.32,0,12).cyl(`matte`,`#23262b`,.026,.026,.22,0,0,0,12).cyl(`satin`,`#e23b3b`,.12,.12,.26,0,.8,0,24,0,Math.PI/2);for(let t of[-1,1])e.cyl(`satin`,`#ffd14c`,.135,.135,.06,0,.8,t*.15,24,0,Math.PI/2)}},{name:`Boxing glove launcher`,verb:`Launch`,kind:`glove`,reach:10,power:1.4,hurt:2,wait:.75,sound:`spring`,tip:[0,.07,-.34],build:e=>{e.rbox(`satin`,`#23262b`,.045,.15,.06,.015,0,-.03,.02,0,.2).rbox(`satin`,`#3478d8`,.1,.11,.3,.03,0,.075,-.07).cyl(`metal`,`#c6ccd2`,.06,.06,.04,0,.075,-.23,16,0,Math.PI/2)}},{name:`Rubber chicken`,verb:`Slap`,kind:`swing`,reach:2.8,power:.75,hurt:.5,wait:.35,sound:`squeak`,build:e=>{e.cap(`satin`,`#ffd84a`,.018,.12,0,0,0).geo(`satin`,`#ffd84a`,new mf(.075,16,12).scale(.9,1.7,.9),0,.2,0).cap(`satin`,`#ffd84a`,.026,.17,0,.39,-.01,0,-.15).sph(`satin`,`#ffd84a`,.045,0,.51,-.03).cyl(`satin`,`#ff8a2a`,.001,.02,.07,0,.505,-.1,8,0,-Math.PI/2);for(let t=0;t<3;t++)e.sph(`satin`,`#e2372f`,.018,0,.56-t*.006,-.05+t*.024);for(let t of[-1,1])e.sph(`satin`,`#14171d`,.008,t*.036,.525,-.055).geo(`satin`,`#f4c52f`,new mf(.05,10,8).scale(.35,1.3,.8),t*.068,.2,0).cyl(`satin`,`#ff8a2a`,.008,.008,.12,t*.02,-.1,0,8)}},{name:`Confetti bazooka`,verb:`Fire`,kind:`rocket`,reach:45,power:1.3,hurt:5,wait:1.1,sound:`launch`,tip:[0,.13,-.6],build:e=>{e.cyl(`satin`,`#8a5cff`,.085,.085,.95,0,.13,-.1,24,0,Math.PI/2).cyl(`satin`,`#ffd14c`,.11,.09,.1,0,.13,-.57,24,0,-Math.PI/2).cyl(`satin`,`#ffd14c`,.09,.105,.08,0,.13,.38,24,0,-Math.PI/2).cyl(`matte`,`#0d0e12`,.078,.078,.012,0,.13,-.618,24,0,Math.PI/2).rbox(`satin`,`#23262b`,.04,.14,.05,.015,0,-.01,0).rbox(`satin`,`#23262b`,.04,.1,.05,.015,0,.01,-.28),[`#ff4f5e`,`#4cc8ff`,`#7ee08a`].forEach((t,n)=>e.cyl(`satin`,t,.0875,.0875,.05,0,.13,.2-n*.22,24,0,Math.PI/2))}}],r6=e=>{let t=new l2;return n6[e].build(t),t.build({cast:!1})};function i6(e,t,n,r,i,a,o=!1){for(let s=.1;s<a;s+=.1){let a=t+r*s,c=n+i*s;for(let t of e){if(t.off||o&&t.clear)continue;let e=a-t.x,n=c-t.z;if(!(Math.abs(e)>t.r||Math.abs(n)>t.r)&&Math.abs(e*t.c-n*t.s)<t.hw&&Math.abs(e*t.s+n*t.c)<t.hd)return s}}return a}var a6={x0:8.1,x1:11.1},o6=5,s6=11.45,c6=-31.6,l6=-37.4,u6=3.3,d6=(a6.x0+a6.x1)/2,f6=class{held=-1;open=0;#e=0;#t=0;#n=9;#r=0;#i=[];#a=[];#o=[];#s=[];constructor(e,t,n,r,i){this.world=t,this.lamp=e.lamp,this.home=e.lamp.position.clone(),this.frame=n,this.frameAt=n.group.position.clone();let{k:a}=e,o=a6.x1-a6.x0,s=new l2;s.box(`matte`,r,o,i,.2,0,i/2,0);for(let e=0;e<15;e++)s.box(`satin`,(e+104)%2?`#6e4a30`:`#7b5437`,.12,i,.05,e*.2-1.4,i/2,.13);this.door=s.build(),this.door.position.set(d6,0,-31),t.scene.add(this.door),a.solid(o,.24,d6,-31),this.gate=t.colliders.at(-1),this.gate.wall=!0,this.group=new di,this.group.visible=!1,t.scene.add(this.group),this.#c(t),this.rack=n6.map((e,n)=>this.#l(n,t)),this.hand=n6.map((e,t)=>{let n=r6(t);return n.visible=!1,n});let c=this.fx=new di;t.root.add(c);let l=new l2;l.sph(`satin`,`#e23b3b`,.13,0,0,-.06,1,.95,1.15).sph(`satin`,`#e23b3b`,.06,.11,.02,0,.8,.8,1.4).cyl(`satin`,`#ffffff`,.085,.085,.07,0,0,.1,20,0,Math.PI/2),this.glove=()=>{let e=this.gloveOf.clone(),t=new G(new iu(.018,.018,1,8).rotateX(Math.PI/2).translate(0,0,.5),new Tf({color:`#c6ccd2`,metalness:.9,roughness:.3}));return e.add(t),e.spring=t,e},this.gloveOf=l.build({cast:!1});let u=this.gloveOf.clone();u.position.set(0,.075,-.36),this.hand[3].add(u),this.mine=u;let d=this.gloveOf.clone();d.position.copy(u.position),this.rack[3].add(d),this.paper=new ll(new df(.07,.05),new xs({side:2}),220),this.paper.frustumCulled=!1,this.paper.count=0,c.add(this.paper),this.line=new iu(.012,.012,1,6).rotateX(Math.PI/2).translate(0,0,-.5),this.hot=new xs({color:new U(3,2.1,.7)}),this.shell=new mf(.08,12,10),t.updates.push(e=>this.#u(e))}#c(e){let t=new l2(e.colliders),n=8.225,r=6.449999999999999;t.walls=!0,t.box(`satin`,`#23262c`,6.85,.04,6.499999999999997,n,-.015,-34.25).box(`matte`,`#1b1e23`,6.85,.1,6.599999999999997,n,3.3499999999999996,-34.25),t.box(`matte`,`#2d323a`,r,u6,.12,n,u6/2,l6).solid(6.85,.24,n,l6);for(let e of[o6,s6])t.box(`matte`,`#2d323a`,.12,u6,6.399999999999997,e,u6/2,-34.3).solid(.24,6.499999999999997,e,-34.2);t.box(`matte`,`#2d323a`,a6.x0-o6,u6,.1,(o6+a6.x0)/2,u6/2,c6).box(`matte`,`#2d323a`,s6-a6.x1,u6,.1,(s6+a6.x1)/2,u6/2,c6).solid(a6.x0-o6,.6,(o6+a6.x0)/2,-31.400000000000002).solid(s6-a6.x1,.6,(s6+a6.x1)/2,-31.400000000000002),t.walls=!1;for(let e=0;e<4;e++)t.box(`metal`,`#5a626d`,r,.05,.02,n,.5+e*.85,-37.33);for(let e=0;e<=6;e++)t.box(`satin`,`#20242a`,.05,u6,.05,5.1+6.249999999999999*e/6,u6/2,-37.32);t.glow=2;for(let e of[5.08,11.37])t.box(`glow`,`#ff5a3c`,.03,.04,5.599999999999997,e,.12,-34.5);t.box(`glow`,`#ff5a3c`,6.249999999999999,.04,.03,n,.12,-37.309999999999995),t.glow=1.5;for(let e of[6.625,9.825])t.rbox(`glow`,`#fff1dc`,.2,.03,4.1999999999999975,.01,e,3.28,-34.5);t.glow=0,t.rbox(`satin`,`#4a5a3a`,1.5,.75,.8,.03,n,.375,-34.7).solid(1.5,.8,n,-34.7);for(let e of[-1,1])t.box(`metal`,`#1d2025`,.06,.77,.82,n+e*.5,.385,-34.7).box(`metal`,`#c9a24b`,.1,.06,.03,n+e*.5,.6,-34.29);this.group.add(t.build({cast:!1}));let i=(e,t,n,r)=>{let i=f2(e,n,r);i.applyMatrix4(t),this.group.add(i)};this.say=i,i(`THE ARMORY`,J(n,2.92,-37.269999999999996),.36,{color:`#ffb36b`,glow:1.3}),i(`HR DOES NOT KNOW`,J(n,.4,-34.29),.13,{color:`#e9e2cf`})}#l(e,t){let n=e===2?`l`:e===5?`r`:``,r={0:0,1:1,3:2,4:3}[e],i=n6[e],a=!!i.tip,o=5.95+r*1.52,s=n===`l`?J(5.07,0,-34.7,Math.PI/2):n===`r`?J(11.379999999999999,0,-34.7,-Math.PI/2):J(o,0,-37.33),c=e===5?1.5:1.3,l=new l2;l.m=s.clone(),l.rbox(`satin`,`#3c2719`,c,1.35,.05,.03,0,1.6,.03).box(`metal`,`#c9a24b`,.12,.03,.1,a?e===3?.24:-.08:0,a?1.52:1.28,.1),l.glow=1.8,l.box(`glow`,`#ffd9a6`,c-.2,.03,.05,0,2.31,.08),l.glow=0,this.group.add(l.build({cast:!1})),this.say(i.name,s.clone().multiply(J(0,1.05,.065)),.13,{color:`#f2e6cf`,width:c-.15});let u=r6(e);u.applyMatrix4(s.clone().multiply(a?J(e===5?.1:e===3?.24:-.1,1.55,.18,Math.PI/2):J(0,e===4?1.42:1.3,.16,e===2?Math.PI/2:0))),(e===1||e===3)&&u.scale.setScalar(1.35),this.group.add(u);let d=this,f=new E3(0,1.6,.1).applyMatrix4(s);return t.interact.push({at:f,reach:3,aim:.8,when:e=>e.z<-31,get label(){return d.held===e?`Put the ${i.name.toLowerCase()} back`:`Take the ${i.name.toLowerCase()}`},use:()=>{t.sound(`clank`,f),this.take(this.held===e?-1:e)}}),u}take(e){let{golf:t}=this.world;e>=0&&t?.held&&(t.held=!1,t.rack.visible=!0),this.held=e,this.#t=0,this.#n=9,this.rack.forEach((t,n)=>{t.visible=n!==e}),this.world.emit({k:`hold`,n:e}),e>=0&&this.world.toast(`${n6[e].name}: click to ${n6[e].verb.toLowerCase()}, Q to put it away.`)}get inside(){return this.world.player.z<-31&&this.world.player.x<200&&this.world.player.x>4.7&&this.world.player.x<11.75}#u(e){let t=this.world.player,n=(e,t,n)=>e>a6.x0-.4&&e<a6.x1+.4&&Math.abs(t+31.2)<n,r=this.open;this.#e=n(t.x,t.z,.95)&&t.z>-31&&t.vz<-1.2?this.#e+e:0;let i=this.world.others?.()||[];this.#e>.18||t.z<-31.2&&n(t.x,t.z,1.9)||i.some(e=>n(e.x,e.z,.75))?this.#r=1.6:n(t.x,t.z,1.7)&&this.open>0?this.#r=Math.max(this.#r,.4):this.#r-=e;let a=!n(t.x,t.z,.75),o=+(this.#r>0||!a&&this.open>0);if(this.open=Math.max(0,Math.min(1,this.open+Math.sign(o-this.open)*e/1.1)),Math.abs(o-this.open)<.001&&(this.open=o),(r===0&&this.open>0||r===1&&this.open<1)&&this.world.sound(`grind`,new E3(d6,1,-31)),this.open!==r||!this.placed){this.placed=!0;let e=fn.smoothstep,t=-.36*e(this.open,0,.28),n=-3*e(this.open,.25,1);this.door.position.set(d6+n,0,-31+t),this.frame.group.position.copy(this.frameAt).add(new E3(n,0,t)),this.frame.off=this.open>0,this.gate.off=this.open>.75}this.group.visible=this.open>0||this.inside;let s=+!!this.inside;this.lampU=(this.lampU??0)+(s-(this.lampU??0))*Math.min(1,e*5),this.lamp.position.lerpVectors(this.home,new E3(8.225,2.6,-34.2),this.lampU)}attack(e,t,n,r){if(this.held<0||this.#t>0)return;let i=n6[this.held],{world:a}=this;this.#t=i.wait,this.#n=0;let o=Math.min(1.4,i.power*(r?1.15:1)),s=e.position.clone(),c=e.getWorldDirection(new E3),l=new E3(c.x,0,c.z).normalize(),u=new E3;if(!i.tip){a.play(`swing`),a.emit({k:`swing`}),this.#f(i.kind===`smash`?.26:.13,()=>{let e=0;i.kind===`smash`&&(this.#p(s.clone().addScaledVector(l,1.3).setY(a.player.y+.1),26,3,[`#ffd14c`,`#e23b3b`,`#ffffff`]),a.play(`boom`,.7),a.shake(.3));let r=t.map(e=>{let t=e.where(u),n=t.x-s.x,r=t.z-s.z,i=Math.hypot(n,r)||1;return{x:e,d:i,dx:n/i,dz:r/i,y:Math.abs(t.y-a.player.y),dot:(n*l.x+r*l.z)/i}}).filter(e=>e.d<i.reach&&e.y<2.2&&e.dot>(i.kind===`smash`?.1:.7)&&i6(a.walls,s.x,s.z,e.dx,e.dz,e.d)>=e.d).sort((e,t)=>e.d-t.d);for(let t of i.kind===`smash`?r:r.slice(0,1))n(t.x,i.kind===`smash`?new E3(t.dx,0,t.dz):l,o)&&e++;a.rage.swung(s,c,i.reach,i.hurt,i.kind===`smash`?1.5:0)&&(e++,a.shake(.12)),e&&i.sound!==`boom`?a.play(i.sound):i.sound===`squeak`&&a.play(`squeak`,.5)});return}let d=Math.hypot(c.x,c.z)||.001,f=Math.min(i.reach,i6(a.walls,s.x,s.z,c.x/d,c.z/d,i.reach*d,!0)/d);c.y<0&&(f=Math.min(f,(s.y-.03)/-c.y)),c.y>0&&(f=Math.min(f,Math.max(.1,4.5-s.y)/c.y));let p=null;for(let e of t){let t=e.where(u).setY(u.y+.25).sub(s),n=t.dot(c);n>.3&&n<f&&Math.sqrt(Math.max(0,t.lengthSq()-n*n))<.5&&(f=n,p=e)}let m=a.rage.ray(s,c,f);m&&(f=m.d,p=null);let h=s.clone().addScaledVector(c,f),g=this.hand[this.held].localToWorld(new E3(...i.tip));a.play(i.sound),a.shake(i.kind===`rocket`?.18:.06),a.emit({k:`shot`,b:[h.x-a.floorX(),h.y,h.z].map(e=>Math.round(e*100)/100)}),this.#d(this.held,g,h,()=>{if(i.kind!==`rocket`)m&&a.rage.strike([m.i],i.hurt,l),p&&(n(p,l,o),i.kind===`glove`&&a.play(`punch`));else{a.rage.strike(a.rage.around(h,2.6),i.hurt,l);for(let e of t){let t=e.where(u),r=t.x-h.x,i=t.z-h.z,s=Math.hypot(r,i);s<4&&(e===p||i6(a.walls,h.x-c.x*.25,h.z-c.z*.25,r/(s||1),i/(s||1),s,!0)>=s-.3)&&n(e,s>.3?new E3(r/s,0,i/s):l,o)}}},!0)}seen(e,t,n){n6[e]?.tip&&(this.world.sound(n6[e].sound,t),this.#d(e,t,n,()=>{},!1))}#d(e,t,n,r,i){let a=n6[e].kind,o=t.distanceTo(n),s=()=>{r(),a===`rocket`?(this.#p(n,90,6.5),this.world.sound(`boom`,n)):a===`gun`&&this.#p(n,6,2,[`#ffd14c`,`#ff8a5c`])};if(a===`gun`){let e=new G(this.line,this.hot);e.position.copy(t),e.lookAt(t.clone().multiplyScalar(2).sub(n)),e.scale.z=o,this.fx.add(e),this.#o.push({m:e,t:.07}),s();return}let c=a===`glove`?this.glove():new G(this.shell,this.hot);c.position.copy(t),c.lookAt(t.clone().multiplyScalar(2).sub(n)),this.fx.add(c),this.#a.push({m:c,from:t,to:n,far:o,t:0,speed:a===`glove`?26:24,back:a===`glove`,end:s,mine:i})}#f(e,t){this.#i.push({t:e,fn:t})}#p(e,t,n,r=[`#ff4f5e`,`#ff9f1c`,`#ffd23f`,`#2ec47a`,`#2d9cdb`,`#8a5cff`,`#ff7ab8`]){for(let i=0;i<t;i++){let t=Math.random()*e6,a=Math.random();this.#s.push({p:e.clone(),v:new E3(Math.cos(t)*a,.3+Math.random()*.9,Math.sin(t)*a).multiplyScalar(n*(.5+Math.random()*.6)),s:Math.random()*9+4,t:0,life:n>5?2.6:.8,c:new U(r[i%r.length])})}this.#s.length>220&&this.#s.splice(0,this.#s.length-220)}pose(e,t,n){if(this.hand.forEach((e,t)=>{e.visible=n&&t===this.held}),!n||this.held<0)return;let r=n6[this.held],i=this.#n,a=this.hand[this.held],o=fn.smoothstep;if(r.tip){let n=Math.max(0,1-i/.22)*(r.kind===`rocket`?.16:.09);e.position.set(r.kind===`rocket`?.27:.23,(r.kind===`rocket`?-.36:-.27)+Math.sin(t)*.01,-.5+n),e.rotation.set(n*2.6,.05,0),a.position.set(0,.02,-.03),a.rotation.set(0,0,0),this.mine.visible=!this.#a.some(e=>e.back&&e.mine);return}let s=r.kind===`smash`?.26:.13,c=o(i,0,s*.55)*(1-o(i,s*.55,s)),l=o(i,s*.55,s)*(1-o(i,s+.08,s+.32));e.position.set(.34-.24*l,-.36+.2*c+.06*l+Math.sin(t)*.012,-.55-.18*l),e.rotation.set(.12+.35*c-.2*l,.2+.1*l,-.12+.2*l),a.position.set(0,.03,-.01),a.rotation.set(-.15+.45*c-1.1*l,0,.3*l)}#m=new ui;update(e){this.#t-=e,this.#n+=e,this.world.golf.held&&this.held>=0&&this.take(-1);for(let t of this.#i.splice(0))t.t-=e,t.t<=0?t.fn():this.#i.push(t);this.#o=this.#o.filter(t=>(t.t-=e,t.t>0||(this.fx.remove(t.m),!1))),this.#a=this.#a.filter(t=>{t.t+=e;let n=t.t*t.speed/Math.max(t.far,.01);n>=1&&t.end&&(t.end(),t.end=null);let r=n<1?n:t.back?2-n:-1;return r<=0?(this.fx.remove(t.m),t.m.spring&&(t.m.spring.geometry.dispose(),t.m.spring.material.dispose()),!1):(t.m.position.lerpVectors(t.from,t.to,r),t.m.spring&&(t.m.spring.scale.z=Math.max(.01,r*t.far)),!0)}),this.#s=this.#s.filter(t=>(t.t+=e)<t.life);let t=this.#m;this.#s.forEach((n,r)=>{n.v.y-=7*e,n.v.multiplyScalar(Math.max(0,1-1.9*e)),n.p.addScaledVector(n.v,e),n.p.y<.03&&(n.p.y=.03,n.v.set(0,0,0)),t.position.copy(n.p),t.rotation.set(n.t*n.s,n.t*n.s*.7,0),t.scale.setScalar(Math.min(1,(n.life-n.t)*3)),t.updateMatrix(),this.paper.setMatrixAt(r,t.matrix),this.paper.setColorAt(r,n.c)}),this.paper.count=this.#s.length,this.#s.length&&(this.paper.instanceMatrix.needsUpdate=!0,this.paper.instanceColor.needsUpdate=!0)}},p6=3.4,m6=.028,h6=.08,g6=.9,_6=7.3,v6=[[.45,-5.2],[-.9,-4.9],[.95,-4.2],[-.2,-5.5]],y6=(e,t)=>.021*Math.sin(e*1.25+.7)*Math.cos(t*.85)+.012*Math.sin(t*1.5+e*.6),b6=(e,t)=>[(y6(e+.01,t)-y6(e-.01,t))/.02,(y6(e,t+.01)-y6(e,t-.01))/.02],x6=7.85,S6=-24.45,C6=.065,w6=3.28084,T6=e=>{let t=Math.round(e*w6);return`${t} ${t===1?`foot`:`feet`}`},E6=e=>new l2().rbox(`metal`,`#c9ced4`,.12,.028,.045,.008,.02,.016,0).box(`satin`,`#e23c46`,.004,.003,.04,0,.031,0).cyl(`metal`,`#dfe3e7`,.006,.006,e,0,.02+e/2,.01,10).cyl(`matte`,`#1d2025`,.013,.011,.26,0,.02+e-.1,.01,10).build({cast:!0}),eb=class{held=!1;on=!1;state=`ready`;power=0;charging=!1;yaw=0;putts=0;streak=0;best=+localStorage.getItem(`studio.putts`)||0;cam=null;constructor(e,t){this.world=t,this.m=e.m,this.inv=e.m.clone().invert(),this.turn=Math.atan2(e.m.elements[8],e.m.elements[10]);let{k:n}=e,r=this.g=new di;r.position.set(x6,C6,S6),e.add(r),this.at=new V,this.cup=v6[0],this.ball={x:0,z:-1.6,vx:0,vz:0};let i=new df(p6,6,36,60).rotateX(-Math.PI/2).translate(0,0,-3),a=i.attributes.position;for(let e=0;e<a.count;e++)a.setY(e,y6(a.getX(e),a.getZ(e)));i.computeVertexNormals();let o=p2(4),s=new G(i,new Tf({map:d2(680,1200,(e,t,n)=>{for(let n=0;n<12;n++)e.fillStyle=n%2?`#3f9a50`:`#489f57`,e.fillRect(0,n*100,t,100);for(let r=0;r<52e3;r++)e.fillStyle=o()>.5?`rgba(20,70,30,.16)`:`rgba(190,240,160,.10)`,e.fillRect(o()*t,o()*n,1.4,4);e.strokeStyle=`rgba(255,255,255,.10)`,e.lineWidth=1.5;for(let r=0;r<=t;r+=85)e.beginPath(),e.moveTo(r,0),e.lineTo(r,n),e.stroke();for(let r=0;r<=n;r+=100)e.beginPath(),e.moveTo(0,r),e.lineTo(t,r),e.stroke()}),roughness:.95}));s.receiveShadow=!0,r.add(s),n.at(J(x6,0,S6-3),()=>{for(let e of[-1,1])n.rbox(`satin`,`#6b4a32`,.1,.14,6.2,.02,e*(p6/2+.05),.07,0).rbox(`satin`,`#6b4a32`,p6,.14,.1,.02,0,.07,e*3.05)});let c=this.hole=new di,l=new G(new ru(h6,32).rotateX(-Math.PI/2),new xs({color:`#07120a`})),u=new G(new ff(h6,h6+.012,40).rotateX(-Math.PI/2),new xs({color:`#f2f5ee`}));l.position.y=.005,u.position.y=.006,c.add(l,u,new l2().cyl(`satin`,`#ffffff`,.007,.007,1.15,0,.575,0,8).build());let d=new G(new go().setAttribute(`position`,new W([0,1.14,0,0,.9,0,.34,1.02,0],3)),new xs({color:`#e5333f`,side:2}));c.add(d),r.add(c),this.bm=new G(new mf(m6,18,14),new Tf({color:`#ffffff`,roughness:.3})),this.bm.castShadow=!0,r.add(this.bm),this.dots=Array.from({length:9},()=>{let e=new G(new ru(.011,12).rotateX(-Math.PI/2),new xs({color:`#ffffff`,transparent:!0,opacity:.8,depthWrite:!1}));return e.visible=!1,e.renderOrder=3,r.add(e),e}),this.club=E6(.92),this.club.visible=!1,this.club.rotation.order=`YXZ`,r.add(this.club),n.at(e.on(`right`,.587,0,.2),()=>{n.rbox(`satin`,`#5a3f2b`,1.5,1.45,.05,.02,0,1.45,0).box(`metal`,`#c9a24b`,1.36,.03,.06,0,1.9,.05);for(let e=0;e<5;e++){let t=-.52+e*.26;e!==2&&n.cyl(`metal`,`#dfe3e7`,.007,.007,.95,t,1.45,.08,8).cyl(`matte`,[`#1d2025`,`#7a2530`,``,`#23507a`,`#1d2025`][e],.014,.012,.26,t,1.86,.08,10),e===0?n.sph(`satin`,`#20242a`,.06,t+.03,.98,.1,1.2,.8,1):e!==2&&n.rbox(`metal`,`#aab1b9`,.1,.07,.025,.01,t+.035,.985,.08,0,0,.3)}}),this.rack=E6(.92),this.rack.applyMatrix4(e.on(`right`,.587,.96,.28)),e.add(this.rack),this.bc=document.createElement(`canvas`),this.bc.width=640,this.bc.height=128,this.bt=new wl(this.bc),this.bt.colorSpace=pt,e.picture(this.bt,e.on(`right`,.587,2.4,.2),1.5,.3,{transparent:!1}),this.#e();let f=new V(0,1.45,.1).applyMatrix4(e.m.clone().multiply(e.on(`right`,.587,0,.2))),p=this;t.interact.push({at:f,reach:3,aim:.82,get label(){return p.held?`Put the putter back`:`Take a putter`},use:()=>{this.held=!this.held,this.rack.visible=!this.held,t.sound(`chip`,f),this.held&&t.toast(`Walk up to the ball on the green to start putting.`)}}),t.interact.push({at:this.at,reach:3,aim:.7,get label(){return p.held?`Start putting`:`You need a putter from the wall`},use:()=>{this.held&&this.start()}}),this.hand=E6(.86),this.hand.visible=!1,this.says=X(`strong`,{}),this.info=X(`span`,{}),this.fill=X(`i`),this.meter=X(`div`,{class:`meter`},this.fill,...[5,10,15,20].map(e=>X(`b`,{style:`left:${e/w6/_6*100}%`},`${e} ft`))),this.hud=X(`div`,{id:`putt`,hidden:!0},this.says,this.info,this.meter,X(`p`,{},...[[`Mouse`,`aim`],[`Hold click`,`let go to putt`],[`N`,`new ball`],[`E`,`step away`]].map(([e,t])=>X(`span`,{},X(`kbd`,{},e),t)))),document.getElementById(`ui`).append(this.hud),this.#t()}#e(){let e=this.bc.getContext(`2d`);e.fillStyle=`#17301d`,e.fillRect(0,0,640,128),e.fillStyle=`#fff`,e.font=`800 52px ${Y}`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(this.best?`Best streak: ${this.best}`:`Putting practice`,320,68),this.bt.needsUpdate=!0}#t(){let e=this.ball;this.bm.visible=!0,this.bm.position.set(e.x,y6(e.x,e.z)+m6,e.z),this.hole.position.set(this.cup[0],y6(...this.cup),this.cup[1]),this.at.set(e.x,.25,e.z).add(this.g.position).applyMatrix4(this.m)}get gap(){return Math.hypot(this.cup[0]-this.ball.x,this.cup[1]-this.ball.z)}#n(){this.state=`ready`,this.power=0,this.charging=!1,this.yaw=Math.atan2(this.ball.x-this.cup[0],this.ball.z-this.cup[1]),this.#t();let e=Math.sin(this.yaw),t=Math.cos(this.yaw),n=0;for(let r=1;r<10;r++){let[i,a]=b6(this.ball.x-e*this.gap*r/10,this.ball.z-t*this.gap*r/10);n+=(i*t-a*e)/9}let r=Math.abs(n);this.info.textContent=`${T6(this.gap)} to the hole, ${r<.0035?`dead straight`:`rolls ${r<.011?`a little`:`well`} ${n>0?`left`:`right`}`}`,this.yaw+=(Math.random()<.5?-1:1)*(.05+Math.random()*.07)}fresh(){let e;do e=v6[Math.floor(Math.random()*v6.length)];while(e===this.cup);this.cup=e;let t=Math.min(4.8,1.5+this.streak*.45+Math.random()*.8);Object.assign(this.ball,{x:Math.max(-1.35,Math.min(1.35,e[0]+(Math.random()-.5)*1.8)),vx:0,vz:0,lip:!1}),this.ball.z=Math.min(-.3,e[1]+Math.sqrt(Math.max(1,t*t-(this.ball.x-e[0])**2))),this.putts=0,this.says.textContent=this.streak?`${this.streak} in a row`:`New ball`,this.#n()}start(){this.on=!0,document.getElementById(`toast`).hidden=!0,this.cam=null,this.gap<.3?this.fresh():(this.says.textContent=this.streak?`${this.streak} in a row`:`Sink it`,this.#n())}stop(e){this.on=this.charging=!1,this.power=0,this.club.visible=!1,this.dots.forEach(e=>{e.visible=!1}),this.state!==`ready`&&(this.ball.vx=this.ball.vz=0,this.state===`done`&&this.fresh(),this.state=`ready`),this.#t(),e.vx=e.vz=0,e.pitch=-.2}look(e){this.on&&this.state===`ready`&&(this.yaw-=e*75e-5)}press(){this.state===`ready`&&!this.charging&&(this.charging=!0,this.t=0)}cancel(){this.charging=!1,this.power=0}release(){this.charging&&(this.charging=!1,this.power<.02?this.power=0:(this.state=`swing`,this.t=0))}update(e,t,n,r,i,a){if(this.hand.visible=this.held&&!this.on&&r&&!a,this.hud.hidden=!this.on||!r,!this.on)return;let o=this.ball,s=Math.sin(this.yaw),c=Math.cos(this.yaw);if(r||this.cancel(),this.state===`ready`){let t=(n.has(`KeyA`)||n.has(`ArrowLeft`))-(n.has(`KeyD`)||n.has(`ArrowRight`));if(this.yaw+=t*e*.35,n.has(`Space`)?this.press():this.charging&&this.bySpace&&this.release(),this.bySpace=n.has(`Space`),this.charging){this.t+=e;let t=this.t/1.9%2;this.power=t<1?t:2-t}}else if(this.state===`swing`){if(this.t+=e,this.t>.13){let e=(e=>Math.sqrt(2*g6*_6*Math.max(.01,Math.min(1,e))))(this.power);o.vx=-s*e,o.vz=-c*e,o.lip=!1,this.putts++,this.state=`roll`,this.t=0,this.world.sound(`putt`,this.at,.4+this.power*.6)}}else if(this.state===`roll`){this.t+=e;let t=this.bm.position.clone(),n=function(e,t,n){let r=`roll`,i=Math.max(1,Math.ceil(n*300)),a=n/i;for(let n=0;n<i;n++){let[n,i]=b6(e.x,e.z);e.vx-=n*7*a,e.vz-=i*7*a;let o=Math.hypot(e.vx,e.vz),s=o-g6*a;if(s<=.012)return e.vx=e.vz=0,`stop`;e.vx*=s/o,e.vz*=s/o,e.x+=e.vx*a,e.z+=e.vz*a;let c=p6/2-m6;Math.abs(e.x)>c&&(e.x=Math.sign(e.x)*c,e.vx*=-.3,r=`bank`),(e.z>-.028||e.z<-5.972)&&(e.z=e.z>-.028?-.028:-5.972,e.vz*=-.3,r=`bank`);let l=e.x-t[0],u=e.z-t[1];if(Math.hypot(l,u)<.08)return`hole`}return r}(o,this.cup,e);this.#t();let r=this.bm.position.clone().sub(t),i=r.length();if(i>1e-5&&this.bm.rotateOnWorldAxis(new V(r.z,0,-r.x).normalize(),i/m6),n===`bank`&&this.world.sound(`thud`,this.at,.4),n===`hole`)this.state=`done`,this.t=0,this.world.sound(`cup`,this.at),this.putts===1?(this.streak++,this.streak>this.best&&(this.best=this.streak,localStorage.setItem(`studio.putts`,this.best),this.#e()),this.streak%5==0&&setTimeout(()=>this.world.sound(`win`,this.at),300)):this.streak=0,this.says.textContent=this.putts===1?this.streak>1?`In the hole! ${this.streak} in a row`:`In the hole!`:`Holed in ${this.putts}`,this.info.textContent=this.streak&&this.streak===this.best?`That is your best streak yet.`:`Here comes another ball.`;else if(n===`stop`){this.streak=0;let e=(o.x-this.cup[0])*-s+(o.z-this.cup[1])*-c>0;this.says.textContent=o.lip?`Off the lip!`:this.gap<.35?`So close!`:e?`A bit too much`:`A bit short`,this.#n()}}else this.t+=e,this.bm.position.set(this.cup[0],y6(...this.cup)+m6-Math.min(.12,this.t*.9),this.cup[1]),this.t>.14&&(this.bm.visible=!1),this.t>1.7&&this.fresh();let l=this.state===`ready`||this.state===`swing`;this.fill.style.width=`${this.power*100}%`,this.meter.classList.toggle(`idle`,!l),this.state===`roll`&&this.t>.6&&(this.power=0),this.dots.forEach((e,t)=>{e.visible=this.state===`ready`;let n=.16+t*.13,r=o.x-s*n,i=o.z-c*n;e.position.set(r,y6(r,i)+.006,i),(Math.abs(r)>1.7||i<-6)&&(e.visible=!1)});let u=this.state===`swing`?this.power*.34*(1-Math.min(1,this.t/.13)**2):this.state===`ready`?this.power*.34:0,d=m6+.03+u,f=o.x+s*d,p=o.z+c*d;this.club.visible=l,this.club.position.set(f,y6(f,p)+.004+u*.12,p),this.club.rotation.set(.42-u*.6,this.yaw,-.3);let m=Math.PI*2,h=l?o.x:this.state===`done`?this.cup[0]:o.x,g=l?o.z:this.state===`done`?this.cup[1]:o.z,_={x:h+s*1.25,z:g+c*1.25,y:1.4849999999999999,yaw:this.yaw,pitch:l?-.61:-.68},v=this.cam||=(()=>{let e=i.position.clone().applyMatrix4(this.inv).sub(this.g.position);return{x:e.x,z:e.z,y:e.y+C6,yaw:t.yaw-this.turn,pitch:t.pitch}})(),y=1-Math.exp(-e*(l?6:2.2)),b=Math.hypot(v.x-_.x,v.z-_.z)<.25;for(let t of[`x`,`y`,`z`,`pitch`])v[t]+=(_[t]-v[t])*(l&&b?1-Math.exp(-e*16):y);let x=(_.yaw-v.yaw)%m;x>Math.PI&&(x-=m),x<-Math.PI&&(x+=m),v.yaw+=x*(1-Math.exp(-e*(l&&b?22:7)));let S=new V(v.x,0,v.z).add(this.g.position).applyMatrix4(this.m);i.position.set(S.x,v.y,S.z),i.rotation.set(v.pitch,v.yaw+this.turn,0),Object.assign(t,{x:S.x,z:S.z,y:0,vx:0,vz:0,vy:0,yaw:v.yaw+this.turn,pitch:v.pitch,ground:!0})}},tb=.76,nb=1.37,rb=.785,ib=.15,ab=.02,ob=9.8,sb=1.55,cb=.88,lb=.93;function ub(e,t,n,r){return{p:[...e],v:[(t-e[0])/r,(.805-e[1])/r+ob*r/2,(n-e[2])/r]}}function db({p:e,v:t}){let n=e[1]-rb-ab,r=(t[1]+Math.sqrt(Math.max(0,t[1]*t[1]+2*ob*n)))/ob;return{t:r,x:e[0]+t[0]*r,z:e[2]+t[2]*r}}function fb({p:e,v:t}){let n=-e[2]/t[2];return n>0?e[1]+t[1]*n-ob*n*n/2-rb-ib-ab:1}function pb(e,t){let{p:n,v:r}=e,i=db(e),a=Math.abs(i.x)<=.78&&Math.abs(i.z)<=1.3900000000000001,o=-n[2]/r[2];if(o>0&&t>o&&fb(e)<0&&Math.abs(n[0]+r[0]*o)<.86){let e=n[1]+r[1]*o-ob*o*o/2;return[n[0]+r[0]*o,Math.max(.805,e-ob*(t-o)**2/2),Math.sign(n[2])*(.03+Math.min(.12,(t-o)*.3))]}if(t<=i.t||!a)return[n[0]+r[0]*t,Math.max(ab,n[1]+r[1]*t-ob*t*t/2),n[2]+r[2]*t];let s=t-i.t,c=(ob*i.t-r[1])*cb,l=i.x+r[0]*lb*s,u=i.z+r[2]*lb*s,d=.805+c*s-ob*s*s/2;return[l,Math.max(Math.abs(u)<1.37&&Math.abs(l)<.76?.805:ab,d),u]}function mb(e,t,n,r){let i=-Math.sign(e[2]),a=Math.min(1,Math.hypot(n,r)/5),o=Math.max(-1.2,Math.min(1.2,e[0]*.2+t*.42+n*.17)),s=i*(.72+a*.42+Math.max(0,r)*.045),c=.66-a*.24,l=ub(e,o,s,c);for(;fb(l)<.03&&c<1.1;)l=ub(e,o,s,c+=.03);return l}var hb=(e,t,n)=>ub([t,1.025,e*sb],Math.max(-.6,Math.min(.6,n)),-e*.8,.62),gb=([e,t],n)=>{let r=e+t;return(e>=10&&t>=10?r:Math.floor(r/2))%2?-n:n},_b=([e,t])=>Math.max(e,t)>=11&&Math.abs(e-t)>=2?e>t?1:-1:0,vb=(e,t,n,r,i=Math.random)=>e+Math.sign(t-e)*Math.min(Math.abs(t-e),r.speed*Math.max(0,n-.15))+(i()+i()+i()-1.5)*r.slip*Math.min(2,.95/n),yb=e=>{let t=Math.max(0,Math.min(1,.35+e*.08));return{speed:1.5+t*1.3,slip:.225-t*.09,reach:.17,power:1+t*2.6}},bb=e=>new l2().cyl(`satin`,e,.085,.085,.012,0,0,0,28,0,Math.PI/2).cyl(`satin`,`#c9a06b`,.087,.087,.006,0,0,0,28,0,Math.PI/2).rbox(`satin`,`#b98a56`,.03,.12,.022,.008,0,-.13,0).build(),xb=V,Sb=class{on=!1;side=1;score=[0,0];first=1;pal=null;claimed=new Map;state=`idle`;#e=null;#t=0;#n={x:0,y:1,vx:0,vy:0};#r={x:0,y:1,to:0};#i={x:0,y:1,tx:0,ty:1};#a=0;#o=0;constructor(e,t,n){this.world=t,t.pong=this;let{k:r}=e,i=this.g=new di;i.applyMatrix4(n),e.add(i),this.m=e.m.clone().multiply(n),this.inv=this.m.clone().invert(),this.turn=Math.atan2(this.m.elements[8],this.m.elements[10]),r.at(n,()=>{r.rbox(`satin`,`#1f6f5c`,tb*2,.05,nb*2,.01,0,rb-.025,0).box(`matte`,`#ffffff`,.012,.003,nb*2-.04,0,rb+.001,0).box(`matte`,`#ffffff`,tb*2+.2,.02,.015,0,rb+.145,0).solid(tb*2,nb*2,0,0);for(let e of[-1,1]){r.box(`matte`,`#fff`,.02,.003,nb*2,e*(tb-.012),rb+.001,0).box(`matte`,`#fff`,tb*2,.003,.02,0,rb+.001,e*(nb-.012)).box(`metal`,`#2a2d31`,.02,.16,.02,e*(tb+.1),rb+.075,0);for(let t of[-1,1])r.box(`metal`,`#2a2d31`,.05,.74,.05,e*.6,.37,t)}});let a=new G(new df(tb*2+.2,.135),new xs({color:`#ffffff`,transparent:!0,opacity:.4,side:2,depthWrite:!1}));a.position.y=rb+.07,i.add(a),this.pads=[bb(`#d64545`),bb(`#2f6690`)],this.pads.forEach(e=>i.add(e)),this.ball=new G(new mf(ab,14,10),new Tf({color:`#ffffff`,emissive:`#ffffff`,emissiveIntensity:.25})),this.ball.castShadow=!0,i.add(this.ball),this.dot=new G(new ru(.03,16).rotateX(-Math.PI/2),new xs({color:`#000000`,transparent:!0,opacity:.35,depthWrite:!1})),this.dot.renderOrder=3,i.add(this.dot);let o=d2(256,160,e=>{e.fillStyle=`#10141a`,e.fillRect(0,0,256,160),e.fillStyle=`#6fe3ff`;for(let t of[78,178])e.beginPath(),e.roundRect(t-16,42,32,48,14),e.fill();e.lineWidth=9,e.strokeStyle=`#6fe3ff`,e.lineCap=`round`,e.beginPath(),e.arc(128,92,30,.5,Math.PI-.5),e.stroke()}),s=new l2;s.cyl(`satin`,`#2a2f37`,.24,.27,.14,0,.1,0).cyl(`metal`,`#c4c8cc`,.05,.05,.6,0,.45,0).rbox(`satin`,`#f4f2ed`,.4,.46,.28,.09,0,.93,0).rbox(`satin`,`#ff8a3c`,.42,.07,.3,.03,0,.83,0).rbox(`satin`,`#f4f2ed`,.36,.26,.26,.07,0,1.33,0).cyl(`metal`,`#c4c8cc`,.012,.012,.14,0,1.52,0,8).sph(`satin`,`#ff8a3c`,.03,0,1.6,0);for(let e of[-1,1])s.cyl(`satin`,`#ff8a3c`,.05,.05,.05,e*.2,1.33,0,14,0,0,Math.PI/2);this.bot=new di,this.bot.add(s.build());let c=new G(new df(.3,.19),new xs({map:o}));c.position.set(0,1.33,.133),this.bot.add(c),i.add(this.bot);for(let e of[1,-1])t.interact.push({at:new xb(0,.9,e*1.2).applyMatrix4(this.m),reach:2.7,aim:.75,get label(){let n=t.pong.#s(e),r=t.pong.#s(-e);return n?`${n.name} is playing here`:r?`Play ping-pong with ${r.name}`:`Play ping-pong`},when:t=>new xb(t.x,0,t.z).applyMatrix4(this.inv).z*e>.6,use:()=>this.start(e)});this.says=X(`strong`,{}),this.info=X(`span`,{}),this.hud=X(`div`,{id:`putt`,hidden:!0},this.says,this.info,X(`p`,{},...[[`Mouse`,`move your paddle; flick it to hit harder`],[`Click`,`serve`],[`E`,`step away`]].map(([e,t])=>X(`span`,{},X(`kbd`,{},e),t)))),document.getElementById(`ui`).append(this.hud),this.#f(),e.world.updates.push(e=>{this.on||this.#S(e)})}#s(e){for(let[t,n]of this.claimed)if(n.s===e)return{id:t,name:n.name};return null}#c(e,t){this.says.textContent=e,t!==void 0&&(this.info.textContent=t)}get them(){return this.pal?.name||`The robot`}#l(e=this.score){return this.side===1?e:[e[1],e[0]]}#u(){let[e,t]=this.#l();return`${e} to ${t}`}#d(e,t,n,r,i){e.position.set(t,n,r),e.rotation.set(-.12,i>0?0:Math.PI,-t*.5*i)}#f(){this.#d(this.pads[0],.3,rb+.02,.95,1),this.pads[0].rotation.set(-Math.PI/2,0,.4),this.#d(this.pads[1],-.3,rb+.02,-.95,1),this.pads[1].rotation.set(-Math.PI/2,0,2.6),this.ball.position.set(.1,rb+ab,.8),this.dot.visible=!1,this.bot.position.set(0,0,-2),this.bot.rotation.y=0}start(e){this.#s(e)?this.world.toast(`Someone is already playing at this end.`):(this.on=!0,this.side=e,this.cam=null,this.#n.x=0,this.#n.y=1,this.world.emit({k:`pong`,a:`sit`,s:e}),document.getElementById(`toast`).hidden=!0,this.pal=this.#s(-e),this.#p(e),this.pal&&this.world.emit({k:`pong`,a:`new`}))}#p(e){this.score=[0,0],this.first=e,this.#m(),this.#c(this.pal?`You against ${this.pal.name}`:`You against the robot`,`First to 11, two points clear.`)}#m(){this.state=`serve`,this.#e=null,this.#t=0,this.turnOf=gb(this.score,this.first)}stop(e){this.on&&(this.on=!1,this.state=`idle`,this.pal=null,this.world.emit({k:`pong`,a:`sit`,s:0}),this.#e=null,this.#f(),this.hud.hidden=!0,e&&(e.vx=e.vz=0,e.pitch=-.15))}look(e,t){if(!this.on)return;let n=this.#n;n.x=Math.max(-1.05,Math.min(1.05,n.x+e*.0021*this.side)),n.y=Math.max(.72,Math.min(1.6,n.y-t*.0017))}press(){this.on&&this.state===`serve`&&this.turnOf===this.side&&this.#t>.25&&this.#h(hb(this.side,this.#n.x,this.#n.x*.4+this.#n.vx*.15))}release(){}cancel(){}#h(e){this.world.emit({k:`pong`,a:`hit`,p:e.p.map(e=>Math.round(e*1e4)/1e4),v:e.v.map(e=>Math.round(e*1e4)/1e4)}),this.#g(e)}#g(e){if(this.#e={...e,...function(e){let t=-Math.sign(e.p[2]),n=db(e),r=-e.p[2]/e.v[2];if(fb(e)<0&&Math.abs(e.p[0]+e.v[0]*r)<.86)return{kind:`net`,t:r};if(Math.abs(n.x)>.78||n.z*t<0||n.z*t>1.3900000000000001)return{kind:`out`,t:n.t+.25};let i=n.t+(sb*t-n.z)/(e.v[2]*lb),a=pb(e,i);return{kind:`in`,t:i,x:a[0],y:a[1]}}(e),land:0},this.#t=0,this.state=`rally`,this.from=Math.sign(e.p[2]),this.turnOf=-this.from,this.#_(`putt`,.8),this.on&&!this.pal&&this.from===this.side&&this.#e.kind===`in`){let e=this.#l();this.b=yb(e[0]-e[1]),this.#r.to=vb(this.#r.x,this.#e.x,this.#e.t,this.b)}}#_(e,t=1){this.world.sound(e,new xb(0,1,0).applyMatrix4(this.m),t)}#v(e,t){let n=[...this.score];n[e===1?0:1]++,this.pal&&this.world.emit({k:`pong`,a:`pt`,s:n,w:+(e===1),y:t}),this.#y(n,e,t)}#y(e,t,n){this.score=e,this.state=`point`,this.#o=0;let r=t===this.side,i=_b(e);this.#_(i?i===this.side?`win`:`lose`:r?`chip`:`thud`,.7),this.#c(i?i===this.side?`You win the game!`:`${this.them} ${this.pal,`wins`} the game`:n===`out`?r?`${this.them} missed the table`:`You missed the table`:r?`Your point!`:`Missed it`,this.#u())}other(e,t){let n=e.id;if(t.a===`sit`){if(t.s){if(this.claimed.set(n,{s:t.s,name:e.name,id:n}),this.on&&t.s===this.side&&n<this.world.myId()){this.stop(this.world.player),this.world.toast(`${e.name} got to that end first.`);return}}else this.claimed.delete(n);this.#b();return}let r=this.claimed.get(n);r&&(t.a===`pad`&&(r.x=t.p[0],r.y=t.p[1]),this.on&&n!==this.pal?.id||(t.a===`new`&&this.on&&this.#p(this.side),t.a===`hit`&&Math.sign(t.p[2])===r.s&&this.#g({p:t.p,v:t.v}),t.a===`pt`&&(this.on?this.#y(t.s,t.w?1:-1,t.y):(this.state=`idle`,this.#e=null))))}gone(e){this.claimed.delete(e)&&this.#b()}#b(){if(!this.on){this.claimed.size||(this.#e=null,this.#f());return}let e=this.#s(-this.side);if(e?.id===this.pal?.id)return;let t=this.pal;this.pal=e,e&&t||this.#p(this.side),this.#c(e?`${e.name} wants to play!`:`${t.name} left`,e?`New game. You serve first.`:`The robot takes over.`)}hello(){this.on&&this.world.emit({k:`pong`,a:`sit`,s:this.side})}#x(e,t){if(!e)return;let n=pb(e,t);this.ball.position.set(...n),this.ball.visible=!0,this.dot.visible=Math.abs(n[0])<.76&&Math.abs(n[2])<1.37,this.dot.position.set(n[0],rb+.004,n[2]),e.kind!==`net`&&Math.sign(e.v[2])===Math.sign(n[2])&&!e.land&&n[1]<.785+.05&&(e.land=1,this.#_(`tick`,1.6))}#S(e){if(!this.claimed.size)return;this.#t+=e;let{pads:t}=this,n=!1;for(let r of[1,-1]){let i=this.#s(r)&&this.claimed.get(this.#s(r).id),a=t[r===1?0:1];i&&(a.position.x+=((i.x??0)-a.position.x)*Math.min(1,e*14),a.position.y+=((i.y??1)-a.position.y)*Math.min(1,e*14),this.#d(a,a.position.x,a.position.y,r*(sb+.03),r),n=!0)}if(this.bot.visible=this.claimed.size<2&&n,this.bot.visible){let e=-[...this.claimed.values()][0].s,n=t[e===1?0:1];this.#d(n,this.ball.position.x*.7,1,e*sb,e),this.bot.position.set(this.ball.position.x*.7-.25*e,0,e*2),this.bot.rotation.y=e>0?Math.PI:0}this.#e&&this.#t<3&&this.#x(this.#e,this.#t)}update(e,t,n,r,i){if(this.hud.hidden=!this.on||!r,!this.on)return;let{side:a,pads:o}=this,s=this.#n,c=(e,t)=>n.has(e)||n.has(t),l=c(`KeyD`,`ArrowRight`)-c(`KeyA`,`ArrowLeft`),u=c(`KeyW`,`ArrowUp`)-c(`KeyS`,`ArrowDown`);if((l||u)&&this.look(l*e*1100,-u*e*1100),n.has(`Space`)&&this.press(),e>0){let t=this.px??s.x,n=this.py??s.y,r=Math.min(1,e*22);s.vx+=((s.x-t)/e-s.vx)*r,s.vy+=((s.y-n)/e-s.vy)*r,this.px=s.x,this.py=s.y}let d=o[a===1?0:1],f=o[+(a===1)],p=this.#i,m=this.#r,h=this.pal&&this.claimed.get(this.pal.id);this.#d(d,s.x,s.y,a*(sb+.03),a),this.#t+=e;let g=this.#e;if(this.pal){if(p.x+=((h?.x??0)-p.x)*Math.min(1,e*14),p.y+=((h?.y??1)-p.y)*Math.min(1,e*14),(this.#a+=e)>.07){this.#a=0;let e=[s.x,s.y].map(e=>Math.round(e*100)/100);e.join()!==this.last&&(this.last=e.join(),this.world.emit({k:`pong`,a:`pad`,p:e}))}}else{if(this.state===`rally`&&this.turnOf!==a&&g?.kind===`in`){let t=Math.max(0,g.t-this.#t);m.x+=(m.to-m.x)*Math.min(1,e/Math.max(e,t*.7)),m.y+=(g.y-m.y)*Math.min(1,e*7)}else m.x+=(0-m.x)*Math.min(1,e*2.2),m.y+=(1-m.y)*Math.min(1,e*3);p.x=m.x,p.y=m.y}if(this.#d(f,p.x,p.y,-a*(sb+.03),-a),this.bot.visible=!this.pal,this.bot.position.set(p.x+.25*a,0,-a*2),this.bot.rotation.y=a>0?0:Math.PI,this.state===`serve`){let e=this.turnOf===a,t=this.turnOf*sb;this.dot.visible=!1,this.ball.position.set(e?s.x:p.x,rb+.24,t),this.ball.visible=!0;let n=e?`Your serve: click`:`${this.them} ${this.pal?`serves`:`is serving`}`;this.#t>1.6&&this.says.textContent!==n&&this.#c(n,this.#u()),!e&&!this.pal&&this.#t>2&&this.#g(hb(-a,m.x,(Math.random()-.5)*1.1))}else if(this.state===`rally`&&g){this.#x(g,this.#t);let e=this.#t>=g.t;this.turnOf===a?e&&(g.kind===`in`?Math.abs(g.x-s.x)<.2&&Math.abs(g.y-s.y)<.24?this.#h(mb([g.x,g.y,a*sb],Math.max(-1,Math.min(1,(g.x-s.x)/.16)),s.vx,Math.max(-1,s.vy))):this.#t>g.t+.05&&this.#v(-a,`miss`):this.#v(a,`out`)):e&&!this.pal?g.kind===`in`?Math.abs(m.to-g.x)>this.b.reach?this.#v(a,`miss`):(m.x=m.to,this.#g(mb([g.x,g.y,-a*sb],(Math.random()-.5)*1.5,(Math.random()-.5)*this.b.power,Math.random()*this.b.power*.4))):this.#v(-a,`out`):this.pal&&this.#t>g.t+6&&this.#m()}else this.state===`point`&&(this.#o+=e,g&&this.#t<g.t+1&&this.#x(g,this.#t),this.#o>(_b(this.score)?4:1.5)&&(_b(this.score)?this.#p(-this.first):this.#m()));let _=new xb(s.x*.35,1.6,a*2.75).applyMatrix4(this.m),v=this.turn+(a>0?0:Math.PI),y=this.cam||={p:i.position.clone(),yaw:t.yaw,pitch:t.pitch},b=1-Math.exp(-e*7);y.p.lerp(_,b),y.yaw+=Math.atan2(Math.sin(v-y.yaw),Math.cos(v-y.yaw))*b,y.pitch+=(-.24-y.pitch)*b,i.position.copy(y.p),i.rotation.set(y.pitch,y.yaw,0);let x=new xb(0,0,a*2.2).applyMatrix4(this.m);Object.assign(t,{x:x.x,z:x.z,y:0,vx:0,vz:0,vy:0,yaw:y.yaw,pitch:y.pitch,ground:!0})}},Cb=(e,t,n)=>Math.max(t,Math.min(n,e)),wb=(e,t)=>Math.abs(e.x-t.x)<(e.w+t.w)/2&&Math.abs(e.y-t.y)<(e.h+t.h)/2,Tb=class{score=0;over=!1;lives=3;t=0;events=[];bits=[];say(e){this.events.push(e)}boom(e,t,n,r=10){for(let i=0;i<r&&this.bits.length<160;i++){let r=Math.random()*6.28,i=40+Math.random()*150;this.bits.push({x:e,y:t,vx:Math.cos(r)*i,vy:Math.sin(r)*i,t:.5,color:n})}}dust(e){this.t+=e;for(let t of this.bits)t.x+=t.vx*e,t.y+=t.vy*e,t.t-=e;this.bits=this.bits.filter(e=>e.t>0)}hurt(){this.lives--,this.lives<=0?(this.over=!0,this.say(`lose`)):this.say(`thud`)}top(e,t=``){e.fillStyle=`#fff`,e.font=`800 24px ${Y}`,e.textBaseline=`middle`,e.textAlign=`left`,e.fillText(this.score.toLocaleString(`en-US`),16,26),e.textAlign=`center`,e.fillText(t,240,26),e.textAlign=`right`,e.fillText(`♥`.repeat(Math.max(0,this.lives)),464,26);for(let t of this.bits)e.globalAlpha=Math.min(1,t.t*3),e.fillStyle=t.color,e.fillRect(t.x-2.5,t.y-2.5,5,5);e.globalAlpha=1}},Eb=class extends Tb{wave=0;ship={x:240,y:554,w:34,h:22};shots=[];bombs=[];foes=[];cool=0;safe=0;dir=1;stars=Array.from({length:50},()=>[Math.random()*480,Math.random()*600,.4+Math.random()]);constructor(){super(),this.next()}next(){this.wave++,this.foes=[];let e=Math.min(6,3+Math.floor(this.wave/2));for(let t=0;t<e;t++)for(let n=0;n<8;n++)this.foes.push({x:66+n*46,y:76+t*38,w:30,h:22,kind:(e-1-t)%3,dive:0,bx:0});this.dir=1,this.many=this.foes.length}step(e,t){if(this.over)return;this.dust(e);let n=this.ship;n.x=Cb(n.x+(t.right-t.left)*310*e,22,458),this.cool-=e,this.safe-=e,t.fire&&this.cool<=0&&this.shots.length<4&&(this.cool=.22,this.shots.push({x:n.x,y:n.y-18,w:4,h:14}),this.say(`zap`));for(let t of this.shots)t.y-=560*e;for(let t of this.bombs)t.y+=(190+this.wave*12)*e;let r=(26+this.wave*7)*(1+1.9*(1-this.foes.length/this.many)),i=this.foes.filter(e=>!e.dive),a=!1;for(let t of i)t.x+=this.dir*r*e,(t.x>458&&this.dir>0||t.x<22&&this.dir<0)&&(a=!0);if(a){this.dir*=-1;for(let e of i)e.y+=14}if(i.length&&Math.random()<e*(.16+this.wave*.05)){let e=i[Math.floor(Math.random()*i.length)];e.dive=1,e.bx=e.x,e.a=0}for(let t of this.foes)t.dive&&(t.a+=e,t.y+=(150+this.wave*9)*e,t.x=Cb(t.bx+Math.sin(t.a*3.4)*70,18,462),t.y>620&&(t.y=60,t.dive=0));if(this.foes.length&&Math.random()<e*(.55+this.wave*.16)){let e=this.foes[Math.floor(Math.random()*this.foes.length)];e.y<430&&this.bombs.push({x:e.x,y:e.y+14,w:5,h:12})}for(let e of this.shots)for(let t of this.foes)!t.dead&&!e.dead&&wb(e,t)&&(e.dead=t.dead=!0,this.score+=[10,20,30][t.kind]*(t.dive?3:1),this.boom(t.x,t.y,[`#4cc8ff`,`#ffd14c`,`#ff5fa2`][t.kind]),this.say(`pop`));if(this.safe<=0){let e=[...this.bombs,...this.foes].find(e=>!e.dead&&wb(e,n));e?(e.dead=!0,this.boom(n.x,n.y,`#ffffff`,24),this.safe=2,this.hurt()):i.some(e=>e.y>520)&&(this.lives=1,this.hurt())}this.shots=this.shots.filter(e=>!e.dead&&e.y>-20),this.bombs=this.bombs.filter(e=>!e.dead&&e.y<620),this.foes=this.foes.filter(e=>!e.dead),!this.foes.length&&!this.over&&(this.score+=100*this.wave,this.bombs=[],this.say(`win`),this.next())}draw(e){e.fillStyle=`#070b1a`,e.fillRect(0,0,480,600),e.fillStyle=`#6f7fb5`;for(let[t,n,r]of this.stars)e.fillRect(t,(n+this.t*26*r)%600,r*2,r*2);for(let t of this.foes){let n=Math.sin(this.t*7+t.x*.05)*5;e.fillStyle=[`#4cc8ff`,`#ffd14c`,`#ff5fa2`][t.kind],e.beginPath(),e.ellipse(t.x,t.y,9,11,0,0,7),e.fill(),e.beginPath();for(let r of[-1,1])e.moveTo(t.x+r*7,t.y-4),e.lineTo(t.x+r*18,t.y-6-n),e.lineTo(t.x+r*15,t.y+8),e.closePath();e.fill(),e.fillStyle=`#070b1a`,e.fillRect(t.x-5,t.y-3,3,4),e.fillRect(t.x+2,t.y-3,3,4)}e.fillStyle=`#8dffb0`;for(let t of this.shots)e.fillRect(t.x-2,t.y-7,4,14);e.fillStyle=`#ff7a5c`;for(let t of this.bombs)e.fillRect(t.x-2.5,t.y-6,5,12);if(this.safe<=0||Math.floor(this.t*12)%2){let{x:t,y:n}=this.ship;e.fillStyle=`#f4f6f9`,e.beginPath(),e.moveTo(t,n-17),e.lineTo(t+17,n+11),e.lineTo(t,n+5),e.lineTo(t-17,n+11),e.fill(),e.fillStyle=`#ff8a3c`,e.beginPath(),e.moveTo(t-5,n+9),e.lineTo(t,n+17+Math.sin(this.t*40)*4),e.lineTo(t+5,n+9),e.fill()}this.top(e,`Wave ${this.wave}`)}},e8=class extends Tb{level=0;bat={x:240,y:566,w:92,h:13};ball={x:0,y:0,vx:0,vy:0,w:13,h:13,held:!0};bricks=[];gifts=[];wide=0;constructor(){super(),this.next()}next(){this.level++,this.bricks=[];let e=Math.min(8,4+this.level);for(let t=0;t<e;t++)for(let e=0;e<9;e++)this.level%3==2&&(t+e)%4==3||this.level%3==0&&Math.abs(e-4)>t+1||this.bricks.push({x:40+e*50,y:76+t*24,w:46,h:20,hp:t<Math.floor(this.level/3)+1?2:1,row:t});this.ball.held=!0,this.gifts=[]}get speed(){return 370+this.level*22}step(e,t){if(this.over)return;this.dust(e);let n=this.bat,r=this.ball;if(this.wide-=e,n.w+=((this.wide>0?146:92)-n.w)*Math.min(1,e*8),n.x=Cb(t.aim??n.x+(t.right-t.left)*460*e,n.w/2,480-n.w/2),r.held&&(r.x=n.x,r.y=n.y-14,t.fire&&!this.was)){r.held=!1;let e=(Math.random()-.5)*.7;r.vx=Math.sin(e)*this.speed,r.vy=-Math.cos(e)*this.speed,this.say(`tick`)}this.was=t.fire;let i=Math.ceil(this.speed*e/5);for(let t=0;t<i&&!r.held;t++){if(r.x+=r.vx*e/i,r.y+=r.vy*e/i,r.x<7&&(r.x=7,r.vx=Math.abs(r.vx),this.say(`tick`)),r.x>473&&(r.x=473,r.vx=-Math.abs(r.vx),this.say(`tick`)),r.y<54&&(r.y=54,r.vy=Math.abs(r.vy),this.say(`tick`)),r.vy>0&&wb(r,n)){let e=Cb((r.x-n.x)/(n.w/2),-1,1)*1.05;r.vx=Math.sin(e)*this.speed,r.vy=-Math.cos(e)*this.speed,r.y=n.y-14,this.say(`putt`)}let t=this.bricks.find(e=>wb(r,e));if(t){let e=(r.w+t.w)/2-Math.abs(r.x-t.x),n=(r.h+t.h)/2-Math.abs(r.y-t.y);e<n?(r.vx=Math.abs(r.vx)*Math.sign(r.x-t.x||1),r.x+=Math.sign(r.x-t.x||1)*e):(r.vy=Math.abs(r.vy)*Math.sign(r.y-t.y||1),r.y+=Math.sign(r.y-t.y||1)*n),Math.abs(r.vy)<60&&(r.vy=60*Math.sign(r.vy||1)),--t.hp<=0?(this.bricks.splice(this.bricks.indexOf(t),1),this.score+=10+(8-t.row)*2,this.boom(t.x,t.y,t8[t.row%8],8),this.say(`pop`),Math.random()<.1&&this.gifts.push({x:t.x,y:t.y,w:26,h:26,life:Math.random()<.25})):this.say(`clank`)}r.y>612&&(r.held=!0,this.wide=0,this.hurt())}for(let t of this.gifts)t.y+=130*e,wb(t,n)&&(t.dead=!0,this.say(`win`),t.life?this.lives=Math.min(5,this.lives+1):this.wide=14,this.score+=25);this.gifts=this.gifts.filter(e=>!e.dead&&e.y<620),!this.bricks.length&&!this.over&&(this.score+=150,this.say(`win`),this.next())}draw(e){e.fillStyle=`#12101f`,e.fillRect(0,0,480,600),e.fillStyle=`#2a2744`,e.fillRect(0,44,480,3);for(let t of this.bricks)e.fillStyle=t8[t.row%8],e.beginPath(),e.roundRect(t.x-t.w/2,t.y-t.h/2,t.w,t.h,5),e.fill(),e.fillStyle=t.hp>1?`rgba(255,255,255,.55)`:`rgba(255,255,255,.2)`,e.fillRect(t.x-t.w/2+4,t.y-t.h/2+3,t.w-8,t.hp>1?14:4);for(let t of this.gifts)e.fillStyle=t.life?`#ff5f7a`:`#4cc8ff`,e.beginPath(),e.arc(t.x,t.y,13,0,7),e.fill(),e.fillStyle=`#fff`,e.font=`800 17px ${Y}`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(t.life?`♥`:`↔`,t.x,t.y+1);e.fillStyle=this.wide>0&&this.wide<3&&Math.floor(this.t*8)%2?`#9adfff`:`#f4f6f9`,e.beginPath(),e.roundRect(this.bat.x-this.bat.w/2,this.bat.y-6,this.bat.w,13,6),e.fill(),e.fillStyle=`#ffd14c`,e.beginPath(),e.arc(this.ball.x,this.ball.y,7,0,7),e.fill(),this.top(e,`Level ${this.level}`)}},t8=[`#ff5f7a`,`#ff8a3c`,`#ffd14c`,`#5be07a`,`#3fc9b8`,`#4cc8ff`,`#7d8cff`,`#c58bff`],n8=[{name:`Star Swarm`,make:Eb,how:`Clear every wave before it reaches you. Divers are worth three times as much.`,keys:[[`A D`,`move`],[`Space`,`shoot`]],color:`#4cc8ff`},{name:`Brick Buster`,make:e8,how:`Hit the ball off the edge of your bat to steer it. Catch what falls.`,keys:[[`A D or mouse`,`move`],[`Space or click`,`let the ball go`]],color:`#ffd14c`},{name:`Hungry Snake`,make:class extends Tb{N=20;M=23;lives=1;body=[[9,12],[8,12],[7,12]];dir=[1,0];turns=[];due=0;food=[14,12];gold=null;grow=0;eaten=0;free(){for(let e=0;e<500;e++){let e=[Math.floor(Math.random()*this.N),Math.floor(Math.random()*this.M)];if(![...this.body,this.food,this.gold||[-1,-1]].some(t=>t[0]===e[0]&&t[1]===e[1]))return e}return null}get pace(){return Math.max(.065,.145-this.eaten*.0022)}turn(e){let t=this.turns.at(-1)||this.dir;this.turns.length<3&&t[0]*e[0]+t[1]*e[1]===0&&this.turns.push(e)}step(e,t){if(this.over)return;this.dust(e);for(let[e,n]of[[`left`,[-1,0]],[`right`,[1,0]],[`up`,[0,-1]],[`down`,[0,1]]])t[e]&&!this[e]&&this.turn(n);for(let e of[`left`,`right`,`up`,`down`])this[e]=t[e];if(this.gold&&(this.gold.t-=e)<0&&(this.gold=null),this.due+=e,this.due<this.pace)return;this.due=Math.min(this.due-this.pace,this.pace),this.turns.length&&(this.dir=this.turns.shift());let n=[(this.body[0][0]+this.dir[0]+this.N)%this.N,(this.body[0][1]+this.dir[1]+this.M)%this.M];if(this.body.slice(0,this.grow?void 0:-1).some(e=>e[0]===n[0]&&e[1]===n[1])){this.boom(n[0]*24+12,n[1]*24+60,`#5be07a`,40),this.hurt();return}this.body.unshift(n),this.grow?this.grow--:this.body.pop();let r=e=>e&&e[0]===n[0]&&e[1]===n[1];if(r(this.food)){if(this.eaten++,this.grow+=2,this.score+=10+Math.floor(this.eaten/5)*5,this.say(`pop`),this.boom(n[0]*24+12,n[1]*24+60,`#ff5f7a`,8),this.food=this.free(),!this.food){this.over=!0,this.say(`win`);return}this.eaten%6==0&&(this.gold=this.free(),this.gold&&(this.gold.t=6))}else r(this.gold)&&(this.score+=75,this.gold=null,this.say(`win`))}draw(e){e.fillStyle=`#0d1a14`,e.fillRect(0,0,480,600),e.fillStyle=`#11231a`;for(let t=0;t<this.N;t++)for(let n=t%2;n<this.M;n+=2)e.fillRect(t*24,n*24+48,24,24);let t=(t,n,r)=>{e.fillStyle=n,e.beginPath(),e.arc(t[0]*24+12,t[1]*24+60,r,0,7),e.fill()};this.food&&t(this.food,`#ff5f7a`,8+Math.sin(this.t*6)),this.gold&&t(this.gold,`#ffd14c`,9+Math.sin(this.t*12)*1.5),this.body.forEach(([t,n],r)=>{e.fillStyle=r?r%2?`#4fc96b`:`#43b55e`:`#a5f5b5`,e.beginPath(),e.roundRect(t*24+1,n*24+49,22,22,7),e.fill()});let[n,r]=this.body[0],[i,a]=this.dir;e.fillStyle=`#0d1a14`;for(let t of[-1,1])e.beginPath(),e.arc(n*24+12+i*4+a*t*5,r*24+60+a*4+i*t*5,2.6,0,7),e.fill();e.fillStyle=`#081009`,e.fillRect(0,0,480,48),this.lives=Math.min(1,this.lives),this.top(e,`Length ${this.body.length}`)}},how:`Eat and grow. The edges wrap round, but do not bite yourself.`,keys:[[`W A S D`,`turn`]],color:`#5be07a`}],r8={KeyA:`left`,ArrowLeft:`left`,KeyD:`right`,ArrowRight:`right`,KeyW:`up`,ArrowUp:`up`,KeyS:`down`,ArrowDown:`down`,Space:`fire`},i8=class{best=n8.map((e,t)=>Math.max(0,Math.floor(+localStorage.getItem(`studio.arcade${t}`))||0));tops=n8.map(()=>null);#e=[];constructor(e){this.world=e,e.arcade=this}screen(e){let t=document.createElement(`canvas`);t.width=384,t.height=288;let n=new wl(t);return n.colorSpace=pt,this.#e[e]={c:t,t:n},this.#t(e),n}#t(e){let t=this.#e[e];if(!t)return;let n=t.c.getContext(`2d`),r=n8[e],i=this.top(e),a=new r.make;n.save(),n.scale(.8,.8),n.translate(0,-40),a.lives=0,a.draw(n),n.restore(),n.fillStyle=`rgba(6,8,14,.62)`,n.fillRect(0,86,384,128),n.textAlign=`center`,n.textBaseline=`middle`,n.fillStyle=r.color,n.font=`800 52px ${Y}`,n.fillText(r.name,192,126,360),n.fillStyle=`#fff`,n.font=`700 28px ${Y}`,n.fillText(i?`${i.name}: ${i.s.toLocaleString(`en-US`)}`:`No high score yet`,192,180,360),t.t.needsUpdate=!0}top(e){let t=this.best[e]?{name:`You`,s:this.best[e]}:null,n=this.tops[e];return n&&n.s>(t?.s||0)?n:t}other(e,t){let n=this.tops[t.g],r=!n||t.s>n.s;r&&(this.tops[t.g]={name:e.name,s:t.s},this.#t(t.g)),!t.old&&r&&this.world.toast(`${e.name} scored ${t.s.toLocaleString(`en-US`)} on ${n8[t.g].name}!`)}hello(){this.best.forEach((e,t)=>{e&&this.world.emit({k:`arc`,g:t,s:e,old:!0})})}#n(e,t){return t<=this.best[e]?!1:(this.best[e]=t,localStorage.setItem(`studio.arcade${e}`,t),this.world.emit({k:`arc`,g:e,s:t}),this.#t(e),!0)}open(e,t,n){let r=n8[n],i=X(`canvas`,{width:480,height:600,tabIndex:0,class:`cab`}),a=i.getContext(`2d`),o={left:!1,right:!1,up:!1,down:!1,fire:!1},s=X(`div`,{class:`cabside`}),c=null,l=!0,u=0,d=!1,f=X(`p`,{class:`says`,role:`status`}),p=X(`div`,{}),m=X(`button`,{type:`button`,class:`btn go`,onclick:()=>g()},`Start`),h=()=>{let e=this.top(n);p.replaceChildren(X(`div`,{class:`dim`},`High score`),X(`strong`,{class:`have`},e?e.s.toLocaleString(`en-US`):`0`),X(`div`,{class:`dim`},e?e.name===`You`?`Set by you`:`Set by ${e.name}`:`Be the first`))},g=()=>{c=new r.make;for(let e in o)e!==`aim`&&(o[e]=!1);f.textContent=``,m.hidden=!0,i.focus(),t.sound.play(`ding`,.5)},_=()=>{let e=c.score,t=this.best[n],r=this.#n(n,e);f.textContent=r?`${e.toLocaleString(`en-US`)} points. ${t?`A new best!`:`Your first score!`}`:`${e.toLocaleString(`en-US`)} points.`,f.className=`says ${r?`good`:``}`,m.textContent=`Play again`,m.hidden=!1,h(),setTimeout(()=>{l&&c?.over&&m.focus()},900)},v=e=>{if(!l)return;requestAnimationFrame(v);let n=Math.min(.04,Math.max(0,(e-u)/1e3));u=e;let i=c;if(i&&!i.over){o.aim=d?o.x:void 0,i.step(n,o);let e=new Set(i.events);i.events=[];for(let n of e)t.sound.play(n===`zap`?`tick`:n===`pop`?`plop`:n,n===`zap`?1:.6);i.over&&_()}else i?.dust(n);(i||S).draw(a),(!i||i.over)&&(a.fillStyle=`rgba(6,8,14,.55)`,a.fillRect(0,250,480,100),a.fillStyle=r.color,a.font=`800 46px ${Y}`,a.textAlign=`center`,a.textBaseline=`middle`,a.fillText(i?`Game over`:r.name,240,302))},y=e=>{let t=r8[e.code];!t||e.target.closest?.(`button`)&&c?.over!==!1||(e.preventDefault(),e.type===`keydown`&&t!==`fire`&&t!==`up`&&(d=!1),o[t]=e.type===`keydown`)},b=e=>{let t=i.getBoundingClientRect();o.x=(e.clientX-t.left)/t.width*480,d=!0},x=e=>{c&&!c.over&&(o.fire=e.type===`mousedown`)},S=new r.make,C=X(`div`,{class:`arcade`},i,s);return s.append(p,X(`p`,{},r.how),X(`div`,{class:`cabkeys`},...r.keys.map(([e,t])=>X(`div`,{},X(`kbd`,{},e),` `,t))),f,m),h(),C.addEventListener(`keydown`,y),C.addEventListener(`keyup`,y),n===1&&i.addEventListener(`mousemove`,b),i.addEventListener(`mousedown`,x),addEventListener(`mouseup`,x),e.openTable(r.name,``,C,()=>{l=!1,removeEventListener(`mouseup`,x),c&&!c.over&&this.#n(n,c.score)}),m.focus(),requestAnimationFrame(e=>{u=e,v(e)}),{get live(){return c},keys:o}}},a8=[{name:`Studio`,no:3},{name:`Main Lobby`,no:1},{name:`Casino`,no:2},{name:`Rage Room`,no:0},{name:`Red Light`,no:4}],o8=e=>Math.max(0,Math.min(a8.length-1,Math.round(e/500))),s8={w:1.7,h:2.55,xs:[-1.7,1.7]};function c8(e,t,n,r,i=`matte`){let a=-n;for(let o of[...s8.xs.map(e=>e-s8.w/2),n]){let n=o-a,s=a+n/2;e.box(i,t,n,r,.2,s,r/2,0).solid(n,.24,s,0),a=o+s8.w}for(let n of s8.xs)e.box(i,t,s8.w,r-s8.h,.2,n,(r+s8.h)/2,0)}var l8=class{cars=[];trip=null;constructor(e){this.world=e,this.c=document.createElement(`canvas`),this.c.width=256,this.c.height=128,this.tex=new wl(this.c),this.tex.colorSpace=pt,this.show(3)}show(e,t=``){let n=t+e;if(n===this.shown)return;this.shown=n;let r=this.c.getContext(`2d`);r.fillStyle=`#0b0d10`,r.fillRect(0,0,256,128),r.fillStyle=`#ffb35c`,r.font=`800 96px ${Y}`,r.textAlign=`center`,r.textBaseline=`middle`,r.fillText(n,128,70),this.tex.needsUpdate=!0}add(e,t,n){let{world:r}=this,i=new l2(r.colliders),a=new di;i.m=n.clone(),i.walls=!0;let o=2.65;i.box(`metal`,`#8f969e`,2.4400000000000004,.04,2.35,0,0,-1.2).box(`satin`,`#33291f`,2.24,.05,2.2,0,0,-1.25);for(let e of[-1,1]){i.box(`satin`,`#6b4a32`,.08,o,2.3,e*1.1600000000000001,o/2,-1.25).solid(.12,2.5,e*1.1700000000000002,-1.2);for(let t=0;t<4;t++)i.box(`metal`,`#c9a24b`,.02,2.35,.015,e*1.1150000000000002,o/2,-.35-t*.6);i.box(`metal`,`#d5dade`,.03,.05,1.7,e*1.05,.95,-1.4)}for(let e of[-1,1])i.box(`satin`,`#6b4a32`,1.12-s8.w/2+.05,o,.06,e*(1.12+s8.w/2)/2,o/2,-.13);i.box(`metal`,`#aeb6be`,2.3400000000000003,o,.06,0,o/2,-2.4).solid(2.54,.14,0,-2.4).box(`metal`,`#d5dade`,1.9,.05,.03,0,.95,-2.32).box(`satin`,`#efece6`,2.4400000000000004,.05,2.4,0,o,-1.2),i.glow=1.5;for(let e of[-1,1])i.box(`glow`,`#fff1dc`,.12,.02,1.8,e*.6,2.62,-1.25);i.box(`glow`,`#ffb36b`,.24,.08,.02,0,s8.h+.18,.115),i.glow=0;for(let e of[-1,1])i.box(`metal`,`#b9c0c7`,.08,s8.h+.08,.26,e*(s8.w/2+.03),s8.h/2,0);i.box(`metal`,`#b9c0c7`,s8.w+.14,.08,.26,0,s8.h+.04,0).rbox(`metal`,`#c6ccd2`,.12,.26,.03,.01,s8.w/2+.24,1.2,.11),i.solid(s8.w,.2,0,0);let s=r.colliders.at(-1);r.scene.add(i.build(),a),a.applyMatrix4(n);let c=[-1,1].map(e=>{let t=new l2().box(`metal`,`#aab1b9`,s8.w/2,s8.h,.05,0,s8.h/2,0).box(`metal`,`#7f868e`,.012,s8.h-.1,.06,-e*(s8.w/4-.02),s8.h/2,0).build();return a.add(t),t}),l=(e,t,n,r)=>{let i=new G(new df(t,n),new xs({map:e}));i.applyMatrix4(r),a.add(i)};l(this.tex,.44,.22,J(0,2.48,-.17,Math.PI));let u=this.list||=d2(320,670,e=>{e.fillStyle=`#23272d`,e.fillRect(0,0,320,670),e.textBaseline=`middle`,[...a8].sort((e,t)=>t.no-e.no).forEach((t,n)=>{let r=76+n*130;e.fillStyle=`#ffb35c`,e.beginPath(),e.arc(62,r,42,0,7),e.fill(),e.fillStyle=`#23272d`,e.textAlign=`center`,e.font=`800 50px ${Y}`,e.fillText(t.no,62,r+4),e.fillStyle=`#fff`,e.textAlign=`left`,e.font=`700 36px ${Y}`,e.fillText(t.name,120,r+3,190)})});for(let e of[-1,1])l(u,.5,1.047,J(e*1.1,1.5,-.75,-e*Math.PI/2));let d=n.elements,f={floor:e,n:t,m:n,inv:n.clone().invert(),yaw:Math.atan2(d[8],d[10]),open:0,t:0,shut:0,gate:s,doors:c};this.cars.push(f),this.#e(f),r.interact.push({at:new V(0,1.35,.05).applyMatrix4(n),reach:3.6,aim:.86,label:`Call the elevator`,when:()=>f.open<.05&&f.shut<=0&&!this.trip,use:()=>{f.t=5,r.sound(`ding`,f.at)}}),f.at=new V(0,1.5,0).applyMatrix4(n)}#e(e){e.doors.forEach((t,n)=>{let r=n?1:-1;t.position.x=r*(s8.w/4+e.open*(s8.w/2-.04))}),e.gate.off=e.open>.55}#t=new V;#n(e,t){return this.#t.set(t.x,0,t.z).applyMatrix4(e.inv)}#r(e,t,n){let r=this.#n(e,t);return Math.abs(r.x)<1.12&&r.z<n&&r.z>-2.5}inside(e){return this.cars.find(t=>this.#r(t,e,-.12))}go(e,t,n=!0){let r=this.inside(t);if(!r||this.trip||e===r.floor||!a8[e])return!1;let i=this.cars.find(t=>t.floor===e&&t.n===r.n),a=a8[r.floor].no,o=a8[e].no;return this.trip={car:r,dest:i,a,b:o,t:0,time:1.6+1.1*Math.abs(a-o),stage:0},r.t=0,this.world.sound(`lift`,r.at),n&&this.world.emit({k:`lift`,c:r.n,a:r.floor,b:e}),!0}other({c:e,a:t,b:n},r){let i=this.cars.find(n=>n.floor===t&&n.n===e);i&&(this.inside(r)===i?this.go(n,r,!1):(i.shut=4,i.t=0))}update(e,t,n){let r=this.trip,i=o8(t.x);r||this.show(a8[i].no);for(let a of this.cars){if(a.floor!==i&&a!==r?.dest){a.open=a.t=0;continue}let o=r&&(a===r.car||a===r.dest),s=this.#r(a,t,a.open>.02?.75:-.12)||n.some(e=>this.#r(a,e,.6));a.shut-=e,s&&!o?a.t=Math.max(a.t,.7):a.t-=e;let c=o||a.shut>0?0:+(a.t>0);a.open+=Math.max(-e/.85,Math.min(e/.85,c-a.open)),this.#e(a)}if(!r)return;let a=r.stage<2?r.car:r.dest,o=this.#n(a,t);if((o.z>-.6||Math.abs(o.x)>.76)&&(o.z+=(Math.min(o.z,-.62)-o.z)*Math.min(1,e*9),o.applyMatrix4(a.m),t.x=o.x,t.z=o.z),r.stage===0){r.car.open<=0&&(r.stage=1);return}r.t+=e;let s=Math.min(1,r.t/r.time),c=Math.round(r.a+(r.b-r.a)*s);if(this.show(c,r.b>r.a?`↑`:`↓`),r.stage===1&&s>.5){let e=this.#n(r.car,t);e.x=Math.max(-.76,Math.min(.76,e.x)),e.z=Math.max(-2,Math.min(-.6,e.z)),e.applyMatrix4(r.dest.m);let n=r.dest.yaw-r.car.yaw,i=Math.cos(n),a=Math.sin(n),o=t.vx*i+t.vz*a;t.vz=t.vz*i-t.vx*a,t.vx=o,t.x=e.x,t.z=e.z,t.yaw+=n,r.stage=2}s>=1&&(this.trip=null,r.dest.shut=0,r.dest.t=4,this.world.sound(`ding`,r.dest.at))}},u8=10.5,d8=16.5,f8=4.6,p8=Math.tan(Math.PI/8),m8=e=>J(0,0,0,-e*Math.PI/4);function h8(e,t){let n=o8(e);if(n)return n===1&&(Math.abs(e-500)>17.2||t>14||t<-17)?`island`:[``,`mainlobby`,`casino`,`rage`,`doll`][n];if(Math.hypot(e,t)<10.5)return`garden`;let r=(Math.round(Math.atan2(e,-t)/(Math.PI/4))%8+8)%8,i=r*Math.PI/4;return e*Math.sin(i)-t*Math.cos(i)>16.5?r:`hall`}var g8=p2(3),_8={wood:()=>d2(1024,1024,(e,t,n)=>{for(let n=0;n<8;n++){let r=[0,.3+g8()*.12,.62+g8()*.12,1],i=g8()*t;for(let a=0;a<3;a++)for(let o of[0,t]){let s=n*7+a,c=r[a]*t+i-o,l=(r[a+1]-r[a])*t,u=p2(s*31+5),d=205+u()*45;e.fillStyle=`rgb(${d},${d*.985},${d*.96})`,e.fillRect(c,n*128,l,128),e.globalAlpha=.1;for(let t=0;t<14;t++)e.fillStyle=u()>.5?`#000`:`#fff`,e.fillRect(c,n*128+u()*128,l,1+u()*2.5);e.globalAlpha=1,e.fillStyle=`rgba(0,0,0,.4)`,e.fillRect(c,n*128,2,128)}e.fillStyle=`rgba(0,0,0,.4)`,e.fillRect(0,n*128,t,2)}},.3),carpet:()=>d2(512,512,(e,t,n)=>{e.fillStyle=`#dcdcdc`,e.fillRect(0,0,t,n);for(let r=0;r<42e3;r++){let r=170+g8()*85;e.fillStyle=`rgba(${r},${r},${r},.6)`,e.fillRect(g8()*t,g8()*n,2,2)}},.6),tile:()=>d2(1024,1024,(e,t,n)=>{e.fillStyle=`#efeeeb`,e.fillRect(0,0,t,n);for(let r=0;r<5200;r++)e.fillStyle=[`#c9c5bd`,`#dcd7cc`,`#aeb3b8`,`#f8f7f4`,`#d8c5ae`][Math.floor(g8()*5)],e.beginPath(),e.ellipse(g8()*t,g8()*n,1+g8()*6,1+g8()*4,g8()*3,0,7),e.fill();e.strokeStyle=`rgba(120,120,120,.55)`,e.lineWidth=3,e.strokeRect(0,0,t,n)},.33),space:()=>d2(1024,1024,(e,t,n)=>{e.fillStyle=`#07061a`,e.fillRect(0,0,t,n);for(let r=0;r<26;r++){let i=g8()*t,a=g8()*n,o=120+g8()*220,s=e.createRadialGradient(i,a,0,i,a,o);s.addColorStop(0,[`rgba(140,50,220,.20)`,`rgba(40,90,230,.18)`,`rgba(240,60,170,.13)`][r%3]),s.addColorStop(1,`transparent`);for(let r of[-t,0,t])for(let i of[-n,0,n])e.save(),e.translate(r,i),e.fillStyle=s,e.fillRect(-t,-n,t*3,n*3),e.restore()}for(let r=0;r<1500;r++){e.fillStyle=`rgba(255,255,255,${.25+g8()*.75})`;let r=g8()**6*4+.7;e.fillRect(g8()*t,g8()*n,r,r)}},.09)},v8=e=>_8[`_`+e]||=_8[e]();function y8(e,t,n){let r=new pf(new id([[-16.5*p8,d8],[d8*p8,d8],[31*p8,31],[-31*p8,31]].map(([e,t])=>new B(e,t)))).rotateX(-Math.PI/2);if(!t){let e=r.index.array;for(let t=0;t<e.length;t+=3)[e[t],e[t+1]]=[e[t+1],e[t]];r.computeVertexNormals()}let i=new G(r,n);return i.position.y=e,i.receiveShadow=t,i}function b8(e,t,n,r=1,i=`#e9e6df`){let a=p2(Math.round(t*91+n*37));e.cyl(`satin`,i,.24*r,.18*r,.46*r,t,.23*r,n).cyl(`matte`,`#3d2c20`,.215*r,.215*r,.02,t,.455*r,n);for(let i=0;i<17;i++){let o=i*2.4,s=.25+a()*.55,c=(.5+a()*.6)*r;e.geo(`satin`,[`#2f7d46`,`#3f9955`,`#266a3c`][i%3],new mf(.5,8,6).scale(.15*r,c,.02).translate(0,c/2,0),t,.44*r,n,o,s)}e.solid(.42*r,.42*r,t,n)}function x8(e,t,n,r,i=2.3,a=`#5b6673`){e.at(J(t,0,n,r),()=>{e.rbox(`matte`,a,i,.26,.92,.07,0,.29,0).rbox(`matte`,a,i,.55,.24,.1,0,.6,-.36);for(let t of[-1,1]){e.rbox(`matte`,a,.22,.46,.92,.09,t*(i/2-.1),.42,0);for(let n of[-1,1])e.cyl(`metal`,`#2a2d31`,.025,.02,.17,t*(i/2-.15),.08,n*.36,8)}let t=i>1.5?2:1,n=(i-.44)/t;for(let r=0;r<t;r++)e.rbox(`matte`,new U(a).offsetHSL(0,0,.05),n-.02,.16,.66,.06,(r-(t-1)/2)*n,.49,.1);e.solid(i,.95,0,0)})}function S8(e,t,n,r,i,a=.4,o=`#8a5f3c`){e.rbox(`satin`,o,r,.05,i,.02,t,a,n);for(let o of[-1,1])for(let s of[-1,1])e.cyl(`metal`,`#26282c`,.02,.02,a,t+o*(r/2-.08),a/2,n+s*(i/2-.08),8);e.solid(r,i,t,n)}function C8(e,t,n,r,i,a,o){e.rbox(`matte`,a,r,.02,i,.01,t,.012,n).rbox(`matte`,o,r-.35,.02,i-.35,.01,t,.016,n)}function w8(e,t,n){e.cyl(`metal`,`#26282c`,.16,.16,.03,t,.015,n).cyl(`metal`,`#26282c`,.014,.014,1.6,t,.8,n,8).cyl(`glow`,`#ffd9a6`,.15,.22,.3,t,1.62,n),e.solid(.3,.3,t,n)}function T8(e,t,n,{top:r=`#d9b48a`,leg:i=`#2a2d33`,w:a=1.8,accent:o=`#ffffff`,extra:s=!0}={}){e.at(J(t,0,n),()=>{e.rbox(`satin`,r,a,.05,.8,.02,0,.73,0);for(let t of[-1,1])e.box(`metal`,i,.05,.71,.7,t*(a/2-.1),.355,0);e.box(`satin`,i,a-.3,.3,.03,0,.5,-.3),e.rbox(`satin`,`#15171b`,1.02,.6,.04,.02,0,1.2,-.2).box(`metal`,i,.06,.3,.04,0,.9,-.23).rbox(`metal`,i,.32,.02,.2,.01,0,.765,-.22),e.rbox(`satin`,`#1d2025`,.46,.022,.15,.01,0,.768,.2);for(let t=0;t<4;t++)e.box(`matte`,t===3?o:`#4a505a`,t===3?.2:.42,.006,.024,0,.781,.152+t*.032);e.sph(`satin`,`#1d2025`,.035,.36,.77,.2,1,.6,1.5),s&&(e.cyl(`satin`,o,.04,.035,.1,-.62,.805,.12),e.box(`matte`,`#f4f2ec`,.21,.012,.29,.66,.762,.1,.2).rbox(`satin`,`#23262b`,.2,.44,.42,.02,a/2-.25,.24,0))}),e.solid(a,.8,t,n)}function E8(e){let t=new l2;t.rbox(`matte`,e,.5,.1,.48,.04,0,.44,0).rbox(`matte`,e,.46,.6,.08,.04,0,.86,.25,0,.1).cyl(`metal`,`#2a2d31`,.03,.03,.3,0,.26,0,10).box(`metal`,`#2a2d31`,.05,.3,.03,0,.6,.27);for(let e=0;e<5;e++){let n=e*1.2566;t.box(`metal`,`#2a2d31`,.035,.03,.28,Math.sin(n)*.14,.09,Math.cos(n)*.14,n).sph(`satin`,`#15171a`,.035,Math.sin(n)*.28,.035,Math.cos(n)*.28)}for(let e of[-1,1])t.box(`satin`,`#23262b`,.05,.03,.28,e*.27,.65,.04).box(`satin`,`#23262b`,.03,.2,.05,e*.27,.55,.06);return t.build()}function ex(e,t,n,r,i,a=2.4,o=2.5){let s=p2(i),c=[`#c8553d`,`#2f6690`,`#f0c75e`,`#588157`,`#e8e4d9`,`#6d597a`,`#1d3557`,`#d68c45`];e.at(J(t,0,n,r),()=>{e.box(`satin`,`#5a3f2b`,a,o,.03,0,o/2,-.16);for(let t of[-1,1])e.box(`satin`,`#6b4b33`,.05,o,.36,t*a/2,o/2,0);for(let t=0;t<=5;t++){let n=.06+t*(o-.1)/5;if(e.box(`satin`,`#6b4b33`,a,.04,.36,0,n,0),t===5)break;let r=-a/2+.08;for(;r<a/2-.12;){if(s()<.08){e.sph(`metal`,`#c9a24b`,.08,r+.12,n+.1,.02),r+=.32;continue}if(s()<.07){r+=.2;continue}let t=.03+s()*.035,i=.24+s()*.13;e.box(`matte`,c[Math.floor(s()*8)],t,i,.22,r+t/2,n+.02+i/2,.02),r+=t+.004}}e.solid(a,.4,0,0)})}var tx=class{constructor(e,t,n){Object.assign(this,{world:e,slot:t,accent:`#ffffff`,wall:`#eceae5`,floor:`wood`,floorColor:`#b98c5e`,ceiling:`#f2f1ee`,far:`wall`,...n}),this.m=m8(t),this.k=new l2(e.colliders),this.k.m=this.m.clone(),this.group=new di,this.group.applyMatrix4(this.m),this.lamps=new di,this.lamps.applyMatrix4(this.m),e.lampsIn.add(this.lamps),e.scene.add(this.group),this.frames=0,this.shell()}add(e){return(e.isLight?this.lamps:this.group).add(e),e}on(e,t,n,r=.17){if(e===`far`)return J(t,n,-31+r);let i=Math.cos(Math.PI/8),a=Math.sin(Math.PI/8),o=e===`right`?1:-1,s=-16.5-t*14.5;return J(o*-s*p8-o*i*r,n,s-a*r,Math.atan2(-o*i,-a))}frame(e,t,n,r,i){let a=new y4(`room${this.slot}-${this.frames++}`,this.m.clone().multiply(this.on(e,t,n,.18)),r,i);return this.world.scene.add(a.group),this.world.frames.push(a),a}sign(e,t,n,r){let i=f2(e,n,r);return i.applyMatrix4(t),this.add(i)}picture(e,t,n,r,i={}){let a=new G(new df(n,r),new xs({map:e,transparent:!0,...i}));return a.applyMatrix4(t),this.add(a)}shell(){let{k:e,wall:t,accent:n}=this,r=14.5/Math.cos(Math.PI/8),i=31*p8;e.walls=!0;let a=new Tf({map:v8(this.floor),color:this.floorColor,roughness:this.floor===`carpet`?.95:.4});this.add(y8(.001,!0,a)),this.add(y8(f8,!1,this.ceiling===`space`?new xs({map:v8(`space`)}):new Tf({color:this.ceiling,roughness:.95,emissive:this.ceiling,emissiveIntensity:.28})));for(let i of[`left`,`right`])e.at(this.on(i,.5,0,.08),()=>{e.box(`matte`,t,r,f8,.16,0,f8/2,0).box(`satin`,`#2b2e33`,r,.12,.03,0,.06,.09),e.solid(r,.2,0,0),e.glow=1.7,e.box(`glow`,n,r-.5,.025,.03,0,4.5,.1),e.glow=0});let o=(n,r)=>e.box(`matte`,t,r,f8,.2,n,f8/2,-31);if(this.secret){let[e,t]=this.secret;o((e-i)/2,e+i),o((t+i)/2,i-t)}else if(this.far===`wall`)o(0,i*2);else{let n=this.mid??3.2,r=i-n;this.lifts?e.at(J(0,0,-31),()=>c8(e,t,n,f8)):n&&o(0,n*2);for(let i of[-1,1]){let a=i*(n+r/2);e.box(`matte`,t,r,.35,.2,a,.175,-31).box(`matte`,t,r,.3,.2,a,4.449999999999999,-31).box(`glass`,`#fff`,r,3.9499999999999997,.04,a,f8/2,-31);for(let t=0;t<=5;t++)e.box(`satin`,`#24272b`,.07,3.9999999999999996,.12,i*(n+r*t/5),f8/2,-31)}}if(this.lifts)for(let t of[-1,1])e.solid(i-this.mid,.24,t*(i+this.mid)/2,-31);else if(this.secret){let[t,n]=this.secret;e.solid(t+i,.24,(t-i)/2,-31).solid(i-n,.24,(n+i)/2,-31)}else e.solid(i*2,.24,0,-31);let s=d8*p8;e.clear=!0;for(let t of[-1,1]){let n=s-1.6,r=t*(1.6+n/2);e.box(`glass`,`#fff`,n,3,.05,r,1.55,-16.5).box(`satin`,`#24272b`,n,.08,.12,r,.04,-16.5).solid(n,.14,r,-16.5);for(let r=0;r<=3;r++)e.box(`satin`,`#24272b`,r?.05:.1,3.05,.12,t*(1.6+n*r/3),1.52,-16.5)}if(e.clear=!1,e.box(`satin`,`#24272b`,s*2,1.5599999999999996,.16,0,3.82,-16.5),e.glow=2.2,e.box(`glow`,n,s*2-.3,.035,.02,0,3.12,-16.41),e.glow=0,this.sign(this.name,J(0,3.82,-16.4),.72,{glow:1.15,width:8}).position.x=0,this.ceiling!==`space`){e.glow=1.5;for(let[t,n]of[[-3,-20],[3,-20],[-4.2,-24],[4.2,-24],[-5.4,-28],[5.4,-28]])e.rbox(`glow`,`#fff6e8`,1.7,.03,.22,.01,t,4.569999999999999,n);e.glow=0}let c=new _m(this.light||`#ffe9cf`,(this.lightPower??26)*.42,17,1.5);c.position.set(0,2.5,-24.5),this.add(c),this.lamp=c,e.walls=!1}station(e,t,n){return T8(this.k,e,t,n),{x:e,z:t+.72,room:this}}finish(){this.world.scene.add(this.k.build())}};function nx(e,t){let n=t.style===`space`,r=t.style===`voxel`,a=new tx(e,t.slot,{name:t.name,wall:t.wall||`#e4e7ea`,accent:t.accent,far:`window`,light:n?`#b58cff`:r?`#d9ffe6`:`#fff1dd`,lightPower:30,floor:n?`carpet`:`wood`,floorColor:n?`#2b2450`:r?`#8f7350`:`#b99a78`,ceiling:n?`space`:r?`#b9c4d8`:`#f2f1ee`}),{k:o}=a,s=new l2(e.colliders);s.m=a.m.clone().multiply(J(0,0,-30.25));let c=function(e,t,n,r){let i=new di,a=t===`voxel`?2.4:2.7,o=t===`voxel`?3.2:3.1,s=p2(5);if(t===`voxel`){let t=[`#1a1230`,`#21173d`,`#150f26`,`#2b1d4e`];for(let n=0;n<10;n++)for(let r=-4;r<4;r++)(n===0||n===9||r===-4||r===3)&&e.box(`satin`,t[Math.floor(s()*4)],.4,.4,.5,(r+.5)*.4,(n+.5)*.4,0);e.solid(.4,.5,-1.4,0).solid(.4,.5,1.4,0)}else e.geo(`metal`,`#23232b`,new hf(1.75,.17,12,48),0,1.72,0),e.glow=2.6,e.geo(`glow`,n,new hf(1.57,.035,8,64),0,1.72,.08),e.glow=0,e.rbox(`metal`,`#23232b`,3.3,.16,1,.05,0,0,0),e.solid(.5,.5,-1.6,0).solid(.5,.5,1.6,0);let c=w2(T2,`
    varying vec2 vUv; uniform vec3 a; uniform vec3 b; uniform float px;
    void main(){ vec2 u=vUv; if(px>0.) u=(floor(u*px)+.5)/px; vec2 p=(u-.5)*2.; float r=length(p), th=atan(p.y,p.x);
      float sw=fbm(vec2(r*3.,r*1.7)+vec2(sin(th+r*5.-t*1.1),cos(th+r*5.-t*1.1))*1.2);
      float arms=.5+.5*sin(th*3.+r*9.-t*2.2+sw*4.);
      vec3 c=mix(a*.35,a,arms); c=mix(c,b,smoothstep(.45,.9,sw)*.8); c+=pow(max(0.,1.-r),3.)*1.7*mix(a,vec3(1.),.6);
      float edge=px>0.?1.:smoothstep(1.,.96,r); gl_FragColor=vec4(c*1.25,edge*.96); }`,{a:{value:new U(n)},b:{value:new U(r)},px:{value:t===`voxel`?22:0}},{transparent:!0,side:2}),l=new G(new df(t===`voxel`?a:3.14,t===`voxel`?o:3.14),c);l.position.y=t===`voxel`?2:1.72,i.add(l);let u=new Float32Array(210),d=Array.from({length:70},()=>[s()*6.28,s(),.3+s()*1.3]),f=new xl(new go().setAttribute(`position`,new Ea(u,3)),new gl({color:new U(n).multiplyScalar(2),size:.05,transparent:!0,depthWrite:!1}));return f.frustumCulled=!1,f.position.y=1.8,i.add(f),{group:i,update(e,t){d.forEach(([e,n,r],i)=>{let a=(t*.25+n)%1;u[i*3]=Math.cos(e+a)*r,u[i*3+1]=Math.sin(e+a)*r,u[i*3+2]=(1-a)*1.6}),f.geometry.attributes.position.needsUpdate=!0}}}(s,t.style,t.accent,t.accent2||`#ffffff`);c.group.position.set(0,0,-30.25),a.add(c.group),e.scene.add(s.build()),e.updates.push(c.update),e.portals.push({room:a,project:t,z:-29.85});let l=new _m(t.accent,13,9,1.7);l.position.set(0,2,-28.8),a.add(l),o.glow=1.5;for(let e of[-1,1])for(let n=0;n<9;n++)o.box(`glow`,t.accent,.05,.012,.7,e*1.15,.008,-18.2-n*1.3);o.glow=0;let u=new URL(t.url).host;a.sign(u,J(0,4.31,-30.8),.36,{color:t.accent2||`#fff`,glow:1.5,width:5});let d=[[-3.9,-21],[3.9,-21],[-4.5,-25.2],[4.5,-25.2],[-7.3,-25.2],[7.3,-25.2]];t.workers.slice(0,6).forEach((i,o)=>{let[s,c]=d[o];e.stations.push({...a.station(s,c,{accent:t.accent,top:n?`#2a2540`:r?`#a9794c`:`#dfc3a0`}),project:t,worker:i,index:o})}),t.logo&&new tm().load(t.logo,e=>{e.colorSpace=pt,a.picture(e,a.on(`left`,.2,2.35,.2),1.9,1.9,{color:0xd8d8d8})}),r?function(e,t){let{k:n}=e,r=p2(9),a=(e,t,r,i,a,o)=>{n.box(`matte`,o,i,i*.8,i,e,t+i*.4,r),n.box(`matte`,a,i+.006,i*.2,i+.006,e,t+i*.9,r)};(t.capes||[]).slice(0,5).forEach((r,a)=>{let o=.36+a*.105;n.at(e.on(`left`,o,0,.24),()=>{n.box(`satin`,`#0f1930`,1.25,2.3,.06,0,2.02,-.03).box(`metal`,`#8a929e`,.95,.05,.05,0,2.87,.04),n.glow=1.6,n.box(`glow`,t.accent,1.1,.02,.03,0,3.24,.03),n.glow=0}),e.sign(r.name,e.on(`left`,o,1.12,.256),.15,{weight:700,width:1.12}),new tm().load(r.image,t=>{t.colorSpace=pt,t.magFilter=i,e.picture(t,e.on(`left`,o,2.1,.258),.92,1.472,{transparent:!1,color:0xdadada})})});for(let[e,t,i]of[[-9.6,-29.2,-1],[9.6,-29.2,1]]){for(let o=0;o<5;o++)for(let s=0;s<4;s++){let c=Math.max(0,3-Math.floor((4-o)*.7+(3-s)*.6+r()));for(let r=0;r<c;r++)r===c-1?a(e+i*(o-2)*.45,r*.45,t-(s-1.5)*.45,.45,`#63b84c`,`#8a6039`):n.box(`matte`,r?`#8a6039`:`#8b8f94`,.45,.45,.45,e+i*(o-2)*.45,r*.45+.225,t-(s-1.5)*.45)}n.solid(1.6,1.8,e+i*.5,t)}n.at(J(6.3,0,-18.1),()=>{for(let e=0;e<4;e++)n.box(`matte`,`#6e4f2f`,.3,.32,.3,0,.16+e*.32,0);for(let e=-2;e<=2;e++)for(let t=0;t<3;t++)for(let i=-2;i<=2;i++)Math.abs(e)+Math.abs(i)+t<4&&r()>.12&&n.box(`matte`,[`#3f8f3a`,`#4ca545`,`#357c33`][Math.floor(r()*3)],.31,.31,.31,e*.31,1.45+t*.31,i*.31);n.solid(.6,.6,0,0)});for(let e of[-2.1,2.1])n.box(`matte`,`#8a6039`,.09,.5,.09,e,2.3,-30.76,0,.3),n.glow=2.4,n.box(`glow`,`#ffb84a`,.11,.13,.11,e,2.58,-30.67),n.glow=0;n.box(`satin`,`#9a6a32`,.8,.5,.55,-6.2,.25,-18.3,.5).box(`satin`,`#7e5426`,.84,.16,.59,-6.2,.56,-18.3,.5).box(`metal`,`#d9d9d9`,.1,.16,.62,-6.2,.48,-18.3,.5).solid(.8,.6,-6.2,-18.3,.5)}(a,t):n?function(e,t,n){let{k:r}=e,i=(t,i,a,o,s,c)=>{let l=d2(256,128,(e,n,r)=>{let a=p2(Math.round(i*999));for(let i=0;i<r;){let r=3+a()*14;e.fillStyle=t[Math.floor(a()*t.length)],e.fillRect(0,i,n,r+1),i+=r}for(let i=0;i<26;i++)e.fillStyle=t[Math.floor(a()*t.length)],e.globalAlpha=.5,e.beginPath(),e.ellipse(a()*n,a()*r,8+a()*26,2+a()*4,0,0,7),e.fill()}),u=new G(new mf(i,32,20),new Tf({map:l,roughness:.7,emissiveMap:l,emissive:0xffffff,emissiveIntensity:.25})),d=new di;if(d.add(u),u.castShadow=!0,c){let e=new G(new ff(i*1.35,i*2,48),new Tf({color:c,side:2,transparent:!0,opacity:.75,emissive:c,emissiveIntensity:.3}));e.rotation.x=1.25,d.add(e)}d.position.set(a,o,s),d.rotation.z=.3,e.add(d),r.cyl(`metal`,`#55506e`,.006,.006,f8-o-i,a,(f8+o+i)/2,s,5),n.updates.push(e=>{u.rotation.y+=e*.15})};i([`#ff8a5c`,`#ffc18a`,`#d95f4b`,`#ffe0bd`],.55,-2.9,3.35,-23.2,`#ffcf9a`),i([`#4b7bff`,`#7fb4ff`,`#2c4bd1`,`#e6f0ff`],.42,3,3.5,-19.3),i([`#c04bff`,`#7d2be0`,`#ff7ad9`],.34,5.8,3.45,-23.4,`#ff9be6`),i([`#3fe066`,`#1f9e40`,`#c9ffd6`],.3,-5.6,3.6,-19),i([`#b8bcc8`,`#8f94a3`,`#d8dbe4`],.26,1.5,3.7,-26.6),r.at(J(-9.4,0,-28.4),()=>{r.cyl(`satin`,`#f0f1f6`,.42,.42,1.7,0,1.45,0,28).geo(`satin`,t.accent,new au(.42,.85,28),0,2.72,0).cyl(`metal`,`#4a4d59`,.26,.38,.28,0,.47,0),r.geo(`metal`,`#8b90a0`,new hf(.17,.035,10,24),0,1.75,.41).sph(`satin`,`#4cc8ff`,.15,0,1.75,.38,1,1,.4);for(let e=0;e<3;e++)r.box(`satin`,t.accent,.06,.75,.5,Math.sin(e*2.094)*.6,.6,Math.cos(e*2.094)*.6,e*2.094);r.glow=2.4,r.geo(`glow`,`#ff9a3c`,new au(.2,.34,16),0,.18,0,0,Math.PI),r.glow=0,r.solid(1.1,1.1,0,0)});for(let[e,n]of[[9.4,-28.8],[-6.3,-18.3]]){r.cyl(`matte`,`#2f2a48`,.6,.7,.22,e,.11,n,9),r.glow=1.3;for(let i=0;i<6;i++)r.geo(`glow`,i%2?t.accent:`#4c7dff`,new au(.12,.7+i%3*.35,5),e+Math.cos(i)*.25,.55+i%3*.13,n+Math.sin(i)*.25,i,Math.cos(i)*.25,Math.sin(i)*-.3);r.glow=0,r.solid(1,1,e,n)}r.at(J(6.2,0,-18.2,.5),()=>{for(let e=0;e<3;e++)r.cyl(`metal`,`#b9bdca`,.02,.02,1.25,Math.sin(e*2.1)*.22,.58,Math.cos(e*2.1)*.22,6,e*2.1,-.36);r.cyl(`satin`,`#eceef5`,.09,.07,1.05,0,1.3,0,18,0,.95).cyl(`satin`,t.accent,.1,.1,.1,0,1.59,.41,18,0,.95),r.solid(.6,.6,0,0)})}(a,t,e):(b8(o,-6.4,-18.2,1.3),b8(o,6.4,-18.2,1.3),b8(o,-10.6,-29.6,1.5),b8(o,10.6,-29.6,1.5),x8(o,8.6,-28.2,-Math.PI/2-.39,2.1)),a.frame(`right`,.17,2.1,1.7,1.2),a.frame(`right`,.38,2.1,1.4,1.4),a.frame(`right`,.62,2.1,2,1.3),a.frame(`left`,r?.9:.46,2.1,r?1.2:1.8,1.2),r||a.frame(`left`,.72,2.1,1.3,1.6),a.finish()}function rx(e,t){let n=new tx(e,t.slot,{name:t.name,wall:t.wall,accent:t.accent,far:`window`,floor:`wood`,floorColor:`#d9d3c8`,ceiling:`#f4f2ee`,light:`#fff4e6`,lightPower:30}),{k:r}=n,i=[`#ff4f5e`,`#ff9f1c`,`#ffd23f`,`#2ec47a`,`#2d9cdb`,`#8a5cff`],a=p2(21),o=[[-3.9,-21],[3.9,-21],[-4.5,-25.2],[4.5,-25.2],[-7.3,-25.2],[7.3,-25.2]];t.workers.slice(0,6).forEach((a,s)=>{let[c,l]=o[s];e.stations.push({...n.station(c,l,{accent:i[s],top:`#f3efe8`,extra:!1}),project:t,worker:a,index:s}),r.rbox(`satin`,`#23262b`,.42,.016,.28,.008,c-.6,.765,l+.14,.12).box(`satin`,`#4b5262`,.34,.004,.21,c-.6,.776,l+.14,.12).cyl(`satin`,`#f4f4f4`,.006,.006,.17,c-.5,.786,l+.16,8,.7,0,Math.PI/2).cyl(`satin`,i[s],.045,.04,.12,c+.66,.815,l+.1);for(let e=0;e<5;e++)r.cyl(`satin`,i[(s+e)%6],.007,.007,.19,c+.66+Math.cos(e*1.26)*.02,.9,l+.1+Math.sin(e*1.26)*.02,6,e*1.26,.15)}),i.forEach((e,t)=>r.box(`satin`,e,.2,.012,9.2,(t-2.5)*.2,.008,-21.9)),n.sign(`Newest work`,J(0,4.18,-30.86),.42,{color:`#22252b`,width:5});for(let t=0;t<6;t++){let a=(t%3-1)*1.95,o=t<3?3.05:1.3;r.box(`satin`,`#1d1f23`,1.72,1.62,.05,a,o,-30.86);let s=new G(new df(1.6,1.5),new xs({color:new U(i[t]).multiplyScalar(.8)}));s.position.set(a,o,-30.828),n.add(s),e.showcase.push(s)}let s=-27.5;r.rbox(`metal`,`#2a2d33`,.9,.04,.6,.02,0,.02,s).box(`metal`,`#2a2d33`,.14,.98,.1,0,.52,-27.55).solid(1.2,.6,0,s),r.at(J(0,1.13,s,0,-.62),()=>{r.rbox(`satin`,`#15171b`,1.36,.86,.06,.03,0,0,0)});let c=document.createElement(`canvas`);c.width=768,c.height=480;let l=new wl(c);l.colorSpace=pt,l.anisotropy=8;let u=new G(new df(1.26,.7875),new xs({map:l}));u.applyMatrix4(J(0,1.13,s,0,-.62).multiply(J(0,0,.034))),n.add(u),e.galleryScreen={c,tex:l},e.interact.push({at:new V(0,1.13,s).applyMatrix4(n.m),reach:2.8,aim:.78,owner:!0,label:`Look through every picture`,use:()=>e.open(`gallery`)}),n.sign(`Pick a color`,n.on(`left`,.3,3.55,.2),.32,{color:`#22252b`});let d=new U;for(let e=0;e<14;e++)for(let t=0;t<6;t++){let i=n.on(`left`,.1+e*.0305,1.05+t*.4,.17);r.at(i,()=>{r.box(`matte`,`#ffffff`,.4,.36,.02,0,0,0).box(`matte`,`#${d.setHSL(e/14,.78,.82-t*.115).getHexString()}`,.36,.25,.012,0,.035,.012)})}for(let[e,t,n,a]of[[-9.9,.1,3.3,0],[-9.35,-.09,2.8,4],[-8.85,.06,3.05,2]])r.at(J(e,0,-29.7,0,0,t),()=>{r.cyl(`satin`,i[a],.17,.17,n-.9,0,.35+(n-.9)/2,0,6).cyl(`satin`,`#ff9db0`,.17,.17,.22,0,.12,0,20).cyl(`metal`,`#cfd3d8`,.178,.178,.14,0,.29,0,20).cyl(`matte`,`#e8c79a`,.06,.17,.36,0,n-.37,0,6).cyl(`satin`,i[a],.004,.06,.16,0,n-.11,0,6)});r.solid(1.7,.7,-9.4,-29.7),r.at(J(-6.2,0,-28.9,.35),()=>{for(let e of[-1,1])r.box(`satin`,`#a9794c`,.05,2.05,.05,e*.42,1,0,0,-.13,e*-.1);r.box(`satin`,`#a9794c`,.05,1.9,.05,0,.93,-.42,0,.22).box(`satin`,`#a9794c`,1.15,.06,.12,0,.8,.07),r.solid(1,.8,0,-.1)});let f=d2(512,640,(e,t,n)=>{e.fillStyle=`#fbf8f1`,e.fillRect(0,0,t,n);for(let r=0;r<26;r++){e.strokeStyle=i[Math.floor(a()*6)],e.globalAlpha=.85,e.lineWidth=14+a()*44,e.lineCap=`round`,e.beginPath();let o=n*(.15+.7*r/26);e.moveTo(60+a()*120,o),e.bezierCurveTo(t*.3,o-120*a(),t*.6,o+120*a(),t-60-a()*140,o+30*(a()-.5)),e.stroke()}e.globalAlpha=1});r.at(J(-6.2,1.46,-28.9,.35).multiply(J(0,0,.09,0,-.13)),()=>r.box(`matte`,`#ffffff`,1,1.25,.035,0,0,0)),n.picture(f,J(-6.2,1.46,-28.9,.35).multiply(J(0,0,.112,0,-.13)),.98,1.23,{transparent:!1,color:0xdedede}),[[7.2,-28.8,0],[7.75,-28.4,1],[8.2,-29.1,4],[7.7,-29.3,3],[-6.1,-18.1,5],[-6.6,-18.4,2]].forEach(([e,t,n],o)=>{r.cyl(`metal`,`#c9ced4`,.2,.19,.36,e,.18,t,24).cyl(`satin`,i[n],.185,.185,.012,e,.363,t,24).box(`satin`,i[n],.07,.24,.02,e,.25,t+.195).solid(.42,.42,e,t);for(let s=0;s<7;s++){let c=.05+a()*.16;r.cyl(`satin`,i[n],c,c,.006,e+(a()-.5)*1.1,.006+o*.0015+s*2e-4,t+.35+a()*.5,20)}});let p=new di;p.position.set(0,3.75,-20.6);for(let e=0;e<12;e++){let t=new G(new ff(.42,.85,8,1,e*Math.PI/6,Math.PI/6-.03),new Tf({color:new U().setHSL(e/12,.85,.55),side:2,roughness:.4,emissive:new U().setHSL(e/12,.85,.4),emissiveIntensity:.35}));p.add(t)}n.add(p),r.cyl(`metal`,`#55585f`,.008,.008,.8499999999999996,0,4.175,-20.6,6),e.updates.push(e=>{p.rotation.y+=e*.35}),x8(r,9.1,-26.6,-Math.PI/2-.39,2.1,`#ff6f91`),b8(r,6.4,-18.2,1.2,i[2]),b8(r,10.9,-29.6,1.6,i[4]),n.frame(`right`,.17,2.1,1.7,1.2),n.frame(`right`,.38,2.1,1.4,1.4),n.frame(`right`,.62,2.1,2,1.3),n.frame(`left`,.66,2.1,1.5,1.2),n.finish()}function ix(e,t){let n=new tx(e,t,{name:`Available`,wall:`#e6e8ea`,accent:`#9fd0ff`,far:`window`,mid:0,floorColor:`#c3a888`,lightPower:20}),{k:r}=n;for(let[e,t]of[[-3.9,-21],[3.9,-21],[-4.5,-25.2],[4.5,-25.2]]){T8(r,e,t,{extra:!1});let i=E8(`#8d959e`);i.position.set(e,0,t+.62),n.add(i),r.solid(.5,.45,e,t+.72)}b8(r,-6.4,-18.2,1.2),b8(r,10.4,-29.4,1.6),b8(r,-10.4,-29.4,1.6),C8(r,0,-28.4,5,2.6,`#7f97ab`,`#94abbd`),S8(r,0,-28.4,1.3,.7),r.rbox(`matte`,`#c79a68`,.5,.38,.4,.01,.1,.61,-28.4,.4),n.sign(`This room is waiting for a project`,n.on(`left`,.3,2.7,.2),.34,{color:`#5b6a78`,weight:700}),n.frame(`right`,.25,2.1,1.7,1.2),n.frame(`right`,.55,2.1,2.2,1.4),n.frame(`left`,.72,2,1.8,1.3),n.finish()}var ax=e=>e?[e[0]+(e[4]||0)*500,e[1],e[2],e[3]]:null,ox=(e,t)=>{let n=new ms(new es({transparent:!0,depthWrite:!1,depthTest:!1,map:d2(512,128,n=>{n.font=`800 44px ${Y}`;let r=Math.min(420,n.measureText(e).width)+56;n.fillStyle=t,n.beginPath(),n.roundRect(256-r/2,24,r,76,24),n.fill(),n.fillStyle=`#14171d`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(e,256,64,420)})}));return n.scale.set(1.3,.325,1),n.renderOrder=20,n},sx=new xs({colorWrite:!1,depthWrite:!1,depthTest:!1,stencilWrite:!0,stencilRef:1,stencilZPass:7681}),cx=[`#ff8a5c`,`#4cc8ff`,`#ffd14c`,`#7ee08a`,`#ff7ab8`,`#a58bff`],lx=()=>{let e=new ms(new es({transparent:!0,depthWrite:!1,depthTest:!1,map:d2(128,128,e=>{e.fillStyle=`#14181f`,e.beginPath(),e.arc(64,64,60,0,7),e.fill(),e.fillStyle=e.strokeStyle=`#ffffff`,e.beginPath(),e.moveTo(28,52),e.lineTo(44,52),e.lineTo(64,34),e.lineTo(64,94),e.lineTo(44,76),e.lineTo(28,76),e.fill(),e.lineWidth=7,e.lineCap=`round`;for(let t of[16,30])e.beginPath(),e.arc(68,64,t,-.8,.8),e.stroke()})}));return e.renderOrder=21,e.visible=!1,e},ux=class{constructor(e,t){this.p=t,this.id=t.id,this.scene=e,this.f=o3(a3(n3(t.wear)||t.look,cx[t.look%6])),this.r=this.f.root,this.to=ax(t.p)||[0,0,22.5,0],this.name=t.name,this.w=0,this.swing=9,this.v=0,this.r.position.set(this.to[0],this.to[1]+.92,this.to[2]),this.r.rotation.y=this.to[3];let n=t.role===`owner`?`#ffb35c`:cx[t.look%6];this.tag=ox(t.name,n),this.mic=t.mic===!0,this.talking=0,this.icon=lx(),e.add(this.r,this.tag,this.icon),this.rim=(e=>new Cf({uniforms:{color:{value:new U(e)}},depthWrite:!1,depthFunc:6,stencilWrite:!0,stencilRef:1,stencilFunc:517,vertexShader:`#include <skinning_pars_vertex>
  void main() { vec3 transformed = position, objectNormal = normal;
    #include <skinbase_vertex>
    #include <skinnormal_vertex>
    #include <skinning_vertex>
    vec4 v = modelViewMatrix * vec4(transformed, 1.0); gl_Position = projectionMatrix * v; vec2 n = (normalMatrix * objectNormal).xy; n /= max(length(n), 1e-4);
    gl_Position.xy += n * vec2(projectionMatrix[0][0] / projectionMatrix[1][1], 1.0) * 0.008 * gl_Position.w; // the same width at any distance
    v.xyz *= max(0.1, 1.0 - 0.4 / length(v.xyz)); vec4 near = projectionMatrix * v; gl_Position.z = near.z / near.w * gl_Position.w; }`,fragmentShader:`uniform vec3 color; void main() { gl_FragColor = vec4(color, 1.0); 
#include <tonemapping_fragment>
#include <colorspace_fragment>
 }`}))(n);let r=[];this.r.traverse(e=>e.isMesh&&r.push(e));for(let e of r){e.renderOrder=2;for(let[t,n]of[[sx,1],[this.rim,1.5]]){let r=new Sc(e.geometry,t);r.boundingSphere=e.boundingSphere,r.renderOrder=n,e.add(r),r.bind(e.skeleton,e.bindMatrix)}}}update(e,t){let{f:n,r}=this,[i,a,o,s]=this.to,c=i-r.position.x,l=o-r.position.z,u=Math.hypot(c,l)>5,d=u?1:Math.min(1,e*10);r.position.x+=c*d,r.position.z+=l*d;let f=a+.92;r.position.y+=(f-r.position.y)*d,r.rotation.y+=Math.atan2(Math.sin(s-r.rotation.y),Math.cos(s-r.rotation.y))*d,this.v+=((u?0:Math.hypot(c,l)*d/Math.max(e,.001))-this.v)*Math.min(1,e*8);let p=Math.min(1,this.v/2);this.w+=e*(4+this.v*1.6),this.swing+=e;let m=Math.sin(this.w)*.6*p,h=Math.cos(this.w);n.LL[0].rotation.x=m,n.RL[0].rotation.x=-m,n.LL[1].rotation.x=-Math.max(0,-h)*.8*p-.03,n.RL[1].rotation.x=-Math.max(0,h)*.8*p-.03;let g=this.swing<.35?Math.sin(this.swing/.35*Math.PI):0;n.L[0].rotation.set(-m*.8,0,-.1),n.R[0].rotation.set(m*.8*(1-g)+1.6*g,0,.1),n.L[1].rotation.x=.25,n.R[1].rotation.x=.25*(1-g),this.fall=Math.max(0,(this.fall||0)-e);let _=this.fall>0?Math.min(1,(1.7-this.fall)/.3):0;if(r.rotation.x=_*Math.PI/2,_&&(r.position.y=.92-_*.76+a),this.gun){let e=!!n6[this.hold].tip;n.R[0].rotation.set(e?1.15:.75+1.5*g,0,.05),n.R[1].rotation.x=e?.42:.7*(1-g)}let v=o8(i)===o8(t.x);this.tag.visible=v,r.visible=v&&Math.hypot(r.position.x-t.x,r.position.z-t.z)>.6,this.tag.position.set(r.position.x,r.position.y+1.2,r.position.z);let y=this.tag.position.distanceTo(t),b=Math.max(1,y/9);if(this.tag.scale.set(1.3*b,.325*b,1),this.icon.visible=this.mic&&v,this.mic){let e=this.talking>.06;this.icon.position.copy(this.tag.position).y+=.27*b,this.icon.scale.setScalar((e?.27+Math.min(.1,this.talking*.2):.2)*b),this.icon.material.color.set(e?`#5cff94`:`#9aa5b5`)}}take(e){this.gun&&(this.gun.removeFromParent(),this.gun.traverse(e=>e.geometry?.dispose())),this.gun=null,this.hold=e,n6[e]&&(this.gun=r6(e),this.gun.position.y=-.25,this.gun.rotation.x=-Math.PI/2,this.f.R[1].add(this.gun))}remove(){this.scene.remove(this.r,this.tag,this.icon),this.icon.material.map.dispose(),this.icon.material.dispose(),this.tag.material.map.dispose(),this.tag.material.dispose(),this.rim.dispose(),this.r.traverse(e=>{e.geometry?.dispose(),e.skeleton?.dispose()})}},dx=class extends EventTarget{friends=new Map;invite=null;#e;#t=``;#n=0;#r=0;constructor(e,t){super(),this.game=e,this.world=t;let n;e.wardrobe.addEventListener(`change`,()=>{clearTimeout(n),n=setTimeout(()=>this.#l({t:`wear`,w:e.wardrobe.look}),300)})}get on(){return this.#e?.readyState===1&&!!this.id}#i(e,t,n=!1){this.dispatchEvent(new CustomEvent(`say`,{detail:{name:e,text:t,mine:n}}))}#a(e,t){this.dispatchEvent(new CustomEvent(`say`,{detail:{name:e,text:t,note:!0}}))}#o(){this.dispatchEvent(new Event(`change`))}async resume(){if(this.game.me.local)return;let e=await fetch(`/api/studio/invite`).catch(()=>null);e?.ok&&this.#s(await e.json())}async setInvite(e){let t=await fetch(`/api/studio/invite`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify({on:e})}).catch(()=>null);if(!t?.ok)throw Error(`That did not work. Reload the page and try again.`);this.#s(await t.json())}#s(e){this.invite=e.on?e:null,e.on&&!this.#e&&this.join(this.game.me.name||`Cosmik`),e.on||this.leave(),this.#o()}join(e){this.name=e;let t=this.#e=new WebSocket(`${location.origin.replace(`http`,`ws`)}/api/studio/room`);return new Promise((n,r)=>{t.onopen=()=>t.send(JSON.stringify({t:`hi`,name:e,wear:this.game.wardrobe.look})),t.onmessage=e=>{let t=JSON.parse(e.data);t.t===`you`&&(this.#r=0,n()),this.#f(t)},t.onclose=n=>{if(r(Error(`closed`)),t!==this.#e)return;this.#e=null,this.id=null,this.#c();let i=n.code===4001;this.game.guest?i||++this.#r>5?this.dispatchEvent(new Event(`over`)):setTimeout(()=>this.join(e).catch(()=>{}),1500*this.#r):i?this.invite=null:this.invite&&++this.#r<20&&setTimeout(()=>this.invite&&!this.#e&&this.join(e).catch(()=>{}),Math.min(15e3,1500*this.#r)),this.#o()}})}leave(){let e=this.#e;this.#e=null,this.id=null,e?.close(),this.#c()}#c(){for(let e of this.friends.keys())this.world.pong.gone(e);for(let e of this.friends.values())e.remove();this.friends.clear()}#l(e){this.on&&this.#e.send(JSON.stringify(e))}say(e){return this.#l({t:`say`,text:e}),this.on}voice(e,t){this.#l({t:e,on:t})}rtc(e,t,n){this.#l({t:`rtc`,to:e,k:t,d:n})}tab(e){this.#l({t:`tab`,...e})}event(e){this.#l({t:`ev`,e})}#u(){let e=this.world.armory.held;e>=0&&this.event({k:`hold`,n:e});let t=this.world.rage.broken;t.length&&this.event({k:`rubble`,b:t}),this.world.pong.hello(),this.world.arcade.hello()}framesChanged(){this.game.guest||this.#l({t:`frames`})}shareWorkers(){!this.game.guest&&this.on&&this.#l({t:`state`,w:Object.fromEntries(this.game.workers.map(e=>[e.id,e.status]))})}#d(e){this.friends.get(e.id)?.remove(),this.friends.set(e.id,new ux(this.world.root,e))}#f(e){let t=this.friends.get(e.id),{game:n,world:r}=this;if(e.t===`you`)this.id=e.id,this.#c(),e.players.forEach(e=>this.#d(e)),this.#t=``,this.#u(),this.shareWorkers(),this.dispatchEvent(new Event(`back`)),this.#o();else if(e.t===`tab`)this.dispatchEvent(new CustomEvent(`tab`,{detail:e.s}));else if(e.t===`join`)this.#d(e.p),this.#a(e.p.name,`joined`),this.#t=``,this.#u(),this.shareWorkers(),this.#o();else if(e.t===`left`&&t)r.pong.gone(e.id),t.remove(),this.friends.delete(e.id),this.#a(t.name,`left`),this.#o();else if(e.t===`wear`&&t){let{to:n,mic:i,talking:a}=t,o=new ux(r.root,{...t.p,wear:e.w});o.id=t.id,t.remove(),Object.assign(o,{to:n,mic:i,talking:a}),t.gun&&o.take(t.hold),o.r.position.copy(t.r.position),o.r.rotation.y=t.r.rotation.y,this.friends.set(e.id,o)}else if(e.t===`p`&&t)t.to=ax(e.p);else if(e.t===`mic`&&t)t.mic=e.on,e.on||(t.talking=0);else if(e.t===`rtc`&&t)this.dispatchEvent(new CustomEvent(`rtc`,{detail:e}));else if(e.t===`state`&&n.guest)n.workers.forEach(t=>t.set(e.w[t.id]||`idle`,``));else if(e.t===`say`&&t)this.#i(t.name,e.text);else if(e.t===`said`)this.#i(`You`,e.text,!0);else if(e.t===`slow`)r.toast(`Slow down a little. That message was not sent.`);else if(e.t===`frames`)n.syncFrames();else if(e.t===`ev`){let i=e.e;if(i.k===`swing`&&t&&(t.swing=0),i.k===`smash`&&r.rage.hurt(i.i,i.d,i.v),i.k===`mend`&&r.rage.mend(),i.k===`rubble`&&r.rage.arrive(i.b),i.k===`hold`&&t&&t.take(i.n),i.k===`shot`&&t?.gun){let e=o8(t.to[0]);e===o8(n.player.x)&&r.armory.seen(t.hold,t.gun.localToWorld(new V(...n6[t.hold].tip||[0,0,0])),new V(i.b[0]+e*500,i.b[1],i.b[2]))}if((i.k===`out`||i.k===`won`)&&t&&r.doll.other(t,i),i.k===`pong`&&t&&r.pong.other(t,i),i.k===`arc`&&t&&r.arcade.other(t,i),i.k===`lift`&&r.lifts.other(i,n.player),i.k===`feed`&&r.feed(new V(...i.f),i.x),i.k===`punch`){let e=n.workers.find(e=>e.id===i.w),t=new V;e?.punch(new V(i.d[0],0,i.d[1]).normalize(),i.f)&&r.sound(`punch`,e.where(t))}}}update(e,t,n,r,i){for(let t of this.friends.values())t.update(e,n);if(!this.on||!i||(this.#n+=e)<.1)return;this.#n=0;let a=o8(r.x),o=[r.x-a*500,r.y,r.z,r.yaw,a].map(e=>Math.round(e*100)/100),s=o.join();s!==this.#t&&(this.#t=s,this.#l({t:`p`,p:o}))}},fx={iceServers:[{urls:`stun:stun.cloudflare.com:3478`}]},px=class extends EventTarget{on=!1;busy=!1;level=0;#e=null;#t=new Map;#n=new Map;#r=null;constructor(e,t){super(),this.game=e,this.net=t,t.addEventListener(`change`,()=>this.sync()),t.addEventListener(`rtc`,e=>this.#c(e.detail).catch(()=>{}));for(let e of[`pointerdown`,`keydown`])addEventListener(e,()=>{this.#r?.resume?.();for(let e of this.#n.values())e.audio?.paused&&e.audio.play().catch(()=>{})},!0)}get possible(){return this.net.on&&this.net.friends.size>0}#i(){this.dispatchEvent(new Event(`change`))}get hold(){return this.game.settings.talk===`hold`}get live(){return this.on&&(!this.hold||this.held)}held=!1;key(e){this.hold?this.held!==e&&(this.held=e,e&&!this.on?this.toggle():this.apply()):e&&this.toggle()}apply(){if(this.on){for(let e of this.#e.getAudioTracks())e.enabled=this.live;this.net.voice(`mic`,this.live)}this.#i()}async toggle(){if(this.busy)return;if(this.on){this.off();return}if(!this.possible){this.game.say(`Voice chat opens when friends are here.`);return}this.busy=!0,this.#i();let e=null;try{e=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}})}catch(e){this.game.say(e.name===`NotAllowedError`?`Your browser is blocking the microphone. Allow it for this site, then press V again.`:e.name===`NotFoundError`?`No microphone was found.`:`The microphone could not be opened. Another program may be using it.`,7)}this.busy=!1,e&&!this.possible&&(e.getTracks().forEach(e=>e.stop()),e=null),e&&(this.#e=e,this.on=!0,this.meter=this.#u(e),e.getAudioTracks()[0].onended=()=>this.off(),this.apply(),this.sync()),this.#i()}off(){if(this.on){this.on=this.held=!1,this.level=0,this.meter?.end(),this.meter=null,this.#e.getTracks().forEach(e=>{e.onended=null,e.stop()}),this.#e=null;for(let e of[...this.#t.keys()])this.#a(e,!0);this.net.voice(`mic`,!1),this.#i()}}sync(){let e=this.net.friends;for(let t of[...this.#t.keys()])e.has(t)||this.#a(t);for(let t of[...this.#n.keys()])e.has(t)||this.#o(t);if(this.on&&!this.possible&&(this.off(),this.game.say(`Everyone has left, so your mic is off.`)),this.on)for(let t of e.keys())this.#t.has(t)||this.#s(t);this.#i()}#a(e,t){let n=this.#t.get(e);n&&(this.#t.delete(e),n.pc.close(),t&&this.net.rtc(e,`bye`,``))}#o(e){let t=this.#n.get(e);if(!t)return;this.#n.delete(e),t.meter?.end(),t.pc.close(),t.audio&&(t.audio.pause(),t.audio.srcObject=null);let n=this.net.friends.get(e);n&&(n.talking=0)}async#s(e,t=!1){let n=new RTCPeerConnection(fx),r={pc:n,wait:[]};this.#t.set(e,r);for(let e of this.#e.getAudioTracks())n.addTransceiver(e,{direction:`sendonly`,streams:[this.#e]});n.onicecandidate=t=>{t.candidate&&this.#t.get(e)===r&&this.net.rtc(e,`ice-o`,JSON.stringify(t.candidate))},n.onconnectionstatechange=()=>{n.connectionState===`failed`&&this.#t.get(e)===r&&(n.close(),t?this.game.say(`${this.net.friends.get(e)?.name||`Someone`} may not hear you. One of your networks is blocking voice.`,8):this.#s(e,!0))};try{await n.setLocalDescription(),this.#t.get(e)===r&&this.net.rtc(e,`offer`,n.localDescription.sdp)}catch{}}async#c({id:e,k:t,d:n}){if(!this.net.friends.has(e))return;if(t===`bye`){this.#o(e);return}if(t===`offer`){this.#o(e);let t=new RTCPeerConnection(fx),r={pc:t,wait:[]};this.#n.set(e,r),t.onicecandidate=t=>{t.candidate&&this.#n.get(e)===r&&this.net.rtc(e,`ice-a`,JSON.stringify(t.candidate))},t.ontrack=t=>{if(t.track.kind!==`audio`||r.audio||this.#n.get(e)!==r)return;let n=new MediaStream([t.track]);r.audio=new Audio,r.audio.srcObject=n,r.audio.volume=this.game.settings.voice??1,r.audio.play().catch(()=>{}),r.meter=this.#u(n)},await t.setRemoteDescription({type:`offer`,sdp:n}),await this.#l(r),await t.setLocalDescription(),this.#n.get(e)===r&&this.net.rtc(e,`answer`,t.localDescription.sdp);return}let r=(t===`ice-o`?this.#n:this.#t).get(e);r&&(t===`answer`?(await r.pc.setRemoteDescription({type:`answer`,sdp:n}),await this.#l(r)):(r.wait.push(JSON.parse(n)),r.pc.remoteDescription&&await this.#l(r)))}async#l(e){for(let t of e.wait.splice(0))await e.pc.addIceCandidate(t).catch(()=>{})}#u(e){this.#r||=new AudioContext,this.#r.resume().catch(()=>{});let t=this.#r.createMediaStreamSource(e),n=this.#r.createAnalyser(),r=new Uint8Array(n.fftSize=512);return t.connect(n),{read:()=>{n.getByteTimeDomainData(r);let e=0;for(let t of r)e=Math.max(e,Math.abs(t-128));return e/128},end:()=>t.disconnect()}}setVolume(e){for(let t of this.#n.values())t.audio&&(t.audio.volume=e)}#d=0;update(e){if((this.#d+=e)<.08)return;this.#d=0;let t=(e,t)=>Math.max(t.read(),e*.7);this.meter&&(this.level=t(this.level,this.meter),this.dispatchEvent(new Event(`level`)));for(let[e,n]of this.#n){let r=this.net.friends.get(e);r&&n.meter&&(r.talking=t(r.talking||0,n.meter))}}},mx=class{constructor(e){this.volume=e}start(){if(this.c){this.c.resume();return}try{this.c=new AudioContext}catch{return}let e=(this.noise=this.c.createBuffer(1,this.c.sampleRate,this.c.sampleRate)).getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}#e(e,t,n,r,i=`bandpass`,a){let{c:o}=this,s=o.createBufferSource(),c=o.createBiquadFilter(),l=o.createGain(),u=o.currentTime;s.buffer=this.noise,c.type=i,c.frequency.setValueAtTime(e,u),a&&c.frequency.exponentialRampToValueAtTime(a,u+n),c.Q.value=t,l.gain.setValueAtTime(r,u),l.gain.exponentialRampToValueAtTime(1e-4,u+n),s.connect(c).connect(l).connect(o.destination),s.start(u,Math.random()*.6,n)}#t(e,t,n,r,i=`sine`,a=0){let{c:o}=this,s=o.createOscillator(),c=o.createGain(),l=o.currentTime+a;s.type=i,s.frequency.setValueAtTime(e,l),s.frequency.exponentialRampToValueAtTime(t,l+n),c.gain.setValueAtTime(1e-4,l),c.gain.exponentialRampToValueAtTime(r,l+.008),c.gain.exponentialRampToValueAtTime(1e-4,l+n),s.connect(c).connect(o.destination),s.start(l),s.stop(l+n+.02)}sing(e,t=0){let{c:n}=this,r=this.volume();if(!n||n.state!==`running`||r<.004)return()=>{};let i=[[7,1],[4,1],[7,1],[9,1],[7,2],[4,1],[2,1],[5,1],[4,1],[0,3]],a=(e-.12)/i.reduce((e,t)=>e+t[1],0),o=n.createGain(),s=n.currentTime-t;o.gain.value=1.6*r,o.connect(n.destination);let c=[[980,6,1],[1650,8,.55],[3100,9,.22]].map(([e,t,r])=>{let i=n.createBiquadFilter(),a=n.createGain();return i.type=`bandpass`,i.frequency.value=e,i.Q.value=t,a.gain.value=r,i.connect(a).connect(o),i}),l=[],u=s+.05;for(let[e,t]of i){let r=u,i=t*a,o=523.25*2**((e-5)/12);if(u+=i,r<n.currentTime)continue;let s=n.createOscillator(),d=n.createGain(),f=n.createOscillator(),p=n.createGain();s.type=`sawtooth`,s.frequency.setValueAtTime(o*.96,r),s.frequency.exponentialRampToValueAtTime(o,r+.05),f.frequency.value=5.6,p.gain.setValueAtTime(0,r),p.gain.linearRampToValueAtTime(o*.011,r+Math.min(.25,i)),f.connect(p).connect(s.frequency),d.gain.setValueAtTime(1e-4,r),d.gain.exponentialRampToValueAtTime(.5,r+.035),d.gain.setValueAtTime(.45,r+i*.72),d.gain.exponentialRampToValueAtTime(1e-4,r+i*.97),s.connect(d);for(let e of c)d.connect(e);s.start(r),f.start(r),s.stop(r+i),f.stop(r+i),l.push(s,f)}return()=>{o.gain.setTargetAtTime(0,n.currentTime,.04),setTimeout(()=>{for(let e of l)try{e.stop()}catch{}o.disconnect()},250)}}#n(e){let{c:t}=this,n=t.createBufferSource(),r=t.createBiquadFilter(),i=t.createGain(),a=t.currentTime;n.buffer=this.noise,n.loop=!0,r.type=`lowpass`,r.frequency.setValueAtTime(260,a),r.frequency.linearRampToValueAtTime(1100,a+1.8),r.frequency.linearRampToValueAtTime(320,a+4.6),i.gain.setValueAtTime(1e-4,a),i.gain.linearRampToValueAtTime(.3*e,a+1.7),i.gain.linearRampToValueAtTime(1e-4,a+4.7),n.connect(r).connect(i).connect(t.destination),n.start(a),n.stop(a+4.8)}play(e,t=1){t*=this.volume(),!this.c||this.c.state!==`running`||t<.004||(e===`wave`&&this.#n(t),e===`turn`&&(this.#t(150,420,.5,.25*t,`sawtooth`),this.#e(900,3,.5,.3*t,`bandpass`,2400),this.#t(1320,1320,.25,.12*t,`square`,.5)),e===`slide`&&this.#e(500,.9,.5,.35*t,`bandpass`,1300),e===`key`&&this.#e(2400+Math.random()*1800,2.5,.03,.22*t),e===`step`&&this.#e(220,.8,.09,.5*t,`lowpass`),e===`swing`&&this.#e(500,1.2,.16,.35*t,`bandpass`,1500),e===`punch`&&(this.#t(190,45,.2,.9*t,`triangle`),this.#e(1300,.7,.1,.8*t)),e===`thud`&&(this.#t(110,40,.18,.7*t),this.#e(300,.6,.12,.5*t,`lowpass`)),e===`splash`&&this.#e(900,.6,.35,.5*t,`bandpass`,350),e===`portal`&&(this.#t(160,900,.9,.3*t),this.#t(240,1400,.9,.16*t,`triangle`),this.#e(400,1,.9,.25*t,`bandpass`,3e3)),e===`ding`&&(this.#t(880,878,.5,.25*t),this.#t(1318,1316,.7,.2*t,`sine`,.12)),e===`shake`&&this.#e(5200,1.4,.09,.3*t),e===`plop`&&this.#t(420+Math.random()*200,900,.09,.22*t),e===`lift`&&(this.#t(70,78,2.6,.16*t,`triangle`),[523,659,784,659,587,698,880].forEach((e,n)=>this.#t(e,e,.3,.05*t,`sine`,.8+n*.27))),e===`chip`&&(this.#t(2600,2300,.04,.16*t),this.#e(5200,3,.04,.2*t)),e===`card`&&this.#e(2600,.8,.09,.3*t,`bandpass`,1200),e===`tick`&&this.#e(3200,4,.025,.25*t),e===`win`&&[659,784,988,1318].forEach((e,n)=>this.#t(e,e,.22,.17*t,`triangle`,n*.09)),e===`lose`&&this.#t(260,170,.3,.14*t,`triangle`),e===`putt`&&(this.#t(1500,900,.05,.35*t,`triangle`),this.#e(2600,2,.03,.4*t)),e===`cup`&&([0,.09,.16,.21].forEach((e,n)=>this.#t(620-n*40,420,.07,(.4-n*.08)*t,`triangle`,e)),this.#t(784,784,.3,.14*t,`sine`,.3),this.#t(1175,1175,.4,.14*t,`sine`,.4)),e===`shot`&&(this.#e(1800,.5,.16,.9*t,`lowpass`,300),this.#t(520,60,.12,.5*t,`square`)),e===`boom`&&(this.#t(120,30,.5,.9*t,`triangle`),this.#e(700,.4,.45,.8*t,`lowpass`,120)),e===`launch`&&(this.#e(500,.7,.35,.6*t,`bandpass`,2200),this.#t(180,420,.25,.3*t,`triangle`)),e===`spring`&&[0,.06,.12,.18].forEach((e,n)=>this.#t(300+n*90,620-n*60,.09,(.35-n*.07)*t,`triangle`,e)),e===`squeak`&&(this.#t(900,1700,.09,.22*t,`square`),this.#t(1600,700,.16,.2*t,`square`,.1)),e===`clank`&&(this.#t(1900,1700,.12,.2*t,`triangle`),this.#e(3e3,3,.06,.3*t)),e===`grind`&&(this.#e(180,1.2,1,.8*t,`lowpass`),this.#t(62,48,.9,.3*t,`triangle`)),e===`glass`&&(this.#e(5200,1.2,.28,.6*t,`highpass`),[2900,3700,4600,3300].forEach((e,n)=>this.#t(e,e*.9,.12,.1*t,`sine`,n*.045))),e===`china`&&(this.#e(3e3,1,.16,.6*t),[1500,2100,1750,2500].forEach((e,n)=>this.#t(e,e*.85,.08,.13*t,`triangle`,n*.05))),e===`wood`&&(this.#e(900,.8,.14,.9*t),this.#t(240,90,.12,.5*t,`triangle`),this.#t(320,130,.09,.3*t,`triangle`,.07)),e===`tech`&&(this.#e(2200,.7,.2,.7*t),this.#t(700,80,.16,.25*t,`square`),this.#t(1500,300,.1,.12*t,`square`,.09)),e===`twang`&&(this.#e(1200,.8,.12,.6*t),[196,247,330].forEach((e,n)=>this.#t(e,e*.8,.7,.16*t,`triangle`,n*.03))),e===`crack`&&(this.#e(1500,1.5,.07,.6*t),this.#t(300,120,.07,.3*t,`triangle`)),e===`sip`&&this.#e(1800,3,.5,.3*t,`bandpass`,900))}},hx=e=>{let t=new Uint32Array(1),n=2**32-2**32%e;do crypto.getRandomValues(t);while(t[0]>=n);return t[0]%e},gx=[`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,`10`,`J`,`Q`,`K`,`A`],_x=[`♠`,`♥`,`♦`,`♣`];function vx(e=1,t=hx){let n=[];for(let t=0;t<e;t++)for(let e=0;e<4;e++)for(let t=0;t<13;t++)n.push({r:t,s:e});for(let e=n.length-1;e>0;e--){let r=t(e+1);[n[e],n[r]]=[n[r],n[e]]}return n}var yx=class extends EventTarget{#e;#t=0;#n=new Map;constructor(e){super(),this.#e=e}get credits(){let e=Math.floor(+this.#e.get());return Number.isFinite(e)&&e>0?e:0}get shown(){return Math.max(0,this.credits-this.#t)}get tables(){return[...this.#n.keys()]}get inPlay(){return[...this.#n.values()].reduce((e,t)=>e+t,0)}#r(e){this.#e.set(e),this.dispatchEvent(new Event(`change`))}bet(e,t){return!Number.isInteger(t)||t<1||t>this.credits?!1:(this.#n.set(e,(this.#n.get(e)||0)+t),this.#r(this.credits-t),!0)}settle(e,t,n,r=!1){let i=(this.#n.get(e)||0)-t;i>0?this.#n.set(e,i):this.#n.delete(e),r&&(this.#t+=n),this.#r(this.credits+n)}reveal(){this.#t=0,this.dispatchEvent(new Event(`change`))}refill(){return this.credits||this.inPlay?!1:(this.#r(500),!0)}},bx=e=>e.r===12?11:Math.min(10,e.r+2);function xx(e){let t=0,n=0;for(let r of e)t+=bx(r),r.r===12&&n++;for(;t>21&&n;)t-=10,n--;return{t,soft:n>0}}var Sx=class{constructor(e,t=vx(6)){this.cards=t,this.hands=[{cards:[this.#e(),this.#e()],bet:e,done:!1}],this.dealer=[this.#e(),this.#e()],this.at=0,this.over=!1,(this.natural(this.hands[0].cards)||this.natural(this.dealer))&&this.#n()}#e(){return this.cards.pop()}natural(e){return e.length===2&&xx(e).t===21}get hand(){return this.hands[this.at]}get canDouble(){return!this.over&&this.hand.cards.length===2}get canSplit(){return!this.over&&this.hands.length===1&&this.hand.cards.length===2&&bx(this.hand.cards[0])===bx(this.hand.cards[1])}hit(){this.over||(this.hand.cards.push(this.#e()),xx(this.hand.cards).t>=21&&this.#t())}stand(){this.over||this.#t()}double(){this.canDouble&&(this.hand.bet*=2,this.hand.cards.push(this.#e()),this.#t())}split(){if(!this.canSplit)return;let e=this.hand,t=e.cards.pop(),n=t.r===12;e.cards.push(this.#e()),this.hands.push({cards:[t,this.#e()],bet:e.bet,done:!1}),n?(this.at=1,this.#t()):xx(e.cards).t===21&&this.#t()}#t(){this.at++,this.at<this.hands.length?xx(this.hand.cards).t===21&&this.#t():this.#n()}#n(){this.over=!0,this.at=-1;let e=this.hands.some(e=>xx(e.cards).t<=21),t=this.hands.length===1&&this.natural(this.hands[0].cards);if(e&&!t)for(;xx(this.dealer).t<17;)this.dealer.push(this.#e());let n=xx(this.dealer).t,r=this.natural(this.dealer);for(let e of this.hands){let i=xx(e.cards).t;[e.pay,e.result]=i>21?[0,`Bust`]:t&&!r?[e.bet+Math.floor(e.bet*1.5),`Blackjack`]:r&&!t?[0,`Dealer has blackjack`]:n>21?[e.bet*2,`Dealer busts`]:i>n?[e.bet*2,`Win`]:i===n?[e.bet,`Push`]:[0,`Lose`]}this.stake=this.hands.reduce((e,t)=>e+t.bet,0),this.pay=this.hands.reduce((e,t)=>e+t.pay,0)}},Cx=[0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26],wx=new Set([1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36]),Tx=e=>wx.has(e),Ex={red:[`Red`,2,Tx],black:[`Black`,2,e=>e>0&&!Tx(e)],even:[`Even`,2,e=>e>0&&e%2==0],odd:[`Odd`,2,e=>e%2==1],low:[`1 to 18`,2,e=>e>0&&e<19],high:[`19 to 36`,2,e=>e>18],d1:[`1st 12`,3,e=>e>0&&e<13],d2:[`2nd 12`,3,e=>e>12&&e<25],d3:[`3rd 12`,3,e=>e>24],c1:[`Column`,3,e=>e>0&&e%3==1],c2:[`Column`,3,e=>e>0&&e%3==2],c3:[`Column`,3,e=>e>0&&e%3==0]},e5=[`cherry`,`lemon`,`bell`,`cherry`,`star`,`lemon`,`cherry`,`bell`,`seven`,`lemon`,`cherry`,`star`,`bell`,`lemon`,`cherry`,`diamond`,`star`,`lemon`,`cherry`,`bell`],t5={diamond:500,seven:250,star:40,bell:20,lemon:10,cherry:8};function n5([e,t,n]){return e===t&&t===n?t5[e]:+([e,t,n].filter(e=>e===`cherry`).length===2)}var r5=[[`Royal flush`,800],[`Straight flush`,50],[`Four of a kind`,25],[`Full house`,9],[`Flush`,6],[`Straight`,4],[`Three of a kind`,3],[`Two pair`,2],[`Jacks or better`,1]];function i5(e){let t=e.map(e=>e.r).sort((e,t)=>e-t),n={};for(let e of t)n[e]=(n[e]||0)+1;let r=Object.values(n).sort((e,t)=>t-e),i=e.every(t=>t.s===e[0].s),a=t.join()===`0,1,2,3,12`,o=r.length===5&&(t[4]-t[0]===4||a);return o&&i?t[0]===8?0:1:r[0]===4?2:r[0]===3&&r[1]===2?3:i?4:o?5:r[0]===3?6:r[0]===2&&r[1]===2?7:Object.entries(n).some(([e,t])=>t===2&&+e>=9)?8:-1}var a5={pass:`Pass line`,dont:`Don't pass`,field:`Field`,seven:`Any seven`,craps:`Any craps`},o5=e=>e.r===12?1:e.r>=8?0:e.r+2,s5=e=>e.reduce((e,t)=>e+o5(t),0)%10;function c5(e=vx(8)){let t=()=>e.pop(),n=[t()],r=[t()];if(n.push(t()),r.push(t()),s5(n)<8&&s5(r)<8){let e=null;if(s5(n)<6){let r=t();n.push(r),e=o5(r)}let i=s5(r);(e===null?i<6:i<3||i===3&&e!==8||i===4&&e>1&&e<8||i===5&&e>3&&e<8||i===6&&(e===6||e===7))&&r.push(t())}let i=s5(n),a=s5(r);return{player:n,banker:r,win:i>a?`player`:a>i?`banker`:`tie`}}var l5=[40,1,2,1,5,2,1,10,1,5,1,2,1,20,1,2,1,5,2,1,10,1,2,1,5,1,2,40,1,2,1,2,5,1,2,1,10,1,2,5,1,2,1,20,1,2,1,5,2,1,10,1,2,1],u5=Math.PI*2,d5=.92,f5=`#d8ae55`,p5=class{constructor(e,t,n,r,i,a){this.f=o3(a3(i,`#ffffff`,a)),this.f.root.position.set(t,d5,n),this.f.root.rotation.y=this.ry=r,e.add(this.f.root),this.at=new V(t+e.x0,0,n),this.t=i,this.give=9;for(let e of[this.f.L,this.f.R])e[0].rotation.x=.35,e[1].rotation.x=.85}update(e,t){this.t+=e,this.give+=e;let n=t.x-this.at.x,r=t.z-this.at.z,i=Math.hypot(n,r)<6?Math.atan2(-n,-r)-this.ry:0,a=Math.max(-1,Math.min(1,Math.atan2(Math.sin(i),Math.cos(i)))),o=Math.min(1,e*5);this.f.head.rotation.y+=(a-this.f.head.rotation.y)*o,this.f.torso.position.y=Math.sin(this.t*1.7)*.006;let s=this.give<1.1?Math.sin(this.give/1.1*Math.PI):0;this.f.R[0].rotation.x=.35+s*.95,this.f.R[1].rotation.x=.85-s*.6}},m5=class{constructor(e,t,n,r,i){Object.assign(this,{world:e,id:t,w:n,d:r,h:i,x0:t*500,n:0,staff:[]}),this.k=new l2(e.colliders),this.k.m=J(this.x0),this.group=new di,this.group.position.x=this.x0,e.scene.add(this.group),e.updates.push(t=>{for(let n of this.staff)n.update(t,e.player)})}add(e){return this.group.add(e),e}plane(e,t,n,r,i,a,o=!0){let s=new G(new pf(new id([[-e/2,-t/2],[e/2,-t/2],[e/2,t/2],[-e/2,t/2]].map(e=>new B(...e)))).rotateX(o?-Math.PI/2:Math.PI/2),a);return s.position.set(n,r,i),s.receiveShadow=o,this.add(s)}face(e,t,n,r,i={}){let a=new G(new df(t,n),new xs({map:e,...i}));return a.applyMatrix4(r),this.add(a)}sign(e,t,n,r){let i=f2(e,n,r);return i.applyMatrix4(t),this.add(i)}light(e,t,n,r,i,a=18){let o=new _m(e,t,a,1.5);o.position.set(n,r,i),this.add(o)}person(e,t,n,r,i){let a=new p5(this,e,t,n,r,i);return this.staff.push(a),a}use(e,t,n,r,i,a={}){this.world.interact.push({at:new V(e+this.x0,t,n),reach:3.3,aim:.8,label:r,use:i,...a})}lifts(){let e=-this.d/2;s8.xs.forEach((t,n)=>this.world.lifts.add(this.id,n,J(this.x0+t,0,e)))}frame(e,t,n){let r=new y4(`room${7+this.id}-${this.n++}`,J(this.x0).multiply(e),t,n);this.world.scene.add(r.group),this.world.frames.push(r)}done(){this.world.scene.add(this.k.build())}},h5=(e,t,n,r)=>d2(e,t,i=>{i.fillStyle=n,i.fillRect(0,0,e,t);let a=p2(9);for(let n=0;n<9e3;n++)i.fillStyle=a()>.5?`rgba(0,0,0,.07)`:`rgba(255,255,255,.04)`,i.fillRect(a()*e,a()*t,2,2);i.strokeStyle=i.fillStyle=`#f2e6c4`,i.lineWidth=4,i.textAlign=`center`,i.textBaseline=`middle`,r(i,(e,t,n,r,a)=>{i.font=`800 ${r}px ${Y}`,i.fillText(e,t,n,a)})}),g5=(e,t,n,r)=>d2(t,t,i=>{let a=t/2,o=u5/e.length;e.forEach((s,c)=>{i.fillStyle=n(s,c),i.beginPath(),i.moveTo(a,a),i.arc(a,a,a,-Math.PI/2+(c-.5)*o,-Math.PI/2+(c+.5)*o),i.fill(),i.save(),i.translate(a,a),i.rotate(c*o),i.fillStyle=r(s,c),i.textAlign=`center`,i.textBaseline=`middle`,i.font=`800 ${t*Math.min(.055,1.5/e.length)}px ${Y}`,i.fillText(String(s),0,-a*.9),i.restore()})}),_5=e=>g5(Cx,e,e=>e?Tx(e)?`#b3202c`:`#15171b`:`#1c8a4a`,()=>`#fff`),v5={1:`#e9c46a`,2:`#2a9d8f`,5:`#e76f51`,10:`#4a78c9`,20:`#8a4fbf`,40:`#15171b`},y5=e=>g5(l5,e,e=>v5[e],e=>e===1?`#231402`:`#fff`),b5=V,x5=22,S5=24,C5=4.4,w5=[`#b98a57`,`#9c7043`,`#7d5733`],T5=[`#2a2d33`,`#4a505a`,`#8f98a3`,`#3f9a55`],E5=[`#f4f1ea`,`#dfe9f2`,`#c9d6e6`],e7=[`#eef1f4`,`#cfd6dd`,`#8f98a3`],t7={bottle:{size:[.1,.32,.1],hp:1,cost:5,sound:`glass`,bits:9,colors:[`#3f9a55`,`#7ed0a0`,`#2c6e3e`],build:(e,t)=>{let n=[`#2f8a4a`,`#8a5a2a`,`#5aa9d6`,`#c9d6dd`][t%4];e.cyl(`satin`,n,.045,.045,.2,0,.1,0,12).cyl(`satin`,n,.017,.04,.06,0,.23,0,12).cyl(`satin`,n,.016,.016,.07,0,.29,0,10).cyl(`matte`,`#f2e6cf`,.046,.046,.08,0,.1,0,12)}},vase:{size:[.3,.52,.3],hp:1,cost:80,sound:`china`,bits:18,colors:[`#2f6690`,`#f4f1ea`,`#c8553d`],build:(e,t)=>{let n=[`#2f6690`,`#c8553d`,`#f0c75e`,`#588157`][t%4];e.cyl(`satin`,n,.15,.08,.24,0,.12,0,20).cyl(`satin`,n,.07,.15,.16,0,.32,0,20).cyl(`satin`,`#f4f1ea`,.11,.07,.12,0,.46,0,20).cyl(`satin`,`#f4f1ea`,.152,.152,.03,0,.24,0,20)}},plates:{size:[.32,.2,.32],hp:1,cost:40,sound:`china`,bits:22,colors:E5,build:e=>{for(let t=0;t<8;t++)e.cyl(`satin`,t%2?`#dfe9f2`:`#f7f5ef`,.16,.1,.022,(t%3-1)*.005,.012+t*.024,0,24)}},tv:{size:[.78,.66,.56],hp:2,cost:120,sound:`tech`,bits:34,colors:[`#3a2c22`,`#6b4a32`,`#9fb0b8`,`#2a2d33`],build:e=>{e.rbox(`satin`,`#5a3f2b`,.78,.6,.5,.04,0,.34,0).box(`satin`,`#17181c`,.6,.48,.02,-.06,.35,.25);for(let t of[.48,.38])e.cyl(`metal`,`#c9a24b`,.03,.03,.03,.31,t,.26,12,0,Math.PI/2);for(let t of[-1,1])e.cyl(`metal`,`#c6ccd2`,.005,.005,.34,t*.08,.78,0,6,0,0,t*-.5)},more:e=>e.rbox(`satin`,`#93a7b0`,.55,.43,.05,.02,-.06,.35,.255)},monitor:{size:[.62,.5,.2],hp:1,cost:210,sound:`tech`,bits:20,colors:T5,build:e=>{e.rbox(`satin`,`#17191d`,.62,.38,.04,.015,0,.3,0).box(`metal`,`#5a626d`,.05,.14,.04,0,.08,-.02).rbox(`metal`,`#5a626d`,.24,.02,.18,.01,0,.01,0),e.glow=.9,e.box(`glow`,`#2f6fd0`,.57,.33,.005,0,.3,.022),e.glow=0}},tower:{size:[.22,.46,.44],hp:2,cost:650,sound:`tech`,bits:30,colors:T5,build:e=>{e.rbox(`satin`,`#23262b`,.21,.45,.43,.015,0,.225,0),e.glow=1.6;for(let t=0;t<2;t++)e.geo(`glow`,[`#ff4f8b`,`#4cc8ff`][t],new hf(.06,.008,6,24),0,.14+t*.17,.218);e.glow=0}},printer:{size:[.56,.36,.46],hp:3,cost:180,sound:`tech`,bits:40,colors:[`#eef1f4`,`#cfd6dd`,`#2a2d33`,`#ffffff`],build:e=>{e.rbox(`satin`,`#e4e8ec`,.56,.28,.46,.03,0,.15,0).rbox(`satin`,`#2a2d33`,.5,.06,.4,.02,0,.31,0).box(`matte`,`#ffffff`,.3,.005,.22,0,.1,.3,0,.15),e.glow=1.6,e.box(`glow`,`#ff3b30`,.02,.02,.01,.2,.22,.232),e.glow=0},more:e=>e.box(`satin`,`#17191d`,.34,.03,.03,0,.12,.225)},microwave:{size:[.54,.32,.4],hp:2,cost:90,sound:`tech`,bits:26,colors:e7,build:e=>{e.rbox(`satin`,`#d9dee3`,.54,.31,.38,.02,0,.155,0).box(`satin`,`#17191d`,.12,.26,.01,.19,.155,.19)},more:e=>e.box(`satin`,`#23262b`,.36,.25,.025,-.06,.155,.195).box(`metal`,`#c6ccd2`,.02,.2,.03,.1,.155,.21)},fridge:{size:[.8,1.85,.76],hp:5,cost:900,sound:`tech`,bits:80,colors:e7,solid:1,build:e=>{e.rbox(`satin`,`#aeb8c2`,.8,1.83,.68,.03,0,.92,-.03).box(`satin`,`#f7f9fb`,.68,1.7,.01,0,.92,.312);for(let t=0;t<4;t++)e.box(`satin`,`#c9d6e6`,.68,.02,.03,0,.4+t*.35,.32)},more:e=>e.rbox(`satin`,`#e4574d`,.8,1.18,.07,.03,0,.62,.35).rbox(`satin`,`#e4574d`,.8,.6,.07,.03,0,1.53,.35).cyl(`metal`,`#e8edf2`,.014,.014,.4,.32,.95,.42,8).cyl(`metal`,`#e8edf2`,.014,.014,.26,.32,1.45,.42,8)},crate:{size:[.8,.8,.8],hp:2,cost:30,sound:`wood`,bits:30,colors:w5,solid:1,build:e=>{e.box(`matte`,`#a97a49`,.74,.74,.74,0,.4,0);for(let t of[.05,.75])for(let n of[-1,1])e.box(`matte`,`#8a5f36`,.8,.1,.05,0,t,n*.38).box(`matte`,`#8a5f36`,.05,.1,.8,n*.38,t,0);for(let t of[-1,1])for(let n of[-1,1])e.box(`matte`,`#8a5f36`,.09,.8,.09,t*.36,.4,n*.36);for(let t of[-1,1])e.box(`matte`,`#8a5f36`,.95,.09,.02,0,.4,t*.38,0,0,.78)}},table:{size:[2.2,.78,.9],boards:[[.7,.78]],hp:4,cost:220,sound:`wood`,bits:50,colors:w5,solid:1,build:e=>{e.rbox(`satin`,`#8a5f3c`,2.2,.07,.9,.02,0,.745,0);for(let t of[-1,1])for(let n of[-1,1])e.box(`satin`,`#6b4a32`,.09,.71,.09,+t,.355,n*.36)}},shelf:{size:[2.2,1.45,.42],boards:[[.07,.13],[.69,.75],[1.39,1.45]],hp:4,cost:260,sound:`wood`,bits:54,colors:w5,solid:1,build:e=>{for(let t of[-1,1])e.box(`satin`,`#5e412d`,.06,1.45,.42,t*1.07,.725,0);for(let t of[.1,.72,1.42])e.box(`satin`,`#7b5437`,2.1,.05,.42,0,t,0)}},chair:{size:[.55,1.1,.55],hp:2,cost:130,sound:`wood`,bits:26,colors:[`#3478d8`,`#2a2d33`,`#8f98a3`],build:e=>{e.rbox(`matte`,`#3478d8`,.5,.1,.48,.04,0,.46,0).rbox(`matte`,`#3478d8`,.46,.56,.08,.04,0,.84,-.22).cyl(`metal`,`#2a2d31`,.03,.03,.34,0,.26,0,10);for(let t=0;t<5;t++){let n=t*1.2566;e.box(`metal`,`#2a2d31`,.04,.03,.28,Math.sin(n)*.14,.06,Math.cos(n)*.14,n)}}},lamp:{size:[.42,1.7,.42],hp:1,cost:70,sound:`glass`,bits:22,colors:[`#ffe3b8`,`#26282c`,`#c9a24b`],build:e=>{e.cyl(`metal`,`#c9a24b`,.17,.17,.03,0,.015,0).cyl(`metal`,`#c9a24b`,.015,.015,1.45,0,.73,0,8),e.glow=1.3,e.cyl(`glow`,`#ffd9a6`,.13,.21,.3,0,1.53,0),e.glow=0}},mirror:{size:[.95,1.95,.14],hp:1,cost:160,sound:`glass`,bits:46,colors:[`#dcebf2`,`#b9d3df`,`#f4fbff`],build:e=>{e.rbox(`metal`,`#d8ae55`,.95,1.95,.06,.03,0,.98,0).box(`metal`,`#e6f0f5`,.8,1.78,.02,0,.98,.03)}},guitar:{size:[.42,1.1,.16],hp:1,cost:450,sound:`twang`,bits:24,colors:[`#c8453d`,`#e9c46a`,`#5a3f2b`],build:(e,t)=>{let n=[`#c8453d`,`#2f6fd0`,`#e9a23b`][t%3];e.cyl(`satin`,n,.2,.2,.08,0,.22,0,24,0,Math.PI/2).cyl(`satin`,n,.15,.15,.08,0,.46,0,24,0,Math.PI/2).cyl(`matte`,`#17120e`,.06,.06,.085,0,.36,0,18,0,Math.PI/2).box(`satin`,`#5a3f2b`,.055,.55,.035,0,.8,.03).box(`satin`,`#3c2719`,.09,.14,.03,0,1.1,.03)}},wall:{size:[1.7,2.3,.16],hp:3,cost:240,sound:`wood`,bits:60,colors:[`#ece8df`,`#d8d2c6`,`#b98a57`],solid:1,build:(e,t)=>{e.box(`matte`,[`#e7b8a0`,`#a9c7b4`,`#b7bfe0`][t%3],1.7,2.2,.12,0,1.15,0).box(`matte`,`#b98a57`,1.74,.08,.16,0,.04,0).box(`matte`,`#b98a57`,1.74,.08,.16,0,2.28,0);for(let t of[-1,1])e.box(`matte`,`#b98a57`,.06,2.3,.16,t*.85,1.15,0)}},car:{size:[1.95,1.45,4.3],hp:26,cost:8500,sound:`tech`,bits:190,colors:[`#e0a52e`,`#c98f22`,`#2a2d33`,`#bcd6e2`,`#8f98a3`],solid:1,build:e=>{let t=`#e0a52e`;e.rbox(`satin`,t,1.86,.5,4.25,.12,0,.6,0).rbox(`satin`,t,1.5,.09,1.7,.04,0,1.4,.15).box(`satin`,`#17191d`,1.42,.5,2,0,1.02,.15).box(`satin`,`#17191d`,1.7,.2,3.9,0,.36,0);for(let n of[-1,1])for(let r of[-1,1])e.box(`satin`,t,.07,.6,.09,n*.72,1.12,.15+r*.92,0,r*-.32).cyl(`matte`,`#17181b`,.34,.34,.24,n*.86,.34,r*1.35,22,0,0,Math.PI/2).cyl(`metal`,`#c6ccd2`,.18,.18,.25,n*.865,.34,r*1.35,16,0,0,Math.PI/2);for(let t of[-1,1])e.rbox(`metal`,`#aeb6be`,1.9,.14,.12,.04,0,.42,t*2.14)},more:e=>{e.box(`metal`,`#bcd6e2`,1.36,.5,.04,0,1.1,-.93,0,.42).box(`metal`,`#bcd6e2`,1.36,.5,.04,0,1.1,1.22,0,-.42);for(let t of[-1,1])e.box(`metal`,`#bcd6e2`,.03,.38,1.7,t*.74,1.12,.15).rbox(`satin`,`#e0a52e`,.12,.13,.2,.03,+t,1,-.75);e.glow=1.5;for(let t of[-1,1])e.box(`glow`,`#fff3d6`,.34,.16,.04,t*.62,.66,-2.12).box(`glow`,`#ff3b30`,.34,.13,.04,t*.62,.68,2.12);e.glow=0}}},n7=(()=>{let e=[],t=(t,n,r,i=0,a=0,o=[])=>(e.push({type:t,x:n,z:r,ry:i,y:a,on:[].concat(o)}),e.length-1),n=p2(8);t(`car`,5.6,3.6,.35);for(let e of[-5.6,-2.4,.8,4]){let r=t(`shelf`,-10.55,e,Math.PI/2);for(let i of[.125,.745,1.445])for(let a=0;a<6;a++)t(i<.2?a%2?`plates`:`bottle`:a===2&&i>1?`vase`:`bottle`,-10.55,e+(a-2.5)*.34,n()*6,i,r)}let r=(e,n,r,i)=>{let a=t(`table`,e,n,r),o=Math.cos(r),s=Math.sin(r);for(let[c,l,u,d=0]of i)t(c,e+l*o+u*s,n-l*s+u*o,r+d,.78,a)};r(-5.6,-4.6,.1,[[`monitor`,-.6,0],[`monitor`,.15,0],[`tower`,.8,0]]),t(`chair`,-5.7,-3.5,Math.PI),r(-5.6,-.6,-.12,[[`printer`,-.7,0],[`monitor`,.05,0],[`tower`,.75,.05]]),t(`chair`,-5.4,.6,Math.PI+.4),r(-5.4,4,.2,[[`vase`,-.85,0],[`plates`,-.4,0],[`microwave`,.15,0],[`vase`,.8,0]]),r(.2,-3.4,0,[[`plates`,-.8,.1],[`vase`,-.35,0],[`plates`,.1,.1],[`vase`,.5,0],[`plates`,.9,0]]);let i=(e,r,i,a,o)=>{let s=[0,1,2].map(o=>t(e,r+(o-1)*a,i,(n()-.5)*.12)),c=[0,1].map(c=>t(e,r+(c-.5)*a,i,(n()-.5)*.15,o,[s[c],s[c+1]]));t(e,r,i,(n()-.5)*.2,o*2,c)};i(`tv`,-1.2,6.2,.86,.66),i(`crate`,-7.2,9.4,.88,.8),t(`fridge`,10.3,-6.8,-Math.PI/2),t(`fridge`,10.3,-5.7,-Math.PI/2);for(let e of[-4.2,-3.2]){let n=t(`crate`,10.2,e,-Math.PI/2);t(e<-4?`microwave`:`printer`,10.2,e,-Math.PI/2,.8,n)}for(let e=0;e<3;e++){let n=t(`crate`,5+e*1.5,-6,.1*e);t(`printer`,5+e*1.5,-6,.1*e,.8,n)}for(let e=0;e<4;e++)t(`mirror`,-2+e*1.25,11.4,Math.PI);for(let e=0;e<3;e++)t(`guitar`,3.6+e*.8,11.5,Math.PI,.02);for(let[e,n,r]of[[1.6,.6,.5],[-2,2,-.3],[9.2,9,-.8]])t(`wall`,e,n,r);for(let[e,n]of[[-10.3,-8.4],[10.3,-1],[10.3,11],[-10.3,7.4],[-3,-6.4]])t(`lamp`,e,n);for(let[e,n]of[[7.6,9.6],[6.6,10]])t(`crate`,e,n,.4);return e})(),r7=class{#e=0;#t=new Set;constructor(e){let t=this.hall=new m5(e,3,x5,S5,C5),{k:n}=t,r=x5/2,i=S5/2;this.world=e,e.rage=this,n.walls=!0;let a=d2(1024,1024,e=>{e.fillStyle=`#8d9196`,e.fillRect(0,0,1024,1024);let t=p2(4);for(let n=0;n<3e4;n++){let n=110+t()*80;e.fillStyle=`rgba(${n},${n},${n+4},.35)`,e.fillRect(t()*1024,t()*1024,2,2)}e.strokeStyle=`rgba(30,32,36,.55)`,e.lineWidth=3,e.strokeRect(0,0,1024,1024);for(let n=0;n<9;n++){let n=t()*1024,r=t()*1024;e.lineWidth=1.5,e.beginPath(),e.moveTo(n,r);for(let i=0;i<9;i++)e.lineTo(n+=(t()-.5)*90,r+=(t()-.5)*90);e.stroke()}},.25);t.plane(x5,S5,0,.001,0,new Tf({map:a,roughness:.9})),t.plane(x5,S5,0,C5,0,new Tf({color:`#2b2e34`,roughness:.95}),!1),n.at(J(0,0,-12),()=>c8(n,`#3b3f47`,r,C5)),t.lifts();for(let e of[-1,1])n.box(`matte`,`#3b3f47`,.2,C5,S5,e*r,C5/2,0).solid(.24,S5,e*r,0);n.box(`matte`,`#3b3f47`,x5,C5,.2,0,C5/2,i).solid(x5,.24,0,i),n.walls=!1;for(let e of[-1,1]){for(let t=0;t<40;t++)n.box(`satin`,t%2?`#f2b631`:`#1b1d21`,.02,.24,S5/40,e*10.89,.16,-12+(t+.5)*S5/40);n.cyl(`metal`,`#a5564a`,.07,.07,S5,e*10.65,4,0,12,0,Math.PI/2).cyl(`metal`,`#7d8791`,.045,.045,S5,e*10.45,4.12,0,12,0,Math.PI/2)}for(let e=0;e<36;e++)n.box(`satin`,e%2?`#f2b631`:`#1b1d21`,x5/36,.24,.02,-11+(e+.5)*x5/36,.16,11.89);n.glow=1.7;for(let e of[-7,0,7])for(let t of[-7,0,7])n.rbox(`glow`,`#fff1dc`,.18,.05,2.8,.02,e,4.3500000000000005,t);n.box(`glow`,`#ff4a36`,21.6,.05,.03,0,3.8000000000000003,11.88).box(`glow`,`#ff4a36`,.03,.05,23.6,-10.87,3.6500000000000004,0).box(`glow`,`#ff4a36`,.03,.05,23.6,10.87,3.6500000000000004,0),n.glow=0,t.sign(`RAGE ROOM`,J(0,3.55,-11.86),.95,{color:`#ff6a4a`,glow:1.6}),t.sign(`BRING YOUR OWN WEAPON`,J(10.87,2.7,3,-Math.PI/2),.5,{color:`#f2b631`}),t.sign(`BREAK EVERYTHING`,J(-10.87,2.7,-1,Math.PI/2),.62,{color:`#f2b631`}),this.c=document.createElement(`canvas`),this.c.width=1024,this.c.height=256,this.tex=new wl(this.c),this.tex.colorSpace=pt,n.rbox(`metal`,`#1b1d21`,5.3,1.42,.1,.03,0,2.95,11.84),t.face(this.tex,5.1,1.275,J(0,2.95,11.78,Math.PI)),n.rbox(`satin`,`#f2b631`,.5,1,.5,.04,5,.5,-11.3).cyl(`metal`,`#2a2d33`,.2,.2,.05,5,1.02,-11.3,28).solid(.5,.5,5,-11.3),this.button=t.add(new l2().cyl(`satin`,`#e2261c`,.15,.16,.09,0,0,0,28).build()),this.button.position.set(5,1.08,-11.3),t.sign(`PUT IT ALL BACK`,J(5,1.75,-11.87),.24,{color:`#ffffff`}),t.use(5,1.1,-11.3,`Put everything back`,()=>{e.emit({k:`mend`}),this.mend()});let o={};this.items=n7.map((r,i)=>{let a=t7[r.type],s=new di,[c,l]=((e,t)=>o[`${e}${t}`]||=[t7[e].build,t7[e].more].map(e=>{if(!e)return null;let n=new l2;return e(n,t),n.build()}))(r.type,i%12);s.add(c.clone());let u=l?.clone();u&&s.add(u),s.position.set(r.x,r.y,r.z),s.rotation.y=r.ry,t.add(s);let d=Math.abs(Math.cos(r.ry)),f=Math.abs(Math.sin(r.ry)),[p,m,h]=a.size,g=null;return!r.y&&p>.3&&(n.solid(p,h,r.x,r.z,r.ry),g=e.colliders.at(-1),g.top=m>1.2?void 0:m),{...r,t:a,i,g:s,more:u,gate:g,hp:a.hp,cy:r.y,vy:0,falling:!1,shake:0,hw:(p*d+h*f)/2,hd:(p*f+h*d)/2,h:m}}),this.max=1700,this.mesh=new ll(new tu(1,1,1),new Tf({roughness:.55}),this.max),this.mesh.frustumCulled=!1,this.mesh.castShadow=!1,this.mesh.receiveShadow=!0,this.mesh.count=0,this.mesh.setColorAt(0,new U),t.add(this.mesh),this.bits=[],t.light(`#ffe2c0`,16,-4.5,3.6,-3,17),t.light(`#ffd2b8`,16,4.5,3.6,4,17),t.done(),this.#o(),e.updates.push(e=>this.#s(e)),this.o3=new ui}get here(){return this.world.player.x>this.hall.x0-100}get broken(){return this.items.filter(e=>e.hp<=0).map(e=>e.i)}ray(e,t,n){let r=null;if(!this.here)return r;let i=[e.x-this.hall.x0,e.y,e.z],a=[t.x,t.y,t.z];for(let e of this.items)if(!(e.hp<=0))for(let[t,o]of e.t.boards||[[0,e.h+.04]]){let s=e.t.boards?0:.04,c=[e.x-e.hw-s,e.cy+t,e.z-e.hd-s],l=[e.x+e.hw+s,e.cy+o,e.z+e.hd+s],u=0,d=r?r.d:n;for(let e=0;e<3&&u<=d;e++){if(Math.abs(a[e])<1e-6){(i[e]<c[e]||i[e]>l[e])&&(u=1e9);continue}let t=(c[e]-i[e])/a[e],n=(l[e]-i[e])/a[e];t>n&&([t,n]=[n,t]),u=Math.max(u,t),d=Math.min(d,n)}u<=d&&(r={i:e.i,d:u})}return r}around(e,t){if(!this.here)return[];let n=e.x-this.hall.x0;return this.items.filter(r=>r.hp>0&&Math.hypot(Math.max(0,Math.abs(n-r.x)-r.hw),Math.max(0,r.cy-e.y,e.y-r.cy-r.h),Math.max(0,Math.abs(e.z-r.z)-r.hd))<t).sort((e,t)=>!!e.t.boards-!!t.t.boards).map(e=>e.i)}swung(e,t,n,r,i=0){if(!this.here)return!1;let a=new b5(t.x,0,t.z).normalize(),o=this.ray(e,t,n),s=o?[o.i]:[];if(i||!s.length){let t=e.clone().addScaledVector(a,n*.5).setY(e.y-.65),r=this.around(t,i||.55);s=i?[...new Set([...s,...r])]:r.slice(0,1)}return s.length&&this.strike(s,r,a),s.length>0}strike(e,t,n){if(!e.length)return;e=e.slice(0,60);let r=[n.x,n.z].map(e=>Math.round(e*100)/100);this.world.emit({k:`smash`,i:e,d:t,v:r}),this.hurt(e,t,r)}hurt(e,t,[n,r]){let i=0;for(let a of e){let e=this.items[a];!e||e.hp<=0||(e.hp-=t,e.hp>.001?(e.shake=.35,this.#t.add(e),this.#i(e,5,n,r,.6),i++<3&&this.world.sound(`crack`,this.#n(e)),e.more?.visible&&e.hp<=e.t.hp/2&&(e.more.visible=!1,this.#i(e,16,n,r,1),this.world.sound(`glass`,this.#n(e)))):this.#r(e,n,r,i++<4))}this.#o()}#n(e){return new b5(e.x+this.hall.x0,e.cy+e.h/2,e.z)}#r(e,t,n,r=!0){e.hp=0,e.falling=!1,e.g.visible=!1,e.gate&&(e.gate.off=!0),this.#i(e,e.t.bits,t,n,e.type===`car`?1.7:1),r&&this.world.sound(e.t.sound,this.#n(e)),e.type===`car`&&(this.world.sound(`boom`,this.#n(e)),this.here&&this.world.shake(.35));for(let t of this.items)t.hp>0&&!t.falling&&t.on.includes(e.i)&&(t.falling=!0,t.vy=0,this.#t.add(t))}#i(e,t,n,r,i){this.here||(t=Math.min(t,12));let{colors:a,size:o}=e.t,s=Math.cbrt(o[0]*o[1]*o[2]);for(let o=0;o<t;o++){let t=(.035+Math.random()*.1)*Math.min(1.9,.55+s),o=Math.random(),c={x:e.x+(Math.random()-.5)*e.hw*1.8,y:e.cy+Math.random()*e.h,z:e.z+(Math.random()-.5)*e.hd*1.8,vx:(n*2.6+(Math.random()-.5)*4)*i,vy:(1+Math.random()*3.6)*i,vz:(r*2.6+(Math.random()-.5)*4)*i,rx:Math.random()*6,ry:Math.random()*6,rz:Math.random()*6,w:(Math.random()-.5)*20,sx:t*(.6+Math.random()*1.5),sy:t*(o<.6?.16:.6),sz:t,live:!0},l=this.#e++%this.max;this.bits[l]=c,this.mesh.setColorAt(l,new U(a[Math.floor(Math.random()*a.length)]))}this.mesh.count=Math.min(this.#e,this.max),this.mesh.instanceColor.needsUpdate=!0,this.moving=!0}mend(){for(let e of this.items)e.hp=e.t.hp,e.cy=e.y,e.vy=e.shake=0,e.falling=!1,e.g.visible=!0,e.g.position.set(e.x,e.y,e.z),e.g.rotation.set(0,e.ry,0),e.more&&(e.more.visible=!0),e.gate&&(e.gate.off=!1);this.#t.clear(),this.bits=[],this.#e=0,this.mesh.count=0,this.moving=!1,this.press=.3,this.#o(),this.world.sound(`portal`,new b5(this.hall.x0+5,1,-12)),this.#a()}#a(){let e=this.world.player;if(!(!this.here||e.z<-12)){for(let t of this.items)if(t.gate&&Math.abs(e.x-this.hall.x0-t.x)<t.hw+.3&&Math.abs(e.z-t.z)<t.hd+.3&&e.y<t.h){e.x=this.hall.x0,e.z=-8.6,e.y=0;return}}}arrive(e){for(let t of e){let e=this.items[t];e&&e.hp>0&&(e.hp=0,e.g.visible=!1,e.gate&&(e.gate.off=!0))}this.#o()}#o(){let e=this.items.filter(e=>e.hp<=0),t=e.reduce((e,t)=>e+t.t.cost,0),n=this.c.getContext(`2d`),r=e.length===this.items.length;n.fillStyle=`#100c0b`,n.fillRect(0,0,1024,256),n.textAlign=`center`,n.textBaseline=`middle`,n.fillStyle=`#ff6a4a`,n.font=`800 128px ${Y}`,n.fillText(`$${t.toLocaleString(`en-US`)}`,512,96),n.fillStyle=`#f2d9c4`,n.font=`650 46px ${Y}`,n.fillText(r?`Nothing left! Press the red button.`:e.length?`in damage, ${e.length} of ${this.items.length} things broken`:`in damage. Break something!`,512,200,980),this.tex.needsUpdate=!0}#s(e){this.press=Math.max(0,(this.press||0)-e),this.button.position.y=1.08-Math.min(.05,this.press*.4);for(let t of this.#t)t.hp<=0?this.#t.delete(t):(t.falling&&(t.vy-=12*e,t.cy+=t.vy*e,t.g.rotation.z+=e*1.6,t.cy<=0&&(t.cy=0,this.#r(t,0,0),this.#o())),t.shake=Math.max(0,t.shake-e),t.g.position.set(t.x+Math.sin(t.shake*70)*t.shake*.08,t.cy,t.z+Math.cos(t.shake*60)*t.shake*.05*(t.shake>0)),!t.falling&&!t.shake&&this.#t.delete(t));if(!this.moving)return;let t=!1,n=this.o3,r=x5/2-.15,i=S5/2-.15;for(let a=0;a<this.bits.length;a++){let o=this.bits[a];if(!o.live)continue;t=!0,o.vy-=11*e,o.x+=o.vx*e,o.y+=o.vy*e,o.z+=o.vz*e,o.rx+=o.w*e,o.rz+=o.w*.7*e,Math.abs(o.x)>r&&(o.x=Math.sign(o.x)*r,o.vx*=-.4),Math.abs(o.z)>i&&(o.z=Math.sign(o.z)*i,o.vz*=-.4);let s=o.sy/2+.004;o.y<s&&(o.y=s,o.vy<-1.2?(o.vy*=-.32,o.vx*=.6,o.vz*=.6,o.w*=.5):(o.live=!1,o.rx=o.rz=0)),n.position.set(o.x,o.y,o.z),n.rotation.set(o.rx,o.ry,o.rz),n.scale.set(o.sx,o.sy,o.sz),n.updateMatrix(),this.mesh.setMatrixAt(a,n.matrix)}this.mesh.instanceMatrix.needsUpdate=!0,this.moving=t}},i7=-23.5,a7=6e4,o7=550,s7=650,c7=-1,l7=[],u7=e=>e>-23.5&&e<20,d7=V,f7=220,p7=.07,m7=class{down=0;run=0;running=!1;done=!1;best=+localStorage.getItem(`studio.doll`)||0;#e=null;#t=-1;#n=``;#r=[];#i=[];#a=null;#o=[];constructor(e){this.world=e,e.doll=this;let t=this.hall=new m5(e,4,28,62,11),{k:n}=t,r=p2(12);n.walls=!0;let i=d2(512,512,e=>{e.fillStyle=`#e3c78f`,e.fillRect(0,0,512,512);for(let t=0;t<15e3;t++)e.fillStyle=[`#d3b377`,`#efdbac`,`#c9a869`,`#f6e7c0`][t&3],e.globalAlpha=.5,e.fillRect(r()*512,r()*512,2,2)},.3);t.plane(28,62,0,.001,0,new Tf({map:i,roughness:1})),t.plane(28,62,0,11,0,new Tf({color:`#8fcbf2`,roughness:1,emissive:`#8fcbf2`,emissiveIntensity:.45}),!1);let a=e=>d2(Math.round(e*36),400,(e,t,n)=>{let i=e.createLinearGradient(0,0,0,n);i.addColorStop(0,`#8fcbf2`),i.addColorStop(.7,`#d9f0fb`),e.fillStyle=i,e.fillRect(0,0,t,n),e.fillStyle=`#fff`;for(let n=0;n<t/150;n++){let n=r()*t,i=40+r()*120,a=16+r()*18;for(let[t,r,o]of[[0,0,1],[1,-.4,1.2],[2.1,0,1],[1,.25,1.1]])e.beginPath(),e.arc(n+t*a,i+r*a,o*a,0,7),e.fill()}for(let[r,i,a]of[[270,`#9cc56b`,18],[305,`#7fb257`,12]]){e.fillStyle=i,e.beginPath(),e.moveTo(0,n);for(let n=0;n<=t;n+=12)e.lineTo(n,r+Math.sin(n*.011+a)*a);e.lineTo(t,n),e.fill()}for(let n=0;n<t*1.6;n++){let i=r()*t,a=322+r()*78;e.strokeStyle=[`#e8c85a`,`#d9b341`,`#f3dc83`][n%3],e.lineWidth=2,e.beginPath(),e.moveTo(i,a+20),e.lineTo(i+(r()-.5)*9,a-12),e.stroke()}}),o=a(62),s=a(28),c={color:0xe4e4e4};for(let e of[-1,1])n.solid(.24,62,e*14,0),t.face(o,62,11,J(e*14,5.5,0,-e*Math.PI/2),c);t.face(s,28,11,J(0,5.5,31,Math.PI),c),n.solid(28,.24,0,31),n.at(J(0,0,-31),()=>c8(n,`#8fcbf2`,14,11)),t.lifts(),n.walls=!1;for(let[e,t]of[[i7,`#ffffff`],[20,`#e8443a`]])n.box(`matte`,t,27.7,.012,.32,0,.007,e);t.sign(`START`,J(0,.016,-24.4,Math.PI,-Math.PI/2),1,{color:`#ffffff`}),t.sign(`FINISH`,J(0,.016,21,Math.PI,-Math.PI/2),1,{color:`#e8443a`});for(let e of[-1,1])n.rbox(`satin`,`#ff6fa3`,.5,3.4,.5,.05,e*13,1.7,i7).solid(.5,.5,e*13,i7),n.rbox(`satin`,`#ff6fa3`,.5,3.4,.5,.05,e*13,1.7,20).solid(.5,.5,e*13,20);let l=d2(900,520,e=>{e.fillStyle=`#17322f`,e.fillRect(0,0,900,520),e.fillStyle=`#ff6fa3`,e.fillRect(0,0,900,12),e.textBaseline=`middle`,e.fillStyle=`#fff`,e.font=`800 62px ${Y}`,e.fillText(`Red light, green light`,50,90),e.font=`600 40px ${Y}`,[[`#5be07a`,`She sings: run.`],[`#ff5b4d`,`She looks: freeze.`],[`#ffd14c`,`Move while she looks and you start again.`],[`#ffffff`,`Get past the red line to win.`]].forEach(([t,n],r)=>{e.fillStyle=t,e.beginPath(),e.arc(68,190+r*82,15,0,7),e.fill(),e.fillStyle=`#fff`,e.fillText(n,108,193+r*82)})});for(let e of[-1,1])n.rbox(`satin`,`#ff6fa3`,3.75,2.23,.1,.03,e*5.6,2.1,-30.83),t.face(l,3.6,2.08,J(e*5.6,2.1,-30.77));n.at(J(6.2,0,26),()=>{n.cyl(`matte`,`#6d5138`,.28,.5,4.6,0,2.3,0,10).solid(1,1,0,0);for(let[e,t,r,i]of[[4.2,.4,.7,3],[3.6,2.4,.9,2.6],[4.4,3.9,.55,2.8],[3,5.2,1,1.9],[4.5,1.5,.25,2.4]])n.at(J(0,e,0,t).multiply(J(0,0,0,0,r)),()=>{n.cyl(`matte`,`#6d5138`,.06,.17,i,0,i/2,0,7),n.at(J(0,i*.65,0,1,-.8),()=>n.cyl(`matte`,`#7b5d41`,.03,.08,i*.5,0,i*.25,0,6))})}),this.#s(t,n,25.6),this.#c(t,n,14),this.#l(t,n,31),this.lamp={sing:new U(`#38e36a`).multiplyScalar(1.9),look:new U(`#ff2a1c`).multiplyScalar(2.2)},this.strip=new xs({color:this.lamp.sing.clone()});for(let e of[-1,1]){let n=new G(new tu(.05,.12,61),this.strip);n.position.set(e*13.95,3.6,0),t.add(n)}t.use(0,1.2,22.6,`Play again`,()=>this.#d(),{reach:4,aim:.4,when:()=>this.done}),this.ray=new iu(.018,.018,1,6).rotateX(Math.PI/2).translate(0,0,.5),this.hot=new xs({color:new U(`#ffd27a`).multiplyScalar(3)}),this.rays=Array.from({length:6},()=>{let e=new G(this.ray,this.hot);return e.visible=!1,t.add(e),e}),this.paper=new ll(new df(.12,.08),new xs({side:2}),160),this.paper.frustumCulled=!1,this.paper.count=0,this.paper.setColorAt(0,new U),t.add(this.paper),t.light(`#fff2d8`,60,0,8,-14,34),t.light(`#fff2d8`,60,0,8,14,34),t.done(),e.updates.push(e=>this.#_(e)),this.o3=new ui}#s(e,t,n){let r=`#f2c9a5`,i=`#2f9c95`,a=`#fff3d6`,o=`#33211b`,s=`#e8443a`;t.solid(2.4,2,0,n),t.at(J(0,0,n,Math.PI),()=>{for(let e of[-1,1])t.rbox(`satin`,`#26262b`,.52,.3,.85,.1,e*.42,.15,-.12).cyl(`satin`,`#ffffff`,.2,.2,.75,e*.42,.65,0,18).cyl(`satin`,r,.18,.2,.75,e*.42,1.35,0,18);t.cyl(`matte`,i,.62,1.22,1.6,0,2.25,0,32).cyl(`matte`,s,1.225,1.24,.12,0,1.5,0,32).cyl(`matte`,i,.6,.62,.85,0,3.42,0,32).cyl(`matte`,a,.42,.61,.36,0,3.98,0,28).cyl(`satin`,r,.2,.22,.3,0,4.2,0,18);for(let e of[-1,1])t.box(`matte`,i,.2,.85,.05,e*.32,3.78,-.55,0,.16).sph(`satin`,`#ffd14c`,.06,e*.32,3.5,-.63).sph(`matte`,a,.31,e*.68,3.85,0,1,.95,1).cap(`satin`,r,.13,1.05,e*.87,3.05,0,0,0,e*.13).sph(`satin`,r,.17,e*.96,2.35,0)});let c=new l2;c.rbox(`satin`,r,1.36,1.3,1.24,.5,0,.62,0).sph(`satin`,r,.09,0,.5,-.64),c.rbox(`matte`,o,1.48,.62,1.4,.28,0,1.12,.04).rbox(`matte`,o,1.46,1.15,.5,.22,0,.68,.5).rbox(`matte`,o,1.22,.24,.16,.07,0,.98,-.62);for(let e of[-1,1])c.sph(`satin`,r,.14,e*.68,.55,0,.6,1,1).sph(`matte`,`#f19a92`,.13,e*.4,.36,-.565,1,.8,.25).sph(`satin`,`#ffffff`,.17,e*.29,.62,-.57,1,1.15,.4).box(`matte`,o,.3,.05,.06,e*.29,.87,-.63,0,0,e*.1),c.sph(`matte`,s,.13,e*.82,.92,.16).sph(`matte`,s,.12,e*.8,1.06,.16,1.2,.8,.6).sph(`matte`,o,.23,e*.97,.78,.16,1,1.1,1).sph(`matte`,o,.19,e*1.06,.45,.16,1,1.3,1).sph(`matte`,o,.12,e*1.08,.18,.16,1,1.4,1);c.box(`satin`,`#a8483f`,.26,.05,.04,0,.24,-.625),this.head=new di,this.head.position.set(0,4.28,n),this.head.rotation.y=Math.PI,this.head.add(c.build()),this.eyes=new xs({color:`#17181c`});for(let e of[-1,1]){let t=new G(new mf(.095,16,12),this.eyes);t.scale.set(1,1.2,.5),t.position.set(e*.29,.61,-.635),this.head.add(t)}e.add(this.head)}#c(e,t,n){this.guns=[];for(let r of[-1,1])for(let i of[-13,2,16]){t.box(`metal`,`#3a3f47`,.16,1,1,r*(n-.09),4.9,i).cyl(`metal`,`#59616b`,.1,.1,.8,r*(n-.5),4.9,i,12,0,0,Math.PI/2);let a=new l2;a.rbox(`metal`,`#3a3f47`,.34,.36,.8,.06,0,0,0).cyl(`metal`,`#23262b`,.055,.055,.85,-.08,.02,-.75,12,0,Math.PI/2).cyl(`metal`,`#23262b`,.055,.055,.85,.08,.02,-.75,12,0,Math.PI/2).rbox(`satin`,`#ff6fa3`,.36,.08,.5,.03,0,.2,.05),a.glow=2.2,a.box(`glow`,`#ff3a2a`,.07,.07,.02,0,.11,-.41),a.glow=0;let o=e.add(a.build());o.rotation.order=`YXZ`,o.position.set(r*(n-1),4.9,i),o.rotation.y=r*Math.PI/2,this.guns.push({m:o,s:r,rest:r*Math.PI/2,kick:0})}}#l(e,t,n){this.c=document.createElement(`canvas`),this.c.width=1024,this.c.height=256,this.tex=new wl(this.c),this.tex.colorSpace=pt,t.rbox(`satin`,`#1b1e23`,9,2.35,.14,.05,0,8.4,n-.3),e.face(this.tex,8.7,2.17,J(0,8.4,n-.39,Math.PI)),this.#u(`sing`)}#u(e){let t=this.c.getContext(`2d`),n=e===`sing`||e===`back`;t.fillStyle=n?`#0f7a36`:`#b3160c`,t.fillRect(0,0,1024,256),t.textAlign=`center`,t.textBaseline=`middle`,t.fillStyle=`#fff`,t.font=`800 130px ${Y}`,t.fillText(n?`GREEN LIGHT`:`RED LIGHT`,512,100),t.font=`600 50px ${Y}`,t.fillText(this.best?`Best time: ${this.best.toFixed(1)} seconds`:n?`Run!`:`Freeze!`,512,206),this.tex.needsUpdate=!0}get here(){return this.world.player.x>this.hall.x0-100}#d(){let e=this.world.player;Object.assign(e,{x:this.hall.x0+(Math.random()-.5)*8,y:0,z:-25.1,vx:0,vz:0,vy:0,yaw:Math.PI,pitch:0,ground:!0}),this.running=this.done=!1,this.run=0,this.#e=null}#f(e){let{world:t}=this;[...this.guns].sort((t,n)=>t.m.position.distanceToSquared(e)-n.m.position.distanceToSquared(e)).slice(0,2).forEach((n,r)=>this.#r.push([r*.13,()=>{this.#p(n,e,1),n.kick=1;let r=this.rays.find(e=>!e.visible);if(r){let t=new d7(0,.02,-1.2).applyEuler(n.m.rotation).add(n.m.position);r.position.copy(t),r.lookAt(r.parent.localToWorld(e.clone())),r.scale.set(1,1,t.distanceTo(e)),r.visible=!0,this.#i.push({m:r,t:.09})}t.play(`shot`,.8)}]))}#p(e,t,n){let r=t.clone().sub(e.m.position),i=Math.atan2(-r.x,-r.z),a=Math.atan2(r.y,Math.hypot(r.x,r.z)),o=e.m.rotation;o.y+=Math.atan2(Math.sin(i-o.y),Math.cos(i-o.y))*n,o.x+=(a-o.x)*n}#m(){let{world:e}=this,t=e.player;this.down=1.7,this.running=!1,t.vx=t.vz=0,this.#f(new d7(t.x-this.hall.x0,t.y+1.1,t.z)),e.shake(.4),e.emit({k:`out`}),this.#r.push([.16,()=>e.flash(`#e8281c`)],[.3,()=>e.play(`thud`,.8)])}other(e,t){this.here&&(t.k===`out`?(e.fall=1.7,this.#f(new d7(e.to[0]-this.hall.x0,1.1,e.to[2]))):(this.world.toast(`${e.name} made it in ${t.s.toFixed(1)} seconds!`),this.#h(new d7(e.to[0]-this.hall.x0,1.5,e.to[2]))))}#h(e){let t=new U;this.#o=Array.from({length:160},(n,r)=>(this.paper.setColorAt(r,t.set([`#ff6fa3`,`#ffd14c`,`#5be07a`,`#4cc8ff`,`#ffffff`][r%5])),{p:e.clone(),v:new d7((Math.random()-.5)*7,4+Math.random()*6,(Math.random()-.5)*7),r:Math.random()*6})),this.paper.instanceColor.needsUpdate=!0,this.world.play(`win`)}#g(){let{world:e}=this,t=Math.round(this.run*10)/10,n=!this.best||t<this.best;this.running=!1,this.done=!0,n&&(this.best=t,localStorage.setItem(`studio.doll`,t)),this.#u(this.#n);let r=e.player;this.#h(new d7(r.x-this.hall.x0,1.4,r.z+1)),e.emit({k:`won`,s:Math.min(3600,t)}),e.toast(`You made it in ${t.toFixed(1)} seconds!${n?` That is your best yet.`:` Your best is ${this.best.toFixed(1)}.`}`)}hush(){this.#a?.(),this.#a=null,this.#t=-1,this.#n=``,this.#e=null,this.running=this.done=!1,this.down=0,this.run=0}#_(e){let{world:t}=this,n=t.player,r=function(e){let t=Math.floor(e/a7),n=e-t*a7;t!==c7&&(l7=function(e){let t=p2((e*7919+17)%0x7fffffff),n=[],r=0;for(;;){let e=1900+t()*t()*3600,i=1800+t()*1900,a=e+o7+i+s7;if(r+a>53200)return n.push([r,a7-r-o7-i-s7,i]),n;n.push([r,e,i]),r+=a}}(t),c7=t);let r=l7.findLastIndex(e=>e[0]<=n),[i,a,o]=l7[r],s=n-i,c=t*100+r;for(let[e,t]of[[`sing`,a],[`turn`,o7],[`look`,o],[`back`,s7]]){if(s<t||e===`back`)return{kind:e,u:Math.min(1,s/t),t:s,long:t,id:c};s-=t}}(Date.now()),i=r.u*r.u*(3-2*r.u);if(!this.here)return;if(r.id!==this.#t&&r.kind===`sing`&&(this.#t=r.id,this.#a?.(),this.#a=t.sing(r.long/1e3,r.t/1e3)),r.kind!==this.#n&&(this.#n=r.kind,this.#u(r.kind),this.strip.color.copy(r.kind===`sing`||r.kind===`back`?this.lamp.sing:this.lamp.look),r.kind===`turn`&&t.play(`turn`,.8),this.eyes.color.set(r.kind===`look`?`#ff2418`:`#17181c`).multiplyScalar(r.kind===`look`?2.4:1),this.#e=null),this.head.rotation.y=r.kind===`sing`?Math.PI+Math.sin(r.t*.004)*.06:r.kind===`turn`?Math.PI*(1-i):r.kind===`look`?Math.sin(r.t*.0016)*.3:Math.PI*i,this.down>0)this.down-=e,this.down<=0&&(this.down=0,this.#d(),t.toast(`You moved! Back to the start.`));else if(u7(n.z)){if(!this.running&&!this.done&&(this.running=!0,this.run=0),this.running&&(this.run+=e),r.kind===`look`&&r.t>f7&&!this.done){let e=this.#e||=new d7(n.x,n.y,n.z);(Math.hypot(n.x-e.x,n.z-e.z)>p7||Math.abs(n.y-e.y)>.12)&&this.#m()}}else this.#e=null,n.z>=20?this.running&&this.#g():this.running=this.done=!1;let a=[new d7(n.x-this.hall.x0,n.y+1.2,n.z),...t.others().filter(e=>e.x>this.hall.x0-100).map(e=>new d7(e.x-this.hall.x0,e.y+.3,e.z))].filter(e=>u7(e.z));for(let t of this.guns){t.kick=Math.max(0,t.kick-e*5);let n=a.length&&r.kind===`look`?a.reduce((e,n)=>e.distanceToSquared(t.m.position)<n.distanceToSquared(t.m.position)?e:n):null;if(n)this.#p(t,n,Math.min(1,e*7));else{let n=t.m.rotation,r=Math.min(1,e*3);n.y+=Math.atan2(Math.sin(t.rest-n.y),Math.cos(t.rest-n.y))*r,n.x+=(-.25-n.x)*r}t.m.children[0].position.z=t.kick*.16}if(this.#r=this.#r.filter(t=>(t[0]-=e)>0||(t[1](),!1)),this.#i=this.#i.filter(t=>(t.t-=e)>0||(t.m.visible=!1)),this.#o.length){let t=this.o3,n=!1;this.#o.forEach((r,i)=>{r.v.y-=7*e,r.v.multiplyScalar(1-e*1.2),r.p.addScaledVector(r.v,e),r.p.y<.02?(r.p.y=.02,r.v.set(0,0,0)):n=!0,t.position.copy(r.p),t.rotation.set(r.p.y<.03?-Math.PI/2:r.r+r.p.y*3,r.r,0),t.updateMatrix(),this.paper.setMatrixAt(i,t.matrix)}),this.paper.count=this.#o.length,this.paper.instanceMatrix.needsUpdate=!0,n||(this.#o=[])}}},h7=-1.1,g7={w:1.5,z0:69,z1:95},_7=[[.06,2,.6],[.045,3,2.1],[.025,5,0]],v7={x:-34,z:44,h:4.6,s:7};function y7(e,t){let n=Math.atan2(e,t-20);return 58*(1+_7.reduce((e,[t,r,i])=>e+t*Math.sin(r*n+i),0))-Math.hypot(e,t-20)}function b7(e,t){let n=y7(e,t),r=1-Math.min(1,Math.max(0,n)/12);return(n>0?h7*r*r:Math.max(-5.5,h7+n*.14))+v7.h*Math.exp(-((e-v7.x)**2+(t-v7.z)**2)/(2*v7.s**2))}var x7=(e,t)=>Math.abs(e)>17.2||t>14||t<-17,S7=`#d8ae55`,C7={roulette:`Roulette`,blackjack:`Blackjack`,craps:`Craps`,baccarat:`Baccarat`,wheel:`Money wheel`},w7=[`#ff8a5c`,`#4cc8ff`,`#ffd14c`,`#7ee08a`,`#ff7ab8`,`#a58bff`],T7=e=>w7[[...e].reduce((e,t)=>e+t.charCodeAt(0),0)%w7.length],E7=e=>Object.values(e||{}).reduce((e,t)=>e+t,0),e9=class extends EventTarget{tables=new Map;seat=null;paid=new Map;#e=new Map;constructor(e,t){super(),this.game=e,this.world=t;let{net:n}=e;n.addEventListener(`tab`,e=>this.#n(e.detail)),n.addEventListener(`back`,()=>{this.tables.clear(),this.#a(),this.seat&&this.#t({a:`sit`,k:this.seat})}),n.addEventListener(`change`,()=>{!n.on&&this.was&&this.#i(),this.was=n.on})}get on(){return this.game.net.on}get me(){return this.game.net.id}#t(e){this.game.net.tab(e)}sit(e){this.seat=e,this.#t({a:`sit`,k:e})}leave(){this.seat&&(this.seat=null,this.#t({a:`leave`}))}bet(e,t){this.#t({a:`bet`,b:e,h:t})}go(e=!0){this.#t({a:`go`,on:e})}act(e){this.#t({a:`act`,x:e})}mine(e){return e?.seats.find(e=>e.id===this.me)}#n(e){e.gone?this.tables.delete(e.k):(e.at=performance.now(),this.tables.set(e.k,e)),e.bj&&this.#r(e),this.#o(e.k,e),this.dispatchEvent(new CustomEvent(`table`,{detail:e}))}#r(e){let t=e.bj.players.find(e=>e.id===this.me),n=`live-${e.k}`,r=this.paid.get(e.round);if(!t||r===`done`)return;let{bank:i}=this.game,a=E7(t.hands.map(e=>e.bet)),o=r||0;if(a>o){if(!i.bet(n,a-o)){o&&i.settle(n,o,o),this.paid.set(e.round,`done`);return}this.paid.set(e.round,a),this.game.sound.play(`card`)}if(!e.bj.over)return;let s=E7(t.hands.map(e=>e.pay));this.paid.set(e.round,`done`),i.settle(n,a,s);let c=t.hands.map(e=>`${e.result}.`).join(` `);e.mine={stake:a,pay:s,text:c},this.seat!==e.k&&this.world.toast(`Blackjack: ${c} ${s>a?`You win $${(s-a).toLocaleString(`en-US`)}.`:s===a?`Your bet comes back.`:`You lose that one.`}`,6)}#i(){for(let[e,t]of this.paid)if(t!==`done`){let n=[...this.tables.values()].find(t=>t.round===e)?.k;n&&this.game.bank.settle(`live-${n}`,t,t),this.paid.set(e,`done`),this.world.toast(`The connection dropped, so your blackjack bet came back.`,6)}this.tables.clear(),this.#a(),this.dispatchEvent(new Event(`lost`))}#a(){for(let e of this.#e.keys())this.#o(e,null)}#o(e,t){let n=this.world.tables?.[e];if(!n)return;let r=this.#e.get(e),i=t?.seats||[],a=i.length?`${i.map(e=>e.name).join()}|${t.phase}`:``;if(r?.key===a||!r&&!a)return;if(!r){let t=document.createElement(`canvas`);t.width=768,t.height=192;let i=new wl(t);i.colorSpace=pt;let a=new ms(new es({map:i,transparent:!0,depthWrite:!1}));a.scale.set(2.2,.55,1),a.renderOrder=19,a.position.copy(n.at),n.group.add(a),this.#e.set(e,r={c:t,map:i,sp:a})}if(r.key=a,r.sp.visible=!!a,!a)return;let o=r.c.getContext(`2d`);o.clearRect(0,0,768,192),o.fillStyle=`rgba(16,18,24,.86)`,o.beginPath(),o.roundRect(8,8,752,176,34),o.fill(),o.textAlign=`center`,o.textBaseline=`middle`,o.fillStyle=`#ffcf70`,o.font=`800 50px ${Y}`,o.fillText(`${C7[e.replace(/\d$/,``)]}: ${{open:`join in`,show:`no more bets`,play:`dealing`}[t.phase]}`,384,62,700),o.fillStyle=`#fff`,o.font=`600 44px ${Y}`,o.fillText(i.map(e=>e.id===this.me?`You`:e.name).join(`, `),384,130,700),r.map.needsUpdate=!0}},t9=e=>`$${e.toLocaleString(`en-US`)}`,n9=e=>new Promise(t=>setTimeout(t,e)),r9=()=>matchMedia(`(prefers-reduced-motion:reduce)`).matches,i9=[`spades`,`hearts`,`diamonds`,`clubs`],a9=(e,t=0,n)=>{let r=X(`span`,{class:`card52 ${n?`down`:e.s===1||e.s===2?`red`:``}`,role:`img`,style:`animation-delay:${t*90}ms`});return r.setAttribute(`aria-label`,n?`Face-down card`:`${gx[e.r]} of ${i9[e.s]}`),n||r.append(X(`b`,{},gx[e.r]),X(`i`,{},_x[e.s])),r},o9=new Map,s9=[`roulette`,`blackjack`,`craps`,`baccarat`,`wheel`];await Promise.all([document.fonts.load(`800 40px "Figtree Variable"`),document.fonts.load(`500 40px "Figtree Variable"`)]).catch(()=>{});var c9=await fetch(`/api/studio/me`).then(e=>e.json()).catch(()=>({})),l9=c9.role===`guest`;l9&&(b4.all={},b4.readOnly=!0);var u9=document.getElementById(`view`),d9={volume:.6,voice:1,mouse:1,quality:`auto`,...JSON.parse(localStorage.getItem(`studio.settings`)||`{}`)},f9=(()=>{let e=document.createElement(`canvas`).getContext(`webgl2`,{powerPreference:`high-performance`});if(!e)return``;let t=e.getExtension(`WEBGL_debug_renderer_info`),n=String(e.getParameter(t?t.UNMASKED_RENDERER_WEBGL:e.RENDERER));return e.getExtension(`WEBGL_lose_context`)?.loseContext(),n})(),p9={high:0,medium:2,low:4},m9=(()=>{try{let e=JSON.parse(localStorage.getItem(`studio.tier`));return e?.gpu===f9&&v2[e.tier]?e:null}catch{return null}})(),h9=m9?.tier??function(e){return b2(e)?y2:/nvidia|geforce|quadro/i.test(e)?+!!/laptop|\bMX ?\d|GTX (?:[4-9]\d\d|10[0-5]\d)\D|\bM\b|\d{3}M\b/i.test(e):/apple/i.test(e)?2:/intel(?!.*\barc\b)|mali|adreno|powervr|radeon(?:\(tm\))? (?:r\d |vega \d+ )?graphics|radeon(?:\(tm\))? \d{3}m\b/i.test(e)?3:1}(f9),g9=p9[d9.quality]??h9,_9=new oy({canvas:u9,antialias:!v2[g9].fancy,stencil:!0,powerPreference:`high-performance`});_9.shadowMap.enabled=!0,_9.shadowMap.type=1,_9.shadowMap.autoUpdate=!1,_9.toneMapping=4,_9.toneMappingExposure=.92;var v9=new yi,y9=new hm(72,1,.05,900);y9.rotation.order=`YXZ`,v9.add(y9),v9.environment=new pg(_9).fromScene(new sy,.04).texture,v9.environmentIntensity=.34;var b9=new rm(`#eaf4ff`,`#cdb898`,.62);v9.add(b9);var x9=new bm(`#fff1da`,1.25);x9.castShadow=!0,x9.shadow.mapSize.set(2048,2048),Object.assign(x9.shadow.camera,{left:-17,right:17,top:17,bottom:-17,near:1,far:60}),x9.shadow.bias=-4e-4,x9.shadow.normalBias=.03,v9.add(x9,x9.target);var Z={me:c9,guest:l9,bridge:new _3,workers:[],settings:d9},S9=new mx(()=>Z.settings.volume),Q={feedHand:()=>{hS=0;for(let e=0;e<5;e++)setTimeout(()=>S9.play(`shake`),480+e*185)},root:v9,scene:v9,colliders:[],ladders:[],emit:e=>Z.net?.event(e),play:(e,t)=>S9.play(e,t),sing:(e,t)=>S9.sing(e,t),flash:e=>sS.flash(e),shake:e=>{uC=Math.max(uC,e)},others:()=>[...Z.net.friends.values()].map(e=>e.r.position),floorX:()=>o8($.x)*500,updates:[],interact:[],portals:[],frames:[],boards:[],showcase:[],stations:[],toast:e=>sS.toast(e),open:e=>Z.open(e),espresso:()=>{C9=30,sS.toast(`Espresso! You are faster for 30 seconds.`),S9.play(`sip`)},sound:(e,t,n=1)=>S9.play(e,n*Math.max(0,1-t.distanceTo(y9.position)/22))},C9=0;Z.wardrobe=Q.wardrobe=new b3,Z.bank=Q.bank=new yx({get:()=>localStorage.getItem(`studio.chips`),set:e=>localStorage.setItem(`studio.chips`,e)}),Q.casino=(e,t)=>{nC(),function(e,t,n,r){let i=`${n}${r}`,a=t.bank,o=(e,n)=>t.sound.play(e,n),s=s9.includes(n)&&t.live.on?t.live:null,c=s?`live-${i}`:i,l=o9.get(c)||o9.set(c,{bets:{},last:{},stake:5,chip:5}).get(c),u=null,d=()=>(u?.seats||[]).filter(e=>e.id!==s.me),f=()=>s.mine(u),p=()=>{s&&s.bet(n===`blackjack`?l.stake?{main:l.stake}:{}:l.bets,l.held&&Object.keys(l.held).length?l.held:void 0)},m=X(`p`,{class:`says`,role:`status`}),h=X(`strong`,{class:`have`}),g=X(`div`,{class:`body`}),_=!1,v=()=>{},y=!0,b=(e,t)=>{m.textContent=e,m.className=`says ${t===!0?`good`:t===!1?`bad`:``}`},x=()=>{h.textContent=t9(a.shown)},S=(e,t,n={})=>X(`button`,{type:`button`,class:`btn ${n.go?`go`:``}`,disabled:!!n.off,onclick:t},e),C=(e,t,n)=>{o(t>e?`win`:t===e?`chip`:`lose`),b(`${n} ${t>e?`You win ${t9(t-e)}.`:t===e?`Your bet comes back.`:t?`${t9(t)} of your ${t9(e)} comes back.`:`You lose ${t9(e)}.`}${!a.shown&&!a.inPlay&&!_?` You are out of chips. The cashier has another $500 for you.`:``}`,t>e?!0:t<e?!1:null)},w=()=>{y&&a.reveal(),_=!1,y&&(p(),v())},T=()=>{l.stake=Math.min(l.stake,a.credits);let e=e=>{l.stake=Math.max(0,Math.min(a.credits,e)),o(`chip`),p(),v()};return X(`div`,{class:`stake`},X(`span`,{},`Bet `,X(`strong`,{},t9(l.stake))),...[1,5,25,100].map(t=>X(`button`,{type:`button`,class:`chip c${t}`,ariaLabel:`Add ${t9(t)}`,disabled:_||l.stake+t>a.credits,onclick:()=>e(l.stake+t)},t)),S(`All in`,()=>e(a.credits),{off:_||!a.credits}),S(`Clear`,()=>e(0),{off:_||!l.stake}))},E=()=>Object.values(l.bets).reduce((e,t)=>e+t,0),D=e=>{if(_||s&&(u?.phase!==`open`||!f()))return;let t=Math.min(l.chip,a.credits-E());t<1?b(a.credits?`All your chips are already on the table.`:`You are out of chips. See the cashier.`,!1):(l.bets[e]=(l.bets[e]||0)+t,o(`chip`),p(),v())},ee=e=>{!_&&l.bets[e]&&(delete l.bets[e],o(`chip`,.6),p(),v())},O=e=>{if(!s)return[];let t=d().filter(t=>(t.bets[e]||0)+(t.held?.[e]||0));return t.length?[X(`span`,{class:`pals`,title:t.map(t=>`${t.name}: ${t9((t.bets[e]||0)+(t.held?.[e]||0))}`).join(`
`)},...t.slice(0,4).map(e=>X(`i`,{style:`background:${T7(e.id)}`},e.name.slice(0,1))))]:[]},k=(e,t,n=``,r={})=>{let i=(r.locked||0)+(l.bets[e]||0),a=X(`button`,{type:`button`,class:`spot ${n}`,disabled:_||!!r.off,onclick:()=>D(e),oncontextmenu:t=>{t.preventDefault(),ee(e)}},...[t].flat(),i?X(`span`,{class:`on`},i>=1e4?`${Math.floor(i/1e3)}k`:i):null,...O(e));return(r.name||i)&&a.setAttribute(`aria-label`,`${r.name||[t].flat().map(e=>e.textContent??e).join(` `)}${i?`, ${t9(i)} bet`:``}`),a},A=e=>{let t=E(),n=Object.values(l.last).reduce((e,t)=>e+t,0);return X(`div`,{class:`stake`},X(`span`,{},`On the table `,X(`strong`,{},t9(t))),...[1,5,25,100,500].map(e=>X(`button`,{type:`button`,class:`chip c${e}`,ariaLabel:`Bet with ${t9(e)} chips`,"aria-pressed":String(l.chip===e),disabled:_,onclick:()=>{l.chip=e,v()}},e)),S(`Clear`,()=>{l.bets={},p(),v()},{off:_||!t}),S(`Same again`,()=>{l.bets={...l.last},o(`chip`),p(),v()},{off:_||!!t||!n||n>a.credits}),X(`span`,{class:`grow`}),e)},te=(e=l.bets)=>{let t=E7(e);return!t||!a.bet(c,t)?null:(l.last={...e},l.bets={},_=!0,{bets:e,total:t})},j=()=>{},M=(e,t,n=!!E())=>{if(!s)return S(e,t,{go:!0,off:_||!n});let r=f()?.ready,i=!d().length;return S(r?`Not yet`:i?e:n?`Ready`:`Sit this one out`,()=>{o(`chip`,.6),r||p(),s.go(!r)},{go:!r,off:_||!f()||u.phase!==`open`||!n&&(i||!u.left)})},N=X(`span`,{class:`clock`}),ne=()=>{if(!u)return X(`div`,{class:`pals2`},X(`span`,{class:`dim`},`Taking a seat…`));let e=u.phase===`play`&&u.bj;return X(`div`,{class:`pals2`},...u.seats.map(t=>X(`span`,{class:`pal ${e&&e.turn===t.id?`cur`:``}`},X(`i`,{style:`background:${T7(t.id)}`}),X(`strong`,{},t.id===s.me?`You`:t.name),X(`span`,{class:`dim`},e?e.turn===t.id?`playing`:e.players.some(e=>e.id===t.id)?`in this hand`:`watching`:u.phase===`show`?E7(t.bets)+E7(t.held)?t9(E7(t.bets)+E7(t.held)):`watching`:n===`blackjack`?t.ready?`${t9(E7(t.bets))}, ready`:`choosing a bet`:`${E7(t.bets)+E7(t.held)?t9(E7(t.bets)+E7(t.held)):`no bet yet`}${t.ready?`, ready`:``}`))),N)},re=()=>{if(!u)return;let e=Math.ceil(Math.max(0,u.left-(performance.now()-u.at))/1e3);N.textContent=!e||u.phase===`show`?``:u.phase===`play`?`${e} s to decide`:`Starting in ${e} s`},P=async(e,t,n,r)=>{let i=360/t,a=l.angle||0,s=-n*i+1800+Math.ceil(a/360)*360,c=performance.now(),u=0;r9()&&(r=1),await new Promise(t=>{let n=l=>{if(!y)return t();let d=Math.min(1,Math.max(0,l-c)/r),f=1-(1-d)**3,p=a+(s-a)*f;e.style.transform=`rotate(${p}deg)`;let m=Math.floor(p/i);m!==u&&(u=m,o(`tick`,.5)),d<1?requestAnimationFrame(n):t()};requestAnimationFrame(n)}),l.angle=s%360},ie=async(e,t,n)=>{let r=r9()?1:7600,i=360/37,a=l.angle||0,s=Math.random()*360,c=a+900+((s-a)%360+360)%360,u=performance.now(),d=Math.random()<.5?-1:1,f=e=>a+(c-a)*(1-(1-e)**2),p=e=>f(e)+n*i,m=360*(6+hx(3))+Math.random()*360,h=0,g=0;await new Promise(n=>{let a=s=>{if(!y)return n();let c=Math.min(1,Math.max(0,s-u)/r),l,_;if(c<.7){let e=1-c/.7;l=p(.7)+d*4*i+m*(.35*e+.65*e*e),_=47.5,c>.6399999999999999&&(_-=(c-.7+.06)/.06*3)}else if(c<.88){let e=(c-.7)/.18000000000000005,t=Math.floor(e*4),n=d*4*i*(1-e)**1.5;l=p(c)+(e>.98?0:n),_=44.5-11.5*Math.min(1,e*1.8)+Math.abs(Math.sin(e*4*Math.PI))*5*(1-e),t!==g&&(g=t,o(`tick`))}else l=p(c),_=33;let v=l*Math.PI/180;e.style.transform=`rotate(${f(c)}deg)`,t.style.left=`${50+Math.sin(v)*_}%`,t.style.top=`${50-Math.cos(v)*_}%`,t.style.opacity=1;let b=Math.floor(l/40);c<.7&&b!==h&&(h=b,o(`tick`,.35)),c<1?requestAnimationFrame(a):n()};requestAnimationFrame(a)}),l.angle=c%360},[ae,oe,se]={blackjack(){if(s)return[`Blackjack`,`Everyone plays against the dealer, one after the other. Blackjack pays 3 to 2.`,()=>{let e=u?.bj,t=u?.phase===`play`,n=t&&e.turn===s.me,r=n&&e.players.find(e=>e.id===s.me).hands[e.at],i=e=>n&&e&&r.bet<=a.credits,c=l.shown||=new Map,d=e=>()=>{o(`card`),s.act(e)},f=(e,t,n,r,i,a)=>{let o=xx(n.filter(Boolean)),s=`${u.round}|${e}`,l=c.get(s)||0;return c.set(s,n.filter(Boolean).length),X(`div`,{class:`hand ${r?`cur`:``}`},X(`div`,{class:`dim`},t,` `,X(`strong`,{},`${o.soft&&o.t<21?`soft `:``}${o.t}`),i?`, bet ${t9(i)}`:``,a?X(`em`,{},` ${a}`):``),X(`div`,{class:`cards52`},...n.map((e,t)=>{let n=a9(e||{r:0,s:0},Math.max(0,t-l),!e);return t<l&&(n.style.animation=`none`),n})))};return[X(`div`,{class:`felt`},e?[f(`dealer`,`Dealer`,e.dealer),X(`div`,{class:`hands`},...e.players.flatMap(n=>n.hands.map((r,i)=>f(`${n.id}${i}`,`${n.id===s.me?`You`:n.name}${n.hands.length>1?`, hand ${i+1}`:``}`,r.cards,t&&e.turn===n.id&&e.at===i,r.bet,r.result))))]:X(`p`,{class:`wait`},`Place a bet to be dealt in.`)),m,n?X(`div`,{class:`row wrap`},S(`Hit`,d(`hit`),{go:!0}),S(`Stand`,d(`stand`)),S(`Double`,d(`double`),{off:!i(e.double)}),e.split&&S(`Split`,d(`split`),{off:!i(!0)})):t?X(`p`,{class:`dim`},`${e.players.find(t=>t.id===e.turn)?.name||`Someone`} is playing.`):X(`div`,{class:`row wrap betrow`},T(),M(`Deal`,null,!!l.stake))]}];let e=()=>{l.stake&&a.bet(i,l.stake)&&(l.g=new Sx(l.stake),b(``),o(`card`),t())},t=()=>{let e=l.g;e.over?(a.settle(i,e.stake,e.pay),v(),C(e.stake,e.pay,e.hands.map(e=>`${e.result}.`).join(` `))):v()},n=(e,n)=>()=>{(!n||a.bet(i,n))&&(l.g[e](),o(`card`),t())},r=(e,t,n,r,i)=>{let a=xx(t),o=xx(t.slice(0,1)).t;return X(`div`,{class:`hand ${r?`cur`:``}`},X(`div`,{class:`dim`},e,` `,X(`strong`,{},n?o:`${a.soft&&a.t<21?`soft `:``}${a.t}`),i?`, bet ${t9(i)}`:``),X(`div`,{class:`cards52`},...t.map((e,t)=>a9(e,t,n&&t===1))))};return[`Blackjack`,`Get closer to 21 than the dealer without going over. Blackjack pays 3 to 2.`,()=>{let t=l.g,i=t&&!t.over;return[X(`div`,{class:`felt`},t?[r(`Dealer`,t.dealer,i),X(`div`,{class:`hands`},...t.hands.map((e,n)=>r(t.hands.length>1?`Hand ${n+1}`:`You`,e.cards,!1,i&&t.hands.length>1&&n===t.at,e.bet)))]:X(`p`,{class:`wait`},`Place a bet to be dealt in.`)),m,i?X(`div`,{class:`row wrap`},S(`Hit`,n(`hit`),{go:!0}),S(`Stand`,n(`stand`)),S(`Double`,n(`double`,t.hand.bet),{off:!t.canDouble||t.hand.bet>a.credits}),t.canSplit&&S(`Split`,n(`split`,t.hand.bet),{off:t.hand.bet>a.credits})):[T(),X(`div`,{class:`row`},S(t?`Deal again`:`Deal`,e,{go:!0,off:!l.stake}))]]}]},roulette(){let e=X(`canvas`,{width:640,height:640}),t=X(`i`,{class:`ball`,style:`opacity:0`}),n=X(`b`,{},``);e.getContext(`2d`).drawImage(_5(640).image,0,0),l.angle&&(e.style.transform=`rotate(${l.angle}deg)`);let r=X(`div`,{class:`wheel rim`},e,n,t),i=async(r=te(),i)=>{if(!r&&!i)return;_=!0;let o=i?i.at:hx(37),s=Cx[o],u=r&&((e,t)=>Object.entries(e).reduce((e,[n,r])=>e+(n[0]===`n`&&/^n\d+$/.test(n)?+n.slice(1)===t?r*36:0:Ex[n][2](t)?r*Ex[n][1]:0),0))(r.bets,s);r&&a.settle(c,r.total,u,!0),n.textContent=``,b(`No more bets.`),v(),await ie(e,t,o),l.seen=[s,...l.seen||[]].slice(0,12),n.textContent=s,w();let d=`${s}${s?Tx(s)?` red`:` black`:``}.`;y&&(r?C(r.total,u,d):b(d))};j=i;let o=e=>e?Tx(e)?`red`:`black`:`zero`;return[`Roulette`,`Pick a chip, then click the numbers you like. Right-click takes a bet back.`,()=>[X(`div`,{class:`split`},r,X(`div`,{class:`grow`},X(`div`,{class:`layout`},k(`n0`,`0`,`zero z0`),...Array.from({length:36},(e,t)=>{let n=t+1,r=k(`n${n}`,String(n),o(n));return r.style.gridColumn=Math.floor(t/3)+2,r.style.gridRow=3-t%3,r}),...[3,2,1].map((e,t)=>{let n=k(`c${e}`,`2:1`,``,{name:`Column ${e}, pays 2 to 1`});return n.style.gridColumn=14,n.style.gridRow=t+1,n}),...[`d1`,`d2`,`d3`].map((e,t)=>{let n=k(e,Ex[e][0]);return n.style.gridColumn=`${2+t*4} / span 4`,n.style.gridRow=4,n}),...[`low`,`even`,`red`,`black`,`odd`,`high`].map((e,t)=>{let n=k(e,Ex[e][0],e===`red`||e===`black`?e:``);return n.style.gridColumn=`${2+t*2} / span 2`,n.style.gridRow=5,n})),X(`div`,{class:`seen`},X(`span`,{class:`dim`},l.seen?`Last numbers`:`A number pays 35 to 1.`),...(l.seen||[]).map(e=>X(`b`,{class:o(e)},e))))),m,A(M(`Spin`,()=>i()))]]},slots(){let e={cherry:`🍒`,lemon:`🍋`,bell:`🔔`,star:`⭐`,seven:`7️⃣`,diamond:`💎`},t=e5.length;l.at||=[0,15,8];let n=l.at.map(n=>X(`div`,{class:`strip`,style:`transform:translateY(${-(n+t-1)*96}px)`},...Array.from({length:t*6},(n,r)=>X(`span`,{},e[e5[r%t]])))),r=X(`div`,{class:`reels`},...n.map(e=>X(`div`,{class:`reel`},e)),X(`i`,{})),s=async()=>{if(!l.stake||!a.bet(i,l.stake))return;_=!0;let s=l.stake,c=[0,1,2].map(()=>hx(t)),u=c.map(e=>e5[e]),d=n5(u)*s;a.settle(i,s,d,!0),l.at=c,b(``),v(),o(`swing`,.6),r.offsetWidth;let f=r9();n.forEach((e,n)=>{e.style.transition=f?`none`:`transform ${1.1+n*.5}s cubic-bezier(.12,.7,.25,1)`,e.style.transform=`translateY(${-(c[n]+t*(3+(n>1))-1)*96}px)`});for(let e=0;e<3&&y;e++)await n9(f?1:e?500:1100),y&&o(`thud`,.4);n.forEach((e,n)=>{e.style.transition=`none`,e.style.transform=`translateY(${-(c[n]+t-1)*96}px)`,e.offsetWidth}),w(),y&&C(s,d,d?u[0]===u[1]&&u[1]===u[2]?`Three ${e[u[0]]}!`:`Two cherries.`:`No match.`)};return[`Lucky Cosmik`,`Line up three of a kind across the middle.`,()=>[X(`div`,{class:`split`},r,X(`div`,{class:`pays grow`},...Object.entries(t5).map(([t,n])=>X(`div`,{},X(`span`,{},e[t].repeat(3)),X(`strong`,{},`${n}×`))),X(`div`,{},X(`span`,{},`Any two 🍒`),X(`strong`,{},`1×`)))),m,T(),X(`div`,{class:`row`},S(`Spin`,s,{go:!0,off:_||!l.stake}))]]},poker(){let e=()=>{if(!l.stake||!a.bet(i,l.stake))return;let e=vx(1);l.p={deck:e,cards:e.splice(-5),hold:[0,0,0,0,0],bet:l.stake,live:!0,rank:-1},b(`Choose the cards to keep, then draw.`),o(`card`),v()},t=()=>{let e=l.p;e.fresh=e.hold.map(e=>!e),e.cards=e.cards.map((t,n)=>e.hold[n]?t:e.deck.pop()),e.live=!1,e.rank=i5(e.cards);let t=e.rank<0?0:r5[e.rank][1]*e.bet;a.settle(i,e.bet,t),o(`card`),v(),C(e.bet,t,e.rank<0?`Nothing this time.`:`${r5[e.rank][0]}.`)};return[`Video poker`,`Keep the cards you like and swap the rest once. A pair of jacks or better pays.`,()=>{let n=l.p,r=n?n.live?i5(n.cards):n.rank:-1;return[X(`div`,{class:`pays two`},...r5.map(([e,t],n)=>X(`div`,{class:n===r?`hit`:``},X(`span`,{},e),X(`strong`,{},`${t}×`)))),X(`div`,{class:`felt blue`},n?X(`div`,{class:`draw5`},...n.cards.map((e,t)=>{let r=a9(e,t);return!n.live&&!n.fresh?.[t]&&(r.style.animation=`none`),n.seen&&(r.style.animation=`none`),X(`button`,{type:`button`,class:`keep`,"aria-pressed":String(!!n.hold[t]),disabled:!n.live,onclick:()=>{n.hold[t]^=1,n.seen=!0,o(`chip`,.6),v(t),n.seen=!1}},r,X(`span`,{},n.hold[t]?`Keep`:n.live?`Swap`:``))})):X(`p`,{class:`wait`},`Place a bet to get five cards.`)),m,n?.live?X(`div`,{class:`row`},S(`Draw`,t,{go:!0})):[T(),X(`div`,{class:`row`},S(n?`Deal again`:`Deal`,e,{go:!0,off:!l.stake}))]]}]},craps(){let e=[[],[4],[0,8],[0,4,8],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8]],t=t=>{let n=X(`span`,{class:`die`,role:`img`},...Array.from({length:9},(n,r)=>X(`i`,{class:e[t].includes(r)?`dot`:``})));return n.setAttribute(`aria-label`,`Die showing ${t}`),n};l.held||={},l.point||=0,l.dice||=[3,4];let n=async(e=E()?te():null,t)=>{if(!e&&!t&&!Object.keys(l.held).length)return;_=!0,t&&(l.point=t.point);for(let[t,n]of Object.entries(e?.bets||{}))l.held[t]=(l.held[t]||0)+n;let n=t?t.dice:[hx(6)+1,hx(6)+1],r=n[0]+n[1],i=l.point,u=function(e,t,n){let r={},i=(t,n)=>{e[t]&&(r[t]=e[t]*n)};return i(`field`,[2,12].includes(n)?3:[3,4,9,10,11].includes(n)?2:0),i(`seven`,n===7?5:0),i(`craps`,[2,3,12].includes(n)?8:0),t?n===t?(i(`pass`,2),i(`dont`,0),t=0):n===7&&(i(`pass`,0),i(`dont`,2),t=0):[7,11].includes(n)?(i(`pass`,2),i(`dont`,0)):[2,3,12].includes(n)?(i(`pass`,0),i(`dont`,n===12?1:2)):t=n,{done:r,point:t}}(l.held,i,r);t&&(l.round=t.nextRound);let d=0,f=0;for(let[e,t]of Object.entries(u.done))a.settle(c,l.held[e],t,!0),d+=l.held[e],f+=t,delete l.held[e];if(l.point=u.point,l.dice=n,b(`Dice are out.`),l.show=i,!r9())for(let e=0;e<8&&y;e++)l.dice=[hx(6)+1,hx(6)+1],o(`tick`,.8),v(),await n9(85);if(l.dice=n,l.show=null,w(),!y)return;let p=`${s?`The dice say`:`You rolled`} ${r}.${!i&&u.point?` The point is ${r}: roll it again before a 7.`:i&&!u.point?r===7?` Seven out.`:s?` That makes the point!`:` You made the point!`:``}`;d?C(d,f,p):(o(`thud`,.5),b(p))};return j=n,[`Craps`,`Bet on the pass line and roll. 7 or 11 wins right away; 2, 3 or 12 loses. Anything else becomes the point.`,()=>{let e=_?l.show:l.point,r=(e,t,n,r)=>k(e,[X(`strong`,{},t),X(`small`,{},n)],`wide2`,{off:r,locked:l.held[e]}),i=E()||Object.keys(l.held).length;return[X(`div`,{class:`felt blue dicebox`},X(`div`,{class:`dice`},...l.dice.map(t)),X(`div`,{class:`puck`},...[4,5,6,8,9,10].map(t=>X(`span`,{class:e===t?`on`:``},t)),X(`strong`,{},e?`Point is ${e}`:`New round`))),X(`div`,{class:`spots`},r(`pass`,a5.pass,`Pays 1 to 1`,!!e),r(`dont`,a5.dont,`Pays 1 to 1, a 12 ties`,!!e),r(`field`,a5.field,`3, 4, 9, 10, 11 pay 1 to 1; 2 and 12 pay 2 to 1`),r(`seven`,a5.seven,`Pays 4 to 1, next roll only`),r(`craps`,a5.craps,`2, 3 or 12 pays 7 to 1, next roll only`)),m,A(M(`Roll`,()=>n(),!!i))]}]},baccarat(){let e=async(e=te(),t)=>{if(!e&&!t)return;_=!0;let n=t?c5([...t.cards].reverse()):c5(),r=e&&((e,t)=>Object.entries(e).reduce((e,[n,r])=>e+(n===t?n===`tie`?r*9:n===`banker`?r*2-Math.floor(r*.05):r*2:t===`tie`?r:0),0))(e.bets,n.win);e&&a.settle(c,e.total,r,!0),l.b=n,b(``),v();for(let e=0;e<4&&y;e++)o(`card`),await n9(r9()?1:140);r9()||await n9(500),w();let i=n.win===`tie`?`A tie.`:`${n.win===`player`?`Player`:`Banker`} wins.`;y&&(e?C(e.total,r,i):b(i))};j=e;let t=(e,t)=>X(`div`,{class:`hand`},X(`div`,{class:`dim`},e,` `,t&&X(`strong`,{},_?``:s5(t))),X(`div`,{class:`cards52`},...(t||[]).map((e,t)=>{let n=a9(e,t*1.5);return _||(n.style.animation=`none`),n})));return[`Baccarat`,`Bet on which hand ends closer to 9. Tens and face cards count as nothing.`,()=>[X(`div`,{class:`felt wine`},l.b?X(`div`,{class:`hands`},t(`Player`,l.b.player),t(`Banker`,l.b.banker)):X(`p`,{class:`wait`},`Place your bets to be dealt.`)),X(`div`,{class:`spots`},...[[`player`,`Player`,`Pays 1 to 1`],[`tie`,`Tie`,`Pays 8 to 1`],[`banker`,`Banker`,`Pays 1 to 1, less 5%`]].map(([e,t,n])=>k(e,[X(`strong`,{},t),X(`small`,{},n)],`wide2`))),m,A(M(`Deal`,()=>e()))]]},wheel(){let e=X(`canvas`,{width:640,height:640});e.getContext(`2d`).drawImage(y5(640).image,0,0),l.angle&&(e.style.transform=`rotate(${l.angle}deg)`);let t=X(`div`,{class:`wheel big1`},e,X(`b`,{},``),X(`span`,{class:`point`})),n=async(t=te(),n)=>{if(!t&&!n)return;_=!0;let r=n?n.at:hx(54),i=l5[r],o=t&&((e,t)=>e[t]?e[t]*(t+1):0)(t.bets,i);t&&a.settle(c,t.total,o,!0),b(`Round it goes.`),v(),await P(e,54,r,4800),w();let s=`It stops on ${i}.`;y&&(t?C(t.total,o,s):b(s))};return j=n,[`Money wheel`,`Bet on the number the wheel stops at. It pays that many times your bet.`,()=>[X(`div`,{class:`split`},t,X(`div`,{class:`spots grow`},...[1,2,5,10,20,40].map(e=>{let t=k(String(e),[X(`strong`,{},String(e)),X(`small`,{},`Pays ${e} to 1`)],`wide2`);return t.style.borderLeft=`10px solid ${e===40?`#fff`:v5[e]}`,t}))),m,A(M(`Spin`,()=>n()))]]}}[n](),ce=X(`div`,{class:`game`}),le=e=>{let t=e.detail;if(t.k!==i||!y)return;let r=!u,o=u;if(u=t.gone?null:t){if(l.held&&(r||t.phase===`open`)&&!_){if(Object.keys(l.held).length&&l.round!==void 0&&l.round!==t.round){for(let e of Object.values(l.held))a.settle(c,e,e);l.held={},b(`This table moved on without you, so your bets came back.`)}l.point=t.point,l.round=t.round}if(!f()&&t.phase===`open`&&b(`Every seat here is taken. Try another table.`,!1),r&&(l.seen=t.seen.map(e=>n===`roulette`?Cx[e]:e),l.bets={},(n===`blackjack`||Object.keys(l.held||{}).length)&&p(),t.phase===`show`&&b(`A round is under way. You are in for the next one.`)),t.fresh){let e=s.mine(t)?.bets||{};l.bets={},j(E7(e)?te(e):null,t.res)}else t.mine?(C(t.mine.stake,t.mine.pay,t.mine.text),l.stake=Math.min(l.stake,a.credits),v(),p()):(n===`blackjack`&&o?.phase===`open`&&t.phase===`play`&&b(``),_?fe():(n===`blackjack`&&t.phase===`open`&&o?.phase===`play`&&p(),t.phase===`open`&&o?.phase===`show`&&(l.bets={},p()),v()),re())}},ue=()=>{y&&(b(`The connection dropped. Close this and open it again.`,!1),u=null,_=!1,v())},de=s&&setInterval(re,250),fe=()=>ce.querySelector(`.pals2`)?.replaceWith(ne());v=()=>{if(!y)return;let e=[...ce.querySelectorAll(`button`)].indexOf(document.activeElement);if(E()-a.credits>0&&!_&&(l.bets={}),ce.replaceChildren(...[s&&ne(),...se()].flat().filter(Boolean)),x(),e>=0){let t=ce.querySelectorAll(`button`);(t[e]?.disabled===!1?t[e]:ce.querySelector(`.btn.go:not(:disabled)`)||ce.querySelector(`button:not(:disabled)`))?.focus()}},a.addEventListener(`change`,x),s&&(s.addEventListener(`table`,le),s.addEventListener(`lost`,ue),s.sit(i)),v(),g.append(X(`div`,{class:`purse`},X(`span`,{class:`dim`},`Your chips`),h),ce),!a.credits&&!a.inPlay&&b(`You are out of chips. The cashier near the elevators will give you $500.`),e.openTable(ae,oe,g,()=>{y=!1,s&&(s.removeEventListener(`table`,le),s.removeEventListener(`lost`,ue),clearInterval(de),s.leave()),l.show=null,a.removeEventListener(`change`,x),a.reveal()})}(sS,Z,e,t)};var $=Z.player=Q.player={x:l9?(Math.random()<.5?-1:1)*(1+Math.random()*1.5):0,y:0,z:22.5,vy:0,vx:0,vz:0,yaw:0,pitch:0,bob:0,ground:!0},w9=function(){let e=new di,t=new G(new mf(400,32,20),w2(T2,`
    varying vec3 vP;
    void main(){ vec3 d=normalize(vP); float h=d.y;
      vec3 c=mix(vec3(.60,.78,.95), vec3(.12,.36,.78), smoothstep(-.02,.65,h));
      c=mix(vec3(.45,.60,.76), c, smoothstep(-.35,.02,h));
      if(h>.02){ vec2 p=d.xz/(h+.25)*1.6+t*.006; c=mix(c, vec3(1.), smoothstep(.5,.85,fbm(p))*.8*smoothstep(.02,.2,h)); }
      gl_FragColor=vec4(c*.92,1.); }`,{},{side:1,depthWrite:!1}));return t.renderOrder=.9,e.add(t),e}();v9.add(w9),Q.lifts=new l8(Q);var T9=function(e){let t=new di,n=new l2(e),r=p2(11),i=[],a=[],o=[];for(let e=0;e<=60;e++)for(let t=0;t<=96;t++){let n=e/60*10.5,r=t/96*Math.PI*2,s=Math.sin(r)*n,c=Math.cos(r)*n;if(i.push(s,c4(s,c),c),o.push(s/3,c/3),e<60&&t<96){let n=e*97+t,r=n+96+1;a.push(n,r,n+1,r,r+1,n+1)}}let s=new go;s.setAttribute(`position`,new W(i,3)),s.setAttribute(`uv`,new W(o,2)),s.setIndex(a),s.computeVertexNormals();let c=document.createElement(`canvas`);c.width=c.height=512;let l=c.getContext(`2d`);l.fillStyle=`#e6cd9c`,l.fillRect(0,0,512,512);for(let e=0;e<16e3;e++)l.fillStyle=[`#d8bc86`,`#f1dcb2`,`#cfb07a`,`#f8e8c6`][e&3],l.globalAlpha=.5,l.fillRect(r()*512,r()*512,1.6,1.6);let u=new wl(c);u.wrapS=u.wrapT=bs,u.colorSpace=pt,u.anisotropy=8;let d=new G(s,new Tf({map:u,roughness:1}));d.receiveShadow=!0,t.add(d);let f=new G(new df(14,10).rotateX(-Math.PI/2),w2(`varying vec3 vP; varying vec3 vV; void main(){ vP=position; vec4 w=modelMatrix*vec4(position,1.); vV=cameraPosition-w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,`
    varying vec3 vP; varying vec3 vV;
    void main(){ vec2 p=vP.xz; float e=.03; vec2 f1=vec2(t*.22,t*.15), f2=vec2(-t*.17,t*.2);
      #define H(q) (fbm((q)*1.7+f1)+fbm((q)*2.6+f2))
      float h0=H(p); vec3 n=normalize(vec3((h0-H(p+vec2(e,0.)))/e*.10,1.,(h0-H(p+vec2(0.,e)))/e*.10));
      vec3 v=normalize(vV); float fr=pow(1.-max(dot(n,v),0.),4.);
      vec3 r=reflect(-v,n); vec3 sky=mix(vec3(.62,.76,.86),vec3(.30,.55,.80),clamp(r.y,0.,1.));
      float sp=pow(max(dot(r,normalize(vec3(.25,1.,.2))),0.),220.)*1.6;
      gl_FragColor=vec4(mix(vec3(.01,.34,.38),sky,.10+fr*.7)+sp, .72+fr*.25); }`,{},{transparent:!0,depthWrite:!1}));f.position.y=-.14,f.renderOrder=2,t.add(f);for(let e=0;e<26;e++){let t=-l4.len+(e+.5)*(2*l4.len/26),r=u4(0,t),i=Math.atan2(u4(0,t+.05)-u4(0,t-.05),.1);n.box(`matte`,e%2?`#9a6238`:`#8b5630`,2.1,.07,.37,0,r-.035,t,0,-i);for(let a of[-1,1])n.box(`matte`,`#6f4123`,.12,.2,.44,+a,r-.1,t,0,-i),n.box(`matte`,`#6f4123`,.09,.08,.44,a*1.08,r+.92,t,0,-i),e%4==1&&n.box(`matte`,`#6f4123`,.1,1.05,.1,a*1.08,r+.42,t),e%4==1&&n.box(`glow`,`#ffd9a0`,.12,.05,.12,a*1.08,r+.98,t)}for(let e of[-1,1])n.solid(.14,l4.len*2,e*1.12,0);for(let e=0;e<34;e++){let t=e/34*Math.PI*2+r()*.1,i=1.08+r()*.12,a=Math.cos(t)*a4.rx*i,o=Math.sin(t)*a4.rz*i;if(Math.abs(a)<1.7)continue;let s=.16+r()*.3;n.geo(`matte`,[`#8c8f94`,`#a39f95`,`#74787f`][e%3],new su(s,0).scale(1.4,.8,1),a,c4(a,o)+s*.25,o,r()*6,r()*.4),s>.34&&n.solid(s*1.6,s*1.5,a,o)}for(let e=0;e<11;e++){let t=r()*6.28,i=.45+r()*.35,a=Math.cos(t)*a4.rx*i,o=Math.sin(t)*a4.rz*i;if(Math.abs(a)<1.5)continue;let s=.2+r()*.14;if(n.geo(`satin`,`#3f9b4f`,new iu(s,s,.02,20,1,!1,.3,5.7),a,-.12000000000000001,o,r()*6),e%3==0)for(let e=0;e<7;e++)n.sph(`satin`,`#ff9fc9`,.05,a+Math.cos(e)*.06,-.06000000000000001,o+Math.sin(e)*.06,.7,1.4,.7)}let p=[];for(let[e,i,a,o,s]of[[-6.9,3.6,5,.9,2.4],[-7.6,4.7,3.7,.6,4],[7,-3.6,5.4,1,5.5],[6.2,5.2,4.3,.7,1],[-5.6,-6.2,4.6,.8,3.4],[-1.9,8,3.4,.35,3.1]]){let c=e,l=i,u=c4(e,i)-.1;for(let t=0;t<12;t++){let r=(t+1)/12,d=e+Math.sin(s)*o*r*r,f=i+Math.cos(s)*o*r*r,p=a*r,m=new V(d-c,p-u,f-l),h=m.length(),g=new pn().setFromUnitVectors(new V(0,1,0),m.normalize());n.geo(`matte`,t%2?`#8f6b45`:`#7f5d3a`,new iu(.15-r*.05,.19-r*.05,h*1.05,9).applyQuaternion(g),(c+d)/2,(u+p)/2,(l+f)/2),c=d,u=p,l=f}n.solid(.4,.4,e,i);let d=new l2;for(let e=0;e<11;e++)d.geo(`satin`,[`#3e9a45`,`#2f8440`,`#58ad4c`][e%3],d4(),0,0,0,e/11*6.28+r()*.3,e%2?.18:-.2);for(let e=0;e<4;e++)d.sph(`matte`,`#6b4526`,.11,Math.cos(e*1.6)*.17,-.12,Math.sin(e*1.6)*.17);let f=d.build();f.position.set(c,u,l),t.add(f),p.push(f)}for(let e=0;e<26;e++){let e=r()*6.28,t=7+r()*2.8,i=Math.cos(e)*t,a=Math.sin(e)*t;if(!(Math.abs(i)<1.8||s4(i,a)))for(let e=0;e<7;e++)n.geo(`matte`,e%2?`#7fb04f`:`#5f9a48`,new au(.022,.4+r()*.35,4),i+(r()-.5)*.2,c4(i,a)+.2,a+(r()-.5)*.2,0,(r()-.5)*.7,(r()-.5)*.7)}n.rbox(`matte`,`#b07a4a`,2,.09,.5,.03,3.4,.5,-7.6,-.42).rbox(`matte`,`#b07a4a`,2,.42,.07,.03,3.5,.85,-7.84,-.42,-.15);for(let e of[-1,1])n.box(`metal`,`#33373d`,.07,.5,.45,3.4+e*.8*Math.cos(.42),.25,-7.6+e*.8*Math.sin(.42),-.42);n.solid(2,.6,3.4,-7.65,-.42),t.add(n.build());let m=new r4(Array(7).fill(`koi`),()=>{let e,t;do e=(Math.random()-.5)*8,t=(Math.random()-.5)*5;while(o4(e,t)>.62);return new V(e,-.38-Math.random()*.2,t)},{speed:.5});return t.add(m.group),{group:t,update(e,t){m.update(e,t),p.forEach((e,n)=>{e.rotation.z=Math.sin(t*.7+n)*.03,e.rotation.x=Math.cos(t*.6+n*2)*.03})}}}(Q.colliders),E9=[[()=>{Q.scene.add(T9.group),Q.updates.push(T9.update),function(e,t){let n=new l2(e.colliders),{scene:r}=e,i=e=>{let t=new id(Array.from({length:8},(e,t)=>{let n=Math.PI/8+t*Math.PI/4,r=16.55/Math.cos(Math.PI/8);return new B(Math.sin(n)*r,Math.cos(n)*r)}));return t.holes.push(new rd().absarc(0,0,e,0,Math.PI*2,!0)),new pf(t,64)},a=new G(i(10.48).rotateX(-Math.PI/2),new Tf({map:v8(`tile`),color:`#d9d7d2`,roughness:.3}));a.receiveShadow=!0,r.add(a);let o=new G(i(u8).rotateX(Math.PI/2),new Tf({color:`#f3f2ef`,roughness:.95,emissive:`#f3f2ef`,emissiveIntensity:.25}));o.position.y=f8,r.add(o);let s=Math.PI-.33,c=[.165,Math.PI+.165];for(let e of c)n.geo(`glass`,`#fff`,new iu(u8,u8,f8,64,1,!0,e,s),0,f8/2,0);for(let e of c)for(let t=0;t<=22;t++){let r=e+s*t/22,i=Math.sin(r)*u8,a=Math.cos(r)*u8,o=t===0||t===22;if(n.box(`satin`,`#24272b`,o?.14:.045,f8,o?.2:.08,i,f8/2,a,r),t<22){let e=r+s/22/2;n.solid(2*u8*Math.sin(s/22/2)+.05,.14,Math.sin(e)*u8,Math.cos(e)*u8,e)}}for(let e of c)n.geo(`satin`,`#24272b`,new iu(10.55,10.55,.12,64,1,!0,e,s),0,.06,0);n.glow=2,n.geo(`glow`,`#dff3ff`,new iu(10.55,10.55,.06,128,1,!0),0,4.4799999999999995,0),n.glow=0;for(let[e,t]of[[4.56,10.56],[3.05,u8]])e>4&&n.geo(`satin`,`#24272b`,new hf(t,.06,6,96),0,e,0,0,Math.PI/2);for(let e=0;e<16;e++){let t=e*Math.PI/8,r=Math.hypot(u8,3.6);n.box(`satin`,`#30343a`,.09,.14,r,Math.sin(t)*u8/2,6.3999999999999995,Math.cos(t)*u8/2,t,Math.atan2(3.6,u8))}n.geo(`satin`,`#30343a`,new hf(u8/2,.05,6,64),0,6.3999999999999995,0,0,Math.PI/2),n.geo(`glass`,`#fff`,new au(u8,3.6,16,1,!0),0,6.3999999999999995,0);for(let e=0;e<8;e++)n.at(J(0,0,0,-(e+.5)*Math.PI/4),()=>{let t=d8/Math.cos(Math.PI/8);n.rbox(`satin`,`#f4f3f0`,.7,f8,.7,.05,0,f8/2,-t+.15,Math.PI/4).solid(.7,.7,0,-t+.15,Math.PI/4),n.rbox(`satin`,`#3a3f45`,2.2,.45,.5,.04,0,.225,-t+1).solid(2.2,.5,0,-t+1);let r=p2(e+50);for(let e=0;e<24;e++)n.geo(`satin`,[`#2f7d46`,`#4aa35d`,`#86bf5f`][e%3],new mf(.5,7,5).scale(.1,.5+r()*.35,.02).translate(0,.27,0),(r()-.5)*1.95,.43,-t+1+(r()-.5)*.3,r()*6,r()*.5)});r.add(n.build());let l=e.updates;e.rooms=[],e.lampsIn=r;let u=(t,n)=>{let i=new di,a=e.updates=[],o=m8(t),s=e=>{let t=new V(e*d8*p8,0,-16.5).applyMatrix4(o);return[t.x,t.z]};r.add(i),e.scene=i,n(),e.scene=r,e.updates=l,e.rooms[t]={slot:t,group:i,updates:a,front:[s(-1),s(1)]}},d=new Set([0,3,4]);u(0,()=>function(e,t){let n=new tx(e,0,{name:`${t}'s Office`,wall:`#e7e1d6`,floorColor:`#a8764a`,accent:`#ffd7a0`,secret:[a6.x0,a6.x1]}),{k:r}=n;for(let e=0;e<128;e++){let t=-12.6+e*.2;Math.abs(t)>6.8&&!(t>a6.x0&&t<a6.x1)&&r.box(`satin`,e%2?`#6e4a30`:`#7b5437`,.12,f8,.05,t,f8/2,-30.87)}let i=i4(r,{z:-30});n.add(i.group),e.updates.push((e,t)=>i.update(e,t)),i.onplop=t=>e.sound(`plop`,t.clone().applyMatrix4(i.group.matrixWorld),.8);let a=new _m(`#4cc8ff`,8,10,1.7);a.position.set(0,2.2,-27.6),n.add(a);let o=n.m.clone().invert();e.feed=(e,t)=>{i.busy()||i.feed(e,t)};for(let t of[-1,1]){let a=t*7.35;r.top=2,r.solid(1.3,1.8,a,-30),r.top=void 0,r.box(`satin`,`#7b5437`,1.3,.08,1.8,a,1.96,-30).box(`metal`,`#2a2d33`,1.34,.05,1.84,a,1.9,-30);for(let e of[-1,1])for(let t of[-.85,.85])r.box(`metal`,`#2a2d33`,.06,2,.06,a+e*.6,1,-30+t);for(let e of[-.85,0,.85])r.box(`metal`,`#2a2d33`,.04,.95,.04,a+t*.62,2.4699999999999998,-30+e);r.box(`satin`,`#7b5437`,.07,.05,1.8,a+t*.62,2.96,-30);for(let e of[-1,1])r.box(`metal`,`#c9a24b`,.05,2.95,.05,a+e*.32,1.475,-29),r.box(`metal`,`#c9a24b`,.05,.05,.3,a+e*.32,2.93,-29.150000000000002);for(let e=1;e<=6;e++)r.cyl(`metal`,`#c9a24b`,.02,.02,.64,a,e*2/6.4,-29,8,0,0,Math.PI/2);e.ladders.push({inv:o,x:a,z:-29.1,top:2,hw:.65,z0:-30.9}),e.interact.push({at:new V(t*5.9,i.top+.1,-30).applyMatrix4(n.m),reach:2.6,label:`Feed the fish`,aim:.35,when:e=>e.y>1.7,use:n=>{if(i.busy())return;let r=n.clone().applyMatrix4(o);r.set(r.x-t*.45,3.45,r.z+31-1);let a=t*4.1;i.feed(r,a),e.feedHand(),e.emit({k:`feed`,f:[r.x,r.y,r.z],x:a})}})}C8(r,0,-25.2,6.4,4.4,`#23313f`,`#2e4052`),r.at(J(0,0,-25.4),()=>{r.rbox(`satin`,`#4b3222`,3,.09,1.15,.03,0,.75,0).box(`satin`,`#3c2719`,2.7,.62,.06,0,.4,.42);for(let e of[-1,1])r.box(`satin`,`#3c2719`,.5,.7,1,e*1.15,.35,0).box(`metal`,`#c9a24b`,.16,.02,.02,e*1.15,.55,-.51);r.solid(3,1.15,0,0);for(let e of[-1,1])r.rbox(`satin`,`#15171b`,.98,.58,.04,.02,e*.52,1.24,.22,e*-.16).box(`metal`,`#2a2d33`,.05,.25,.04,e*.52,.9,.25);r.rbox(`satin`,`#1d2025`,.46,.022,.15,.01,0,.81,-.22).rbox(`matte`,`#20242a`,1.1,.008,.45,.002,0,.797,-.22),r.cyl(`satin`,`#ffffff`,.045,.04,.11,-.95,.85,-.2).cyl(`metal`,`#c9a24b`,.07,.09,.03,1.15,.81,.2).cyl(`metal`,`#c9a24b`,.012,.012,.3,1.15,.95,.2,8).sph(`metal`,`#c9a24b`,.08,1.15,1.13,.2)});let s=E8(`#1f2226`);s.position.set(.2,0,-26.75),s.scale.setScalar(1.18),s.rotation.y=Math.PI+.35,n.add(s),r.solid(.6,.6,.2,-26.75),n.sign(`BOSS`,J(0,.45,-24.94),.24,{color:`#e2c079`});let c=t=>{let r=document.createElement(`canvas`);r.width=640,r.height=370;let i=new wl(r);i.colorSpace=pt;let a=n.picture(i,J(t*.52-t*.003,1.24,-25.205,Math.PI+t*-.16),.93,.53);e.boards.push({tex:i,c:r,kind:t<0?`team`:`clock`,mesh:a})};c(-1),c(1),e.interact.push({at:new V(0,1.1,-25.4).applyMatrix4(n.m),reach:3,label:`Open the studio computer`,owner:!0,aim:.7,use:()=>e.open(`overview`)});for(let e of[-1,1])x8(r,e*.95,-22.9,Math.PI,.95,`#7a4b34`);C8(r,5.6,-21.9,3,3,`#cbbfa8`,`#e0d7c5`),x8(r,7.1,-22,-Math.PI/2-.39,2.3,`#4d5a4c`),S8(r,5.5,-21.7,.8,1.1),r.box(`matte`,`#c8553d`,.28,.03,.2,5.5,.44,-21.6,.3).box(`matte`,`#f0ead9`,.26,.03,.19,5.5,.47,-21.6,.5),w8(r,6.1,-20),b8(r,7.7,-24.6,1.4,`#33383f`),b8(r,-6.6,-18.6,1.3),b8(r,11.65,-29.75,1.15),b8(r,-11.1,-29.7,1.6);for(let e of[.52,.74])r.at(n.on(`left`,e,0,.38),()=>ex(r,0,0,0,e*100));r.rbox(`satin`,`#2d2f34`,.5,1,.5,.02,-7.2,.5,-21).solid(.5,.5,-7.2,-21).cyl(`metal`,`#e0b64f`,.13,.05,.22,-7.2,1.28,-21).cyl(`metal`,`#e0b64f`,.09,.12,.1,-7.2,1.06,-21);for(let e of[-1,1])r.geo(`metal`,`#e0b64f`,new hf(.07,.014,8,20),-7.2+e*.14,1.3,-21);(function(e,t,n){let r=e.on(`left`,n,0,.6),{k:i}=e;i.at(r,()=>{i.box(`satin`,`#4b3222`,x3,2.5,.05,0,1.25,-.39).box(`satin`,`#5e412d`,x3,.07,.8,0,2.5,0).box(`satin`,`#5e412d`,x3,.1,.8,0,.05,0).solid(x3,.8,0,0);for(let e of[-.81,.06,x3/2])i.box(`satin`,`#5e412d`,.05,2.5,.8,e,1.25,0);i.box(`satin`,`#d9dfe6`,.76,2.3,.02,S3,1.27,-.35).cyl(`metal`,`#c9a24b`,.3,.32,.04,S3,.12,-.02,32),i.glow=1.7;for(let e of[-1,1])i.box(`glow`,`#fff1dc`,.025,2.1,.02,S3+e*.37,1.3,.3);i.glow=0,i.cyl(`metal`,`#c9a24b`,.013,.013,.72,.44,2.1,0,10,0,0,Math.PI/2),t3.top.slice(0,9).forEach((e,t)=>{let n=.15+t*.072;i.rbox(`matte`,e,.045,.72,.42,.02,n,1.66,0).cyl(`metal`,`#dfe3e7`,.004,.004,.1,n,2.06,0,6)}),i.box(`satin`,`#5e412d`,.72,.03,.7000000000000001,.44,1.12,0).box(`satin`,`#5e412d`,.72,.03,.7000000000000001,.44,.62,0),t3.legs.forEach((e,t)=>{for(let n=0;n<3;n++)i.rbox(`matte`,e,.19,.06,.3,.02,.21+t*.23,.68+n*.065,.05)});for(let e=0;e<3;e++)for(let t of[-1,1])i.rbox(`satin`,t3.shoes[e%2],.08,.08,.24,.03,.21+e*.23+t*.048,.15,.1)}),e.sign(`CLOSET`,r.clone().multiply(J(0,2.68,.36)),.2,{color:`#4b3222`});let a=new di;a.applyMatrix4(r),e.add(a);let o=null,s=t.wardrobe,c=()=>{o&&(a.remove(o.root),o.root.traverse(e=>{e.geometry?.dispose(),e.skeleton?.dispose()})),o=o3(a3(s.look,`#ffffff`)),o.root.position.set(S3,1.06,0),o.root.rotation.y=Math.PI,o.L[0].rotation.z=-.12,o.R[0].rotation.z=.12,a.add(o.root)};c(),s.addEventListener(`change`,c),t.updates.push((e,t)=>{o.torso.position.y=Math.sin(t*1.7)*.006,o.head.rotation.y=Math.sin(t*.6)*.25});let l=e.m.clone().multiply(r),u=new V(0,1.35,.2).applyMatrix4(l),d=new V(S3,0,2.1).applyMatrix4(l),f=new V(S3,0,0).applyMatrix4(l);t.interact.push({at:u,reach:3,aim:.75,label:`Change your look`,use:()=>{let e=t.player;Object.assign(e,{x:d.x,z:d.z,y:0,vx:0,vz:0,pitch:-.13,yaw:Math.atan2(d.x-f.x,d.z-f.z)-.27}),t.open(`closet`)}})})(n,e,.388),n.frame(`left`,.27,2,1.9,1.3),n.frame(`right`,.42,2.15,2.4,1.5),n.frame(`right`,.68,2.05,1.1,1.5),n.frame(`right`,.84,2.05,1.1,1.5),n.frame(`far`,-9.6,2.2,2.6,1.8),e.armory=new f6(n,e,n.frame(`far`,9.6,2.2,2.6,1.8),n.wall,f8),n.finish()}(e,t.owner||`Cosmik`)),u(3,()=>function(e){let t=new tx(e,3,{name:`Lounge`,wall:`#dfe6de`,accent:`#ffb36b`,floorColor:`#c29b6d`,far:`window`,mid:0,floor:`wood`}),{k:n}=t;new Sb(t,e,J(-2.6,0,-23,.1)),n.at(t.on(`right`,.36,0,.55),()=>{n.rbox(`satin`,`#2f3a38`,4.4,.9,.7,.02,0,.45,0).rbox(`satin`,`#e9e2d4`,4.5,.06,.78,.02,0,.93,0).solid(4.5,.8,0,0),n.rbox(`metal`,`#c4c8cc`,.62,.5,.42,.04,-1,1.21,0).box(`satin`,`#1b1d20`,.5,.2,.04,-1,1.18,.21),n.glow=2,n.box(`glow`,`#ff8a3c`,.05,.02,.01,-.85,1.38,.215),n.glow=0;for(let e=0;e<6;e++)n.cyl(`satin`,[`#fff`,`#ffb36b`,`#7fb6a6`][e%3],.045,.035,.1,.1+e*.16,1.01,.1);n.box(`satin`,`#8a5f3c`,3.6,.05,.28,0,1.95,-.32);for(let e=0;e<9;e++)n.cyl(`satin`,[`#e9e6df`,`#c8553d`,`#588157`,`#f0c75e`][e%4],.07,.07,.2,-1.5+e*.37,2.08,-.32)}),e.interact.push({at:new V(-1,1.2,0).applyMatrix4(t.m.clone().multiply(t.on(`right`,.36,0,.55))),reach:2.6,label:`Drink an espresso`,aim:.7,use:()=>e.espresso()});let r=new i8(e);[[`#ff4f7b`,`#4cc8ff`],[`#7d5cff`,`#ffd14c`],[`#2fbf8f`,`#ff8a3c`]].forEach(([i,a],o)=>{let s=t.on(`left`,.24+o*.09,0,.55);t.picture(r.screen(o),s.clone().multiply(J(0,1.38,.353,0,-.12)),.6,.45,{transparent:!1}),e.interact.push({at:new V(0,1.3,.3).applyMatrix4(t.m.clone().multiply(s)),reach:2.4,aim:.86,label:`Play ${n8[o].name}`,use:()=>e.play2(o)}),n.at(s,()=>{n.box(`satin`,`#1b1c26`,.8,1.95,.7,0,.98,-.02).box(`satin`,i,.03,1.95,.74,-.41,.98,0).box(`satin`,i,.03,1.95,.74,.41,.98,0).box(`satin`,`#2a2c3a`,.78,.08,.34,0,.95,.42,0,.2),n.glow=1.3,n.box(`glow`,a,.6,.45,.02,0,1.38,.34,0,-.12),n.glow=1.8,n.box(`glow`,i,.7,.18,.02,0,1.82,.34),n.glow=0;for(let e=0;e<3;e++)n.sph(`satin`,a,.025,.06+e*.09,1.01,.44);n.cyl(`metal`,`#ddd`,.01,.01,.1,-.2,1.05,.42,6).sph(`satin`,`#e5484d`,.03,-.2,1.11,.42),n.solid(.86,.95,0,.1)})}),C8(n,2.7,-27.7,5,3.6,`#c77b4d`,`#dc9a67`);for(let[e,t,r]of[[1.4,-28.4,`#588157`],[2.9,-29,`#c8553d`],[4.3,-27.9,`#2f6690`]])n.sph(`matte`,r,.52,e,.27,t,1,.62,1).sph(`matte`,r,.36,e+.08,.5,t-.2,1,.8,.8),n.solid(.9,.9,e,t);S8(n,2.8,-27,1,.6,.35),x8(n,-6,-28.6,.4,2.4,`#c7794b`),w8(n,-7.7,-28.6),b8(n,6,-18,1.3),b8(n,-10.6,-29.6,1.7),b8(n,10.8,-29.6,1.7),t.frame(`left`,.62,2.1,1.9,1.3),t.frame(`left`,.82,2.1,1.2,1.6),t.frame(`right`,.74,2.1,2.2,1.4),t.frame(`right`,.1,2.1,1,1.3),e.golf=new eb(t,e),t.finish()}(e)),u(4,()=>function(e,t){let n=new tx(e,4,{name:`Lobby`,wall:`#e9e7e2`,accent:`#8fd3ff`,floor:`tile`,floorColor:`#d9d7d2`,far:`window`,mid:4.2,lifts:!0}),{k:r}=n;s8.xs.forEach((t,r)=>e.lifts.add(0,r,n.m.clone().multiply(J(t,0,-31)))),n.sign(t.toUpperCase(),J(0,3.6,-30.85),.62,{color:`#24272b`,width:7.6}),r.at(J(-4.6,0,-23.4,.9),()=>{r.rbox(`satin`,`#ffffff`,3,1.05,.7,.05,0,.53,0).rbox(`satin`,`#8a5f3c`,3.1,.05,.8,.02,0,1.08,0),r.glow=1.8,r.box(`glow`,`#8fd3ff`,2.8,.03,.02,0,.12,.36),r.glow=0,r.solid(3,.8,0,0)});let i=document.createElement(`canvas`);i.width=1280,i.height=720;let a=new wl(i);a.colorSpace=pt,a.anisotropy=8,r.at(n.on(`right`,.42,0,.2),()=>r.rbox(`satin`,`#15171b`,4.7,2.7,.08,.03,0,2.2,0)),e.boards.push({tex:a,c:i,kind:`team`,mesh:n.picture(a,n.on(`right`,.42,2.2,.245),4.53,2.55,{transparent:!1})}),C8(r,5.6,-27.4,3.6,3,`#4b5f73`,`#5d738a`),x8(r,7.9,-27.4,-Math.PI/2-.39,2.3,`#d9d4c9`),x8(r,5.7,-29.4,0,1.9,`#d9d4c9`),S8(r,5.8,-27.4,1,1),b8(r,-6.3,-18.1,1.4),b8(r,6.3,-18.1,1.4),b8(r,-10.8,-29.7,1.8),b8(r,11,-29.7,1.8),n.frame(`left`,.2,2.1,1.6,1.2),n.frame(`left`,.5,2.1,2.6,1.6),n.frame(`left`,.8,2.1,1.6,1.2),n.frame(`right`,.82,2.1,1.6,1.2),n.finish()}(e,t.studioName));for(let n of t.projects){if(d.has(n.slot))throw Error(`Room ${n.slot} is already taken (project ${n.name}).`);d.add(n.slot),u(n.slot,()=>(n.style===`art`?rx:nx)(e,n))}for(let t=0;t<8;t++)d.has(t)||u(t,()=>ix(e,t))}(Q,Cy)},1.25,.62,.34],[()=>function(e,t){let n=new m5(e,1,34,28,7),{k:r}=n;r.walls=!0,n.plane(34,28,0,.001,0,new Tf({map:v8(`tile`),color:`#dcd8cf`,roughness:.55})),n.plane(34,28,0,7,0,new Tf({color:`#f3f1ec`,roughness:.95,emissive:`#f3f1ec`,emissiveIntensity:.3}),!1),r.at(J(0,0,-14),()=>c8(r,`#3b2c22`,17,7,`satin`)),n.lifts();for(let e=0;e<68;e++){let t=-16.75+e*.5;s8.xs.every(e=>Math.abs(t-e)>1.15)?r.box(`satin`,e%2?`#7a5639`:`#694829`,.3,7,.06,t,3.5,-13.87):r.box(`satin`,`#694829`,.3,4,.06,t,5,-13.87)}for(let e of[-1,1])r.box(`matte`,`#ebe7df`,.2,7,28,e*17,3.5,0).solid(.24,28,e*17,0).box(`satin`,`#3b2c22`,.05,.16,28,e*16.88,.08,0),r.glow=1.6,r.box(`glow`,`#ffd9a6`,.03,.03,27,e*16.87,6.75,0),r.glow=0;for(let e of[-1,1])r.box(`glass`,`#fff`,15.59,6.7,.05,e*18.41/2,3.5,14).solid(15.55,.2,e*18.45/2,14);r.box(`glass`,`#fff`,2.82,3.7,.05,0,4.95,14).box(`satin`,`#24272b`,34,.3,.24,0,6.85,14).box(`satin`,`#24272b`,34,.1,.2,0,3.1,14);for(let e=0;e<=12;e++)r.box(`satin`,`#24272b`,.09,e===6?3.9:7,.2,-17+e*34/12,e===6?5.05:3.5,14);for(let e of[-1,1])r.box(`satin`,`#24272b`,.08,3.1,.24,e*1.41,1.55,14);let i=[-1,1].map(e=>{let t=new l2;t.box(`glass`,`#fff`,1.3,2.9,.04,0,1.55,0);for(let e of[.06,3.04])t.box(`satin`,`#24272b`,1.38,.08,.06,0,e,0);for(let e of[-.66,.66])t.box(`satin`,`#24272b`,.06,3,.06,e,1.55,0);return t.box(`metal`,`#d5dade`,.03,1,.12,-e*.56,1.15,0),n.add(t.build())}),a=0;e.updates.push(t=>{let r=[e.player,...e.others()].some(e=>Math.abs(e.x-n.x0)<2.6&&Math.abs(e.z-14)<3.4),o=a;a=Math.max(0,Math.min(1,a+(r?t:-t)*2.6)),r&&o===0&&e.sound(`slide`,new V(n.x0,1,14));let s=a*a*(3-2*a);i.forEach((e,t)=>e.position.set((t?1:-1)*(.69+s*1.3),0,13.88))}),r.rbox(`matte`,`#4a4f57`,4.4,.02,2.2,.01,0,.012,12.5);for(let e of[-1,1])for(let t of[-7,.5,8])r.cyl(`satin`,`#f4f2ed`,.42,.42,7,e*8.6,3.5,t,28).cyl(`metal`,f5,.47,.5,.22,e*8.6,.11,t,28).cyl(`metal`,f5,.45,.45,.06,e*8.6,3.1,t,28).solid(.8,.8,e*8.6,t);n.sign(t.toUpperCase(),J(0,5.1,-13.8),1.25,{color:`#ffe7c4`,width:15,glow:1.25});let o=d2(700,892,e=>{e.fillStyle=`#1b1e23`,e.fillRect(0,0,700,892),e.fillStyle=`#ffb35c`,e.fillRect(0,0,700,12),e.textBaseline=`middle`;let t=[`Your projects and their teams`,`You are here`,`Tables, slots and a bar`,`Break things in the basement`,`Freeze when she looks`];a8.map((e,n)=>({...e,about:t[n]})).sort((e,t)=>t.no-e.no).forEach((t,n)=>{let r=102+n*172;e.fillStyle=`#ffb35c`,e.font=`800 120px ${Y}`,e.fillText(t.no,50,r+6),e.fillStyle=`#fff`,e.font=`800 58px ${Y}`,e.fillText(t.name,170,r-22),e.fillStyle=`#a9b3c0`,e.font=`500 34px ${Y}`,e.fillText(t.about,172,r+36)})});for(let e of[-1,1])r.rbox(`metal`,`#2a2d33`,1.62,2.03,.08,.03,e*4.9,1.85,-13.78),n.face(o,1.5,1.911,J(e*4.9,1.85,-13.73));r.box(`satin`,`#2c3a47`,.12,4.4,8,-16.82,2.2,-2),n.sign(`COSMIK`,J(-16.73,2.95,-2,Math.PI/2),1.15,{glow:1.3}),r.glow=1.7,r.box(`glow`,`#8fd3ff`,.03,.04,7.6,-16.74,4.25,-2).box(`glow`,`#8fd3ff`,.03,.04,7.6,-16.74,.2,-2),r.glow=0,r.at(J(-12.4,0,-2,Math.PI/2),()=>{r.rbox(`satin`,`#ffffff`,5,1.08,.75,.06,0,.54,0).rbox(`satin`,`#6b4a32`,5.15,.06,.9,.02,0,1.11,0).solid(5.1,.9,0,0),r.glow=1.8,r.box(`glow`,`#ffd9a6`,4.6,.03,.02,0,.12,.39),r.glow=0,r.rbox(`satin`,`#15171b`,.6,.38,.03,.01,1.1,1.42,-.2,.2).box(`metal`,`#2a2d33`,.05,.2,.05,1.1,1.2,-.2).cyl(`metal`,f5,.02,.09,.07,-.9,1.17,.15).cyl(`satin`,`#ffffff`,.09,.07,.24,-2,1.26,0);for(let e=0;e<7;e++)r.sph(`matte`,[`#ff8a7a`,`#ffd36a`,`#ffffff`][e%3],.06,-2+Math.sin(e*2.4)*.1,1.5+e%3*.05,Math.cos(e*2.4)*.1)}),n.person(-13.6,-2,-Math.PI/2,13,{top:`#f4f4f2`,vest:`#2c3a47`,legs:`#22262c`,tie:`#ffb35c`}),n.use(-12.4,1.3,-2,`Ask at reception`,()=>{e.sound(`ding`,new V(-12.4+n.x0,1,-2)),e.toast(`Welcome to ${t}! Take an elevator to floor 3 for the studio, floor 2 for the casino, 4 for red light, green light, or 0 for the rage room. The beach is straight out the front doors.`,7)},{reach:3.6});for(let[e,t]of[[-5,`#4d5a4c`],[4.5,`#7a4b34`]])C8(r,12.7,e,6,5,`#cbbfa8`,`#e0d7c5`),x8(r,15.4,e,-Math.PI/2,2.6,t),x8(r,12.4,e-2.3,0,2.3,t),x8(r,12.4,e+2.3,Math.PI,2.3,t),S8(r,12.7,e,1.1,1.3);r.cyl(`satin`,`#2a2d33`,1.5,1.6,.5,0,.25,2,48).cyl(`metal`,f5,1.54,1.54,.04,0,.5,2,48).solid(2.7,2.7,0,2,Math.PI/4).solid(2.7,2.7,0,2);let s=new l2;s.geo(`metal`,`#c9d6e6`,new lf(.72,1));for(let[e,t]of[`#d8ae55`,`#c9d6e6`,`#d8ae55`].entries())s.geo(`metal`,t,new hf(1.02+e*.13,.025,8,72),0,0,0,e*1.1,.5+e*.7);let c=n.add(s.build());c.position.set(0,2.1,2),r.cyl(`metal`,f5,.03,.06,.95,0,.97,2),e.updates.push(e=>{c.rotation.y+=e*.35}),r.glow=1.5;for(let[e,t]of[[5.5,2.5],[5.9,1.7],[6.25,.95]])r.geo(`glow`,`#ffe3b8`,new hf(t,.045,8,80),0,e,2,0,Math.PI/2);for(let e=0;e<3;e++)r.cyl(`metal`,`#2a2d33`,.008,.008,1.5,Math.sin(e*u5/3)*.95,6.3,2+Math.cos(e*u5/3)*.95,5);for(let e of[-12.6,12.6])for(let t of[-9,-2,5,11])r.rbox(`glow`,`#fff3e0`,2,.03,.26,.01,e,6.97,t);r.glow=0;for(let[e,t,n]of[[-7,-12.7,1.8],[7,-12.7,1.8],[-15.6,4.6,1.7],[15.6,-12.6,1.7],[-4,12.6,1.6],[4,12.6,1.6],[-15.6,12.4,1.8],[15.6,12.4,1.8]])b8(r,e,t,n,`#33383f`);for(let[e,t,r]of[[-1,8.2,2.8],[1,-10,1.8],[1,-.2,2.2],[1,9.6,2.4]])n.frame(J(e*16.88,2.3,t,-e*Math.PI/2),r,1.6);r.walls=!1,n.light(`#ffe0b5`,11,0,4.2,-4,20),n.light(`#ffe9cf`,10,-11.5,3.4,-2,13),n.light(`#ffe9cf`,10,12.5,3.6,0,14),n.done()}(Q,Cy.studioName),1.1,.6,.34],[()=>function(e){let t=new m5(e,2,42,32,5.2),{k:n}=t,r=(t,n)=>()=>e.casino(t,n),i=(n,r,i,a)=>{(e.tables||={})[n]={group:t.group,at:new V(r,i,a)}};n.walls=!0,t.plane(42,32,0,.001,0,new Tf({map:d2(512,512,e=>{e.fillStyle=`#4b0f1f`,e.fillRect(0,0,512,512);let t=(t,n,r,i,a)=>{e.strokeStyle=i,e.lineWidth=a,e.beginPath(),e.arc(t,n,r,0,7),e.stroke()};for(let[n,r]of[[0,0],[512,0],[0,512],[512,512],[256,256]]){t(n,r,150,`#b8893c`,7),t(n,r,122,`#7c1f33`,22),t(n,r,62,`#b8893c`,5),e.fillStyle=`#1d3f5e`,e.beginPath(),e.arc(n,r,44,0,7),e.fill();for(let t=0;t<8;t++)e.save(),e.translate(n,r),e.rotate(t*Math.PI/4),e.fillStyle=`#c99a4a`,e.beginPath(),e.ellipse(0,-90,9,24,0,0,7),e.fill(),e.restore()}let n=p2(5);for(let t=0;t<16e3;t++)e.fillStyle=n()>.5?`rgba(0,0,0,.12)`:`rgba(255,255,255,.05)`,e.fillRect(n()*512,n()*512,2,2)},.5),roughness:.95})),t.plane(42,32,0,5.2,0,new Tf({color:`#3a2029`,roughness:.9}),!1),C8(n,0,-13.3,9,4.6,`#c9a24b`,`#17181c`),n.at(J(0,0,-16),()=>c8(n,`#4a1424`,21,5.2)),t.lifts();for(let e of[-1,1])n.box(`matte`,`#4a1424`,.2,5.2,32,e*21,2.6,0).solid(.24,32,e*21,0);n.box(`matte`,`#4a1424`,15,5.2,.2,13.5,2.6,16).solid(42,.24,0,16).box(`matte`,`#4a1424`,27,.4,.2,-7.5,.2,16).box(`matte`,`#4a1424`,27,.5,.2,-7.5,4.95,16).box(`glass`,`#fff`,27,4.3,.04,-7.5,2.6-.05,16);for(let e=0;e<=9;e++)n.box(`metal`,f5,.07,5.2,.14,-21+e*27/9,2.6,16);for(let[e,t,r,i]of[[42,.05,0,-15.87],[.05,32,-20.87,0],[.05,32,20.87,0]]){let a=t===.05;for(let o of[.1,1.05])if(!a)n.box(`metal`,f5,e,.06,t,r,o,i);else for(let e of[-1,1])n.box(`metal`,f5,18.3,.06,t,e*23.7/2,o,i);n.box(`metal`,f5,e,.08,t,r,4.8500000000000005,i),n.glow=1.7,n.box(`glow`,`#ff9a4d`,e,.03,t+.02,r,4.96,i),n.glow=0}n.glow=1.5;for(let[e,t,r,i]of[[-1.7,-4,6,`#ff4f8b`],[-1.7,-4,5.7,`#ffb35c`],[-5,4.5,6.4,`#4cc8ff`],[-5,4.5,6.1,`#ffb35c`]])n.geo(`glow`,i,new hf(r,.035,6,90),e,5.1000000000000005,t,0,Math.PI/2);for(let[e,t]of[[-14,-11],[-7,-11],[7,-11],[14,-11],[-16,-2],[-16,5],[8,6],[8,-2]])n.cyl(`glow`,`#ffe2b0`,.16,.16,.03,e,5.180000000000001,t,18);n.glow=0,t.sign(`CASINO`,J(0,4,-15.8),1.1,{color:`#ffcf70`,glow:1.7});for(let e of[-1,1])for(let t of[-9.4,8])n.rbox(`satin`,`#2a0c15`,.8,5.2,.8,.05,e*9.3,2.6,t).rbox(`metal`,f5,.88,.16,.88,.02,e*9.3,.08,t).rbox(`metal`,f5,.88,.1,.88,.02,e*9.3,3.2,t).solid(.85,.85,e*9.3,t);n.at(J(-21,0,-7,Math.PI/2),()=>{n.rbox(`satin`,`#3b1f14`,6.4,1.08,.7,.04,0,.54,2.6).rbox(`satin`,`#15171b`,6.6,.07,.95,.02,0,1.11,2.6).solid(6.6,.9,0,2.6).box(`satin`,`#3b1f14`,6.6,.75,.3,0,3.15,2.6);for(let e of[-1,1])n.box(`satin`,`#3b1f14`,.3,3.5,2.7,e*3.3,1.75,1.4).solid(.3,2.8,e*3.3,1.4);for(let e=0;e<=38;e++){let t=-3.1+e*6.2/38;Math.abs(t)>.75&&n.cyl(`metal`,f5,.014,.014,1.65,t,1.96,2.6,6)}for(let e of[-1,1])n.box(`metal`,f5,.06,1.65,.06,e*.78,1.96,2.6);n.box(`metal`,f5,1.62,.05,.06,0,2.3,2.6);for(let e=0;e<9;e++)for(let t=0;t<4+e*7%6;t++)n.cyl(`satin`,[`#d64045`,`#2f6690`,`#3f9955`,`#15171b`][e%4],.045,.045,.016,-2.4+e%9*.13,1.155+t*.017,2.45,14);n.box(`satin`,`#5b2233`,5.8,2.6,.1,0,1.5,.3);for(let e=0;e<3;e++)for(let t=0;t<8;t++)n.rbox(`metal`,`#b48d3e`,.6,.36,.04,.01,-2.4+t*.68,.9+e*.45,.37);n.glow=1.6,n.box(`glow`,`#ffe2b0`,5.6,.03,.1,0,2.85,.5),n.glow=0}),t.sign(`CASHIER`,J(-18.23,3.15,-7,Math.PI/2),.62,{color:`#ffcf70`,glow:1.6});let a=t.person(-19.25,-7,-Math.PI/2,21,{top:`#f4f4f2`,vest:`#6d1a2d`,legs:`#1d1f24`,tie:f5}),o=e.bank,s=new V(t.x0-21+2.6,1,-7);t.use(-18.5,1.35,-7,`Get $500 in chips`,()=>{o.refill()?(a.give=0,e.sound(`chip`,s),setTimeout(()=>e.sound(`win`,s),250),e.toast(`Here is $500 in chips. Good luck!`)):o.credits?e.toast(`You still have $${o.credits.toLocaleString(`en-US`)}. Come back when you are down to zero.`,5):e.toast(`You still have $${o.inPlay.toLocaleString(`en-US`)} riding at ${{blackjack:`a blackjack table`,craps:`the craps table`,poker:`a video poker machine`}[o.tables[0].replace(/^live-|\d+$/g,``)]||`a table`}. Finish that first.`,5)},{reach:3.8});let c=(e,n,r)=>t.person(e,n,0,r,{top:`#f4f4f2`,vest:`#17181c`,legs:`#17181c`}),l=(e,t)=>n.cyl(`metal`,f5,.2,.24,.03,e,.015,t).cyl(`metal`,`#8f969e`,.03,.03,.6,e,.32,t,8).cyl(`satin`,`#6d1a2d`,.2,.18,.1,e,.66,t).solid(.36,.36,e,t),u=(e,t,r,i)=>{let a=p2(i);for(let i=0;i<5;i++)for(let o=0;o<2+a()*7;o++)n.cyl(`satin`,[`#d64045`,`#2f6690`,`#3f9955`,`#15171b`,`#e8e4d9`][i],.038,.038,.013,e+(i-2)*.09,t+.007+o*.0135,r,12)},d=(e,t,r,i=0)=>n.rbox(`matte`,`#f7f5ef`,.09,.004,.13,.001,e,t,r,i),f=(e,t,n,r,i)=>e.strokeRect(t,n,r,i),p=h5(1024,1024,`#0f6b46`,(e,t)=>{e.save(),e.translate(512,512);for(let t=0;t<5;t++)e.save(),e.rotate((t-2)*.56),e.strokeRect(-42,318,84,116),e.restore();e.beginPath(),e.arc(0,0,250,.35,Math.PI-.35),e.stroke(),e.restore(),t(`BLACKJACK PAYS 3 TO 2`,512,610,42,460),t(`Dealer stands on 17`,512,668,30,380)});[-13,-8,-3].forEach((e,a)=>{n.at(J(e,0,3.2,Math.PI),()=>{n.geo(`satin`,`#3b1f14`,new iu(1.4000000000000001,1.4000000000000001,.12,40,1,!1,-Math.PI/2,Math.PI),0,.87,0).geo(`satin`,`#24110b`,new iu(.806,.65,.82,28,1,!1,-Math.PI/2,Math.PI),0,.41,0).solid(2.7,.5,0,.2).solid(2.1,.5,0,.75).solid(1,.3,0,1.2),u(0,.94,.16,a+3),d(-.1,.945,.42),d(.02,.945,.42),n.rbox(`satin`,`#15171b`,.2,.14,.3,.02,.85,1,.25,.4);for(let e=0;e<5;e++){let t=(e-2)*.56;l(Math.sin(t)*1.85,Math.cos(t)*1.85)}});let o=t.add(new G(new ru(1.3,40,Math.PI,Math.PI).rotateX(-Math.PI/2),new Tf({map:p,roughness:.95})));o.position.set(e,.936,3.2),o.rotation.y=Math.PI,o.receiveShadow=!0,c(e,3.75,6+a*5),t.use(e,1.05,2.6500000000000004,`Play blackjack`,r(`blackjack`,a)),i(`blackjack${a}`,e,2.75,3.2)});let m=(e,n,r,i,a,o=.936)=>{let s=t.add(new G(new df(n,r).rotateX(-Math.PI/2),new Tf({map:e,roughness:.95})));return s.position.set(i,o,a),s.rotation.y=Math.PI,s.receiveShadow=!0,s},h=h5(1280,640,`#0f6b46`,(e,t)=>{for(let n=1;n<37;n++){let r=Math.floor((n-1)/3),i=2-(n-1)%3;e.fillStyle=Tx(n)?`#b3202c`:`#15171b`,e.beginPath(),e.ellipse(130+(r+.5)*80,60+(i+.5)*110,32,44,0,0,7),e.fill(),e.fillStyle=`#fff`,t(String(n),130+(r+.5)*80,60+(i+.5)*110,38),f(e,130+r*80,60+i*110,80,110)}e.fillStyle=`#f2e6c4`,f(e,50,60,80,330),t(`0`,90,225,50),[`1st 12`,`2nd 12`,`3rd 12`].forEach((n,r)=>{f(e,130+r*320,390,320,80),t(n,290+r*320,430,40)}),[`1-18`,`EVEN`,`RED`,`BLACK`,`ODD`,`19-36`].forEach((n,r)=>{f(e,130+r*160,470,160,90),t(n,210+r*160,516,36)});for(let n=0;n<3;n++)f(e,1090,60+n*110,90,110),t(`2:1`,1135,60+(n+.5)*110,34)}),g=_5(768);[-5.4,2].forEach((a,o)=>{n.at(J(a,0,-4,Math.PI),()=>{n.rbox(`satin`,`#3b1f14`,4.1,.13,1.75,.06,0,.865,0).rbox(`satin`,`#24110b`,3.3,.8,1.1,.05,0,.4,0).solid(4.1,1.75,0,0),n.cyl(`satin`,`#4a2a1a`,.66,.5,.18,-1.32,1,0,48).cyl(`metal`,f5,.68,.68,.025,-1.32,1.09,0,48),u(.5,.935,-.72,o+8);for(let e of[0,.8,1.6])l(e,1.35)}),m(h,2.6,1.3,a-.62,-4);let s=t.add(new G(new ru(.6,64).rotateX(-Math.PI/2),new Tf({map:g,roughness:.35})));s.position.set(a+1.32,1.108,-4);let d=new l2().cyl(`satin`,`#5a3420`,.34,.42,.03,0,.012,0,40).cyl(`metal`,f5,.03,.08,.17,0,.09,0,16);for(let e of[0,Math.PI/2])d.cyl(`metal`,f5,.012,.012,.32,0,.13,0,8,e,0,Math.PI/2);s.add(d.build());let f=t.add(new G(new mf(.022,12,8),new Tf({color:`#ffffff`,roughness:.2})));e.updates.push((e,t)=>{s.rotation.y+=e*.7,f.position.set(a+1.32+Math.cos(t*1.5)*.45,1.125,-4+Math.sin(t*1.5)*.45)}),c(a,-2.75,8+o*6),t.use(a-.3,1.05,-4.4,`Play roulette`,r(`roulette`,o),{aim:.72}),i(`roulette${o}`,a,2.75,-4)});let _=h5(1280,600,`#0f4f7a`,(e,t)=>{f(e,40,40,1200,520),t(`PASS LINE`,640,510,52),e.beginPath(),e.moveTo(40,460),e.lineTo(1240,460),e.stroke(),t(`DON'T PASS`,640,425,36),e.beginPath(),e.moveTo(40,390),e.lineTo(1240,390),e.stroke(),t(`FIELD`,640,300,50),t(`2 · 3 · 4 · 9 · 10 · 11 · 12`,640,350,40),e.beginPath(),e.moveTo(40,250),e.lineTo(1240,250),e.stroke(),[4,5,`SIX`,8,`NINE`,10].forEach((n,r)=>{f(e,340+r*150,60,150,170),t(String(n),415+r*150,145,58)}),t(`ANY 7`,190,110,40),t(`ANY CRAPS`,190,180,34)});n.at(J(3.4,0,3.4,Math.PI),()=>{n.rbox(`satin`,`#24110b`,3.7,.82,1.7,.1,0,.42,0).solid(4.3,2.1,0,0);for(let e of[-1,1])n.rbox(`satin`,`#3b1f14`,4.3,.34,.12,.05,0,1,+e).rbox(`satin`,`#3b1f14`,.12,.34,2,.05,e*2.09,1,0).box(`matte`,`#0f4f7a`,4.1,.24,.01,0,1,e*.935);n.box(`satin`,`#3b1f14`,4.2,.1,2,0,.87,0),u(-1.5,.93,-.7,4),u(1.5,.93,-.7,6);for(let[e,t,r]of[[.3,.1,.4],[.48,-.02,1.1]]){n.rbox(`satin`,`#d32f3a`,.085,.085,.085,.012,e,.975,t,r);for(let r of[-1,1])n.cyl(`matte`,`#ffffff`,.009,.009,.002,e+r*.02,1.019,t+r*.02,8)}}),m(_,4,1.86,3.4,3.4),c(3.4,4.85,17),t.use(3.4,1.05,2.8499999999999996,`Play craps`,r(`craps`,0),{aim:.72}),i(`craps0`,3.4,2.75,3.4);let v=h5(1280,600,`#5a1636`,(e,t)=>{e.lineWidth=6;for(let[n,r,i]of[[`PLAYER`,470,`#7fc4ff`],[`BANKER`,330,`#ff8d86`],[`TIE  8 TO 1`,210,`#8fe0a0`]])e.strokeStyle=e.fillStyle=i,e.beginPath(),e.roundRect(160,r-58,960,116,50),e.stroke(),t(n,640,r+2,64)});n.at(J(.6,0,9.6,Math.PI),()=>{n.rbox(`satin`,`#3b1f14`,3.5,.13,1.8,.06,0,.865,0).rbox(`satin`,`#24110b`,2.6,.8,1,.1,0,.4,0).solid(3.5,1.8,0,0),u(0,.935,-.68,12);for(let e of[-1,1])for(let t of[0,.11])d(e*.4+t,.945,-.45);for(let e of[-1.2,-.4,.4,1.2])l(e,1.35)}),m(v,3.2,1.5,.6,9.6),c(.6,10.9,26),t.use(.6,1.05,9.15,`Play baccarat`,r(`baccarat`,0),{aim:.72}),i(`baccarat0`,.6,2.75,9.6);{let a=13.5,o=15.45;n.box(`satin`,`#2a0c15`,4.4,.35,1.2,a,.175,o).solid(4.4,1.3,a,o).cyl(`metal`,f5,1.72,1.72,.1,a,2.45,15.649999999999999,64,0,Math.PI/2).box(`satin`,`#3b1f14`,.4,2.4,.2,a,1.3,15.75);let s=t.add(new G(new ru(1.62,72),new Tf({map:y5(1024),roughness:.4})));s.position.set(a,2.45,15.58),s.rotation.y=Math.PI;let l=new l2().cyl(`metal`,f5,.2,.26,.08,0,0,.04,24,0,Math.PI/2);for(let e=0;e<54;e++){let t=(e+.5)*u5/54;l.cyl(`metal`,f5,.014,.014,.07,Math.sin(t)*1.58,Math.cos(t)*1.58,.035,6,0,Math.PI/2)}s.add(l.build()),e.updates.push(e=>{s.rotation.z-=e*.25}),n.geo(`metal`,`#e23c46`,new au(.1,.34,4),a,4.13,o,0,0,Math.PI);for(let e=0;e<24;e++){let t=e*u5/24;n.glow=2,n.sph(`glow`,e%2?`#ffcf70`:`#ff5c8a`,.045,a+Math.sin(t)*1.76,2.45+Math.cos(t)*1.76,15.58)}n.glow=0,t.sign(`MONEY WHEEL`,J(a,4.62,15.75,Math.PI),.42,{color:`#ffcf70`,glow:1.6}),c(16.4,15.149999999999999,31),t.use(a,1.9,15.35,`Spin the money wheel`,r(`wheel`,0),{reach:4.4,aim:.7}),i(`wheel0`,10.2,2.6,o)}let y=[],b=(e,i,a,o,s,c)=>{n.at(J(e,0,i,a),()=>{n.rbox(`satin`,o,.74,.8,.62,.03,0,.4,0).rbox(`satin`,`#17181c`,.74,.1,.72,.03,0,.85,.05,0,.2).rbox(`satin`,o,.74,1.05,.42,.05,0,1.42,-.1).box(`metal`,f5,.76,.03,.44,0,1.95,-.1).box(`metal`,f5,.03,1.05,.02,.36,1.42,.115).box(`metal`,f5,.03,1.05,.02,-.36,1.42,.115),n.glow=1.9,n.rbox(`glow`,[`#ff4f8b`,`#4cc8ff`,`#ffb35c`,`#8a5cff`][s%4],.7,.24,.3,.03,0,2.1,-.1);for(let e=0;e<4;e++)n.cyl(`glow`,[`#ff5c5c`,`#ffd23f`,`#5cff94`,`#5cc8ff`][e],.035,.035,.03,-.21+e*.14,.92,.13,12,0,.2);n.glow=0,c||n.cyl(`metal`,`#d5dade`,.018,.018,.5,.42,1.35,.02,8).sph(`satin`,`#e23c46`,.05,.42,1.62,.02),n.solid(.78,.75,0,0),l(0,.85)}),y.push([c,J(e,0,i,a).multiply(J(0,1.45,.116))]);let u=Math.sin(a),d=Math.cos(a);t.use(e+u*.2,1.4,i+d*.2,c?`Play video poker`:`Play this slot machine`,r(c?`poker`:`slots`,s),{reach:2.5,aim:.86,when:n=>(n.x-t.x0-e)*u+(n.z-i)*d>0})},x=0;for(let e of[-7.2,1.6])for(let t of[-1,1])for(let n=0;n<5;n++)b(13+t*.4,e+n*.86,t*Math.PI/2,[`#7a1230`,`#1f3a6b`,`#5b2a86`,`#8a5a14`][x%4],x++);for(let e=0;e<6;e++)b(20.4,-7+e*1.5,-Math.PI/2,`#22303f`,e,!0);t.sign(`VIDEO POKER`,J(20.86,3.1,-3.2,-Math.PI/2),.55,{color:`#7fd6ff`,glow:1.6}),[d2(512,512,e=>{e.fillStyle=`#12091c`,e.fillRect(0,0,512,512),e.textAlign=`center`,e.textBaseline=`middle`,e.fillStyle=`#ffcf70`,e.font=`800 58px ${Y}`,e.fillText(`LUCKY COSMIK`,256,62,470),[`💎`,`7️⃣`,`🍒`].forEach((t,n)=>{e.fillStyle=`#fdf8ec`,e.beginPath(),e.roundRect(28+n*156,130,144,240,14),e.fill(),e.font=`92px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif`,e.fillStyle=`#c62f3b`,e.fillText(t,100+n*156,254)}),e.fillStyle=`#fff`,e.font=`700 40px ${Y}`,e.fillText(`Top prize 500 to 1`,256,440)}),d2(512,512,e=>{e.fillStyle=`#0b1f4a`,e.fillRect(0,0,512,512),e.textAlign=`center`,e.textBaseline=`middle`,e.fillStyle=`#ffe26a`,e.font=`800 54px ${Y}`,e.fillText(`JACKS OR BETTER`,256,80,470),[`10`,`J`,`Q`,`K`,`A`].forEach((t,n)=>{e.fillStyle=`#fff`,e.beginPath(),e.roundRect(20+n*96,180,88,140,10),e.fill(),e.fillStyle=`#c62f3b`,e.font=`800 44px ${Y}`,e.fillText(t,64+n*96,225),e.fillText(`♥`,64+n*96,282)}),e.fillStyle=`#fff`,e.font=`700 42px ${Y}`,e.fillText(`Royal flush 800 to 1`,256,410)})].forEach((e,n)=>{let r=y.filter(e=>!!e[0]==!!n),i=new ll(new df(.64,.86),new xs({map:e}),r.length);r.forEach((e,t)=>i.setMatrixAt(t,e[1])),i.frustumCulled=!1,t.add(i)}),n.rbox(`satin`,`#3b1f14`,11,1.05,.7,.05,-13,.53,12.2).rbox(`satin`,`#15171b`,11.2,.07,.95,.02,-13,1.09,12.2).solid(11.2,.95,-13,12.2),n.glow=1.8,n.box(`glow`,`#ff4f8b`,10.6,.03,.02,-13,.94,11.83),n.glow=0;for(let e=0;e<6;e++)l(-17.4+e*1.75,11.2);n.box(`satin`,`#2a0c15`,10.4,1,.45,-13,.5,15.4).solid(10.4,.5,-13,15.4);let S=p2(77);for(let e=0;e<44;e++){let t=-17.9+e*.228,r=.24+S()*.12,i=[`#7a3b12`,`#2f6b3f`,`#c98a2b`,`#5b2233`,`#8fb8c9`,`#d8d3c4`][Math.floor(S()*6)];n.cyl(`satin`,i,.038,.042,r,t,1+r/2,15.4,10).cyl(`satin`,i,.014,.018,.1,t,1+r+.05,15.4,8)}t.person(-13,13.8,0,38,{top:`#17181c`,vest:`#6d1a2d`,legs:`#17181c`,tie:f5}),t.use(-13,1.25,12.2,`Order a drink`,()=>{e.sound(`sip`,new V(t.x0-13,1,12)),e.toast(`One sparkling water with lime, on the house.`)},{reach:3.4,aim:.72});for(let[e,t,r]of[[-6,-14.9,1.6],[6,-14.9,1.6],[-19.6,-13.8,1.7],[19.6,-13.8,1.7],[-19.6,9,1.6],[7.6,14.7,1.6]])b8(n,e,t,r,`#2a2d33`);for(let[e,n,r,i]of[[-12,-15.88,0,2.6],[12,-15.88,0,2.6],[-20.88,3,Math.PI/2,2.4],[20.88,7,-Math.PI/2,2.4]])t.frame(J(e,2.4,n,r),i,1.6);n.walls=!1,t.light(`#ffbd7a`,26,-7.5,4,3,17),t.light(`#ffc58a`,26,-1,4,-5,17),t.light(`#ff9fb8`,18,12.5,4,1,16),t.light(`#ffc58a`,14,-17,3.6,-5,11),t.light(`#ffbd7a`,14,6,4,11,14),t.done()}(Q),.42,.62,.32],[()=>function(e){return new r7(e)}(Q),.5,.6,.32],[()=>function(e){return new m7(e)}(Q),.7,.75,.32]].map(([e,t,n,r])=>{let i={group:Q.scene=new di,updates:Q.updates=[],s:t,h:n,env:r};return v9.add(i.group),e(),i.group.updateMatrixWorld(!0),i}),eS=function(e,t){let n=new di,r=new di,i=p2(31),a=new l2(e.colliders),o=e.player;n.add(r),a.m=J(500);let s=e=>(r.add(e),e),c=b7,l=[...Array.from({length:24},(e,t)=>[`f`,t/24]),...[12,10,8,6,4,2.5,1.2,0,-2,-5,-10,-18,-30].map(e=>[`m`,e])],u=[],d=[],f=[],p=new U,m=new U;for(let[e,t]of l)for(let n=0;n<=150;n++){let r=n/150*Math.PI*2,a=y7(Math.sin(r)*.001,20+Math.cos(r)*.001)+.001,o=e===`f`?(a-12)*t:a-t,s=Math.sin(r)*o,l=20+Math.cos(r)*o,f=a-o,h=i();u.push(s,c(s,l)-.02,l),p.set([`#6fae4a`,`#7dbb55`,`#64a244`][Math.floor(h*3)]);let g=1-fn.smoothstep(f+Math.sin(r*17)*1.2+Math.sin(r*7)*1.5,12,17);p.lerp(m.set(h>.5?`#f0dcae`:`#ead39f`),g),f<1.6&&p.lerp(m.set(`#c9ad78`),Math.min(1,(1.6-f)/1.6));let _=1-fn.smoothstep(Math.hypot(s,l),31,35);_&&p.lerp(m.set(`#a8a294`),_),d.push(p.r,p.g,p.b)}for(let e=0;e<l.length-1;e++)for(let t=0;t<150;t++){let n=e*151+t,r=n+150+1;f.push(n,r,n+1,n+1,r,r+1)}let h=new go;h.setAttribute(`position`,new W(u,3)),h.setAttribute(`color`,new W(d,3)),h.setIndex(f),h.computeVertexNormals();let g=s(new G(h,new Tf({vertexColors:!0,roughness:.95})));g.position.x=500,g.receiveShadow=!0;let _=s(new G(new ru(396,64).rotateX(-Math.PI/2),w2(`varying vec3 vP; varying vec3 vV; void main(){ vP=position; vec4 w=modelMatrix*vec4(position,1.); vV=cameraPosition-w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,`
    varying vec3 vP; varying vec3 vV;
    void main(){ vec2 p=vP.xz; vec2 q=vec2(p.x,p.y-20.); float a=atan(q.x,q.y), far=length(vV);
      float m=58.*(1.${_7.map(([e,t,n])=>`+${e}*sin(${t}.*a+${n.toFixed(2)})`).join(``)})-length(q);
      vec3 n=vec3(0.,1.,0.); if(far<170.){ float e=.12, k=.16*(1.-far/170.); vec2 f=vec2(t*.5,t*.32); float h0=fbm(p*.45+f); n=normalize(vec3((h0-fbm((p+vec2(e,0.))*.45+f))/e*k*2.,1.,(h0-fbm((p+vec2(0.,e))*.45+f))/e*k*2.)); }
      vec3 v=normalize(vV); float fr=pow(1.-max(dot(n,v),0.),4.), deep=1.-smoothstep(-28.,0.,m);
      vec3 r=reflect(-v,n), c=mix(vec3(.16,.72,.70),vec3(.02,.27,.46),deep); c=mix(c,mix(vec3(.62,.79,.93),vec3(.25,.52,.82),clamp(r.y,0.,1.)),.08+fr*.6);
      c+=pow(max(dot(r,normalize(vec3(.3,1.,.22))),0.),160.)*.9;
      float w=noise(p*.9+t*.3), swash=sin(t*.75+noise(p*.08)*5.)*.8; float foam=smoothstep(.0,.5,m+1.5+swash+w*1.1)+smoothstep(.55,.9,sin(m*.9+t*.9+w*2.5))*smoothstep(-9.,-3.,m)*step(.45,w)*.6;
      foam=clamp(foam,0.,1.); c=mix(c,vec3(.95,.98,1.),foam*.85);
      c=mix(c,vec3(.55,.71,.87),smoothstep(120.,385.,far));
      gl_FragColor=vec4(c, max(mix(1.,.5,smoothstep(-20.,0.,m)),foam*.8)); }`,{},{transparent:!0,depthWrite:!1})));_.position.set(500,h7,0),_.renderOrder=2;for(let[e,t,n]of[[.5,300,30],[1.15,340,44],[-.8,320,36],[-2.2,290,26],[2.6,345,50]])for(let[r,i]of[[0,1],[.8,.6],[-.9,.45]])a.sph(`matte`,`#86aebb`,n*i,Math.sin(e)*t+Math.cos(e)*r*n,h7-n*i*.12,Math.cos(e)*t-Math.sin(e)*r*n,1.4,.42,1.4);for(let e=14.6;e<69.5;e+=1.25)a.rbox(`matte`,[`#d9d1c0`,`#cdc4b1`,`#e2dbcc`][Math.floor(i()*3)],3.5+i()*.3,.06,1.12,.02,(i()-.5)*.15,Math.min(0,c(0,e))+.01,e);for(let e=g7.z0;e<g7.z1;e+=.42)a.box(`matte`,[`#a47a4e`,`#94693f`,`#b0875a`][Math.floor(i()*3)],g7.w*2,.08,.38,0,.08,e+.2);for(let e of[-1,1]){a.box(`matte`,`#6f4c2c`,.14,.2,g7.z1-g7.z0,e*1.3,-.06,(g7.z0+g7.z1)/2);for(let t=g7.z0+1;t<=g7.z1;t+=5)a.cyl(`matte`,`#6f4c2c`,.13,.14,5.6,e*1.5,-1.9,t,10),t>75&&(a.glow=1.8,a.box(`glow`,`#ffd9a0`,.12,.16,.12,e*1.5,1,t),a.glow=0)}let v=[],y=(e,t)=>Math.hypot(e,t)>38&&Math.abs(e)>5&&Math.hypot(e-v7.x,t-v7.z)>7&&Math.hypot(e-26,t-52)>7;for(let e=0;v.length<30&&e<900;e++){let e=i()*6.28,t=20+i()*42,n=Math.sin(e)*t,r=20+Math.cos(e)*t,a=y7(n,r);a<5||a>24||!y(n,r)||v.some(e=>Math.hypot(e.x-n,e.z-r)<5)||v.push({x:n,z:r})}for(let e of v){let t=4.2+i()*2.6,n=.5+i()*1.1,r=Math.atan2(e.x,e.z-20)+(i()-.5)*1.6,o=e.x,s=e.z,l=c(e.x,e.z)-.2;a.solid(.4,.4,e.x,e.z);for(let i=0;i<8;i++){let u=(i+1)/8,d=e.x+Math.sin(r)*n*u*u,f=e.z+Math.cos(r)*n*u*u,p=c(e.x,e.z)+t*u,m=new V(d-o,p-l,f-s),h=m.length();a.geo(`matte`,i%2?`#8f6b45`:`#7f5d3a`,new iu(.16-u*.05,.21-u*.05,h*1.05,7).applyQuaternion(new pn().setFromUnitVectors(new V(0,1,0),m.normalize())),(o+d)/2,(l+p)/2,(s+f)/2),o=d,l=p,s=f}e.top=[o+500,l,s],e.ry=i()*6,e.s=1.05+i()*.35}let b=new l2;for(let e=0;e<11;e++)b.geo(`satin`,[`#3e9a45`,`#2f8440`,`#58ad4c`][e%3],d4(),0,0,0,e/11*6.28+i()*.3,e%2?.18:-.2);for(let e=0;e<4;e++)b.sph(`matte`,`#6b4526`,.11,Math.cos(e*1.6)*.17,-.12,Math.sin(e*1.6)*.17);let x=b.build().children[0],S=s(new ll(x.geometry,x.material,v.length));S.castShadow=!0,S.receiveShadow=!0;let C=new ui,w=e=>{v.forEach((t,n)=>{C.position.set(...t.top),C.rotation.set(Math.cos(e*.6+n*2)*.04,t.ry,Math.sin(e*.7+n)*.04),C.scale.setScalar(t.s),C.updateMatrix(),S.setMatrixAt(n,C.matrix)}),S.instanceMatrix.needsUpdate=!0};w(0),S.computeBoundingSphere(),S.boundingSphere.radius+=1;for(let e=0,t=0;t<190&&e<2e3;e++){let e=(i()-.5)*116,n=20+(i()-.5)*116;if(y7(e,n)<17||Math.hypot(e,n)<35||Math.abs(e)<2.6)continue;t++;let r=c(e,n);for(let t=0;t<5;t++)a.geo(`matte`,[`#7fb04f`,`#5f9a48`,`#8dc05a`][t%3],new au(.035,.3+i()*.35,3),e+(i()-.5)*.4,r+.14,n+(i()-.5)*.4,i()*3,(i()-.5)*.6,(i()-.5)*.6);t%4==0&&a.sph(`matte`,[`#ff7aa8`,`#ffd14c`,`#ffffff`,`#c58bff`][t%16>>2],.075,e,r+.4,n,1,.7,1)}for(let[e,t]of[[-4.2,36],[4.2,36],[-4.4,46],[4.4,46],[-4.2,56],[4.2,56],[22,38],[-20,36],[40,24],[-42,18],[38,6]]){for(let n=0;n<4;n++)a.geo(`matte`,[`#3f8f4e`,`#58a75f`,`#34803f`][n%3],new lf(.5+i()*.3,1),e+(i()-.5)*.9,c(e,t)+.35,t+(i()-.5)*.9,i()*6);a.solid(1.3,1.3,e,t)}for(let e=0;e<38;e++){let t=e/38*6.28+i()*.12,n=y7(Math.sin(t)*.001,20+Math.cos(t)*.001)-1+i()*5,r=Math.sin(t)*n,o=20+Math.cos(t)*n,s=.3+i()*i()*1.3;Math.abs(r)<6||Math.abs(r+20)<9&&o>50||(a.geo(`matte`,[`#8c8f94`,`#a39f95`,`#74787f`][e%3],new su(s,0).scale(1.4,.8,1),r,c(r,o)+s*.2,o,i()*6,i()*.4),s>.5&&a.solid(s*1.7,s*1.6,r,o))}for(let[e,t]of[-25,-20.5,-16].entries()){let n=20+Math.sqrt(Math.max(0,2500-t*t)),r=c(t,n),i=[`#ff7a6b`,`#4cb8d8`,`#ffd14c`][e];a.at(J(t,r,n,Math.atan2(t,n-20)+Math.PI),()=>{a.rbox(`matte`,`#f4efe4`,.7,.1,1.9,.04,0,.36,0).rbox(`matte`,i,.62,.06,1.2,.03,0,.43,-.32).rbox(`matte`,i,.62,.07,.8,.03,0,.62,.72,0,-.62);for(let e of[-1,1])for(let t of[-.8,.7])a.box(`matte`,`#b08a5c`,.06,.36,.06,e*.3,.18,t);a.cyl(`satin`,`#e9e4da`,.03,.03,2.5,1,1.25,.5,8).solid(.8,2,0,0);for(let e=0;e<8;e++)a.geo(`matte`,e%2?`#ffffff`:i,new au(1.35,.5,2,1,!1,e*Math.PI/4,Math.PI/4),1,2.5,.5)})}let T={x:26,z:52},E=c(T.x,T.z);for(let e=0;e<11;e++)a.geo(`matte`,e%2?`#8c8f94`:`#74787f`,new su(.2,0),T.x+Math.cos(e*.571)*.85,E+.08,T.z+Math.sin(e*.571)*.85,e);for(let e=0;e<4;e++)a.cyl(`matte`,`#4d3423`,.07,.08,1,T.x,E+.2,T.z,8,e*.8,1.2);a.solid(1.7,1.7,T.x,T.z);for(let e=0;e<4;e++){let t=e*Math.PI/2+.4,n=T.x+Math.sin(t)*2.7,r=T.z+Math.cos(t)*2.7;a.cyl(`matte`,`#7f5d3a`,.24,.24,1.9,n,c(n,r)+.22,r,10,t,0,Math.PI/2).solid(1.9,.45,n,r,t)}let D=[`#ff7a1f`,`#ffb13d`,`#ffe08a`].map((e,t)=>{let n=s(new G(new au(.36-t*.1,1-t*.22,7).translate(0,.45-t*.1,0),new xs({color:new U(e).multiplyScalar(1.7)})));return n.position.set(500+T.x,E+.2,T.z),n}),ee=c(v7.x,v7.z);a.at(J(v7.x,ee-.5,v7.z),()=>{for(let e=0;e<5;e++)a.cyl(`matte`,e%2?`#e2483d`:`#f7f4ec`,1.52-e*.14,1.66-e*.14,1.8,0,.9+e*1.8,0,24);a.cyl(`satin`,`#2b3138`,1.45,1.45,.16,0,9.08,0,24).cyl(`satin`,`#2b3138`,.95,.95,.1,0,10.4,0,20).geo(`satin`,`#e2483d`,new au(1.15,.9,20),0,10.9,0),a.glow=2,a.cyl(`glow`,`#ffe9b0`,.5,.5,1,0,9.75,0,16),a.glow=0;for(let e=0;e<8;e++)a.box(`satin`,`#2b3138`,.06,1.3,.06,Math.sin(e*.785)*.88,9.75,Math.cos(e*.785)*.88);a.rbox(`satin`,`#4a3322`,.9,1.9,.12,.03,.55,1.45,-1.5,-.35).solid(2.5,2.5,0,0).solid(2.5,2.5,0,0,Math.PI/4)}),s(a.build());let O=new l2;{let e=new mf(1,18,8,0,6.2832,Math.PI/2,Math.PI/2).scale(.75,.6,1.9);O.geo(`matte`,`#e2483d`,e.clone()).geo(`matte`,`#f3e7d0`,e.scale(.93,.9,.96).scale(-1,1,1));for(let e of[-.8,0,.8])O.box(`matte`,`#b0875a`,1.32-Math.abs(e)*.18,.05,.3,0,-.12,e);for(let e of[-1,1])O.cyl(`matte`,`#b0875a`,.03,.03,2.2,e*.3,-.05,.1,7,0,Math.PI/2-.04)}let k=s(O.build());k.position.set(502.7,-.7000000000000001,88);let A=new go().setAttribute(`position`,new W([0,0,-.16,0,0,.16,.6,.1,.02,.6,.1,.02,0,0,.16,1.15,0,.18],3)),te=new xs({color:`#f4f6f8`,side:2}),j=new mf(.13,8,6).scale(.8,.8,2.2),M=Array.from({length:5},(e,t)=>{let n=new di,r=[1,-1].map(e=>{let t=new G(A,te);return t.scale.x=e,n.add(t),t});return n.add(new G(j,te)),s(n),{b:n,w:r,R:22+t*7,y:15+t*2.2,v:.16+t*.015,p:t*1.9}}),N=new l2(e.colliders),ne=`#f2efe8`,re=(e,t)=>{let n=new iu(e,e,t,8).toNonIndexed();return n.computeVertexNormals(),n};N.m=J(500),N.box(`satin`,ne,34.6,.5,31.6,0,7.35,-1.4).box(`matte`,`#ebe7df`,34.4,7.2,.25,0,3.6,-17.1).solid(34.4,.3,0,-17.1);for(let e of[-1,1])N.box(`matte`,`#ebe7df`,.25,7.2,3.2,e*17.08,3.6,-15.5).solid(.3,3.2,e*17.08,-15.5).box(`matte`,`#ebe7df`,.04,7.2,28,e*17.13,3.6,0);N.box(`satin`,`#2a1820`,42,5.2,31.5,0,10.2,0);for(let e of[-1,1]){N.box(`satin`,`#41657f`,38,3,.1,0,10.2,e*15.78);for(let t=-6;t<=6;t++)N.box(`metal`,S7,.14,3.2,.2,t*3.1,10.2,e*15.82)}N.glow=1.5;for(let e of[-1,1])N.box(`glow`,`#ffb35c`,42.1,.08,.08,0,7.75,e*15.8);N.glow=0,N.geo(`satin`,ne,re(34.6,.6),0,13.1,0,Math.PI/8).geo(`satin`,`#3f6f8c`,re(33.7,4.2),0,15.4,0,Math.PI/8).geo(`satin`,ne,re(34.8,.7),0,17.8,0,Math.PI/8);for(let e=0;e<8;e++)N.at(J(0,0,0,e*Math.PI/4),()=>{for(let e=-4;e<=4;e++)N.box(`satin`,`#24272b`,.14,4.2,.16,e*3.1,15.4,31.15);N.glow=1.4,N.box(`glow`,`#ffe3b8`,22,.05,.3,0,12.78,29.6),N.glow=0});for(let e=0;e<8;e++){let t=Math.PI/8+e*Math.PI/4,n=Math.sin(t)*31,r=Math.cos(t)*31;N.cyl(`satin`,ne,.5,.62,14,n,5.9,r,20).solid(1,1,n,r)}N.geo(`satin`,`#a9d6e4`,new mf(10.6,24,8,0,6.2832,0,Math.PI/2).scale(1,.55,1),0,18.1,0);let P=N.build({cast:!1}),ie=f2(t.toUpperCase(),2.5,{color:`#ffffff`,width:20,glow:1.4});ie.applyMatrix4(J(500,15.4,31.75)),P.add(ie),r.add(P);let ae=2,oe=[13.6,0,7.6];return{group:n,from(e){n.visible=e<3,n.visible&&(r.position.set((e-1)*500,-oe[e],0),P.visible=e===1,n.updateMatrixWorld(!0))},update(t,n){w(n),k.position.y=-.7000000000000001+Math.sin(n*1.1)*.06,k.rotation.set(Math.sin(n*.9)*.04,.08,Math.sin(n*1.3)*.06),D.forEach((e,t)=>{e.scale.set(1+Math.sin(n*9+t*2)*.12,1+Math.sin(n*13+t)*.22,1+Math.cos(n*8+t)*.12),e.rotation.y=n*(1+t)});for(let e of M){let t=e.p+n*e.v,r=Math.sin(n*5+e.p)*(Math.sin(n*.5+e.p)>0?.5:.08);e.b.position.set(500+Math.sin(t)*e.R,e.y+Math.sin(n*.4+e.p),62+Math.cos(t)*e.R*.6),e.b.rotation.y=t-Math.PI/2,e.w[0].rotation.z=r,e.w[1].rotation.z=-r}if(Math.abs(o.x-500)>200||(ae-=t)>0)return;ae=5+Math.random()*3;let r=o.x-500,i=Math.max(0,1-Math.max(0,y7(r,o.z))/48);e.play(`wave`,x7(r,o.z)?.25+i*.75:.08)}}}(Q,Cy.studioName);v9.add(eS.group),v9.traverse(e=>{for(let t of[e.material].flat())t?.transparent&&t.side===2&&(t.forceSinglePass=!0)});var tS=e=>{let t=e.updateMatrixWorld;e.updateMatrixWorld=function(e){this.visible&&t.call(this,e)}};for(let e of E9)tS(e.group);tS(eS.group);for(let e of Q.rooms)tS(e.group);var nS=-1,rS=!0,iS=0,aS=new x2(g9,e=>{g9=e,d9.quality===`auto`&&localStorage.setItem(`studio.tier`,JSON.stringify({tier:e,gpu:f9,top:aS.top,at:Date.now()})),vC()},m9&&Date.now()-m9.at<6048e5&&m9.top||0),oS=e=>{if(e===nS)return;nS=e;let t=E9[e];E9.forEach((t,n)=>{t.group.visible=n===e}),w9.position.x=e*500,eS.from(e),w9.visible=e<3,e!==4&&Q.doll.hush(),rS=!0,aS.rest(2.5),x9.intensity=t.s,b9.intensity=t.h,v9.environmentIntensity=t.env,sS.showChips(e===2)};Q.walls=Q.colliders.filter(e=>e.wall),Z.workers=Q.stations.map(e=>new u3(Q,e)),Z.sound=S9,Z.net=new dx(Z,Q),Z.say=(e,t)=>sS.toast(e,t),Z.voice=new px(Z,Z.net),Z.live=new e9(Z,Q),Q.play2=e=>{nC(),Z.cab=Q.arcade.open(sS,Z,e)},Q.myId=()=>Z.net.id||``;var sS=new v3(Z),cS=e=>e===`garden`?`Garden`:e===`hall`?`Walkway`:e===`mainlobby`?`Main Lobby`:e===`casino`?`Casino`:e===`rage`?`Rage Room`:e===`doll`?`Red Light, Green Light`:e===`island`?`The Island`:lS[e],lS=Array(8).fill(`Available`);lS[0]=l9?`${Cy.owner||`Cosmik`}'s Office`:`My Office`,lS[3]=`Lounge`,lS[4]=`Lobby`;for(let e of Cy.projects)lS[e.slot]=e.name;var uS=e=>{let t=new l2,n=Z.wardrobe.look,r=new U(t3.skin[n[0]]),i=r.clone().multiplyScalar(.92),a=r.clone().multiplyScalar(.88);t.cap(`matte`,t3.top[n[3]],.045,.34,0,-.005,.24,0,Math.PI/2).rbox(`matte`,r,.085,.075,.085,.03,0,0,0);for(let e=0;e<4;e++)t.cap(`matte`,i,.0115,.03,(e-1.5)*.0205,.004,-.043,0,0,0);return t.cap(`matte`,a,.013,.04,-e*.03,.036,-.012,e*.5,Math.PI/2),t.build({cast:!1})},dS=[-1,1].map(e=>{let t=new di;return t.add(uS(e)),t.userData.s=e,y9.add(t),t});Z.wardrobe.addEventListener(`change`,()=>dS.forEach(e=>{let t=e.children[0];t.traverse(e=>e.geometry?.dispose()),e.remove(t);let n=uS(e.userData.s);e.add(n),e.children.unshift(e.children.pop())}));var fS=9,pS=0,mS=!0,hS=9,gS=new l2().cyl(`satin`,`#ff8a3c`,.05,.05,.13,0,0,0,20).cyl(`satin`,`#ffffff`,.0505,.0505,.05,0,-.005,0,20).cyl(`satin`,`#2b3240`,.052,.052,.02,0,.073,0,20).build({cast:!1});gS.position.set(-.01,.07,-.075),gS.visible=!1,dS[1].add(gS);var _S=new Set,vS=new V,yS=new V,bS=new V,xS=!1,SS=null,CS=0,wS=!1,TS=null,ES=(e,t)=>{for(let n of Q.ladders){let r=bS.set(e,0,t).applyMatrix4(n.inv);if(Math.abs(r.x-n.x)<n.hw&&r.z>n.z0&&r.z<n.z+.55)return{l:n,front:r.z>n.z-.05}}return null},eC=(e,t,n)=>{if(o8(e)===1)return x7(e-500,t)?((e,t,n)=>Math.abs(e)<g7.w&&t>g7.z0&&t<g7.z1&&n>-.45?.12:Math.max(b7(e,t),-2.25))(e-500,t,n):0;let r=n>1&&ES(e,t);if(r&&n>r.l.top-.4)return r.l.top;if(Math.hypot(e,t)>10.4)return 0;let i=u4(e,t);return i>-9&&n>i-.55?i:c4(e,t)};Z.set=(e,t)=>{Z.settings[e]=t,localStorage.setItem(`studio.settings`,JSON.stringify(Z.settings)),e===`voice`&&Z.voice.setVolume(t),e===`talk`&&(Z.voice.held=!1,Z.voice.apply()),e===`quality`&&(g9=aS.tier=p9[t]??h9,aS.rest(3),vC())},Z.play=()=>{S9.start(),sS.playing(),xS=!0,_S.clear(),u9.focus(),tC()};var tC=async()=>{if(!(CS>3))try{await u9.requestPointerLock(),CS=0,SS=null}catch{CS++}},nC=Z.halt=()=>{sS.stopTyping(),xS=!1,_S.clear(),document.pointerLockElement&&document.exitPointerLock()};Z.open=(e,t)=>{nC(),e===`worker`?sS.openWorker(t):e===`frame`?sS.openFrame(t):e===`overview`?sS.openOverview():e===`closet`?sS.openCloset():e===`gallery`?sS.openGallery(t):sS.openConnect()},Z.goTo=e=>{let t=e.station,n=yS.set(t.x*.62,0,t.z+1.5).applyMatrix4(e.room.m),r=bS.set(t.x,0,t.z).applyMatrix4(e.room.m);Object.assign($,{x:n.x,y:0,z:n.z,vx:0,vz:0,vy:0,yaw:Math.atan2(n.x-r.x,n.z-r.z)-.42,pitch:-.12})},document.addEventListener(`pointerlockchange`,()=>{let e=wS;wS=!!document.pointerLockElement,e&&!wS&&sS.typing?sS.stopTyping():e&&!wS&&xS&&(xS=!1,_S.clear(),sS.title(!0))});var rC=()=>Q.golf.on?Q.golf:Q.pong.on?Q.pong:null,iC=(e,t)=>{if(Q.pong.on){Q.pong.look(e*Z.settings.mouse,t*Z.settings.mouse);return}if(Q.golf.on){Q.golf.look(e*Z.settings.mouse);return}let n=.0021*Z.settings.mouse;$.yaw-=e*n,$.pitch=Math.max(-1.5,Math.min(1.5,$.pitch-t*n))};document.addEventListener(`mousemove`,e=>{xS&&(document.pointerLockElement?iC(Math.max(-250,Math.min(250,e.movementX)),Math.max(-250,Math.min(250,e.movementY))):SS&&(SS.d+=Math.abs(e.movementX)+Math.abs(e.movementY),iC(e.movementX*1.6,e.movementY*1.6)))}),u9.addEventListener(`mousedown`,e=>{xS&&(sS.typing?sS.stopTyping():document.pointerLockElement?rC()?e.button===0&&rC().press():oC(e.button):(SS={d:0,b:e.button},tC()))}),window.addEventListener(`mouseup`,()=>{Q.golf.release();let e=SS;SS=null,e&&xS&&e.d<5&&(Q.pong.on?Q.pong.press():oC(e.b))}),u9.addEventListener(`contextmenu`,e=>e.preventDefault());var aC=()=>Q.armory.held>=0,oC=e=>{e===2||e===0&&aC()?cC():e===0&&TS?.kind===`worker`&&!l9&&Z.open(`worker`,TS.w)};u9.tabIndex=0,window.addEventListener(`keydown`,e=>{if(!xS||e.ctrlKey||e.altKey||e.metaKey)return;if([`Space`,`Tab`,`ArrowUp`,`ArrowDown`].includes(e.code)&&e.preventDefault(),e.code===`Escape`){nC(),sS.title(!0);return}if(e.repeat)return;if(_S.add(e.code),Q.pong.on&&[`KeyE`,`KeyF`,`KeyQ`].includes(e.code)){e.code===`KeyE`&&Q.pong.stop($);return}if(Q.golf.on&&[`KeyE`,`KeyF`,`KeyN`].includes(e.code)){e.code===`KeyE`?Q.golf.stop($):e.code===`KeyN`&&Q.golf.state===`ready`&&(Q.golf.streak=0,Q.golf.fresh());return}let t=/^(?:Digit|Numpad)(\d)$/.exec(e.code)?.[1];t&&TS?.kind===`lift`&&Q.lifts.go(a8.findIndex(e=>e.no===+t),$),e.code===`KeyF`&&cC(),e.code===`KeyQ`&&aC()&&(S9.play(`clank`),Q.armory.take(-1)),e.code===`KeyV`&&Z.voice.key(!0),e.code===`KeyT`&&(e.preventDefault(),_S.clear(),sS.startTyping()),e.code===`KeyE`&&TS&&(e.preventDefault(),TS.kind===`frame`?Z.open(`frame`,TS.f):TS.kind===`thing`?TS.o.use(new V($.x,0,$.z)):l9||Z.open(`worker`,TS.w))}),window.addEventListener(`keyup`,e=>{_S.delete(e.code),e.code===`KeyV`&&Z.voice.key(!1)},!0),window.addEventListener(`blur`,()=>{_S.clear(),Q.golf.cancel(),Z.voice.hold&&Z.voice.key(!1)});var sC=(e,t,n)=>e.punch(t.clone(),n)?(Q.emit({k:`punch`,w:e.id,d:[t.x,t.z],f:n}),uC=Math.max(uC,.12),pC(e.where(yS)),!0):!1,cC=()=>{hS<1.7||(aC()?Q.armory.attack(y9,Z.workers,sC,_S.has(`ShiftLeft`)):fS<.32||(fS=0,pS^=1,mS=!1,S9.play(`swing`),Q.emit({k:`swing`})))};function lC(){let e=null,t=2.5,n=bS.set(-Math.sin($.yaw),0,-Math.cos($.yaw));for(let r of Z.workers){let i=r.where(yS),a=i.x-$.x,o=i.z-$.z,s=Math.hypot(a,o);s<t&&(a*n.x+o*n.z)/(s||1)>.72&&(t=s,e=r)}let r=_S.has(`ShiftLeft`)?1.35:1;e?.punch(n.clone(),r)?(Q.emit({k:`punch`,w:e.id,d:[n.x,n.z],f:r}),S9.play(`punch`),uC=.22,pC(e.where(yS))):Q.rage.swung(y9.position.clone(),y9.getWorldDirection(new V),2.5,1)&&(S9.play(`punch`,.5),uC=.12)}var uC=0,dC=0,fC=Array.from({length:14},()=>{let e=new G(new uf(.06),new xs({color:new U(2.4,1.8,.5)}));return e.visible=!1,v9.add(e),{m:e,v:new V,t:0}}),pC=e=>fC.forEach(t=>{t.m.position.copy(e).y+=.45,t.v.set(Math.random()-.5,Math.random(),Math.random()-.5).multiplyScalar(7),t.t=.5,t.m.visible=!0});dS[1].add(...Q.armory.hand),y9.add(Q.golf.hand),Q.golf.hand.position.set(.31,-.52,-.62),Q.golf.hand.rotation.set(-.5,.5,.12);function mC(e){let t=yS.set(0,0,e.z+2.6).applyMatrix4(e.room.m);Object.assign($,{x:t.x,z:t.z,vx:0,vz:0}),$.yaw+=Math.PI,_S.clear(),sS.flash(e.project.accent),S9.play(`portal`);let n=window.open(e.project.url,`_blank`);n?n.opener=null:(nC(),sS.title(!0),sS.toast(`Your browser blocked the new tab. Allow pop-ups for this site, then walk in again.`,8))}var hC,gC,_C=null;function vC(){let e=innerWidth,t=innerHeight,n=v2[g9],r=Math.min(devicePixelRatio,n.dpr,Math.sqrt(n.px/(e*t)));_9.setPixelRatio(r),_9.setSize(e,t,!1),y9.aspect=e/t,y9.updateProjectionMatrix(),hC?.renderTarget1.dispose(),hC?.renderTarget2.dispose(),hC?.passes.forEach(e=>e.dispose?.()),hC?.dispose(),hC=null,(_C===n.fancy||_C===null)&&(_C=!n.fancy,function(e,t){h2.value=t?3:4,e.traverse(e=>{for(let n of[e.material].flat())n?.isMeshStandardMaterial&&!!n.defines.FAST!==t&&(t?n.defines.FAST=1:delete n.defines.FAST,n.needsUpdate=!0)})}(v9,_C)),x9.shadow.mapSize.x!==n.shadow&&(x9.shadow.mapSize.set(n.shadow,n.shadow),x9.shadow.map?.dispose(),x9.shadow.map=null),rS=!0,n.fancy&&((hC=new _y(_9,new ar(e*r,t*r,{type:_,samples:4,stencilBuffer:!0,resolveDepthBuffer:!1,resolveStencilBuffer:!1}))).setPixelRatio(1),hC.setSize(e*r,t*r),hC.addPass(new vy(v9,y9)),gC=new by(new B(e/2,t/2),.3,.45,1.25),hC.addPass(gC),hC.addPass(new Sy))}addEventListener(`resize`,vC),vC();var yC=new pl,bC=new cr,xC=Q.rooms.map(e=>e.front),SC=``,CC=(e,t)=>_2(xC,f8,t,-1,yC.planes.slice(0,4)).forEach((t,n)=>{e[n]||=t});Z.bridge.addEventListener(`worker`,e=>{let t=Z.workers.find(t=>t.id===e.detail),n=Z.bridge.workers[e.detail];if(!t||!n)return;let r=t.status,i=n.log.at(-1);t.lines=n.log.slice(-12).flatMap(e=>(e.kind===`me`?`> ${e.text}`:e.text||``).split(`
`).filter(Boolean).slice(-4)),t.set(n.status,i?.text?.split(`
`).at(-1)||``),Z.net.shareWorkers(),r!==n.status&&r!==`idle`&&n.status!==`working`&&(n.status===`waiting`?(S9.play(`ding`),sS.panel?.ariaLabel!==t.name&&sS.toast(`${t.name} in ${t.project.name} needs your OK.`)):n.status===`idle`&&(S9.play(`ding`,.6),t.speak(`Done!`),sS.panel?.ariaLabel!==t.name&&sS.toast(`${t.name} in ${t.project.name} has finished.`)))}),Z.bridge.addEventListener(`state`,()=>{Z.bridge.state!==`on`&&Z.workers.forEach(e=>e.set(`idle`,``)),Z.net.shareWorkers()});var wC=Z.bridge.pictures,TC=(e,t)=>{let n=document.createElement(`canvas`),r=Math.max(512/t.width,480/t.height);n.width=512,n.height=480,n.getContext(`2d`).drawImage(t,(512-t.width*r)/2,(480-t.height*r)/2,t.width*r,t.height*r),e.material.map?.dispose(),e.material.map=new wl(n),e.material.map.colorSpace=pt,e.material.color.set(0xe2e2e2),e.material.needsUpdate=!0},EC=()=>{let e=Q.galleryScreen;if(!e)return;let t=e.c.getContext(`2d`),n=wC.items.length;t.fillStyle=`#14181f`,t.fillRect(0,0,768,480),t.textAlign=`center`,t.fillStyle=`#fff`,t.font=`800 84px "Figtree Variable"`,t.fillText(`Gallery`,384,210),t.font=`600 40px "Figtree Variable"`,t.fillStyle=`#aab6c6`,t.fillText(Z.bridge.state===`on`?n?`${n} ${n===1?`picture`:`pictures`}`:`Nothing made yet`:`Every picture made here`,384,280),[`#ff4f5e`,`#ff9f1c`,`#ffd23f`,`#2ec47a`,`#2d9cdb`,`#8a5cff`].forEach((e,n)=>{t.fillStyle=e,t.fillRect(n*128,440,128,40)}),e.tex.needsUpdate=!0};wC.addEventListener(`change`,()=>{EC(),Q.showcase.forEach((e,t)=>{let n=wC.items[t];n&&e.shown!==n.id&&(e.shown=n.id,wC.image(n.id).then(t=>e.shown===n.id&&TC(e,t)).catch(()=>{e.shown=null}))});for(let e of Z.workers)if(e.project.engine===`chatgpt`){let t=wC.items.find(t=>t.by===e.name);t&&e.madeId!==t.id&&(e.madeId=t.id,wC.image(t.id).then(n=>{e.madeId===t.id&&(e.made=n)}).catch(()=>{e.madeId=null}))}}),Z.bridge.addEventListener(`state`,EC),EC();var ew=()=>Q.frames.forEach(e=>{let t=b4.all[e.id];JSON.stringify(t)!==JSON.stringify(e.data??void 0)&&e.set(t).catch(()=>{})});ew(),(Z.syncFrames=()=>b4.sync().then(e=>e&&ew()).catch(()=>{}))(),b4.onsaved=()=>Z.net.framesChanged();var tw=performance.now(),nw=0,rw=0;function iw(e){requestAnimationFrame(iw);let t=Math.max(0,e-tw)/1e3,n=Math.min(.05,t);tw=e,C2.value+=n;let r=C2.value;d9.quality===`auto`&&xS&&!document.hidden&&aS.tick(t);let i=Q.doll.down;if(xS&&!rC()&&!i&&function(e){let t=(_S.has(`KeyW`)||_S.has(`ArrowUp`))-(_S.has(`KeyS`)||_S.has(`ArrowDown`)),n=(_S.has(`KeyD`)||_S.has(`ArrowRight`))-(_S.has(`KeyA`)||_S.has(`ArrowLeft`)),r=Math.hypot(t,n)||1,i=o8($.x)===1&&$.y<-1.1-.3,a=i||$.y<-.14-.15&&s4($.x,$.z);C9=Math.max(0,C9-e);let o=(_S.has(`ShiftLeft`)||_S.has(`ShiftRight`)?7.6:4.4)*(C9?1.55:1)*(a?.5:1),s=Math.sin($.yaw),c=Math.cos($.yaw),l=(-s*t+c*n)/r*o,u=(-c*t-s*n)/r*o,d=Math.min(1,e*($.ground?13:4));$.vx+=(l-$.vx)*d,$.vz+=(u-$.vz)*d;let f=Math.ceil(Math.hypot($.vx,$.vz)*e/.15)||1;for(let t=0;t<f;t++)$.x+=$.vx*e/f,$.z+=$.vz*e/f,u2(Q.colliders,$,.34);if(i){let e=$.x-500,t=$.z-20,n=-15-y7(e,$.z),r=Math.hypot(e,t);n>0&&($.x-=e/r*n,$.z-=t/r*n)}let p=ES($.x,$.z);if(p?.front&&t>0&&yS.set(-s,0,-c).transformDirection(p.l.inv).z<-.4&&$.y<p.l.top){$.y=Math.min(p.l.top,$.y+2.1*e),$.vy=0,$.ground=$.y===p.l.top;let t=Math.floor(dC/.4);dC+=2.1*e,Math.floor(dC/.4)!==t&&S9.play(`step`,.5);return}p?.front&&$.vy<-2.4&&($.vy=-2.4);let m=eC($.x,$.z,$.y);$.ground&&_S.has(`Space`)&&($.vy=5,$.ground=!1),$.ground&&m>$.y-.4?$.y+=(m-$.y)*Math.min(1,e*18):($.ground=!1,$.vy-=14*e,$.y+=$.vy*e,$.y<=m&&($.vy<-2&&S9.play(s4($.x,$.z)&&m<-.14||o8($.x)===1&&m<-1.1?`splash`:`step`,.8),$.y=m,$.vy=0,$.ground=!0));let h=Math.hypot($.vx,$.vz),g=Math.floor($.bob/Math.PI);$.ground&&($.bob+=h*e*1.75),Math.floor($.bob/Math.PI)!==g&&h>1&&S9.play(a?`splash`:`step`,a?.35:.3);for(let e of Q.portals){let t=yS.set($.x,0,$.z).applyMatrix4(e.inv||=e.room.m.clone().invert());if(t.z<e.z&&t.z>-31&&Math.abs(t.x)<1.15){mC(e);break}}}(n),Q.lifts.update(n,$,[...Z.net.friends.values()].map(e=>e.r.position)),oS(o8($.x)),sS.started){if(uC=Math.max(0,uC-n),y9.position.set($.x+(Math.random()-.5)*uC*.25,$.y+1.66+Math.sin($.bob*2)*.022+(Q.lifts.trip?.stage?Math.sin(r*38)*.0025:0)+(Math.random()-.5)*uC*.25,$.z),y9.rotation.set($.pitch,$.yaw,0),i){let e=fn.smoothstep(1.7-i,.15,.55);y9.position.y-=1.38*e,y9.rotation.z=1.3*e}}else{let e=r*.05;y9.position.set(Math.sin(e+.1)*6.5,2.7,Math.cos(e+.1)*6.5),y9.lookAt(-Math.sin(e)*9,1.7,-Math.cos(e)*9)}if(Q.golf.update(n,$,_S,xS,y9,hS<1.7),Q.pong.update(n,$,_S,xS,y9),fS+=n,!mS&&fS>.09&&(mS=!0,lC()),dS.forEach((e,t)=>{let n=e.userData.s,r=t===pS&&fS<.32?Math.sin(Math.min(1,fS/.32)*Math.PI):0;e.visible=xS&&!rC()&&!i,e.position.set(n*(.33-.26*r),-.37+.24*r+Math.sin($.bob+t*3)*.012,-.52-.3*r),e.rotation.set(.32-.25*r,n*(.28+.1*r),0)}),Q.armory.pose(dS[1],$.bob,xS&&!rC()&&hS>=1.7),Q.armory.update(n),hS+=n,gS.visible=hS<1.7,gS.visible){let e=fn.smoothstep(hS,0,.35)*(1-fn.smoothstep(hS,1.35,1.7)),t=hS>.45&&hS<1.35?Math.sin(hS*34):0,n=dS[1];n.position.set(.33-.12*e,-.37+.27*e+t*.022,-.52-.1*e),n.rotation.set(.32-.05*e+t*.06,.28,.1*e),gS.rotation.set(-1.75*e+t*.2,0,.2*e)}(function(){if(nS!==0)return;y9.updateMatrixWorld(),yC.setFromProjectionMatrix(bC.multiplyMatrices(y9.projectionMatrix,y9.matrixWorldInverse));let e=y9.position,t=(Math.round(Math.atan2(e.x,-e.z)/(Math.PI/4))%8+8)%8,n=e.x*Math.sin(t*Math.PI/4)-e.z*Math.cos(t*Math.PI/4),r=_2(xC,f8,e,n>15.5?t:-1,yC.planes.slice(0,4));n>15.5&&n<17&&CC(r,e);for(let e of Z.workers)e.mode!==`sit`&&(r[e.room.slot]=!0);let i=r.join();i!==SC&&(SC=i,rS=!0,Q.rooms.forEach((e,t)=>{e.group.visible=r[t]}))})();for(let e of E9[nS].updates)e(n,r);if(nS<3&&eS.update(n,r),nS===0){for(let e of Q.rooms)if(e.group.visible)for(let t of e.updates)t(n,r)}for(let e of Z.workers)e.update(n,r,y9.position,nS===0&&e.room.shown());Z.voice.update(n),Z.net.update(n,r,y9.position,$,xS);for(let e of Q.frames)e.group.parent.visible&&e.group.parent.parent.visible&&e.update(r);for(let e of fC)e.m.visible&&(e.t-=n,e.v.y-=12*n,e.m.position.addScaledVector(e.v,n),e.m.rotation.x+=n*9,e.t<0&&(e.m.visible=!1));if(xS&&(TS=function(){if(rC()||Q.lifts.trip)return null;let e=Q.lifts.inside($);if(e)return{kind:`lift`,car:e};y9.getWorldDirection(vS);let t=y9.position,n=h8($.x,$.z),r=null,i=4.2;for(let e of Z.workers){let a=e.where(yS);a.y+=.35;let o=a.distanceTo(t);o>i||h8(a.x,a.z)!==n||a.sub(t).dot(vS)/o>Math.cos(Math.atan2(.55,o))&&(r={kind:`worker`,w:e},i=o)}if(r)return r;if(!l9)for(let e of Q.frames){if(e.off)continue;let n=vS.dot(e.normal);if(n>-.2)continue;let r=yS.subVectors(e.pos,t).dot(e.normal)/n;if(r<0||r>5)continue;let i=yS.copy(t).addScaledVector(vS,r).sub(e.pos);if(Math.abs(i.x*e.normal.z-i.z*e.normal.x)<e.w/2+.15&&Math.abs(i.y)<e.h/2+.15)return{kind:`frame`,f:e}}let a=null,o=0;for(let e of Q.interact){if(l9&&e.owner||e.when&&!e.when($))continue;let r=yS.subVectors(e.at,t),i=r.length();i<e.reach&&r.dot(vS)/i>Math.max(o,e.aim)&&h8(e.at.x,e.at.z)===n&&(a={kind:`thing`,o:e},o=r.dot(vS)/i)}return a}(),sS.setPrompt(TS?TS.kind===`lift`?a8.filter((e,t)=>t!==TS.car.floor).sort((e,t)=>e.no-t.no).map(e=>[e.no,e.name]):TS.kind===`worker`?aC()?[[`Click`,n6[Q.armory.held].verb],...l9?[]:[[`E`,`Talk to ${TS.w.name}`]]]:l9?[[`F`,`Punch ${TS.w.name}`]]:[[`Click`,TS.w.status===`idle`?`Talk to ${TS.w.name}`:`See what ${TS.w.name} is doing`],[`F`,`Punch`]]:TS.kind===`frame`?[[`E`,TS.f.pic?`Change this picture`:`Hang a picture`]]:[[`E`,TS.o.label]]:null),sS.setPlace(Q.armory.inside?`The Armory`:cS(h8($.x,$.z))),(rw-=n)<0)){rw=.06+Math.random()*.12;let e=Z.workers.filter(e=>e.near<9&&e.mode===`sit`&&!e.lean);if(e.length){let t=e[Math.floor(Math.random()*e.length)];S9.play(`key`,.5*(1-t.near/9))}}if((nw-=n)<0){nw=1;for(let e of Q.boards)e.done&&e.mesh.parent&&nS!==0||(e.mesh.getWorldPosition(yS).distanceTo(y9.position)<30||!e.done)&&(e.done=!0,d3(e,Z.workers,Z.bridge.state===`on`))}let a=Math.round(y9.position.x/2)*2,o=Math.round(y9.position.z/2)*2;(x9.target.position.x!==a||x9.target.position.z!==o)&&(x9.position.set(a+4,30,o+3),x9.target.position.set(a,0,o),rS=!0),(rS||++iS%v2[g9].every===0)&&(rS=!1,_9.shadowMap.needsUpdate=!0),Z.preview&&Z.preview.draw(_9,n,v9.environment),hC?hC.render():_9.render(v9,y9)}sS.title(!1),(b2(f9)||!f9)&&sS.toast(`This browser is not using your graphics chip, so the game will be slow. Turn on hardware acceleration in the browser settings, then restart the browser.`,14),l9||(Z.bridge.start(),Z.net.resume()),requestAnimationFrame(iw),[`localhost`,`127.0.0.1`].includes(location.hostname)&&(window.studio={get tier(){return g9},pace:aS,gpu:f9,get composer(){return hC},game:Z,world:Q,P:$,keys:_S,renderer:_9,camera:y9,scene:v9,ui:sS,punch:cC,strike:lC,sun:x9,frame:iw});