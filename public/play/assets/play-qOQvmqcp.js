const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/game-gzroQ1Zt.js","assets/birds-BpJO1Fzs.js","assets/hud-rOCPta3I.js","assets/game-D0PGRBDQ.js"])))=>i.map(i=>d[i]);
import{$ as C,$n as pe,$t as ge,A as sr,Ar as i,At as a,Bn as o,Br as s,Bt as c,C as l,Cr as u,Ct as d,D as f,Dr as p,Dt as m,E as h,Er as g,Et as _,Fr as v,Ft as y,G as b,Gt as x,H as S,Hn as e,Ht as w,I as T,In as ee,Ir as te,It as E,J as D,Jt as ne,K as O,Kt as re,L as k,Ln as ie,Lr as ae,Lt as A,M as oe,Mr as se,Mt as ce,N as le,Nr as ue,Nt as j,O as M,Or as N,Ot as de,P as fe,Pr as P,Pt as F,Q as t,Qn as I,R as me,Rn as he,Rr as n,S as _e,Sr as et,St as tt,T as nt,Tr as L,Tt as rt,U as it,Un as at,Ut as ot,V as st,Vn as ct,Vr as lt,Vt as ut,W as dt,Wn as ft,Wt as pt,X as mt,Xn as ht,Xt as gt,Y as _t,Yn as en,Yt as tn,Z as nn,Zn as rn,_t as an,a as R,an as on,ar as z,b as sn,br as cn,bt as B,cr as ln,ct as V,dr as H,dt as un,er as dn,et as fn,fr as pn,gr as mn,gt as hn,hr as gn,ir as _n,it as er,j as tr,jr as nr,jt as U,k as rr,kr as ir,kt as ar,l as or,lr as r,lt as cr,mr as lr,mt as ur,nr as dr,nt as fr,o as pr,on as mr,or as hr,pr as gr,pt as _r,q as ei,qt as ti,rr as ni,rt as ri,s as ii,sr as ai,st as oi,t as si,tn as ci,tt as li,u as ui,ur as di,ut as fi,vr as pi,vt as mi,w as hi,wr as W,wt as gi,x as _i,xr as ea,y as ta,yt as na,z as ra,zr as ia,zt as aa}from"./hud-rOCPta3I.js";import{i as oa,n as sa,t as ca}from"./birds-BpJO1Fzs.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();function la(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ua(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var G={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},da=class extends N{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new mt(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new k(5,5,5),a=new I({name:`CubemapFromEquirect`,uniforms:i(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=t;let o=new j(r,a),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=rt),new D(1,10,this).update(e,o),t.minFilter=s,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},fa=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new D(1,10,null),this._boxMesh=new j(new k(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ga(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ha(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ga(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ha(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function pa(e,t,n){return new da(e,{minFilter:_,generateMipmaps:t,type:an,colorSpace:de,depthBuffer:n})}function ma(e,t,n){return new I({name:e,uniforms:t,vertexShader:G.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ha(e){return ma(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function ga(e){return ma(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var _a=256,eo=256,to=512,no=class{constructor(e){this._cubeMapGenerator=new fa(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(P(6/i),16),_a),o=Math.min(2*a,eo),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=pa(a,!1,!1),n.texture.minFilter=rt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ma(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(P(n),eo),to);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=pa(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},K={common:{diffuse:{value:new b(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new U}},envmap:{envMap:{value:null},envMapRotation:{value:new U},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new U}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new U}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new U},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new U},normalScale:{value:new W(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new U},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new U}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new U}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new U}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new b(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new b(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0},uvTransform:{value:new U}},sprite:{diffuse:{value:new b(0xffffff)},opacity:{value:1},center:{value:new W(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}}},ro={basic:{uniforms:n([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.fog]),vertexShader:G.meshbasic_vert,fragmentShader:G.meshbasic_frag},lambert:{uniforms:n([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new b(0)},envMapIntensity:{value:1}}]),vertexShader:G.meshlambert_vert,fragmentShader:G.meshlambert_frag},phong:{uniforms:n([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new b(0)},specular:{value:new b(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:G.meshphong_vert,fragmentShader:G.meshphong_frag},standard:{uniforms:n([K.common,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.roughnessmap,K.metalnessmap,K.fog,K.lights,{emissive:{value:new b(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:G.meshphysical_vert,fragmentShader:G.meshphysical_frag},toon:{uniforms:n([K.common,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.gradientmap,K.fog,K.lights,{emissive:{value:new b(0)}}]),vertexShader:G.meshtoon_vert,fragmentShader:G.meshtoon_frag},matcap:{uniforms:n([K.common,K.bumpmap,K.normalmap,K.displacementmap,K.fog,{matcap:{value:null}}]),vertexShader:G.meshmatcap_vert,fragmentShader:G.meshmatcap_frag},points:{uniforms:n([K.points,K.fog]),vertexShader:G.points_vert,fragmentShader:G.points_frag},dashed:{uniforms:n([K.common,K.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:G.linedashed_vert,fragmentShader:G.linedashed_frag},depth:{uniforms:n([K.common,K.displacementmap]),vertexShader:G.depth_vert,fragmentShader:G.depth_frag},normal:{uniforms:n([K.common,K.bumpmap,K.normalmap,K.displacementmap,{opacity:{value:1}}]),vertexShader:G.meshnormal_vert,fragmentShader:G.meshnormal_frag},sprite:{uniforms:n([K.sprite,K.fog]),vertexShader:G.sprite_vert,fragmentShader:G.sprite_frag},background:{uniforms:{uvTransform:{value:new U},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:G.background_vert,fragmentShader:G.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new U}},vertexShader:G.backgroundCube_vert,fragmentShader:G.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:G.cube_vert,fragmentShader:G.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:G.equirect_vert,fragmentShader:G.equirect_frag},distance:{uniforms:n([K.common,K.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:G.distance_vert,fragmentShader:G.distance_frag},shadow:{uniforms:n([K.lights,K.fog,{color:{value:new b(0)},opacity:{value:1}}]),vertexShader:G.shadow_vert,fragmentShader:G.shadow_frag}};ro.physical={uniforms:n([ro.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new U},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new U},clearcoatNormalScale:{value:new W(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new U},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new U},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new U},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new U},sheen:{value:0},sheenColor:{value:new b(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new U},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new U},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new U},transmissionSamplerSize:{value:new W},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new U},attenuationDistance:{value:0},attenuationColor:{value:new b(0)},specularColor:{value:new b(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new U},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new U},anisotropyVector:{value:new W},anisotropyMap:{value:null},anisotropyMapTransform:{value:new U}}]),vertexShader:G.meshphysical_vert,fragmentShader:G.meshphysical_frag};var io={r:0,b:0,g:0},ao=new ce,oo=new U;oo.set(-1,0,0,0,1,0,0,0,1);function so(e,t,n,r,a,o){let s=new b(0),c=a===!0?0:1,l,u,d=null,f=0,p=null,m=new WeakMap,h=null;function g(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=m.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},m.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;h===null&&(h=new no(e)),r.renderTarget=h.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function _(t,r){t.getRGB(io,te(e)),n.buffers.color.setClear(io.r,io.g,io.b,r,o)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,_(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,_(s,c)},render:function(t){let r=!1,i=g(t);i===null?_(s,c):i&&i.isColor&&(_(i,1),r=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?n.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,o),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let a=g(n);a&&a.isCubeTexture?(u===void 0&&(u=new j(new k(1,1,1),new I({name:`BackgroundCubeMaterial`,uniforms:i(ro.backgroundCube.uniforms),vertexShader:ro.backgroundCube.vertexShader,fragmentShader:ro.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),u.material.uniforms.envMap.value=a,u.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(ao.makeRotationFromEuler(n.backgroundRotation)).transpose(),a.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(oo),u.material.toneMapped=O.getTransfer(a.colorSpace)!==ht,(d!==a||f!==a.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=a,f=a.version,p=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null)):a&&a.isTexture&&(l===void 0&&(l=new j(new tn(2,2),new I({name:`BackgroundMaterial`,uniforms:i(ro.background.uniforms),vertexShader:ro.background.vertexShader,fragmentShader:ro.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=a,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.toneMapped=O.getTransfer(a.colorSpace)!==ht,a.matrixAutoUpdate===!0&&a.updateMatrix(),l.material.uniforms.uvTransform.value.copy(a.matrix),(d!==a||f!==a.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=a,f=a.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,h!==null&&(h.dispose(),h=null)}}}function co(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function lo(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function uo(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,c=a(o);c!==o&&(s(`WebGLRenderer:`,o,`not supported, using`,c,`instead.`),o=c);let l=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),u=n.logarithmicDepthBuffer===!0&&l===!1;n.reversedDepthBuffer===!0&&l===!1&&s(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&l===!0&&s(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let d=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),h=e.getParameter(e.MAX_VERTEX_ATTRIBS),g=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),_=e.getParameter(e.MAX_VARYING_VECTORS),v=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),y=e.getParameter(e.MAX_SAMPLES),b=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:u,reversedDepthBuffer:l,maxTextures:d,maxVertexTextures:f,maxTextureSize:p,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:g,maxVaryings:_,maxFragmentUniforms:v,maxSamples:y,samples:b}}function fo(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ne,s=new U,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var po=256,mo=3,ho=20,go=256,_o=16,es=3,ts=new L,ns=new b,rs=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new fa(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=ts}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(ns));let h=new D(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(po,P(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?po:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=pa(e,!1,!1),n=Math.log2(e)-mo;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=pa(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ma(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${go}u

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
	`),this._integrationMaterial=ma(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_o}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/_o);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-es)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(go*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ma(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ho}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function is(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new rs(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new rs(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new da(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function as(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&lt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function os(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?lr:gr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function ss(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function cs(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:ue(`WebGLInfo: Unknown draw mode:`,r)}}}}function ls(e,t,n){let r=new WeakMap,i=new g;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new C(h,p,m,u);g.type=un,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new W(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function us(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var ds={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function fs(e,t,n,r,i,a){let o=new N(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ra;u.setAttribute(`position`,new fi([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new fi([0,2,0,0,2,0],2));let d=new he({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new j(u,d),p=new x(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,S=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new N(t,n,{type:an,depthBuffer:!1,stencilBuffer:!1}),c=new N(t,n,{type:an,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new ri(t,n),a===!0&&(l.format=fr,l.type=pi)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-S)/1e3;S=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},O.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=ds[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var ps=new r,ms=new ri(1,1),hs=new _t(1),gs=new C,_s=new t,ec=new mt,tc=[],nc=[],rc=new Float32Array(16),ic=new Float32Array(9),ac=new Float32Array(4);function oc(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=tc[i];if(a===void 0&&(a=new Float32Array(i),tc[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function sc(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function cc(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function lc(e,t){let n=nc[t];n===void 0&&(n=new Int32Array(t),nc[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function uc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function dc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(sc(n,t))return;e.uniform2fv(this.addr,t),cc(n,t)}}function fc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(sc(n,t))return;e.uniform3fv(this.addr,t),cc(n,t)}}function pc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(sc(n,t))return;e.uniform4fv(this.addr,t),cc(n,t)}}function mc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(sc(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),cc(n,t)}else{if(sc(n,r))return;ac.set(r),e.uniformMatrix2fv(this.addr,!1,ac),cc(n,r)}}function hc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(sc(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),cc(n,t)}else{if(sc(n,r))return;ic.set(r),e.uniformMatrix3fv(this.addr,!1,ic),cc(n,r)}}function gc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(sc(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),cc(n,t)}else{if(sc(n,r))return;rc.set(r),e.uniformMatrix4fv(this.addr,!1,rc),cc(n,r)}}function _c(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function el(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(sc(n,t))return;e.uniform2iv(this.addr,t),cc(n,t)}}function tl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(sc(n,t))return;e.uniform3iv(this.addr,t),cc(n,t)}}function nl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(sc(n,t))return;e.uniform4iv(this.addr,t),cc(n,t)}}function rl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function il(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(sc(n,t))return;e.uniform2uiv(this.addr,t),cc(n,t)}}function al(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(sc(n,t))return;e.uniform3uiv(this.addr,t),cc(n,t)}}function ol(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(sc(n,t))return;e.uniform4uiv(this.addr,t),cc(n,t)}}function sl(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function cl(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?sl(ms):ps,n.setTexture2D(t||a,i)}function ll(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||_s,i)}function ul(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?sl(hs):ec,n.setTextureCube(t||a,i)}function dl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||gs,i)}function fl(e,t){e.uniform1fv(this.addr,t)}function pl(e,t){let n=oc(t,this.size,2);e.uniform2fv(this.addr,n)}function ml(e,t){let n=oc(t,this.size,3);e.uniform3fv(this.addr,n)}function hl(e,t){let n=oc(t,this.size,4);e.uniform4fv(this.addr,n)}function gl(e,t){let n=oc(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function _l(e,t){let n=oc(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function eu(e,t){let n=oc(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function tu(e,t){e.uniform1iv(this.addr,t)}function nu(e,t){e.uniform2iv(this.addr,t)}function ru(e,t){e.uniform3iv(this.addr,t)}function iu(e,t){e.uniform4iv(this.addr,t)}function au(e,t){e.uniform1uiv(this.addr,t)}function ou(e,t){e.uniform2uiv(this.addr,t)}function su(e,t){e.uniform3uiv(this.addr,t)}function cu(e,t){e.uniform4uiv(this.addr,t)}function lu(e,t,n){let r=this.cache,i=t.length,a=lc(n,i),o;sc(r,a)||(e.uniform1iv(this.addr,a),cc(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?sl(ms):ps;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function uu(e,t,n){let r=this.cache,i=t.length,a=lc(n,i);sc(r,a)||(e.uniform1iv(this.addr,a),cc(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||_s,a[e])}function du(e,t,n){let r=this.cache,i=t.length,a=lc(n,i),o;sc(r,a)||(e.uniform1iv(this.addr,a),cc(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?sl(hs):ec;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function fu(e,t,n){let r=this.cache,i=t.length,a=lc(n,i);sc(r,a)||(e.uniform1iv(this.addr,a),cc(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||gs,a[e])}var pu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return uc;case 35664:return dc;case 35665:return fc;case 35666:return pc;case 35674:return mc;case 35675:return hc;case 35676:return gc;case 5124:case 35670:return _c;case 35667:case 35671:return el;case 35668:case 35672:return tl;case 35669:case 35673:return nl;case 5125:return rl;case 36294:return il;case 36295:return al;case 36296:return ol;case 35678:case 36198:case 36298:case 36306:case 35682:return cl;case 35679:case 36299:case 36307:return ll;case 35680:case 36300:case 36308:case 36293:return ul;case 36289:case 36303:case 36311:case 36292:return dl}}(t.type)}},mu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return fl;case 35664:return pl;case 35665:return ml;case 35666:return hl;case 35674:return gl;case 35675:return _l;case 35676:return eu;case 5124:case 35670:return tu;case 35667:case 35671:return nu;case 35668:case 35672:return ru;case 35669:case 35673:return iu;case 5125:return au;case 36294:return ou;case 36295:return su;case 36296:return cu;case 35678:case 36198:case 36298:case 36306:case 35682:return lu;case 35679:case 36299:case 36307:return uu;case 35680:case 36300:case 36308:case 36293:return du;case 36289:case 36303:case 36311:case 36292:return fu}}(t.type)}},hu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},gu=/(\w+)(\])?(\[|\.)?/g;function _u(e,t){e.seq.push(t),e.map[t.id]=t}function ed(e,t,n){let r=e.name,i=r.length;for(gu.lastIndex=0;;){let a=gu.exec(r),o=gu.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){_u(n,l===void 0?new pu(s,e,t):new mu(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new hu(s),_u(n,e)),n=e}}}var td=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);ed(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function nd(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var rd=37297,id=0,ad=new U;function od(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var sd={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},cd=new L;function ld(e){return e!==``}function ud(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function dd(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var fd=/^[ \t]*#include +<([\w\d./]+)>/gm;function pd(e){return e.replace(fd,md)}function md(e,t){let n=G[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return pd(n)}var hd=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gd(e){return e.replace(hd,_d)}function _d(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ef(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var tf={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},nf={302:`ENVMAP_MODE_REFRACTION`},rf={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function af(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,c=n.fragmentShader,l=function(e){return tf[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),u=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,d=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:nf[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,f=n.envMap===!1?`ENVMAP_BLENDING_NONE`:rf[n.combine]||`ENVMAP_BLENDING_NONE`,p=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ld).join(`
`),m=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(ld).join(`
`)).length>0&&(g+=`
`),(_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(ld).join(`
`)).length>0&&(_+=`
`)):(g=[ef(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+d:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+l:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ld).join(`
`),_=[ef(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMap?`#define `+f:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+l:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:G.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=sd[t];return n===void 0?(s(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,G.colorspace_pars_fragment,function(e,t){let n=function(e){O._getMatrix(ad,O.workingColorSpace,e);let t=`mat3( ${ad.elements.map(e=>e.toFixed(4))} )`;switch(O.getTransfer(e)){case ar:return[t,`LinearTransferOETF`];case ht:return[t,`sRGBTransferOETF`];default:return s(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(O.getLuminanceCoefficients(cd),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${cd.x.toFixed(4)}, ${cd.y.toFixed(4)}, ${cd.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ld).join(`
`)),o=pd(o),o=ud(o,n),o=dd(o,n),c=pd(c),c=ud(c,n),c=dd(c,n),o=gd(o),c=gd(c),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+c,x=nd(i,i.VERTEX_SHADER,y),S=nd(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),c=r.trim(),l=a.trim(),u=!0,d=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(u=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=od(i,x,`vertex`),n=od(i,S,`fragment`);ue(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(c===``||l===``)&&(d=!1):s(`WebGLProgram: Program Info Log:`,o);d&&(t.diagnostics={runnable:u,programLog:o,vertexShader:{log:c,prefix:g},fragmentShader:{log:l,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new td(i,h),T=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let ee=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return ee===!1&&(ee=i.getProgramParameter(h,rd)),ee},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=id++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var of=0,sf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new cf(e),t.set(e,n)),n}},cf=class{constructor(e){this.id=of++,this.code=e,this.usedTimes=0}};function lf(e,t,n,r,i,a){let o=new d,c=new sf,l=new Set,u=[],f=new Map,p=r.logarithmicDepthBuffer,m={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function h(e){return l.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,u,d,f,g){var _;let v=d.fog,y=f.geometry,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?d.environment:null,x=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,S=t.get(i.envMap||b,x),C=m[i.type],w=r.precision;i.precision!==null&&(w=r.getMaxPrecision(i.precision))!==i.precision&&s(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,w,`instead.`);let T=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,ee=T===void 0?0:T.length,te=0,E,D,ne,re;if(y.morphAttributes.position!==void 0&&(te=1),y.morphAttributes.normal!==void 0&&(te=2),y.morphAttributes.color!==void 0&&(te=3),C){let e=ro[C];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=c.getVertexShaderStage(i),t=c.getFragmentShaderStage(i);c.update(i,e,t),ne=e.id,re=t.id}let k=e.getRenderTarget(),ie=e.state.buffers.depth.getReversed(),ae=f.isInstancedMesh===!0,A=f.isBatchedMesh===!0,oe=!!i.map,se=!!i.matcap,ce=!!S,le=ce&&S.isPMREMTexture===!0,ue=!!i.aoMap,j=!!i.lightMap,M=!!i.bumpMap&&i.wireframe===!1,N=!!i.normalMap,de=!!i.displacementMap,fe=!!i.emissiveMap,P=!!i.metalnessMap,F=!!i.roughnessMap,pe=i.anisotropy>0,I=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,et=i.sheen>0,tt=i.transmission>0,nt=pe&&!!i.anisotropyMap,L=I&&!!i.clearcoatMap,rt=I&&!!i.clearcoatNormalMap,it=I&&!!i.clearcoatRoughnessMap,at=me&&!!i.diffuseRoughnessMap,ot=_e&&!!i.iridescenceMap,st=_e&&!!i.iridescenceThicknessMap,ct=et&&!!i.sheenColorMap,lt=et&&!!i.sheenRoughnessMap,ut=!!i.specularMap,dt=!!i.specularColorMap,ft=!!i.specularIntensityMap,pt=tt&&!!i.transmissionMap,mt=tt&&!!i.thicknessMap,ht=!!i.gradientMap,gt=!!i.alphaMap,_t=i.alphaTest>0,en=!!i.alphaHash,tn=!!i.extensions,nn=0;i.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(nn=e.toneMapping);let rn=le?S.isCompressedCubeTexture?S.image[0].mipmaps:S.mipmaps:null,an={shaderID:C,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:ne,customFragmentShaderID:re,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:w,batching:A,batchingColor:A&&f._colorsTexture!==null,instancing:ae,instancingColor:ae&&f.instanceColor!==null,instancingMorph:ae&&f.morphTexture!==null,outputColorSpace:k===null?e.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:O.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:oe,matcap:se,envMap:ce,envMapMode:ce&&S.mapping,envMapPMREM:le,envMapMaxLod:le?rn.length-1:null,envMapSize:le?rn[0].width:null,aoMap:ue,lightMap:j,bumpMap:M,normalMap:N,displacementMap:de,emissiveMap:fe,normalMapObjectSpace:N&&i.normalMapType===1,normalMapTangentSpace:N&&i.normalMapType===0,packedNormalMap:N&&i.normalMapType===0&&((_=i.normalMap.format)===1030||_===37490||_===36285),metalnessMap:P,roughnessMap:F,anisotropy:pe,anisotropyMap:nt,clearcoat:I,clearcoatMap:L,clearcoatNormalMap:rt,clearcoatRoughnessMap:it,diffuseRoughness:me,diffuseRoughnessMap:at,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:ot,iridescenceThicknessMap:st,sheen:et,sheenColorMap:ct,sheenRoughnessMap:lt,specularMap:ut,specularColorMap:dt,specularIntensityMap:ft,transmission:tt,transmissionMap:pt,thicknessMap:mt,gradientMap:ht,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:gt,alphaTest:_t,alphaHash:en,combine:i.combine,mapUv:oe&&h(i.map.channel),aoMapUv:ue&&h(i.aoMap.channel),lightMapUv:j&&h(i.lightMap.channel),bumpMapUv:M&&h(i.bumpMap.channel),normalMapUv:N&&h(i.normalMap.channel),displacementMapUv:de&&h(i.displacementMap.channel),emissiveMapUv:fe&&h(i.emissiveMap.channel),metalnessMapUv:P&&h(i.metalnessMap.channel),roughnessMapUv:F&&h(i.roughnessMap.channel),anisotropyMapUv:nt&&h(i.anisotropyMap.channel),clearcoatMapUv:L&&h(i.clearcoatMap.channel),clearcoatNormalMapUv:rt&&h(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&h(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&h(i.diffuseRoughnessMap.channel),iridescenceMapUv:ot&&h(i.iridescenceMap.channel),iridescenceThicknessMapUv:st&&h(i.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&h(i.sheenColorMap.channel),sheenRoughnessMapUv:lt&&h(i.sheenRoughnessMap.channel),specularMapUv:ut&&h(i.specularMap.channel),specularColorMapUv:dt&&h(i.specularColorMap.channel),specularIntensityMapUv:ft&&h(i.specularIntensityMap.channel),transmissionMapUv:pt&&h(i.transmissionMap.channel),thicknessMapUv:mt&&h(i.thicknessMap.channel),alphaMapUv:gt&&h(i.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(N||pe),vertexNormals:!!y.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:f.isPoints===!0&&!!y.attributes.uv&&(oe||gt),fog:!!v,useFog:i.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||y.attributes.normal===void 0&&N===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:ie,skinning:f.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:te,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:g.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&u.length>0,shadowMapType:e.shadowMap.type,toneMapping:nn,decodeVideoTexture:oe&&i.map.isVideoTexture===!0&&O.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:fe&&i.emissiveMap.isVideoTexture===!0&&O.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:tn&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(tn&&i.extensions.multiDraw===!0||A)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return an.vertexUv1s=l.has(1),an.vertexUv2s=l.has(2),an.vertexUv3s=l.has(3),l.clear(),an},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=m[e.type],n;if(t){let e=ro[t];n=gn.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=f.get(n);return r===void 0?(r=new af(e,n,t,i),u.push(r),f.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),f.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){c.remove(e)},programs:u,dispose:function(){c.dispose()}}}function uf(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function df(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ff(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function pf(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||df),r.length>1&&r.sort(t||ff),i.length>1&&i.sort(t||ff)}}}function mf(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new pf,e.set(t,[i])):n>=r.length?(i=new pf,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function hf(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new L,color:new b};break;case`SpotLight`:n={position:new L,direction:new L,color:new b,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new L,color:new b,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new L,skyColor:new b,groundColor:new b};break;case`RectAreaLight`:n={color:new b,position:new L,halfWidth:new L,halfHeight:new L}}return e[t.id]=n,n}}}var gf=0;function _f(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function ep(e){let t=new hf,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new L,a=new ce,o=new ce;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(_f);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=K.LTC_FLOAT_1,r.rectAreaLTC2=K.LTC_FLOAT_2):(r.rectAreaLTC1=K.LTC_HALF_1,r.rectAreaLTC2=K.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=gf++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function tp(e){let t=new ep(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function np(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new tp(e),t.set(n,[a])):r>=i.length?(a=new tp(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var rp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ip=`uniform sampler2D shadow_pass;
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
}`,ap=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],op=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],sp=new ce,cp=new L,lp=new L;function up(e,t,n){let r=new _r,i=new W,a=new W,o=new g,c=new y,l=new E,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new I({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new W},radius:{value:4}},vertexShader:rp,fragmentShader:ip}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let h=new ra;h.setAttribute(`position`,new me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new j(h,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let b=this.type;this.render=function(t,n,c){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(s(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=b!==this.type;m&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){s(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let h=f.getFrameExtents();i.multiply(h),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/h.x),i.x=a.x*h.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/h.y),i.y=a.y*h.y,f.mapSize.y=a.y));let g=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=g,f.map===null||m===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){s(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new N(i.x,i.y,{format:ee,type:an,minFilter:rt,magFilter:rt,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new ri(i.x,i.y,un),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=li,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=ut,f.map.depthTexture.magFilter=ut}else u.isPointLight?(f.map=new da(i.x),f.map.depthTexture=new _t(i.x,cn)):(f.map=new N(i.x,i.y),f.map.depthTexture=new ri(i.x,i.y,cn)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=li,this.type===1?(f.map.depthTexture.compareFunction=g?518:515,f.map.depthTexture.minFilter=rt,f.map.depthTexture.magFilter=rt):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=ut,f.map.depthTexture.magFilter=ut);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let _=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();u.isPointLight!==!0&&f.updateMatrices(u,c);let v=f.camera.layers.mask&0xfffffffe?f.camera.layers:c.layers;for(let t=0;t<_;t++){let i=f.getCamera(t);if(u.isPointLight){let e=f.camera,n=f.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),cp.setFromMatrixPosition(u.matrixWorld),e.position.copy(cp),lp.copy(e.position),lp.add(ap[t]),e.up.copy(op[t]),e.lookAt(lp),e.updateMatrixWorld(),n.makeTranslation(-cp.x,-cp.y,-cp.z),sp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(sp,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(o)}r=f.getFrustum(t),C(n,c,i,u,v,this.type)}f.isPointLightShadow!==!0&&this.type===3&&x(f,c),f.needsUpdate=!1}b=this.type,v.needsUpdate=!1,e.setRenderTarget(l,u,f)};function x(n,r){let a=t.update(_);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null?n.mapPass=new N(i.x,i.y,{format:ee,type:an}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,_,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,m,_,null)}function S(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,w)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function C(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=S(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=S(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)C(l[e],i,a,o,s,c)}function w(e){e.target.removeEventListener(`dispose`,w);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function dp(e,t){let n=new function(){let t=!1,n=new g,r=null,i=new g(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?N(e.DEPTH_TEST):de(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=at[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?N(e.STENCIL_TEST):de(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,_=null,v=null,y=null,x=null,S=null,C=new b(0,0,0),w=0,T=!1,ee=null,te=null,E=null,D=null,ne=null,O=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),re=!1,k=0,ie=e.getParameter(e.VERSION);ie.indexOf(`WebGL`)===-1?ie.indexOf(`OpenGL ES`)!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),re=k>=2):(k=parseFloat(/^WebGL (\d)/.exec(ie)[1]),re=k>=1);let ae=null,A={},oe=e.getParameter(e.SCISSOR_BOX),se=e.getParameter(e.VIEWPORT),ce=new g().fromArray(oe),le=new g().fromArray(se);function j(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let M={};M[e.TEXTURE_2D]=j(e.TEXTURE_2D,e.TEXTURE_2D,1),M[e.TEXTURE_CUBE_MAP]=j(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),M[e.TEXTURE_2D_ARRAY]=j(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),M[e.TEXTURE_3D]=j(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),N(e.DEPTH_TEST),r.setFunc(3),pe(!1),I(1),N(e.CULL_FACE),F(0);function N(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function de(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let fe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};fe[103]=e.MIN,fe[104]=e.MAX;let P={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function F(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(de(e.BLEND),p=!1);else if(p===!1&&(N(e.BLEND),p=!0),t!==5){if(t!==m||u!==T){if((h!==100||y!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,y=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:ue(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:ue(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:ue(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:ue(`WebGLState: Invalid blending: `,t)}_=null,v=null,x=null,S=null,C.set(0,0,0),w=0,m=t,T=u}}else a||=n,o||=r,s||=i,(n!==h||a!==y)&&(e.blendEquationSeparate(fe[n],fe[a]),h=n,y=a),(r!==_||i!==v||o!==x||s!==S)&&(e.blendFuncSeparate(P[r],P[i],P[o],P[s]),_=r,v=i,x=o,S=s),(c.equals(C)===!1||l!==w)&&(e.blendColor(c.r,c.g,c.b,l),C.copy(c),w=l),m=t,T=!1}function pe(t){ee!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),ee=t)}function I(t){t===0?de(e.CULL_FACE):(N(e.CULL_FACE),t!==te&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),te=t}function me(t,n,i){t?(N(e.POLYGON_OFFSET_FILL),(D!==n||ne!==i)&&(D=n,ne=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):de(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:N,disable:de,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:F,setMaterial:function(t,a){t.side===2?de(e.CULL_FACE):N(e.CULL_FACE);let o=t.side===1;a&&(o=!o),pe(o),t.blending===1&&t.transparent===!1?F(0):F(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?N(e.SAMPLE_ALPHA_TO_COVERAGE):de(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:pe,setCullFace:I,setLineWidth:function(t){t!==E&&(re&&e.lineWidth(t),E=t)},setPolygonOffset:me,setScissorTest:function(t){t?N(e.SCISSOR_TEST):de(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+O-1),ae!==t&&(e.activeTexture(t),ae=t)},bindTexture:function(t,n,r){r===void 0&&(r=ae===null?e.TEXTURE0+O-1:ae);let i=A[r];i===void 0&&(i={type:void 0,texture:void 0},A[r]=i),(i.type!==t||i.texture!==n)&&(ae!==r&&(e.activeTexture(r),ae=r),e.bindTexture(t,n||M[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=A[ae];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){ue(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){ue(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){ue(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){ue(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){ue(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){ue(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){ue(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){ue(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){ue(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){ue(`WebGLState:`,e)}},scissor:function(t){ce.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ce.copy(t))},viewport:function(t){le.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),le.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},ae=null,A={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,_=null,v=null,y=null,x=null,S=null,C=new b(0,0,0),w=0,T=!1,ee=null,te=null,E=null,D=null,ne=null,ce.set(0,0,e.canvas.width,e.canvas.height),le.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function fp(e,t,n,r,i,a,o){let l=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,u=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),d=new W,f=new WeakMap,p=new Set,h,g=new WeakMap,y=new Set,b=new FinalizationRegistry(e=>y.delete(e)),x=!1;try{x=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function S(e,t){return x?new OffscreenCanvas(e,t):se(`canvas`)}function C(e,t,n){let r=1,i=it(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);h===void 0&&(h=S(n,a));let o=t?S(n,a):h;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),s(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&s(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function ee(t){e.generateMipmap(t)}function te(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function E(n,r,i,a,o,c=!1){if(n!==null){if(e[n]!==void 0)return e[n];s(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let l;a&&((l=t.get(`EXT_texture_norm16`))||s(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let u=r;if(r===e.RED&&(i===e.FLOAT&&(u=e.R32F),i===e.HALF_FLOAT&&(u=e.R16F),i===e.UNSIGNED_BYTE&&(u=e.R8),i===e.UNSIGNED_SHORT&&l&&(u=l.R16_EXT),i===e.SHORT&&l&&(u=l.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(u=e.R8UI),i===e.UNSIGNED_SHORT&&(u=e.R16UI),i===e.UNSIGNED_INT&&(u=e.R32UI),i===e.BYTE&&(u=e.R8I),i===e.SHORT&&(u=e.R16I),i===e.INT&&(u=e.R32I)),r===e.RG&&(i===e.FLOAT&&(u=e.RG32F),i===e.HALF_FLOAT&&(u=e.RG16F),i===e.UNSIGNED_BYTE&&(u=e.RG8),i===e.UNSIGNED_SHORT&&l&&(u=l.RG16_EXT),i===e.SHORT&&l&&(u=l.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(u=e.RG8UI),i===e.UNSIGNED_SHORT&&(u=e.RG16UI),i===e.UNSIGNED_INT&&(u=e.RG32UI),i===e.BYTE&&(u=e.RG8I),i===e.SHORT&&(u=e.RG16I),i===e.INT&&(u=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(u=e.RGB8UI),i===e.UNSIGNED_SHORT&&(u=e.RGB16UI),i===e.UNSIGNED_INT&&(u=e.RGB32UI),i===e.BYTE&&(u=e.RGB8I),i===e.SHORT&&(u=e.RGB16I),i===e.INT&&(u=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(u=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(u=e.RGBA16UI),i===e.UNSIGNED_INT&&(u=e.RGBA32UI),i===e.BYTE&&(u=e.RGBA8I),i===e.SHORT&&(u=e.RGBA16I),i===e.INT&&(u=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&l&&(u=l.RGB16_EXT),i===e.SHORT&&l&&(u=l.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(u=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(u=e.R11F_G11F_B10F)),r===e.RGBA){let t=c?ar:O.getTransfer(o);i===e.FLOAT&&(u=e.RGBA32F),i===e.HALF_FLOAT&&(u=e.RGBA16F),i===e.UNSIGNED_BYTE&&(u=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&l&&(u=l.RGBA16_EXT),i===e.SHORT&&l&&(u=l.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(u=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(u=e.RGB5_A1)}return(u===e.R16F||u===e.R32F||u===e.RG16F||u===e.RG32F||u===e.RGBA16F||u===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),u}function D(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,s(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function ne(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function re(e){let t=new WeakRef(e);r.get(e).__ref=t,y.add(t),b.register(e,t,t)}function k(e){let t=r.get(e).__ref;t!==void 0&&(y.delete(t),b.unregister(t))}function ie(e){A(e.target)}function ae(e){oe(e.target)}function A(e){e.removeEventListener(`dispose`,ie),k(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=g.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ce(e),Object.keys(i).length===0&&g.delete(n)}r.remove(e)}(e),e.isVideoTexture&&f.delete(e),e.isHTMLTexture&&p.delete(e)}function oe(t){t.removeEventListener(`dispose`,ae),k(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&A(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function ce(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=g.get(i);delete a[n.__cacheKey],o.memory.textures--}let le=0;function j(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;f.get(e)!==t&&(f.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)s(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)s(`WebGLRenderer: Texture marked for update but image is incomplete`);else{I(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function M(t,o){let c=r.get(t);t.version>0&&c.__version!==t.version?function(t,o,c){if(o.image.length!==6)return;let l=F(t,o),u=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+c);let d=r.get(u);if(u.version!==d.__version||l===!0){n.activeTexture(e.TEXTURE0+c);let t=O.getPrimaries(O.workingColorSpace),r=o.colorSpace===``?null:O.getPrimaries(o.colorSpace),f=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=o.isCompressedTexture||o.image[0].isCompressedTexture,m=o.image[0]&&o.image[0].isDataTexture,h=[];for(let e=0;e<6;e++)!p&&!m?h[e]=C(o.image[e],!0,i.maxCubemapSize):h[e]=m?o.image[e].image:o.image[e],h[e]=L(o,h[e]);let g=h[0],_=a.convert(o.format,o.colorSpace),v=a.convert(o.type),y=E(o.internalFormat,_,v,o.normalized,o.colorSpace),b=o.isVideoTexture!==!0,x=d.__version===void 0||l===!0,S=u.dataReady,w=ne(o,g),te;if(P(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(y=D(o.format===fr,o.type),x){if(b)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,y,g.width,g.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,g.width,g.height,0,_,v,null)}}else if(p){b&&x&&n.texStorage2D(e.TEXTURE_CUBE_MAP,w,y,g.width,g.height);for(let t=0;t<6;t++){te=h[t].mipmaps;for(let r=0;r<te.length;r++){let i=te[r];o.format===1023?b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,_,v,i.data):_===null?s(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b?S&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,_,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,i.data)}}}else{if(te=o.mipmaps,b&&x){te.length>0&&w++;let t=it(h[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,w,y,t.width,t.height)}for(let t=0;t<6;t++)if(m){b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,h[t].width,h[t].height,_,v,h[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,h[t].width,h[t].height,0,_,v,h[t].data);for(let r=0;r<te.length;r++){let i=te[r].image[t].image;b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,i.width,i.height,0,_,v,i.data)}}else{b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,_,v,h[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,_,v,h[t]);for(let r=0;r<te.length;r++){let i=te[r];b?S&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,_,v,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,_,v,i.image[t])}}}T(o)&&o.mipmapsAutoUpdate===!0&&ee(e.TEXTURE_CUBE_MAP),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(c,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture,e.TEXTURE0+o)}let N={[ct]:e.REPEAT,[dt]:e.CLAMP_TO_EDGE,[c]:e.MIRRORED_REPEAT},de={[ut]:e.NEAREST,[ot]:e.NEAREST_MIPMAP_NEAREST,[w]:e.NEAREST_MIPMAP_LINEAR,[rt]:e.LINEAR,[m]:e.LINEAR_MIPMAP_NEAREST,[_]:e.LINEAR_MIPMAP_LINEAR},fe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function P(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&lt(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=ut,s=s!==1003&&s!==1006&&a.mipmaps.length>0?ot:ut),e.texParameteri(n,e.TEXTURE_WRAP_S,N[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,N[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,N[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,de[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,de[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,fe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function F(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ie),re(n));let i=n.source,a=g.get(i);a===void 0&&(a={},g.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ce(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function pe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function I(t,o,c){let l=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(l=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(l=e.TEXTURE_3D);let u=F(t,o),d=o.source;n.bindTexture(l,t.__webglTexture,e.TEXTURE0+c);let f=r.get(d);if(d.version!==f.__version||u===!0){if(n.activeTexture(e.TEXTURE0+c),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=O.getPrimaries(O.workingColorSpace),r=o.colorSpace===``?null:O.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=C(o.image,!1,i.maxTextureSize);r=L(o,r);let m=a.convert(o.format,o.colorSpace),h=a.convert(o.type),g=E(o.internalFormat,m,h,o.normalized,o.colorSpace,o.isVideoTexture);P(l,o);let _,y=o.mipmaps,b=o.isVideoTexture!==!0,x=f.__version===void 0||u===!0,S=d.dataReady,w=ne(o,r);if(o.isDepthTexture)g=D(o.format===fr,o.type),x&&(b?n.texStorage2D(e.TEXTURE_2D,1,g,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,g,r.width,r.height,0,m,h,null));else if(o.isDataTexture){if(y.length>0){b&&x&&n.texStorage2D(e.TEXTURE_2D,w,g,y[0].width,y[0].height);for(let t=0,r=y.length;t<r;t++)_=y[t],b?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,m,h,_.data):n.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,m,h,_.data);o.generateMipmaps=!1}else b?(x&&n.texStorage2D(e.TEXTURE_2D,w,g,r.width,r.height),S&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=pe(n.start,r.width,4),c=pe(t.start,r.width,4);n.start<=i+1&&a===c&&pe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,m,h)):n.texImage2D(e.TEXTURE_2D,0,g,r.width,r.height,0,m,h,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){b&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,w,g,y[0].width,y[0].height,r.depth);for(let t=0,i=y.length;t<i;t++)if(_=y[t],o.format!==1023){if(m!==null){if(b){if(S){if(o.layerUpdates.size>0){let r=v(_.width,_.height,o.format,o.type);for(let i of o.layerUpdates){let a=_.data.subarray(i*r/_.data.BYTES_PER_ELEMENT,(i+1)*r/_.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,_.width,_.height,1,m,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,_.width,_.height,r.depth,m,_.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,g,_.width,_.height,r.depth,0,_.data,0,0)}else s(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else b?S&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,_.width,_.height,r.depth,m,h,_.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,g,_.width,_.height,r.depth,0,m,h,_.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{b&&x&&n.texStorage2D(e.TEXTURE_2D,w,g,y[0].width,y[0].height);for(let t=0,r=y.length;t<r;t++)_=y[t],o.format===1023?b?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,m,h,_.data):n.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,m,h,_.data):m===null?s(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):b?S&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,m,_.data):n.compressedTexImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,_.data)}}else if(o.isDataArrayTexture){if(b){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,w,g,r.width,r.height,r.depth),S){if(o.layerUpdates.size>0){let t=v(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,m,h,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,m,h,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,g,r.width,r.height,r.depth,0,m,h,r.data)}else if(o.isData3DTexture)b?(x&&n.texStorage3D(e.TEXTURE_3D,w,g,r.width,r.height,r.depth),S&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,m,h,r.data)):n.texImage3D(e.TEXTURE_3D,0,g,r.width,r.height,r.depth,0,m,h,r.data);else if(o.isFramebufferTexture){if(x){if(b)n.texStorage2D(e.TEXTURE_2D,w,g,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<w;r++)n.texImage2D(e.TEXTURE_2D,r,g,t,i,0,m,h,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),p.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of p)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(x||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(y.length>0){if(b&&x){let t=it(y[0]);n.texStorage2D(e.TEXTURE_2D,w,g,t.width,t.height)}for(let t=0,r=y.length;t<r;t++)_=y[t],b?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m,h,_):n.texImage2D(e.TEXTURE_2D,t,g,m,h,_);o.generateMipmaps=!1}else if(b){if(x){let t=it(r);n.texStorage2D(e.TEXTURE_2D,w,g,t.width,t.height)}S&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,m,h,r)}else n.texImage2D(e.TEXTURE_2D,0,g,m,h,r);T(o)&&o.mipmapsAutoUpdate===!0&&ee(l),f.__version=d.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function me(t,i,o,s,c,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=E(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);c===e.TEXTURE_3D||c===e.TEXTURE_2D_ARRAY?n.texImage3D(c,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(c,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),nt(i)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,c,h.__webglTexture,0,tt(i)):(c===e.TEXTURE_2D||c>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&c<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,c,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function he(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=D(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;nt(n)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,tt(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,tt(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],s=a.convert(o.format,o.colorSpace),c=a.convert(o.type),u=E(o.internalFormat,s,c,o.normalized,o.colorSpace);nt(n)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,tt(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,tt(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ge(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?M(i.depthTexture,0):j(i.depthTexture,0);let u=s.__webglTexture,d=tt(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)nt(i)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)nt(i)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function _e(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ge(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ge(i.__webglFramebuffer[0],t,0):ge(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),he(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),he(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let et=[];function tt(e){return Math.min(i.maxSamples,e.samples)}function nt(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function L(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(O.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&s(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):ue(`WebGLTextures: Unsupported texture color space:`,n)),t}function it(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(d.width=e.naturalWidth||e.width,d.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(d.width=e.displayWidth,d.height=e.displayHeight):(d.width=e.width,d.height=e.height),d}this.allocateTextureUnit=function(){let e=le;return e>=i.maxTextures&&s(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),le+=1,e},this.resetTextureUnits=function(){le=0},this.getTextureUnits=function(){return le},this.setTextureUnits=function(e){le=e},this.setTexture2D=j,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?I(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?I(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=M,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&me(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&_e(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,ae),re(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&nt(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=E(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=tt(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),he(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),P(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)me(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else me(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);T(i)?ee(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),P(c,a),me(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),T(a)&&ee(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),P(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)me(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else me(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);T(i)?ee(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&_e(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(T(a)&&a.mipmapsAutoUpdate===!0){let t=te(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),ee(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(nt(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),u===!0&&(et.length=0,et.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&et.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,et))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&u){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=me,this.useMultisampledRTT=nt,this.dispose=function(){for(let e of y){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?oe(t):A(t))}y.clear(),p.clear()}}function pp(e,t){return{convert:function(n,r=``){let i,a=O.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var mp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hp=`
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

}`,gp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new V(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new I({vertexShader:mp,fragmentShader:hp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new j(new tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_p=class extends oi{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,c=1,l=null,u=null,d=null,f=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,_=new gp,v={},y=t.getContextAttributes(),b=null,x=null,S=[],C=[],w=new W,ee=null,te=null,E=new ti;E.viewport=new g;let D=new ti;D.viewport=new g;let ne=[E,D],O=new T,re=null,k=null;function ie(e){let t=C.indexOf(e.inputSource);if(t===-1)return;let n=S[t];n!==void 0&&(n.update(e.inputSource,e.frame,l||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ae(){r.removeEventListener(`select`,ie),r.removeEventListener(`selectstart`,ie),r.removeEventListener(`selectend`,ie),r.removeEventListener(`squeeze`,ie),r.removeEventListener(`squeezestart`,ie),r.removeEventListener(`squeezeend`,ie),r.removeEventListener(`end`,ae),r.removeEventListener(`inputsourceschange`,A);for(let e=0;e<S.length;e++){let t=C[e];t!==null&&(C[e]=null,S[e].disconnect(t))}re=null,k=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(b),p=null,f=null,d=null,r=null,x=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(ee),e.setSize(w.width,w.height,!1),te!==null){let e=te.camera;e.fov=te.fov,e.zoom=te.zoom,e.updateProjectionMatrix(),te=null}n.dispatchEvent({type:`sessionend`})}function A(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=C.indexOf(n);r>=0&&(C[r]=null,S[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=C.indexOf(n);if(r===-1){for(let e=0;e<S.length;e++)if(e>=C.length){C.push(n),r=e;break}else if(C[e]===null){C[e]=n,r=e;break}if(r===-1)break}let i=S[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=S[e];return t===void 0&&(t=new ir,S[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=S[e];return t===void 0&&(t=new ir,S[e]=t),t.getGripSpace()},this.getHand=function(e){let t=S[e];return t===void 0&&(t=new ir,S[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&s(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&s(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(e){l=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&h&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(s){if((r=s)!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,ie),r.addEventListener(`selectstart`,ie),r.addEventListener(`selectend`,ie),r.addEventListener(`squeeze`,ie),r.addEventListener(`squeezestart`,ie),r.addEventListener(`squeezeend`,ie),r.addEventListener(`end`,ae),r.addEventListener(`inputsourceschange`,A),y.xrCompatible!==!0&&await t.makeXRCompatible(),ee=e.getPixelRatio(),e.getSize(w),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?fr:li,a=y.stencil?pi:cn);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new N(f.textureWidth,f.textureHeight,{format:on,type:mn,depthTexture:new ri(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new N(p.framebufferWidth,p.framebufferHeight,{format:on,type:mn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),ce.setContext(r),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),O.near=D.near=E.near=t,O.far=D.far=E.far=n,(re!==O.near||k!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),re=O.near,k=O.far),O.layers.mask=e.layers.mask|6,E.layers.mask=O.layers.mask&-5,D.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;oe(O,i);for(let e=0;e<a.length;e++)oe(a[e],i);O.projectionMatrix.copy(E.projectionMatrix),O.projectionMatrixInverse.copy(E.projectionMatrixInverse),te===null&&e.isPerspectiveCamera&&(te={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ci*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(f!==null||p!==null)return c},this.setFoveation=function(e){c=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(O)},this.getCameraTexture=function(e){return v[e]};let se=null,ce=new la;ce.setAnimationLoop(function(t,i){if(u=i.getViewerPose(l||a),m=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(x,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(x))}let o=ne[n];o===void 0&&(o=new ti,o.layers.enable(n),o.viewport=new g,ne[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new V,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<S.length;e++){let t=C[e],n=S[e];t!==null&&n!==void 0&&n.update(t,i,l||a)}se&&se(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){se=e},this.dispose=function(){}}},em=new ce,tm=new U;tm.set(-1,0,0,0,1,0,0,0,1);function nm(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(em.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(tm),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,te(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function rm(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)l(i[n],e,n)===!0&&(t=!0);return t}return l(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=u(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function u(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?s(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):s(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function d(t){let n=t.target;n.removeEventListener(`dispose`,d),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=u(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,d));let l=s.program;r.updateUBOMapping(n,l);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var im=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),am=null,om=class{constructor(e={}){let{canvas:t=nr(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:c=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:d=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:h=!1,outputBufferType:v=mn}=e;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);y=n.getContextAttributes().alpha}else y=a;let x=v,S=new Set([mr,ie,o]),C=new Set([mn,cn,u,pi,ea,et]),w=new Uint32Array(4),T=new Int32Array(4),te={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,D=null,ne=[],re=[],k=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,oe=!1,se=null,le=null,j=null,M=null;this._outputColorSpace=en;let de=0,fe=0,P=null,F=-1,pe=null,I=new g,me=new g,he=null,ge=new b(0),_e=0,tt=t.width,nt=t.height,it=1,at=null,ot=null,st=new g(0,0,tt,nt),ct=new g(0,0,tt,nt),lt=!1,ut=new _r,ft=new ur,pt=!1,mt=!1,ht=new ce,gt=new L,_t=new g,tn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nn=!1;function rn(){return P===null?it:1}let R=n;function on(e,n){return t.getContext(e,n)}let z,sn,B,ln,V,H,un,dn,pn,hn,gn,_n,er,tr,U,rr,ir,ar,or,sr,cr,lr,dr;try{let e={alpha:!0,depth:r,stencil:i,antialias:c,premultipliedAlpha:l,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:m};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,hr,!1),t.addEventListener(`webglcontextrestored`,gr,!1),t.addEventListener(`webglcontextcreationerror`,ei,!1),R===null){let t=`webgl2`;if((R=on(t,e))===null)throw on(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}fr()}catch(e){throw t.removeEventListener(`webglcontextlost`,hr,!1),t.removeEventListener(`webglcontextrestored`,gr,!1),t.removeEventListener(`webglcontextcreationerror`,ei,!1),ue(`WebGLRenderer: `+e.message),e}function fr(){z=new as(R),z.init(),cr=new pp(R,z),sn=new uo(R,z,e,cr),B=new dp(R,z),sn.reversedDepthBuffer&&h&&B.buffers.depth.setReversed(!0),le=R.createFramebuffer(),j=R.createFramebuffer(),M=R.createFramebuffer(),ln=new cs(R),V=new uf,H=new fp(R,z,B,V,sn,cr,ln),un=new is(A),dn=new ua(R),lr=new co(R,dn),pn=new os(R,dn,ln,lr),hn=new us(R,pn,dn,lr,ln),ar=new ls(R,sn,H),U=new fo(V),gn=new lf(A,un,z,sn,lr,U),_n=new nm(A,V),er=new mf,tr=new np(z),ir=new so(A,un,B,hn,y,l),rr=new up(A,hn,sn),dr=new rm(R,ln,sn,B),or=new lo(R,z,ln),sr=new ss(R,z,ln),ln.programs=gn.programs,A.capabilities=sn,A.extensions=z,A.properties=V,A.renderLists=er,A.shadowMap=rr,A.state=B,A.info=ln}x!==1009&&(k=new fs(x,t.width,t.height,c,r,i));let pr=new _p(A,R);function hr(e){e.preventDefault(),ae(`WebGLRenderer: Context Lost.`),oe=!0}function gr(){ae(`WebGLRenderer: Context Restored.`),oe=!1;let e=ln.autoReset,t=rr.enabled,n=rr.autoUpdate,r=rr.needsUpdate,i=rr.type;fr(),ln.autoReset=e,rr.enabled=t,rr.autoUpdate=n,rr.needsUpdate=r,rr.type=i}function ei(e){ue(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ti(e){let t=e.target;t.removeEventListener(`dispose`,ti),function(e){(function(e){let t=V.get(e).programs;t!==void 0&&(t.forEach(function(e){gn.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&gn.releaseShaderCache(e)})(e),V.remove(e)}(t)}function ni(e,t,n,r){se!==null&&e.isNodeMaterial&&se.setObject(r,e),pt===!0&&U.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,mi(e,t,r),e.side=0,e.needsUpdate=!0,mi(e,t,r),e.side=2):mi(e,t,r)}this.xr=pr,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=z.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=z.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return it},this.setPixelRatio=function(e){e!==void 0&&e!==it&&(it=e,this.setSize(tt,nt,!1))},this.getSize=function(e){return e.set(tt,nt)},this.setSize=function(e,n,r=!0){pr.isPresenting?s(`WebGLRenderer: Can't change size while VR device is presenting.`):(tt=e,nt=n,t.width=Math.floor(e*it),t.height=Math.floor(n*it),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(tt*it,nt*it).floor()},this.setDrawingBufferSize=function(e,n,r){tt=e,nt=n,it=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(x===1009)ue(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){s(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}k.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(I)},this.getViewport=function(e){return e.copy(st)},this.setViewport=function(e,t,n,r){e.isVector4?st.set(e.x,e.y,e.z,e.w):st.set(e,t,n,r),B.viewport(I.copy(st).multiplyScalar(rn()).round())},this.getScissor=function(e){return e.copy(ct)},this.setScissor=function(e,t,n,r){e.isVector4?ct.set(e.x,e.y,e.z,e.w):ct.set(e,t,n,r),B.scissor(me.copy(ct).multiplyScalar(rn()).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(e){B.setScissorTest(lt=e)},this.setOpaqueSort=function(e){at=e},this.setTransparentSort=function(e){ot=e},this.getClearColor=function(e){return e.copy(ir.getClearColor())},this.setClearColor=function(){ir.setClearColor(...arguments)},this.getClearAlpha=function(){return ir.getClearAlpha()},this.setClearAlpha=function(){ir.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(P!==null){let t=P.texture.format;e=S.has(t)}if(e){let e=P.texture.type,t=C.has(e),n=ir.getClearColor(),r=ir.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(w[0]=i,w[1]=a,w[2]=o,w[3]=r,R.clearBufferuiv(R.COLOR,0,w)):(T[0]=i,T[1]=a,T[2]=o,T[3]=r,R.clearBufferiv(R.COLOR,0,T))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),se=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,hr,!1),t.removeEventListener(`webglcontextrestored`,gr,!1),t.removeEventListener(`webglcontextcreationerror`,ei,!1),k!==null&&k.dispose(),ir.dispose(),er.dispose(),tr.dispose(),H.dispose(),V.dispose(),un.dispose(),hn.dispose(),pn.dispose(),lr.dispose(),dr.dispose(),gn.dispose(),pr.dispose(),pr.removeEventListener(`sessionstart`,ii),pr.removeEventListener(`sessionend`,ai),oi.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=tn);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=tn),H.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=P===null?A.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:O.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=un.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(h=A.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=V.get(r),y=D.state.lights;if(pt===!0&&(mt===!0||e!==pe)){let t=e===pe&&r.id===F;U.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==U.numPlanes||v.numIntersection!==U.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===fi(D.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?function(e,t,n,r,i){let a=V.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=mi(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):mi(r,t,i),se&&r.isNodeMaterial&&se.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),ne=v.uniforms;if(B.useProgram(S.program)&&(T=w=C=!0),r.id!==F&&(F=r.id,w=!0),C||pe!==e){B.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(R,`projectionMatrix`,e.projectionMatrix),E.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(R,gt.setFromMatrixPosition(e.matrixWorld)),sn.logarithmicDepthBuffer&&E.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),pe!==e&&(pe=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(R,`sunShadowMap`,y.state.sunShadowMap,H),y.state.directionalShadowMap.length>0&&E.setValue(R,`directionalShadowMap`,y.state.directionalShadowMap,H),y.state.spotShadowMap.length>0&&E.setValue(R,`spotShadowMap`,y.state.spotShadowMap,H),y.state.pointShadowMap.length>0&&E.setValue(R,`pointShadowMap`,y.state.pointShadowMap,H)),i.isSkinnedMesh){E.setOptional(R,i,`bindMatrix`),E.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(R,`boneTexture`,e.boneTexture,H))}i.isBatchedMesh&&(E.setOptional(R,i,`batchingTexture`),E.setValue(R,`batchingTexture`,i._matricesTexture,H),E.setOptional(R,i,`batchingIdTexture`),E.setValue(R,`batchingIdTexture`,i._indirectTexture,H),E.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(R,`batchingColorTexture`,i._colorsTexture,H));let re=n.morphAttributes;if((re.position!==void 0||re.normal!==void 0||re.color!==void 0)&&ar.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(ne.envMapIntensity.value=t.environmentIntensity),ne.dfgLUT!==void 0&&(ne.dfgLUT.value=(am===null&&(am=new fn(im,16,16,ee,an),am.name=`DFG_LUT`,am.minFilter=rt,am.magFilter=rt,am.wrapS=dt,am.wrapT=dt,am.generateMipmaps=!1,am.needsUpdate=!0),am)),w){if(E.setValue(R,`toneMappingExposure`,A.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(ne,T),a&&r.fog===!0&&_n.refreshFogUniforms(ne,a),_n.refreshMaterialUniforms(ne,r,it,nt,D.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=te,t=0;for(let n of D.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;ne.probesSH.value=e.textures,ne.probesMin.value=e.min,ne.probesMax.value=e.max,ne.probesResolution.value=e.resolution,ne.probesIntensity.value=e.intensity}td.upload(R,hi(v),ne,H)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(td.upload(R,hi(v),ne,H),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(R,`center`,i.center),E.setValue(R,`modelViewMatrix`,i.modelViewMatrix),E.setValue(R,`normalMatrix`,i.normalMatrix),E.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];dr.update(n,S),dr.bind(n,S)}}return S}(e,t,n,r,i);B.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=pn.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;lr.setup(i,r,s,n,c);let h,g=or;if(c!==null&&(h=dn.get(c),(g=sr).setIndex(h)),i.isMesh)r.wireframe===!0?(B.setLineWidth(r.wireframeLinewidth*rn()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),B.setLineWidth(e*rn()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(z.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?dn.get(c).bytesPerElement:1,o=V.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),se!==null&&se.renderStart(e,t,n),D=tr.get(n),D.init(t),re.push(D),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(D.pushLight(e),e.castShadow&&D.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(D.pushLight(e),e.castShadow&&D.pushShadow(e))}),D.setupLights(),se!==null&&se.updateLights(D.state.lightsArray),mt=this.localClippingEnabled,(pt=U.init(this.clippingPlanes,mt))===!0&&U.setGlobalState(this.clippingPlanes,t),se!==null&&rr.render(D.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ni(o,n,t,e),r.add(o)}else ni(i,n,t,e),r.add(i)}}),D=re.pop(),se!==null&&se.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=V.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}z.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ri=null;function ii(){oi.stop()}function ai(){oi.start()}let oi=new la;function si(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)D.pushLight(e),e.castShadow&&D.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ft:ut;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&_t.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ht);let i=hn.update(e),a=e.material;a.visible&&E.push(e,i,a,n,_t.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ft:ut;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=hn.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),_t.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),_t.copy(e.boundingSphere.center)),_t.applyMatrix4(e.matrixWorld).applyMatrix4(ht)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&E.push(e,i,c,n,_t.z,s,t)}}else a.visible&&E.push(e,i,a,n,_t.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)si(i[e],t,n,r)}function ci(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;D.setupLightsView(n),pt===!0&&U.setGlobalState(A.clippingPlanes,n),r&&B.viewport(I.copy(r)),i.length>0&&ui(i,t,n),a.length>0&&ui(a,t,n),o.length>0&&ui(o,t,n),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function li(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[r.id]===void 0){let e=z.has(`EXT_color_buffer_half_float`)||z.has(`EXT_color_buffer_float`);D.state.transmissionRenderTarget[r.id]=new N(1,1,{generateMipmaps:!0,type:e?an:mn,minFilter:_,samples:Math.max(4,sn.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:O.workingColorSpace})}let a=D.state.transmissionRenderTarget[r.id],o=r.viewport||I;a.setSize(o.z*A.transmissionResolutionScale,o.w*A.transmissionResolutionScale);let s=A.getRenderTarget(),c=A.getActiveCubeFace(),l=A.getActiveMipmapLevel();A.setRenderTarget(a),A.getClearColor(ge),(_e=A.getClearAlpha())<1&&A.setClearColor(0xffffff,.5),A.clear(),nn&&ir.render(n);let u=A.toneMapping;A.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),D.setupLightsView(r),pt===!0&&U.setGlobalState(A.clippingPlanes,r),ui(e,n,r),H.updateMultisampleRenderTarget(a),H.updateRenderTargetMipmap(a),z.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,di(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(H.updateMultisampleRenderTarget(a),H.updateRenderTargetMipmap(a))}A.setRenderTarget(s,c,l),A.setClearColor(ge,_e),d!==void 0&&(r.viewport=d),A.toneMapping=u}function ui(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&di(o,t,n,s,l,c)}}function di(e,t,n,r,i,a){se!==null&&i.isNodeMaterial&&se.setObject(e,i),e.onBeforeRender(A,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(A,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=2):A.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(A,t,n,r,i,a)}function fi(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function mi(e,t,n){t.isScene!==!0&&(t=tn);let r=V.get(e),i=D.state.lights,a=D.state.shadowsArray,o=i.state.version,s=gn.getParameters(e,i.state,a,t,n,D.state.lightProbeGridArray),c=gn.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=un.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ti),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return W(e,s),d}else s.uniforms=gn.getUniforms(e),se!==null&&e.isNodeMaterial&&se.build(e,n,s),e.onBeforeCompile(s,A),d=gn.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=U.uniform),W(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=fi(D.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function hi(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=td.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function W(e,t){let n=V.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function gi(e){let t=V.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=sn.textureFormatReadable(e.format),t.__typeReadable=sn.textureTypeReadable(e.type)),t}oi.setAnimationLoop(function(e){ri&&ri(e)}),typeof self<`u`&&oi.setContext(self),this.setAnimationLoop=function(e){ri=e,pr.setAnimationLoop(e),e===null?oi.stop():oi.start()},pr.addEventListener(`sessionstart`,ii),pr.addEventListener(`sessionend`,ai),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){ue(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(oe===!0)return;se!==null&&se.renderStart(e,t);let n=pr.enabled===!0&&pr.isPresenting===!0,r=k!==null&&(P===null||n)&&k.begin(A,P);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),pr.enabled===!0&&pr.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(pr.cameraAutoUpdate===!0&&pr.updateCamera(t),t=pr.getCamera()),e.isScene===!0&&e.onBeforeRender(A,e,t,P),D=tr.get(e,re.length),D.init(t),D.state.textureUnits=H.getTextureUnits(),re.push(D),ht.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ft.setFromArrayCamera(t):ut.setFromProjectionMatrix(ht,p,t.reversedDepth),mt=this.localClippingEnabled,pt=U.init(this.clippingPlanes,mt),E=er.get(e,ne.length),E.init(),ne.push(E),this.info.render.frame++,pr.enabled===!0&&pr.isPresenting===!0){let e=A.xr.getDepthSensingMesh();e!==null&&si(e,t,-1/0,A.sortObjects)}si(e,t,0,A.sortObjects),E.finish(),se!==null&&se.updateLights(D.state.lightsArray),A.sortObjects===!0&&E.sort(at,ot),(nn=pr.enabled===!1||pr.isPresenting===!1||pr.hasDepthSensing()===!1)&&ir.addToRenderList(E,e),this.info.autoReset===!0&&this.info.reset(),pt===!0&&U.beginShadows();let i=D.state.shadowsArray;if(rr.render(i,e,t),pt===!0&&U.endShadows(),(r&&k.hasRenderPass())===!1){let n=E.opaque,r=E.transmissive;if(D.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)li(n,r,e,i[t]);nn&&ir.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];ci(E,e,n,n.viewport)}}else r.length>0&&li(n,r,e,t),nn&&ir.render(e),ci(E,e,t)}P!==null&&fe===0&&(H.updateMultisampleRenderTarget(P),H.updateRenderTargetMipmap(P)),r&&k.end(A),e.isScene===!0&&e.onAfterRender(A,e,t),lr.resetDefaultState(),F=-1,pe=null,re.pop(),re.length>0?(D=re[re.length-1],H.setTextureUnits(D.state.textureUnits),pt===!0&&U.setGlobalState(A.clippingPlanes,D.state.camera)):D=null,ne.pop(),E=ne.length>0?ne[ne.length-1]:null,se!==null&&se.renderEnd()},this.getActiveCubeFace=function(){return de},this.getActiveMipmapLevel=function(){return fe},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(e,t,n){let r=V.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),V.get(e.texture).__webglTexture=t,V.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=V.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){P=e,de=t,fe=n;let r=null,i=!1,a=!1;if(e){let o=V.get(e);if(o.__useDefaultFramebuffer!==void 0){B.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),I.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest,B.viewport(I),B.scissor(me),B.setScissorTest(he),F=-1;return}if(o.__webglFramebuffer===void 0)H.setupRenderTarget(e);else if(o.__hasExternalTextures)H.rebindTextures(e,V.get(e.texture).__webglTexture,V.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&V.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);H.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=V.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&H.useMultisampledRTT(e)===!1?V.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,I.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest}else I.copy(st).multiplyScalar(it).round(),me.copy(ct).multiplyScalar(it).round(),he=lt;if(n!==0&&(r=le),B.bindFramebuffer(R.FRAMEBUFFER,r)&&B.drawBuffers(e,r),B.viewport(I),B.scissor(me),B.setScissorTest(he),i){let r=V.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=V.get(e.textures[r]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=V.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}F=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){ue(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=B.getBoundFramebuffer(R.READ_FRAMEBUFFER);B.bindFramebuffer(R.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=gi(o);if(u.__formatReadable===!1){ue(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){ue(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,cr.convert(c),cr.convert(l),a)}finally{B.bindFramebuffer(R.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=B.getBoundFramebuffer(R.READ_FRAMEBUFFER);B.bindFramebuffer(R.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let f=gi(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,cr.convert(u),cr.convert(d),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),B.bindFramebuffer(R.READ_FRAMEBUFFER,o);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await ia(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(p),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;H.setTexture2D(e,0),B.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),B.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=cr.convert(t.format),_=cr.convert(t.type),v;t.isData3DTexture?(H.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(H.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(H.setTexture2D(t,0),v=R.TEXTURE_2D),B.activeTexture(R.TEXTURE0),B.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),B.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),B.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=B.getParameter(R.UNPACK_ROW_LENGTH),b=B.getParameter(R.UNPACK_IMAGE_HEIGHT),x=B.getParameter(R.UNPACK_SKIP_PIXELS),S=B.getParameter(R.UNPACK_SKIP_ROWS),C=B.getParameter(R.UNPACK_SKIP_IMAGES);B.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),B.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),B.pixelStorei(R.UNPACK_SKIP_PIXELS,l),B.pixelStorei(R.UNPACK_SKIP_ROWS,u),B.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=V.get(e),r=V.get(t),h=V.get(n.__renderTarget),g=V.get(r.__renderTarget);B.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),B.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,V.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,V.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);B.bindFramebuffer(R.READ_FRAMEBUFFER,null),B.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||V.has(e)){let n=V.get(e),r=V.get(t);B.bindFramebuffer(R.READ_FRAMEBUFFER,j),B.bindFramebuffer(R.DRAW_FRAMEBUFFER,M);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);B.bindFramebuffer(R.READ_FRAMEBUFFER,null),B.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);B.pixelStorei(R.UNPACK_ROW_LENGTH,y),B.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),B.pixelStorei(R.UNPACK_SKIP_PIXELS,x),B.pixelStorei(R.UNPACK_SKIP_ROWS,S),B.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),B.unbindTexture()},this.initRenderTarget=function(e){V.get(e).__webglFramebuffer===void 0&&H.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?H.setTextureCube(e,0):e.isData3DTexture?H.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?H.setTexture2DArray(e,0):H.setTexture2D(e,0),B.unbindTexture()},this.resetState=function(){de=0,fe=0,P=null,B.reset(),lr.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return p}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=O._getDrawingBufferColorSpace(e),t.unpackColorSpace=O._getUnpackColorSpace()}},sm=class extends rn{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new k;e.deleteAttribute(`uv`);let t=new aa({side:1}),n=new aa,r=new gt(0xffffff,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new j(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new B(e,n,6),o=new pt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new j(e,cm(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new j(e,cm(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new j(e,cm(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new j(e,cm(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new j(e,cm(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new j(e,cm(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function cm(e){return new A({color:0,emissive:0xffffff,emissiveIntensity:e})}var lm={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},um=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},dm=new x(-1,1,1,-1,0,1),fm=new class extends ra{constructor(){super(),this.setAttribute(`position`,new fi([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new fi([0,2,0,0,2,0],2))}},pm=class{constructor(e){this._mesh=new j(fm,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,dm)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},mm=class extends um{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof I?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=gn.clone(e.uniforms),this.material=new I({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new pm(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},hm=class extends um{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},gm=class extends um{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},_m=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new W);this._width=n.width,this._height=n.height,t=new N(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:an}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new mm(lm),this.copyPass.material.blending=0,this.timer=new di}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}hm!==void 0&&(r instanceof hm?n=!0:r instanceof gm&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new W);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},eh=class extends um{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new b}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},th={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new b(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`},nh=class e extends um{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new W(256,256):new W(e.x,e.y),this.clearColor=new b(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new N(i,a,{type:an,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new N(i,a,{type:an,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new N(i,a,{type:an,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=th;this.highPassUniforms=gn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new I({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new W(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=gn.clone(lm.uniforms),this.blendMaterial=new I({uniforms:this.copyUniforms,vertexShader:lm.vertexShader,fragmentShader:lm.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new b,this._oldClearAlpha=1,this._basic=new F,this._fsQuad=new pm(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new W(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?t.setRenderTarget(null):t.setRenderTarget(r),this._fsQuad.render(t),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new I({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new W(.5,.5)},direction:{value:new W(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new I({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};nh.BlurDirectionX=new W(1,0),nh.BlurDirectionY=new W(0,1);var rh={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`},ih=class extends um{constructor(){super(),this.isOutputPass=!0,this.uniforms=gn.clone(rh.uniforms),this.material=new he({name:rh.name,uniforms:this.uniforms,vertexShader:rh.vertexShader,fragmentShader:rh.fragmentShader}),this._fsQuad=new pm(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},O.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},ah=(e,t,n)=>{let r=G[e];r.split(t).length===2?G[e]=r.replace(t,()=>n):console.warn(`Lighting shortcut not applied: ${e}`)};ah(`lights_fragment_begin`,/(pointLight = pointLights\[ i \];[\s\S]*?)(RE_Direct\([^;]*;)/.exec(G.lights_fragment_begin)?.[0]||`?`,(/(pointLight = pointLights\[ i \];[\s\S]*?)(RE_Direct\([^;]*;)/.exec(G.lights_fragment_begin)||[]).slice(1).join(`if ( directLight.visible ) `)),ah(`lights_pars_begin`,`vec3 lVector = pointLight.position - geometryPosition;`,`vec3 lVector = pointLight.position - geometryPosition; if ( dot( lVector, lVector ) > pointLight.distance * pointLight.distance ) { light.color = vec3( 0.0 ); light.direction = vec3( 0.0, 1.0, 0.0 ); light.visible = false; return; }`),ah(`lights_fragment_maps`,`vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );`,`#ifdef FAST
			vec3 iblRadiance = metalnessFactor > 0.5 ? getIBLRadiance( geometryViewDir, geometryNormal, material.roughness ) : envIrradiance * RECIPROCAL_PI;
		#else
			vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif`),ah(`lights_fragment_maps`,`irradiance += getIBLIrradiance( geometryNormal );`,`vec3 envIrradiance = getIBLIrradiance( geometryNormal ); irradiance += envIrradiance;`);var oh={value:4};function sh(e,t){oh.value=t?3:4,e.traverse(e=>{for(let n of[e.material].flat())n?.isMeshStandardMaterial&&!!n.defines.FAST!==t&&(t?n.defines.FAST=1:delete n.defines.FAST,n.needsUpdate=!0)})}var ch=[{dpr:1.5,px:9e6,fancy:!0,shadow:2048,every:1},{dpr:1,px:21e5,fancy:!0,shadow:2048,every:2},{dpr:1,px:16e5,fancy:!1,shadow:1024,every:3},{dpr:1,px:1e6,fancy:!1,shadow:1024,every:4},{dpr:1,px:62e4,fancy:!1,shadow:1024,every:8},{dpr:1,px:36e4,fancy:!1,shadow:512,every:12}],lh=ch.length-1,uh=e=>/swiftshader|llvmpipe|basic render|software/i.test(e),dh=class{#e=0;#t=0;#n=3;#r=0;#i=0;#a=0;#o=0;#s=0;#c=0;#l=[];loading=!1;constructor(e,t,n=0){this.tier=e,this.change=t,this.top=n}rest(e=2){this.#n=Math.max(this.#n,e),this.#e=this.#t=this.#l.length=this.#c=0}#u(e){this.tier=Math.max(0,Math.min(lh,e)),this.#r=0,this.#n=1.2,this.change(this.tier)}tick(e){if(e>.5||this.loading)return;if(this.#s>0&&(this.#s-=e),this.#n>0){this.#n-=e;return}if(this.#e+=e,this.#t++,this.#l.push(e),this.#e<1.5)return;let t=this.#l.sort((e,t)=>e-t).slice(0,Math.ceil(this.#t*.88)),n=t.reduce((e,t)=>e+t,0)/t.length;this.#e=this.#t=this.#l.length=0;let r=this.tier<2?.02:.025;if(!(n>r&&n<.07&&++this.#c<2)){if(this.#c=0,this.#i&&(this.#a=n>this.#i*.93&&n>r?this.#a+1:0,this.#i=0,this.#a>=2))this.#a=0,this.#s=60,this.#u(this.tier-2);else if(n>r){if(this.#r=0,this.#o){this.top=this.tier+1,this.#o=0,this.#u(this.tier+1);return}this.tier<lh&&this.#s<=0&&(this.#i=n,this.#u(this.tier+1))}else this.#o&&++this.#o>6&&(this.#o=0),this.#r=n>.02?0:this.#r+1.5,this.#r>10&&this.tier>this.top&&(this.#u(this.tier-1),this.#o=1)}}},fh=typeof matchMedia==`function`&&(matchMedia(`(hover: none) and (pointer: coarse)`).matches||/iPhone|iPad|iPod|Android/.test(navigator.userAgent)),ph=(e,t)=>fh?t:e,mh=typeof document==`object`&&fh&&!document.fullscreenEnabled&&/iPhone|iPod/.test(navigator.userAgent)&&!navigator.standalone&&!matchMedia(`(display-mode: standalone)`).matches,{smoothstep:hh,lerp:gh,clamp:_h}=a,eg={up:19.75,for:10.5},tg={zenith:[.12,.36,.78],horizon:[.6,.78,.95],low:[.45,.6,.76],cloud:[1,1,1],warm:[.1,.08,.04],sun:[1,.88,.7],power:1.3,sky:[.82,.9,1],ground:[.61,.48,.31],fill:.62,env:.34,shallow:[.16,.72,.7],deep:[.02,.27,.46],foam:[.95,.98,1],stars:0,glow:0,room:[1,1,1]},ng={zenith:[.13,.27,.58],horizon:[.86,.6,.4],low:[.55,.42,.36],cloud:[1,.72,.48],warm:[.75,.36,.08],sun:[1,.6,.27],power:1.5,sky:[.75,.68,.72],ground:[.55,.38,.24],fill:.5,env:.26,shallow:[.2,.52,.5],deep:[.05,.18,.32],foam:[1,.86,.7],stars:0,glow:.3,room:[1,.96,.9]},rg={zenith:[.07,.1,.3],horizon:[.72,.28,.2],low:[.3,.16,.18],cloud:[.85,.32,.26],warm:[.95,.27,.04],sun:[1,.36,.14],power:.95,sky:[.5,.4,.58],ground:[.32,.2,.2],fill:.42,env:.17,shallow:[.15,.26,.32],deep:[.05,.09,.2],foam:[.85,.55,.5],stars:.05,glow:.8,room:[.96,.9,.86]},ig={zenith:[.02,.032,.12],horizon:[.16,.1,.2],low:[.07,.055,.12],cloud:[.13,.09,.17],warm:[.3,.09,.05],sun:[.55,.6,1],power:0,sky:[.3,.34,.66],ground:[.12,.12,.2],fill:.4,env:.1,shallow:[.05,.12,.19],deep:[.015,.035,.09],foam:[.3,.3,.42],stars:.5,glow:1,room:[.9,.88,.88]},ag={zenith:[.004,.008,.032],horizon:[.02,.036,.085],low:[.01,.018,.045],cloud:[.028,.04,.075],warm:[0,0,0],sun:[.55,.68,1],power:.5,sky:[.26,.38,.8],ground:[.08,.11,.2],fill:.34,env:.07,shallow:[.015,.06,.1],deep:[.004,.014,.04],foam:[.16,.21,.32],stars:1,glow:1,room:[.88,.87,.9]},og=[[0,ag],[5,ag],[6,ig],[6.75,rg],[7.5,ng],[8.75,tg],[16.75,tg],[18.5,ng],[19.25,rg],[20,ig],[21,ag],[24,ag]],sg=Object.keys(tg),cg=e=>(e%24+24)%24;function lg(e){let t=(cg(e)-6.75)/12.5*Math.PI;return dg([Math.cos(t)*.85,Math.sin(t),.53])}function ug(e){let t=cg(e-eg.up);t>17.25&&(t-=24);let n=t/eg.for*Math.PI;return dg([Math.cos(n)*.8,Math.sin(n)*.62,.62])}var dg=e=>{let t=Math.hypot(...e);return e.map(e=>e/t)},fg=()=>({value:new L}),pg={zenith:fg(),horizon:fg(),low:fg(),cloud:fg(),warm:fg(),sunDir:fg(),moonDir:fg(),stars:{value:0},shallow:fg(),deep:fg(),foam:fg(),shine:fg(),shineDir:fg()};pg.horizon,pg.zenith,new b(1,1,1),function(e,t={}){let n=cg(e),r=1;for(;og[r][0]<n;)r++;let[i,a]=og[r-1],[o,s]=og[r],c=(n-i)/(o-i),l=c*c*(3-2*c);for(let e of sg){let n=a[e],r=s[e];if(typeof n==`number`)t[e]=n+(r-n)*l;else{let i=t[e]||=[0,0,0];for(let e=0;e<3;e++)i[e]=n[e]+(r[e]-n[e])*l}}return t.sunDir=lg(n),t.moonDir=ug(n),t.lightDir=function(e){e=cg(e);let t=e>=6&&e<20?lg(e):ug(e);return dg([t[0],Math.max(t[1],.34),t[2]])}(n),t}(12),a.lerp,new L(4,30,3);var mg=`
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
uniform int layers;
float fbm(vec2 p){ float a=.5, s=0.; for(int i=0;i<layers;i++){ s+=a*noise(p); p=p*2.03+7.1; a*=.5; } return s; }`,hg={value:0},gg=(e,t,n={},r={})=>new I({vertexShader:`uniform float t;
`+e,fragmentShader:`uniform float t;
`+mg+t.replace(/}\s*$/,`
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`),uniforms:{t:hg,layers:oh,...n},...r});new b(`#c0121c`);var _g=L,e_=[`KeyW`,`KeyA`,`KeyS`,`KeyD`,`Space`],t_=e=>Math.round(e*100)/100,n_=1.66,r_=.74;function i_(e,t,n,r=()=>!1,i=2.7){let a=null,o=.8;for(let s of e){let e=s.x-t.x,c=s.z-t.z;if(e>i||e<-i||c>i||c<-i)continue;let l=s.y+.15-t.y,u=Math.hypot(e,l,c);if(u>i)continue;let d=(e*n.x+l*n.y+c*n.z)/u;d>o&&!r(s)&&(o=d,a=s)}return a}var a_=class{on=null;near=null;#e=0;#t=null;#n=!1;#r=new Map;#i=new _g;#a=new _g;constructor(e,{walls:t,floor:n}){Object.assign(this,{world:e,walls:t,floor:n,list:nt});let r=this;e.interact.push({get at(){let e=r.near;return e?r.#a.set(e.x,e.y+.2,e.z):r.#a.set(0,-99,0)},reach:3,aim:.78,get label(){return r.near?.label||`Sit down`},when:()=>r.on||e.chair.on?!1:(r.near=i_(r.list,e.camera.position,e.camera.getWorldDirection(r.#i),e=>r.taken(e)),!!r.near),use:()=>r.sit(r.near)})}taken(e){for(let t of this.#r.values())if(Math.hypot(t[0]-e.x,t[2]-e.z)<.35&&Math.abs(t[1]-e.y)<.4)return!0;return!1}get zoom(){return this.on?.zoom||0}sit(e){let{world:t}=this,n=t.player;e&&!this.on&&(this.#t={x:n.x,y:n.y,z:n.z},this.on=e,this.#e=0,Object.assign(n,{x:e.x,z:e.z,y:e.zoom?e.y-n_:e.y+r_-n_,vx:0,vz:0,vy:0,ground:!0,yaw:e.yaw,pitch:e.pitch??-.05}),t.play(`wood`,.2),e.zoom||t.emit({k:`seat`,p:[e.x,e.y,e.z,e.yaw].map(t_)}),this.#n||(this.#n=!0,t.toast(e.zoom?ph(`Look around with the mouse. Walk to step away.`,`Drag to look around. Tap Step away when you are done.`):ph(`Walk to stand up.`,`Tap Stand up when you are done.`),3)))}stand(e=!0){let t=this.on,n=this.world.player,r=this.#t;if(!t)return;if(this.on=null,t.zoom||this.world.emit({k:`seat`,p:null}),!e){n.y=Math.max(n.y,this.floor(n.x,n.z,n.y+1));return}let i={x:t.x-Math.sin(t.yaw)*.95,z:t.z-Math.cos(t.yaw)*.95,y:r.y},a=this.floor(i.x,i.z,r.y),o=!t.zoom&&Math.abs(a-r.y)<.35&&!f(this.walls(),{...i},.34);Object.assign(n,o?{x:i.x,z:i.z,y:a}:r,{vx:0,vz:0,vy:0,ground:!0})}seated(e,t,n){let r=this.on;return r?Math.hypot(e.x-r.x,e.z-r.z)>.5?(this.stand(!1),!1):(this.#e+=n,this.#e>.35&&(e_.some(e=>t.has(e))||this.world.stick?.())?(this.stand(),!1):(e.vx=e.vz=0,!0)):!1}other(e,t){if(!t.p){this.gone(e.id);return}let n=this.on;this.#r.set(e.id,t.p),n&&!n.zoom&&this.taken(n)&&e.id<this.world.myId()&&(this.stand(),this.world.toast(`${e.name} got to that seat first.`))}gone(e){this.#r.delete(e)}hello(){let e=this.on;e&&!e.zoom&&this.world.emit({k:`seat`,p:[e.x,e.y,e.z,e.yaw].map(t_)})}friends(e){for(let[t,n]of this.#r){let r=e.get(t);if(!r||Math.hypot(r.to[0]-n[0],r.to[2]-n[2])>1)continue;let i=r.f,a=r.r;a.position.set(n[0],n[1]+.12,n[2]),a.rotation.set(0,n[3],0);for(let e of[i.LL,i.RL])e[0].rotation.set(1.5,0,0),e[1].rotation.x=-1.45;for(let[e,t]of[[i.L,-.14],[i.R,.14]])e[0].rotation.set(.5,0,t),e[1].rotation.x=.75;r.high=1.05}}},o_={magout:[[0,.33]],magin:[[.35,.42]],bolt:[[.79,.42]],dry:[[1.23,.146],[1.396,.145]],rifle:[[1.561,.5],[2.081,.5],[2.601,.5]],magdrop:[[3.121,.42]],glock:[[3.561,.42],[4.001,.42],[4.441,.42]],gmagout:[[4.881,.24]],gmagin:[[5.141,.42]],gslide:[[5.581,.34]]},s_={magout:.55,magin:.6,bolt:.75,magdrop:.4,dry:.4,rifle:.7,glock:.62,gmagout:.45,gmagin:.5,gslide:.65},c_=[`rifle`,`glock`],l_=class{constructor(e){this.volume=e}start(){if(this.c){this.c.resume();return}navigator.audioSession&&(navigator.audioSession.type=`playback`);try{this.c=new AudioContext}catch{return}addEventListener(`pointerup`,()=>{this.c.state!==`running`&&this.c.resume()},!0);let e=(this.noise=this.c.createBuffer(1,this.c.sampleRate,this.c.sampleRate)).getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}#e=null;#t=null;async loadGun(){if(!(!this.c||this.#e)){this.#e=`soon`;try{this.#e=await this.c.decodeAudioData(await(await fetch(new URL(`/play/assets/gun-Bi1Ss4ye.wav`,``+import.meta.url))).arrayBuffer())}catch{this.#e=null}}}#n(e,t){let{c:n}=this,r=this.#e;if(!r?.duration)return;let i=o_[e],[a,o]=i[Math.floor(Math.random()*i.length)],s=n.createBufferSource(),c=n.createGain();if(s.buffer=r,s.playbackRate.value=.97+Math.random()*.06,c.gain.value=t*s_[e],s.connect(c).connect(n.destination),s.start(0,a,o),c_.includes(e)){let e=this.#t;e&&n.currentTime-e.t<.2&&e.v===t&&e.g.gain.setTargetAtTime(e.g.gain.value*.3,n.currentTime,.02),this.#t={g:c,v:t,t:n.currentTime}}}#r(e,t,n,r,i=`bandpass`,a){let{c:o}=this,s=o.createBufferSource(),c=o.createBiquadFilter(),l=o.createGain(),u=o.currentTime;s.buffer=this.noise,c.type=i,c.frequency.setValueAtTime(e,u),a&&c.frequency.exponentialRampToValueAtTime(a,u+n),c.Q.value=t,l.gain.setValueAtTime(r,u),l.gain.exponentialRampToValueAtTime(1e-4,u+n),s.connect(c).connect(l).connect(o.destination),s.start(u,Math.random()*.6,n)}#i(e,t,n,r,i=`sine`,a=0){let{c:o}=this,s=o.createOscillator(),c=o.createGain(),l=o.currentTime+a;s.type=i,s.frequency.setValueAtTime(e,l),s.frequency.exponentialRampToValueAtTime(t,l+n),c.gain.setValueAtTime(1e-4,l),c.gain.exponentialRampToValueAtTime(r,l+.008),c.gain.exponentialRampToValueAtTime(1e-4,l+n),s.connect(c).connect(o.destination),s.start(l),s.stop(l+n+.02)}sing(e,t=0){let{c:n}=this,r=this.volume();if(!n||n.state!==`running`||r<.004)return()=>{};let i=[[7,1],[4,1],[7,1],[9,1],[7,2],[4,1],[2,1],[5,1],[4,1],[0,3]],a=(e-.12)/i.reduce((e,t)=>e+t[1],0),o=n.createGain(),s=n.currentTime-t;o.gain.value=1.6*r,o.connect(n.destination);let c=[[980,6,1],[1650,8,.55],[3100,9,.22]].map(([e,t,r])=>{let i=n.createBiquadFilter(),a=n.createGain();return i.type=`bandpass`,i.frequency.value=e,i.Q.value=t,a.gain.value=r,i.connect(a).connect(o),i}),l=[],u=s+.05;for(let[e,t]of i){let r=u,i=t*a,o=523.25*2**((e-5)/12);if(u+=i,r<n.currentTime)continue;let s=n.createOscillator(),d=n.createGain(),f=n.createOscillator(),p=n.createGain();s.type=`sawtooth`,s.frequency.setValueAtTime(o*.96,r),s.frequency.exponentialRampToValueAtTime(o,r+.05),f.frequency.value=5.6,p.gain.setValueAtTime(0,r),p.gain.linearRampToValueAtTime(o*.011,r+Math.min(.25,i)),f.connect(p).connect(s.frequency),d.gain.setValueAtTime(1e-4,r),d.gain.exponentialRampToValueAtTime(.5,r+.035),d.gain.setValueAtTime(.45,r+i*.72),d.gain.exponentialRampToValueAtTime(1e-4,r+i*.97),s.connect(d);for(let e of c)d.connect(e);s.start(r),f.start(r),s.stop(r+i),f.stop(r+i),l.push(s,f)}return()=>{o.gain.setTargetAtTime(0,n.currentTime,.04),setTimeout(()=>{for(let e of l)try{e.stop()}catch{}o.disconnect()},250)}}engine(){let{c:e}=this;if(!e||e.state!==`running`)return null;let t=e.createGain(),n=e.createBiquadFilter(),r=e.createOscillator(),i=e.createOscillator(),a=e.createOscillator(),o=e.createGain(),s=e.createGain(),c=e.createBufferSource(),l=e.createBiquadFilter(),u=e.createGain();t.gain.value=0,n.type=`lowpass`,n.Q.value=1.2,r.type=`sawtooth`,i.type=`square`,a.type=`sine`,o.gain.value=.35,s.gain.value=.6,c.buffer=this.noise,c.loop=!0,l.type=`bandpass`,l.Q.value=.5,u.gain.value=0,r.connect(n),i.connect(n),n.connect(s).connect(t),a.connect(o).connect(s.gain),c.connect(l).connect(u).connect(t),t.connect(e.destination);let d=[r,i,a,c];for(let e of d)e.start();return{set:(o,s)=>{let c=e.currentTime,d=(e,t)=>e.setTargetAtTime(t,c,.09);d(r.frequency,44+o*92),d(i.frequency,22+o*46.5),d(a.frequency,13+o*22),d(n.frequency,240+o*1300),d(l.frequency,500+o*1500),d(u.gain,.05+o*.4),d(t.gain,(.05+o*.075)*s*this.volume())},stop:()=>{t.gain.setTargetAtTime(0,e.currentTime,.12),setTimeout(()=>{for(let e of d)e.stop();t.disconnect()},700)}}}tyres(){let{c:e}=this;if(!e||e.state!==`running`)return null;let t=e.createGain(),n=e.createBufferSource();t.gain.value=0,n.buffer=this.noise,n.loop=!0;let r=(r,i,a)=>{let o=e.createBiquadFilter(),s=e.createGain();return o.type=r,o.frequency.value=i,o.Q.value=a,s.gain.value=0,n.connect(o).connect(s).connect(t),[o.frequency,s.gain]},[i,a]=r(`bandpass`,950,9),[,o]=r(`bandpass`,1480,12),[,s]=r(`lowpass`,420,.7),[c,l]=r(`bandpass`,500,.6);return t.connect(e.destination),n.start(),{set:(n,r,u,d)=>{let f=e.currentTime,p=(e,t)=>e.setTargetAtTime(t,f,.05),m=n*(1-r);p(i,820+u*260+m*120),p(a,m*1.1),p(o,m*m*.8),p(s,r*Math.min(1,u*3)*(.5+n*.6)),p(c,350+u*700),p(l,u*u*.22),p(t.gain,.3*d*this.volume())},stop:()=>{t.gain.setTargetAtTime(0,e.currentTime,.08),setTimeout(()=>{n.stop(),t.disconnect()},500)}}}rotor(){let{c:e}=this;if(!e||e.state!==`running`)return null;let t=(t,n={})=>{let r=e[`create`+t]();for(let[e,t]of Object.entries(n))r[e]instanceof AudioParam?r[e].value=t:r[e]=t;return r},n=t(`Gain`,{gain:0}),r=t(`BufferSource`,{buffer:this.noise,loop:!0}),i=t(`BiquadFilter`,{type:`lowpass`,frequency:260}),a=t(`Gain`,{gain:.45}),o=t(`Oscillator`,{type:`sawtooth`,frequency:3}),s=t(`Gain`,{gain:-.5}),c=t(`Oscillator`,{type:`sine`,frequency:42}),l=t(`Gain`,{gain:.25}),u=t(`Oscillator`,{type:`triangle`,frequency:300}),d=t(`Gain`,{gain:.02});r.connect(i).connect(a),c.connect(l).connect(a),o.connect(s).connect(a.gain),a.connect(n),u.connect(d).connect(n),n.connect(e.destination);let f=[r,o,c,u];for(let e of f)e.start();return{set:(t,r,a)=>{let s=e.currentTime,c=(e,t)=>e.setTargetAtTime(t,s,.12);c(o.frequency,1.5+t*11.5),c(i.frequency,160+t*380+r*420),c(u.frequency,240+t*620+r*60),c(d.gain,.008+t*.014),c(n.gain,t*(.3+r*.14)*a*this.volume())},stop:()=>{n.gain.setTargetAtTime(0,e.currentTime,.15),setTimeout(()=>{for(let e of f)e.stop();n.disconnect()},900)}}}party(){let{c:e}=this;if(!e||e.state!==`running`)return null;let t=e.createGain();t.gain.value=0,t.connect(e.destination);let n=e.currentTime+.05,r=0,i=[45,41,48,43],a=e=>440*2**((e-69)/12),o=(n,r,i,a,o,s=r)=>{let c=e.createOscillator(),l=e.createGain();c.type=n,c.frequency.setValueAtTime(r,i),s!==r&&c.frequency.exponentialRampToValueAtTime(s,i+a),l.gain.setValueAtTime(o,i),l.gain.exponentialRampToValueAtTime(1e-4,i+a),c.connect(l).connect(t),c.start(i),c.stop(i+a+.02)},s=(n,r,i)=>{let a=e.createBufferSource(),o=e.createBiquadFilter(),s=e.createGain();a.buffer=this.noise,o.type=`highpass`,o.frequency.value=7e3,s.gain.setValueAtTime(i,n),s.gain.exponentialRampToValueAtTime(1e-4,n+r),a.connect(o).connect(s).connect(t),a.start(n),a.stop(n+r)},c=()=>{for(n<e.currentTime&&(n=e.currentTime+.05);n<e.currentTime+.35;n+=.1271186440677966,r++){let e=r%16,t=i[Math.floor(r/16)%4];if(e%4==0&&o(`sine`,130,n,.24,.55,44),e%4==2?s(n,.09,.13):s(n,.03,.05),(e===4||e===12)&&s(n,.14,.16),[2,3,6,10,11,14].includes(e)&&o(`sawtooth`,a(t-(e===11?0:12)),n,.16,.09),e===0||e===6||e===10)for(let e of[0,t===45?3:4,7,10])o(`triangle`,a(t+12+e),n,.42,.045);r%32>15&&e%3==0&&o(`sine`,a(t+24+[0,7,12,7,15,12][e/3]),n,.22,.05)}};c();let l=setInterval(c,120);return{set:n=>t.gain.setTargetAtTime(n*.55*this.volume(),e.currentTime,.1),stop:()=>{clearInterval(l),t.gain.setTargetAtTime(0,e.currentTime,.1),setTimeout(()=>t.disconnect(),900)}}}#a(e,t){let n=(...e)=>this.#i(...e),r=(...e)=>this.#r(...e),i=.94+Math.random()*.12;if(e===`roar`&&(n(150*i,62,1.5,.5*t,`sawtooth`),n(96*i,48,1.7,.5*t,`triangle`),r(420,.7,1.4,.6*t,`lowpass`,150)),e===`growl`&&(n(105*i,70,1.1,.4*t,`sawtooth`),r(300,.8,1,.4*t,`lowpass`,140)),e===`trumpet`&&(n(420*i,980*i,.28,.2*t,`sawtooth`),n(980*i,700*i,.6,.22*t,`sawtooth`,.26),n(1960*i,1400*i,.55,.06*t,`square`,.28),r(1500,1.5,.7,.14*t,`bandpass`,900)),e===`grunt`&&[0,.32,.56,.76].forEach((e,r)=>{n((120-r*8)*i,62,.22,.42*t,`sawtooth`,e),n(70,48,.24,.4*t,`triangle`,e)}),e===`bray`&&[0,.24,.48].forEach(e=>{n(720*i,1050*i,.1,.12*t,`triangle`,e),n(520*i,380*i,.13,.12*t,`sawtooth`,e+.1)}),e===`penguin`&&[0,.2,.4,.62].forEach((e,r)=>n((330+r*45)*i,(520+r*30)*i,.17,.11*t,`sawtooth`,e)),e===`hoot`&&[0,.24,.44,.6,.74].forEach((e,r)=>n((230+r*45)*i,(300+r*60)*i,.14,.32*t,`triangle`,e)),e===`bleat`)for(let e=0;e<7;e++)n((520+e%2*70)*i,(480+e%2*60)*i,.08,.13*t,`triangle`,e*.075);e===`click`&&[0,.11,.22].forEach(e=>{n(1500*i,900,.03,.2*t,`triangle`,e),r(2600,3,.03,.2*t)}),e===`squawk`&&(n(1300*i,1900*i,.1,.1*t,`sawtooth`),n(1900*i,1100*i,.22,.12*t,`sawtooth`,.1)),e===`chirp`&&[0,.12,.3].forEach(e=>n(2600*i,3400*i,.07,.05*t,`sine`,e)),e===`goose`&&[0,.18,.36].forEach(e=>n(560*i,470*i,.13,.12*t,`sawtooth`,e))}#o(e){let{c:t}=this,n=t.createBufferSource(),r=t.createBiquadFilter(),i=t.createGain(),a=t.currentTime;n.buffer=this.noise,n.loop=!0,r.type=`lowpass`,r.frequency.setValueAtTime(260,a),r.frequency.linearRampToValueAtTime(1100,a+1.8),r.frequency.linearRampToValueAtTime(320,a+4.6),i.gain.setValueAtTime(1e-4,a),i.gain.linearRampToValueAtTime(.3*e,a+1.7),i.gain.linearRampToValueAtTime(1e-4,a+4.7),n.connect(r).connect(i).connect(t.destination),n.start(a),n.stop(a+4.8)}play(e,t=1){if(t*=this.volume(),!(!this.c||this.c.state!==`running`||t<.004)){if(e===`wave`&&this.#o(t),e===`honk`&&(this.#i(392,392,.42,.16*t,`square`),this.#i(494,494,.42,.14*t,`square`)),e===`toot`)for(let e of[0,.16])this.#i(740,740,.11,.13*t,`square`,e),this.#i(932,932,.11,.1*t,`square`,e);if(this.#a(e,t),e===`turn`&&(this.#i(150,420,.5,.25*t,`sawtooth`),this.#r(900,3,.5,.3*t,`bandpass`,2400),this.#i(1320,1320,.25,.12*t,`square`,.5)),e===`slide`&&this.#r(500,.9,.5,.35*t,`bandpass`,1300),e===`key`&&this.#r(2400+Math.random()*1800,2.5,.03,.22*t),e===`step`&&this.#r(220,.8,.09,.5*t,`lowpass`),e===`swing`&&this.#r(500,1.2,.16,.35*t,`bandpass`,1500),e===`punch`&&(this.#i(190,45,.2,.9*t,`triangle`),this.#r(1300,.7,.1,.8*t)),e===`thud`&&(this.#i(110,40,.18,.7*t),this.#r(300,.6,.12,.5*t,`lowpass`)),e===`splash`&&this.#r(900,.6,.35,.5*t,`bandpass`,350),e===`portal`&&(this.#i(160,900,.9,.3*t),this.#i(240,1400,.9,.16*t,`triangle`),this.#r(400,1,.9,.25*t,`bandpass`,3e3)),e===`ding`&&(this.#i(880,878,.5,.25*t),this.#i(1318,1316,.7,.2*t,`sine`,.12)),e===`shake`&&this.#r(5200,1.4,.09,.3*t),e===`plop`&&this.#i(420+Math.random()*200,900,.09,.22*t),e===`lift`&&(this.#i(70,78,2.6,.16*t,`triangle`),[523,659,784,659,587,698,880].forEach((e,n)=>this.#i(e,e,.3,.05*t,`sine`,.8+n*.27))),e===`chip`&&(this.#i(2600,2300,.04,.16*t),this.#r(5200,3,.04,.2*t)),e===`card`&&this.#r(2600,.8,.09,.3*t,`bandpass`,1200),(e===`lock`||e===`unlock`)&&(e===`lock`?[1568,1047]:[1047,1568]).forEach((e,n)=>{this.#i(e,e,.2,.32*t,`triangle`,n*.13),this.#i(e*2,e*2,.12,.12*t,`sine`,n*.13),this.#i(e*3,e*3,.05,.05*t,`square`,n*.13)}),e===`tick`&&this.#r(3200,4,.025,.25*t),e===`win`&&[659,784,988,1318].forEach((e,n)=>this.#i(e,e,.22,.17*t,`triangle`,n*.09)),e===`lose`&&this.#i(260,170,.3,.14*t,`triangle`),e===`putt`&&(this.#i(1500,900,.05,.35*t,`triangle`),this.#r(2600,2,.03,.4*t)),e===`cup`&&([0,.09,.16,.21].forEach((e,n)=>this.#i(620-n*40,420,.07,(.4-n*.08)*t,`triangle`,e)),this.#i(784,784,.3,.14*t,`sine`,.3),this.#i(1175,1175,.4,.14*t,`sine`,.4)),e===`shot`&&(this.#r(1800,.5,.16,.9*t,`lowpass`,300),this.#i(520,60,.12,.5*t,`square`)),c_.includes(e)&&!this.#e?.duration&&(this.loadGun(),this.#r(5200,.4,.05,.9*t,`lowpass`,1600),this.#r(1100,.5,.26,.75*t,`lowpass`,180),this.#i(190,42,.13,.75*t,`triangle`),this.#r(3400,5,.03,.16*t,`bandpass`,2600)),s_[e]&&this.#n(e,t),e===`ink`&&this.#r(3400+Math.random()*900,1.6,.085,.07*t,`bandpass`,2700),e===`rub`&&this.#r(900+Math.random()*250,.8,.1,.12*t,`bandpass`,700),e===`wipe`&&this.#r(750,.7,.45,.2*t,`bandpass`,1500),e===`cloth`&&this.#r(700,.6,.22,.12*t,`bandpass`,1400),e===`boom`&&(this.#i(120,30,.5,.9*t,`triangle`),this.#r(700,.4,.45,.8*t,`lowpass`,120)),e===`launch`&&(this.#r(500,.7,.35,.6*t,`bandpass`,2200),this.#i(180,420,.25,.3*t,`triangle`)),e===`spring`&&[0,.06,.12,.18].forEach((e,n)=>this.#i(300+n*90,620-n*60,.09,(.35-n*.07)*t,`triangle`,e)),e===`grr`)for(let e=0;e<7;e++)this.#i(150+e%2*40,90,.16,.2*t,`sawtooth`,e*.14);if(e===`stab`&&(this.#r(2600,.12,.35,.5*t,`bandpass`,700),this.#i(320,90,.14,.3*t,`triangle`,.03)),e===`slap`&&(this.#r(1100,.09,.3,.6*t,`bandpass`,300),this.#i(170,70,.09,.3*t,`sine`)),e===`squeak`&&(this.#i(900,1700,.09,.22*t,`square`),this.#i(1600,700,.16,.2*t,`square`,.1)),e===`clank`&&(this.#i(1900,1700,.12,.2*t,`triangle`),this.#r(3e3,3,.06,.3*t)),e===`grind`&&(this.#r(180,1.2,1,.8*t,`lowpass`),this.#i(62,48,.9,.3*t,`triangle`)),e===`glass`&&(this.#r(5200,1.2,.28,.6*t,`highpass`),[2900,3700,4600,3300].forEach((e,n)=>this.#i(e,e*.9,.12,.1*t,`sine`,n*.045))),e===`china`&&(this.#r(3e3,1,.16,.6*t),[1500,2100,1750,2500].forEach((e,n)=>this.#i(e,e*.85,.08,.13*t,`triangle`,n*.05))),e===`wood`&&(this.#r(900,.8,.14,.9*t),this.#i(240,90,.12,.5*t,`triangle`),this.#i(320,130,.09,.3*t,`triangle`,.07)),e===`tech`&&(this.#r(2200,.7,.2,.7*t),this.#i(700,80,.16,.25*t,`square`),this.#i(1500,300,.1,.12*t,`square`,.09)),e===`twang`&&(this.#r(1200,.8,.12,.6*t),[196,247,330].forEach((e,n)=>this.#i(e,e*.8,.7,.16*t,`triangle`,n*.03))),e===`crack`&&(this.#r(1500,1.5,.07,.6*t),this.#i(300,120,.07,.3*t,`triangle`)),e===`meow`){let e=1+Math.random()*.15;this.#i(620*e,930*e,.16,.12*t,`triangle`),this.#i(930*e,520*e,.34,.15*t,`triangle`,.13),this.#i(1860*e,1080*e,.3,.035*t,`sawtooth`,.13)}if(e===`purr`)for(let e=0;e<34;e++)this.#i(58+Math.floor(e/12)%2*7,46,.06,.32*t,`triangle`,e*.075);e===`sip`&&this.#r(1800,3,.5,.3*t,`bandpass`,900)}}},u_=[`#2b1d14`,`#6b4226`,`#d9a441`,`#15161a`,`#a33b2a`,`#8a8f98`,`#4b2e83`,`#e8d3a0`],d_=[`#f1c7a3`,`#d79f74`,`#a86f47`,`#7a4a2c`,`#f6d7bd`],f_=e=>{let t=new l;return e(t),t.build()},p_={order:[`skin`,`hair`,`hairstyle`,`top`,`legs`,`shoes`,`extra`,`cut`,`eyes`],skin:d_,hair:u_,hairstyle:[0,1,2,3,4],top:[`#ff8a5c`,`#f1f1ee`,`#33415c`,`#e07a5f`,`#3d405b`,`#81b29a`,`#4cc8ff`,`#ffd14c`,`#7ee08a`,`#ff7ab8`,`#a58bff`],legs:[`#2b3446`,`#3c3f45`,`#6b5d4d`],shoes:[`#22252b`,`#f3f3f3`],extra:[0,1,2],cut:[0,1],eyes:[`#1b1d22`,`#6b3f22`,`#a9782f`,`#3f9a55`,`#2f86e0`,`#8a98a8`,`#8a4fe0`,`#d8342f`]},m_=e=>(Array.isArray(e)&&e.length===8&&(e=[...e,0]),Array.isArray(e)&&e.length===p_.order.length&&e.every((e,t)=>Number.isInteger(e)&&e>=0&&e<p_[p_.order[t]].length)?e:null),h_=()=>p_.order.map(e=>Math.floor(Math.random()*p_[e].length)),g_=e=>{let t=rr(e*7919+13);return[Math.floor(t()*5),Math.floor(t()*8),Math.floor(t()*4),e%6,e%3,e%2,(e+1)%3,e%2,0]};function __(e,t,n={}){let r=Array.isArray(e),[i,a,o,s,c,l,u,d,f=0]=r?e:g_(e),p=d_[i],m=u_[a],h=n.top||(s||r?p_.top[s]:t),g=n.legs||p_.legs[c];r&&(t=p_.top[s===1?6:s]);let _=new hn,v=(e,t,n,r,i)=>{let a=new hn;return a.position.set(t,n,r),i&&a.add(f_(i)),e.add(a),a},y=v(_,0,0,0,e=>{if(e.rbox(`matte`,h,.37,.44,.22,.09,0,.29,0).rbox(`matte`,g,.32,.16,.21,.06,0,.03,0).cyl(`satin`,p,.055,.06,.1,0,.54,0,12),n.vest){e.rbox(`satin`,n.vest,.385,.36,.235,.06,0,.24,0).box(`matte`,h,.1,.17,.01,0,.36,-.117);for(let t of[-1,1])e.box(`satin`,n.tie||`#c0392b`,.05,.04,.02,t*.027,.475,-.118,0,0,t*.3)}else d&&e.rbox(`matte`,h,.26,.12,.17,.05,0,.49,.05)}),x=v(y,0,.58,0,e=>{e.rbox(`satin`,p,.23,.26,.23,.1,0,.12,0).sph(`satin`,p,.022,0,.11,-.12);for(let t of[-1,1])e.sph(`satin`,`#ffffff`,.027,t*.052,.145,-.103,1,1.1,.5).sph(`satin`,p_.eyes[f],f?.0185:.015,t*.052,.145,-.1145,1,1.1,.5).sph(`satin`,`#0c0d10`,.008,t*.052,.145,-.1215,1,1.1,.5).box(`matte`,m,.05,.012,.012,t*.052,.188,-.112).sph(`satin`,p,.03,t*.118,.12,0,.5,1,1);if(e.box(`satin`,`#9c4a3f`,.05,.01,.01,0,.062,-.113),e.rbox(`matte`,m,.25,.1,.25,.05,0,.235,.008).rbox(`matte`,m,.245,.2,.09,.04,0,.15,.085),o===1&&e.rbox(`matte`,m,.26,.34,.1,.05,0,.05,.1),o===2&&e.sph(`matte`,m,.08,0,.32,.04),o===3&&e.rbox(`matte`,m,.2,.1,.05,.02,0,.035,-.09),o===4)for(let t=0;t<72;t++){let n=1-t/71*1.45,r=t*2.39996,i=Math.sqrt(1-n*n),a=Math.sin(r)*i,o=Math.cos(r)*i;o<-.25&&n<.42||e.geo(`matte`,t%3?m:new b(m).offsetHSL(0,0,.035),new z(.036+t*7%5*.003,8,6),a*.137,.17+n*.125,.012+o*.137)}if(u===1&&!n.top){e.geo(`satin`,`#22252b`,new H(.135,.014,6,20,Math.PI),0,.14,.01);for(let n of[-1,1])e.cyl(`satin`,t,.045,.045,.035,n*.138,.12,.01,14,0,0,Math.PI/2)}else if(u===2)for(let t of[-1,1])e.geo(`satin`,`#22252b`,new H(.036,.006,6,18),t*.052,.145,-.124)}),S=e=>{let t=v(y,e*.225,.46,0,e=>e.cap(`matte`,h,.052,.2,0,-.12,0));return[t,v(t,0,-.27,0,e=>e.cap(`satin`,p,.04,.17,0,-.1,0).sph(`satin`,p,.047,0,-.235,0,1,1.15,.7))]},C=e=>{let t=v(_,e*.095,0,0,e=>e.cap(`matte`,g,.075,.3,0,-.2,0));return[t,v(t,0,-.42,0,e=>e.cap(`matte`,g,.06,.28,0,-.18,0).rbox(`satin`,p_.shoes[l],.1,.08,.25,.03,0,-.42,-.05))]};return _.rotation.order=`YXZ`,{root:_,torso:y,head:x,L:S(-1),R:S(1),LL:C(-1),RL:C(1)}}function e1(e){let t=[];e.root.traverse(e=>{e.isMesh&&t.push(e)});let n=t.map(e=>e.parent),r=tr(t.map((e,t)=>{let n=e.geometry.attributes.position.count,r=new Uint8Array(n*4),i=new Float32Array(n*4);for(let e=0;e<n;e++)r[e*4]=t,i[e*4]=1;return e.geometry.setAttribute(`skinIndex`,new me(r,4)),e.geometry.setAttribute(`skinWeight`,new me(i,4)),e.geometry}));for(let e of t)e.removeFromParent(),e.geometry.dispose();let i=new ni(r,hi.solid);return i.castShadow=i.receiveShadow=!0,i.boundingSphere=new _n(new L(0,.1,0),1.6),e.root.add(i),i.bind(new dr(n,n.map(()=>new ce)),new ce),e}function q(e,t={},...n){let r=document.createElement(e);for(let[e,n]of Object.entries(t))e===`class`?r.className=n:e.startsWith(`on`)?r.addEventListener(e.slice(2),n):e in r&&e!==`list`?r[e]=n:r.setAttribute(e,n);return r.append(...n.flat().filter(e=>e!=null&&e!==!1)),r}var{sin:t1,cos:n1,abs:r1,max:i1,min:a1,PI:o1}=Math;function s1(e,t,n,r,i=0){let a=new k(2,2,2,5,3,5),o=a.attributes.position,s=a.attributes.normal,c=[e/2,t/2,n/2],l=a1(r,t/2.01),u=[0,0,0],d=[0,0,0];for(let e=0;e<o.count;e++){let t=0;for(let n=0;n<3;n++){let r=o.getComponent(e,n),i=c[n]-l,a=r1(r)>.99?c[n]:r1(r)>(n===1?.3:.5)?i:i/3,s=Math.sign(r)*a;d[n]=i1(-i,a1(i,s)),u[n]=s-d[n],t+=u[n]*u[n]}t=Math.sqrt(t)||1;for(let e=0;e<3;e++)u[e]/=t,d[e]+=u[e]*l;let n=d[0]/c[0],r=d[2]/c[2],a=1-n*n,f=1-r*r,p=u[1]>0?i:0;d[1]+=p*a*f;let m=u[0]+u[1]*p*2*n*f/c[0],h=u[2]+u[1]*p*2*r*a/c[2],g=Math.hypot(m,u[1],h);o.setXYZ(e,...d),s.setXYZ(e,m/g,u[1]/g,h/g)}return a}function c1(e,t,n,r,{lean:i=0,bend:a=0,cup:o=0,wave:s=0,sweep:c=0,cols:l=4}={}){let u=[],d=[],f=[];n.length;let p=0,m=0,h=0;n.forEach((n,g)=>{let _=i+a*n,v=(n-h)*e;p+=n1(_)*v,m+=t1(_)*v,h=n;let y=r(n);for(let r=0;r<=l;r++){let i=(r/l-.5)*2,a=i*t/2*y,f=o*r1(a)+s*t1(n*17+r)*r1(i)*t,h=c*r1(i)*e*y;u.push(a,p+n1(_)*h+t1(_)*f,m+t1(_)*h-n1(_)*f),d.push(.5+i*.5*i1(.25,y),n)}if(g)for(let e=0;e<l;e++){let t=g*(l+1)+e,n=t-l-1;f.push(n,n+1,t,n+1,t+1,t)}});let g=new ra;return g.setAttribute(`position`,new fi(u,3)),g.setAttribute(`uv`,new fi(d,2)),g.setIndex(f),g.computeVertexNormals(),g}function l1(e,t,n,r,i,a,o=5){let s=new S(r),c=i1(2,r.length*2-2),l=new pn(s,c,1,o),u=l.attributes.position,d=new L,f=new L;for(let e=0;e<=c;e++){s.getPointAt(e/c,f);let t=i+(a-i)*e/c;for(let n=0;n<=o;n++){let r=e*(o+1)+n;d.fromBufferAttribute(u,r).sub(f).multiplyScalar(t).add(f),u.setXYZ(r,d.x,d.y,d.z)}}e.geo(t,n,l)}(e=>Array.from({length:7},(t,n)=>n/e))(6);var u1=[0,.15,.4,.65,.85,.95,1],d1=6,f1=[0,.03,...Array.from({length:d1},(e,t)=>[.1,.55,.86,.93].map(e=>.06+(t+e)*.86/d1)).flat(),.95,1],p1=e=>i1(.02,t1(o1*a1(1,e**1.25))**.55*(.62+.42*e)),m1=e=>e<.85?.62+.38*t1(e*2.2):i1(.02,.97*i1(0,1-(e-.85)/.15)**.75),h1=e=>{let t=i1(.02,t1(o1*a1(1,(e*.93+.07)**.62))**.62),n=(e-.06)/.86*d1%1;return e>.12&&e<.92&&n>.9?t*.34:t};function g1(e,t,n,r=2.2,i=.52,a=.48,o=1){let s=rr(o*97+5),c=`#a3a7ab`,l=()=>new b().setHSL(.25+s()*.06,.12+s()*.12,.86+s()*.1),u=a-.045;e.at(M(t,0,n),()=>{e.box(`satin`,`#1c1e21`,r-.1,.05,i-.1,0,.025,0);for(let t of[-1,1])e.rbox(`plaster`,c,r,a-.04,.045,.012,0,.04+(a-.04)/2,t*(i/2-.0225)).rbox(`plaster`,c,.045,a-.04,i-.03,.012,t*(r/2-.0225),.04+(a-.04)/2,0);e.box(`metal`,`#b08d4c`,r+.004,.012,i+.004,0,.075,0),e.box(`matte`,`#2e2219`,r-.08,.02,i-.08,0,u-.01,0);for(let t=0;t<34;t++)e.geo(`matte`,[`#6d675f`,`#8a837a`,`#4c463f`,`#a39c91`][t%4],new na(.012+s()*.02,0).scale(1,.6,1),(s()-.5)*(r-.14),u+.004,(s()-.5)*(i-.14),s()*6);for(let t=0;t<3;t++){let n=(t-1)*r*.27+(s()-.5)*.1,i=t===1?10:8;for(let r=0;r<i;r++){let i=r*2.4+s()*.5,a=.025+.03*Math.sqrt(r),o=(t===1?.92:.7)*(1-r*.035+s()*.2);e.geo(`snake`,l(),c1(o,.09,u1,m1,{lean:.02+a*1.2,bend:(s()-.3)*.25,cup:-.5,cols:2}),n+t1(i)*a*1.3,u-.02,n1(i)*a,i+(s()-.5))}}for(let t of[-1,1])for(let n=0;n<5;n++){let i=t*o1/2+(n-2)*.75+(s()-.5)*.4,a=.09+s()*.07,o=t*r*.41,c=u+.3+s()*.26-r1(n-2)*.05,d=.26+s()*.08,f=L,p=new f(o+t1(i)*a,c,n1(i)*a);l1(e,`satin`,`#5d8a45`,[new f(o,u-.02,0),new f(o+t1(i)*a*.4,u+(c-u)*.6,n1(i)*a*.4),p],.008,.005,4),e.geo(`swiss`,l(),c1(d,d*.94,f1,h1,{lean:1.05+s()*.35,bend:.8,cup:.22,sweep:.13,cols:2}),p.x,p.y,p.z,i)}for(let t=0;t<26;t++){let n=t%2?1:-1,a=.13+s()*.08;e.geo(`fig`,l(),c1(a,a*.62,[0,.25,.55,.85,1],p1,{lean:.55+s()*.5,bend:.75+s()*.35,cup:.25,cols:2}),(s()-.5)*(r-.3),u-.01,n*(i/2-.13+s()*.03),(n>0?0:o1)+(s()-.5)*1.1)}}),e.solid(r,i,t,n)}var _1=`studio.look`,e0=class extends EventTarget{constructor(){super();let e;try{e=m_(JSON.parse(localStorage.getItem(_1)))}catch{}this.look=e||h_(),e||this.#e()}#e(){localStorage.setItem(_1,JSON.stringify(this.look))}set(e){this.look=e,this.#e(),this.dispatchEvent(new Event(`change`))}},t0=1.62,n0=-.38,r0=e=>{let t=new pe,n=.66+e*7%5*.022;[[-.055,.01],[-.03,-.012],[.03,-.012],[.055,.01],[.19,-.035],[.222,-.075],[.235,-.36],[.182,-.365],[.168,-.15],[.165,-n],[-.165,-n],[-.168,-.15],[-.182,-.365],[-.235,-.36],[-.222,-.075],[-.19,-.035]].forEach(([e,n],r)=>r?t.lineTo(e,n):t.moveTo(e,n)),t.closePath();let r=new cr(t,{depth:.02,steps:1,bevelThickness:.012,bevelSize:.01,bevelSegments:3,curveSegments:1}).translate(0,0,-.01).rotateY(Math.PI/2),i=r.attributes.position;for(let t=0;t<i.count;t++)i.setX(t,i.getX(t)+Math.sin(i.getZ(t)*34+e)*.006*Math.min(1,-i.getY(t)*2.4));return r.computeVertexNormals(),r},i0=(e,t,n,r,i,a)=>{let o=new z(1,18,12),s=o.attributes.position;for(let e=0;e<s.count;e++){let t=s.getZ(e),n=Math.max(0,s.getY(e)),r=t<0?1:1-t*.52;s.setXYZ(e,s.getX(e)*(.04+(t>0?.004:-.004)),n*.088*r+.018,t*.125)}o.computeVertexNormals(),e.geo(`leather`,t,o,n,r,i,a*.05).rbox(`satin`,`#e8e5de`,.084,.022,.252,.01,n,r+.012,i,a*.05).cyl(`satin`,`#17181a`,.026,.028,.012,n,r+.1,i-.045,14);for(let t=0;t<3;t++)e.cap(`matte`,`#f2efe8`,.003,.028,n,r+.094-t*.012,i+.01+t*.022,0,0,Math.PI/2)},a0=class{#e=null;#t=0;#n=0;#r=null;constructor(e){this.w=e;let t=this.el=q(`canvas`,{width:420,height:640,class:`you`,role:`img`,ariaLabel:`Your character`});this.scene=new rn,this.scene.background=new b(`#1e242e`),this.cam=new ti(24,.65625,.1,20),this.cam.position.set(0,1.25,4.75),this.cam.lookAt(0,.98,0);let n=new er(`#fff3e2`,1.5);n.position.set(2,3,4),this.scene.add(new mi(`#eaf4ff`,`#8d93a5`,1),n),this.dress=()=>{this.#i();let t=this.#e=e1(__(e.look,`#ffffff`));t.root.position.y=.94,t.L[0].rotation.z=-.12,t.R[0].rotation.z=.12,this.scene.add(t.root)},this.dress(),e.addEventListener(`change`,this.dress),t.addEventListener(`pointerdown`,e=>{this.#r=e.clientX,t.setPointerCapture(e.pointerId)}),t.addEventListener(`pointermove`,e=>{this.#r!==null&&(this.#n+=(e.clientX-this.#r)*.012,this.#r=e.clientX)}),t.addEventListener(`pointerup`,()=>{this.#r=null})}#i(){this.#e&&(this.scene.remove(this.#e.root),this.#e.root.traverse(e=>{e.geometry?.dispose(),e.skeleton?.dispose()}))}draw(e,t,n){this.#r===null&&(this.#t+=t),this.#e.root.rotation.y=Math.PI+this.#n+Math.sin(this.#t*.8)*.75,this.scene.environment=n,this.scene.environmentIntensity=.35;let r=e.getSize(this.size||=new W),i=e.getPixelRatio(),a=Math.min(1,r.x*i/420,r.y*i/640),o=Math.floor(420*a),s=Math.floor(640*a);e.setRenderTarget(null),e.setViewport(0,0,o/i,s/i),e.setScissor(0,0,o/i,s/i),e.setScissorTest(!0),e.render(this.scene,this.cam),e.setScissorTest(!1),e.setViewport(0,0,r.x,r.y),this.el.getContext(`2d`).drawImage(e.domElement,0,e.domElement.height-s,o,s,0,0,420,640)}stop(){this.w.removeEventListener(`change`,this.dress),this.#i(),this.#e=null}},o0={hairstyle:[`Short`,`Long`,`Bun`,`Beard`,`Curly`],cut:[`Plain`,`Hoodie`],extra:[`Nothing`,`Headphones`,`Glasses`]},s0=[[`Skin`,`skin`],[`Hair`,`hairstyle`],[`Hair color`,`hair`],[`Eyes`,`eyes`],[`Top`,`cut`],[`Top color`,`top`],[`Pants`,`legs`],[`Shoes`,`shoes`],[`Extra`,`extra`]],c0=(e,t)=>{let n=new l,r=new b(p_.skin[t[0]]),i=r.clone().multiplyScalar(.92),a=r.clone().multiplyScalar(.88);n.cap(`matte`,p_.top[t[3]],.045,.34,0,-.005,.24,0,Math.PI/2).rbox(`matte`,r,.085,.075,.085,.03,0,0,0);for(let e=0;e<4;e++)n.cap(`matte`,i,.0115,.03,(e-1.5)*.0205,.004,-.043,0,0,0);return n.cap(`matte`,a,.013,.04,-e*.03,.036,-.012,e*.5,Math.PI/2),n.build({cast:!1})},l0=e=>Math.max(0,Math.min(7,Math.round(e/500))),u0=(e,t)=>{let n=new ai(new ln({transparent:!0,depthWrite:!1,depthTest:!1,map:h(512,128,n=>{n.font=`800 44px ${_e}`;let r=Math.min(420,n.measureText(e).width)+56;n.fillStyle=t,n.beginPath(),n.roundRect(256-r/2,24,r,76,24),n.fill(),n.fillStyle=`#14171d`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(e,256,64,420)})}));return n.scale.set(1.3,.325,1),n.renderOrder=20,n},d0=new F({colorWrite:!1,depthWrite:!1,depthTest:!1,stencilWrite:!0,stencilRef:1,stencilZPass:e}),f0=[`#ff8a5c`,`#4cc8ff`,`#ffd14c`,`#7ee08a`,`#ff7ab8`,`#a58bff`],p0=new Map,m0=null,h0=()=>{let e=new ai(new ln({transparent:!0,depthWrite:!1,depthTest:!1,map:h(128,128,e=>{e.fillStyle=`#14181f`,e.beginPath(),e.arc(64,64,60,0,7),e.fill(),e.fillStyle=e.strokeStyle=`#ffffff`,e.beginPath(),e.moveTo(28,52),e.lineTo(44,52),e.lineTo(64,34),e.lineTo(64,94),e.lineTo(44,76),e.lineTo(28,76),e.fill(),e.lineWidth=7,e.lineCap=`round`;for(let t of[16,30])e.beginPath(),e.arc(68,64,t,-.8,.8),e.stroke()})}));return e.renderOrder=21,e.visible=!1,e},g0=class{constructor(e,t,n=!0){this.p=t,this.id=t.id,this.scene=e,this.f=e1(__(m_(t.wear)||t.look,f0[t.look%6])),this.r=this.f.root,this.to=(e=>e?[e[0]+(e[4]||0)*500,e[1],e[2],e[3]]:null)(t.p)||[0,0,22.5,0],this.name=t.name,this.w=0,this.swing=9,this.v=0,this.r.position.set(this.to[0],this.to[1]+.92,this.to[2]),this.r.rotation.y=this.to[3];let r=t.role===`owner`?`#ffb35c`:f0[t.look%6];this.tag=u0(t.name,r),this.mic=t.mic===!0,this.talking=this.heard=this.puff=0,this.high=1.2,this.icon=h0(),e.add(this.r,this.tag,this.icon),this.rim=(e=>new I({uniforms:{color:{value:new b(e)}},depthWrite:!1,depthFunc:6,stencilWrite:!0,stencilRef:1,stencilFunc:517,vertexShader:`#include <skinning_pars_vertex>
  void main() { vec3 transformed = position, objectNormal = normal;
    #include <skinbase_vertex>
    #include <skinnormal_vertex>
    #include <skinning_vertex>
    vec4 v = modelViewMatrix * vec4(transformed, 1.0); gl_Position = projectionMatrix * v; vec2 n = (normalMatrix * objectNormal).xy; n /= max(length(n), 1e-4);
    gl_Position.xy += n * vec2(projectionMatrix[0][0] / projectionMatrix[1][1], 1.0) * 0.008 * gl_Position.w; // the same width at any distance
    v.xyz *= max(0.1, 1.0 - 0.4 / length(v.xyz)); vec4 near = projectionMatrix * v; gl_Position.z = near.z / near.w * gl_Position.w; }`,fragmentShader:`uniform vec3 color; void main() { gl_FragColor = vec4(color, 1.0); 
#include <tonemapping_fragment>
#include <colorspace_fragment>
 }`}))(r);let i=[];if(this.r.traverse(e=>e.isMesh&&i.push(e)),n)for(let e of i){e.renderOrder=2;for(let[t,n]of[[d0,1],[this.rim,1.5]]){let r=new ni(e.geometry,t);r.boundingSphere=e.boundingSphere,r.renderOrder=n,e.add(r),r.bind(e.skeleton,e.bindMatrix)}}}update(e){let{f:t,r:n}=this,[r,i,a,o]=this.to,s=r-n.position.x,c=a-n.position.z,l=Math.hypot(s,c)>5,u=l?1:Math.min(1,e*10);n.position.x+=s*u,n.position.z+=c*u;let d=i+.92;n.position.y+=(d-n.position.y)*u,n.rotation.y+=Math.atan2(Math.sin(o-n.rotation.y),Math.cos(o-n.rotation.y))*u,this.v+=((l?0:Math.hypot(s,c)*u/Math.max(e,.001))-this.v)*Math.min(1,e*8);let f=Math.min(1,this.v/2);this.w+=e*(4+this.v*1.6),this.swing+=e;let p=Math.sin(this.w)*.6*f,m=Math.cos(this.w);t.LL[0].rotation.x=p,t.RL[0].rotation.x=-p,t.LL[1].rotation.x=-Math.max(0,-m)*.8*f-.03,t.RL[1].rotation.x=-Math.max(0,m)*.8*f-.03;let h=this.swing<.35?Math.sin(this.swing/.35*Math.PI):0;t.L[0].rotation.set(-p*.8,0,-.1),t.R[0].rotation.set(p*.8*(1-h)+1.6*h,0,.1),t.L[1].rotation.x=.25,t.R[1].rotation.x=.25*(1-h),this.fall=Math.max(0,(this.fall||0)-e);let g=this.fall>0?Math.min(1,(1.7-this.fall)/.3):0;n.rotation.x=g*Math.PI/2,g&&(n.position.y=.92-g*.76+i),this.carry?.(e,h),this.high=1.2;let _=this.talking>.06;this.heard=_?.35:Math.max(0,this.heard-e),this.puff+=((_?Math.min(.1,this.talking*.2):0)-this.puff)*Math.min(1,e*14)}sign(e){let{r:t,tag:n,icon:r}=this,i=t.position,a=l0(this.to[0])===l0(e.x);n.visible=a,t.visible=a&&Math.hypot(i.x-e.x,i.z-e.z)>.6,n.position.set(i.x,i.y+this.high,i.z);let o=Math.max(1,n.position.distanceTo(e)/9);if(n.scale.set(1.3*o,.325*o,1),r.visible=this.mic&&a,this.mic){let e=this.heard>0;r.position.copy(n.position).y+=.27*o,r.scale.setScalar(((e?.27:.2)+this.puff)*o),r.material.color.set(e?`#5cff94`:`#9aa5b5`)}}remove(){this.scene.remove(this.r,this.tag,this.icon),this.icon.material.map.dispose(),this.icon.material.dispose(),this.tag.material.map.dispose(),this.tag.material.dispose(),this.rim.dispose(),this.r.traverse(e=>{e.geometry?.dispose(),e.skeleton?.dispose()})}};function _0(e,t,n=!1){let r=Math.hypot(e,t);if(r<=9)return{x:0,y:0,run:!1};let i=Math.min(1,(r-9)/43);return{x:e/r*i,y:t/r*i,run:r>(n?64:78)}}var ev=({x:e,y:t,run:n})=>[t<-.35&&`KeyW`,e<-.35&&`KeyA`,t>.35&&`KeyS`,e>.35&&`KeyD`,n&&`ShiftLeft`].filter(Boolean),tv=96,nv=[`KeyW`,`KeyA`,`KeyS`,`KeyD`,`ShiftLeft`];function rv(e,t,n){let r=null,i=t=>{t.pointerId===r&&(r=null,e.classList.remove(`down`),n?.(t.type===`pointercancel`))};return e.addEventListener(`pointerdown`,n=>{if(n.preventDefault(),n.stopPropagation(),r===null){r=n.pointerId;try{e.setPointerCapture(r)}catch{}e.classList.add(`down`),t?.()}}),e.addEventListener(`pointerup`,i),e.addEventListener(`pointercancel`,i),e.addEventListener(`touchstart`,e=>e.preventDefault(),{passive:!1}),e.letGo=()=>{r!==null&&(r=null,e.classList.remove(`down`),n?.(!0))},e}var iv=class{stick={on:!1,x:0,y:0,run:!1};#e=null;#t=null;#n=``;#r=new Map;constructor(e,t,n){this.keys=t,this.on=n,this.knob=q(`i`),this.ring=q(`div`,{class:`ring`},this.knob),this.el=q(`div`,{id:`pad`,hidden:!0},this.ring),this.acts=q(`div`,{id:`acts`,hidden:!0}),this.bar=q(`div`,{id:`bar`,hidden:!0},e.micEl,e.link,this.talk=rv(q(`button`,{class:`tool`,ariaLabel:`Chat with friends`},`Chat`),null,t=>!t&&e.startTyping()),rv(q(`button`,{class:`tool`,ariaLabel:`Pause`},`Menu`),null,e=>!e&&n.pause())),e.root.prepend(this.el),e.root.append(this.acts,this.bar,q(`div`,{id:`sideways`},q(`strong`,{},`Turn your phone sideways`),q(`span`,{},e.sideways||`The studio is played with a thumb on each side.`)));let r=this.el;r.addEventListener(`touchstart`,e=>e.preventDefault(),{passive:!1}),r.addEventListener(`pointerdown`,e=>this.#i(e)),r.addEventListener(`pointermove`,e=>this.#a(e));for(let e of[`pointerup`,`pointercancel`])r.addEventListener(e,e=>this.#o(e));document.addEventListener(`gesturestart`,e=>e.preventDefault()),document.addEventListener(`visibilitychange`,()=>this.drop())}#i(e){e.preventDefault();try{this.el.setPointerCapture(e.pointerId)}catch{}let t={id:e.pointerId,x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,at:performance.now(),far:0};!this.pen&&this.on.draw?.(t.x,t.y,!0)?this.pen={id:t.id}:e.clientX<innerWidth/2&&!this.#e?(this.#e=t,this.ring.style.transform=`translate(${t.x}px,${t.y}px)`,this.ring.classList.add(`on`),this.#s(0,0)):this.#t||=t}#a(e){let{clientX:t,clientY:n}=e,r=this.#e,i=this.#t;if(this.pen?.id===e.pointerId)this.on.draw(t,n,!1);else if(r?.id===e.pointerId){r.far=Math.max(r.far,Math.hypot(t-r.x0,n-r.y0));let e=t-r.x,i=n-r.y,a=Math.hypot(e,i);a>tv&&(r.x+=e*(1-tv/a),r.y+=i*(1-tv/a),e=t-r.x,i=n-r.y,this.ring.style.transform=`translate(${r.x}px,${r.y}px)`),this.#s(e,i)}else if(i?.id===e.pointerId){let e=t-i.x,r=n-i.y;i.x=t,i.y=n,i.far=Math.max(i.far,Math.hypot(t-i.x0,n-i.y0)),i.far>5&&this.on.turn(e,r)}}#o(e){if(this.pen?.id===e.pointerId){this.pen=null,this.on.lift();return}let t=this.#e?.id===e.pointerId,n=t?this.#e:this.#t?.id===e.pointerId?this.#t:null;n&&(t?(this.#e=null,this.#c()):this.#t=null,e.type===`pointerup`&&n.far<12&&performance.now()-n.at<350&&this.on.tap(e.clientX,e.clientY))}#s(e,t){let n=_0(e,t,this.stick.run);Object.assign(this.stick,n,{on:!!(n.x||n.y)});let r=ev(n);for(let e of nv)r.includes(e)?this.keys.add(e):this.keys.delete(e);let i=Math.hypot(e,t),a=i>52?52/i:1;this.knob.style.transform=`translate(${e*a}px,${t*a}px)`,this.ring.classList.toggle(`run`,n.run)}#c(){this.#s(0,0),this.ring.classList.remove(`on`),this.ring.style.transform=``}drop(){this.pen&&(this.pen=null,this.on.lift()),this.#e=this.#t=null,this.#c();for(let e of this.#r.values())e.letGo()}show(e,t,n){if(this.el.hidden===e&&(this.el.hidden=this.acts.hidden=this.bar.hidden=!e,e||this.drop()),!e)return;this.talk.hidden=!n;let r=t.map(e=>e[0]).join();if(r!==this.#n){this.#n=r;for(let e of this.#r.values())e.letGo();this.#r=new Map(t.map(([e,,,,t])=>{let n=rv(q(`button`,{class:`act${t?` main`:``}`}),()=>n.now[2]?.(),e=>n.now[3]?.(e));return[e,n]})),this.acts.replaceChildren(...this.#r.values())}for(let e of t){let t=this.#r.get(e[0]);t.now=e,t.textContent!==e[1]&&(t.textContent=e[1])}}hole(e){let t=e?`polygon(evenodd,0 0,100% 0,100% 100%,0 100%,0 0,${[[e.left,e.top],[e.right,e.top],[e.right,e.bottom],[e.left,e.bottom],[e.left,e.top]].map(([e,t])=>`${Math.round(e)}px ${Math.round(t)}px`).join()},0 0)`:``;t!==this.cut&&(this.cut=t,this.el.style.clipPath=t)}},av=.2,ov=e=>Math.round(e*100)/100,sv=[0,0,19,0,0],cv,lv=class extends g0{constructor(e,t){let{scene:n}=e;super(n,{...t,p:t.p||sv},!1),this.world=e,n.add(this.blot=(cv||=[new tn(1.1,1.1).rotateX(-Math.PI/2),new F({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,map:h(64,64,e=>{let t=e.createRadialGradient(32,32,2,32,32,31);t.addColorStop(0,`rgba(20,24,40,.5)`),t.addColorStop(1,`rgba(20,24,40,0)`),e.fillStyle=t,e.fillRect(0,0,64,64)})})],new j(...cv))),this.solid=[],this.r.traverse(e=>e.isMesh&&e.castShadow&&this.solid.push(e)),this.g=t.g||null,this.b=!!t.b,this.goal=[...this.to],this.#e=[...this.to]}#e;#t=1;go(e){this.#e=[...this.to],this.goal=[e[0]+(e[4]||0)*500,e[1],e[2],e[3]],this.#t=+(Math.hypot(this.goal[0]-this.to[0],this.goal[2]-this.to[2])>8),this.#t&&(this.to=[...this.goal])}update(e){if(this.#t<1){this.#t=Math.min(1,this.#t+e/(av*1.1));for(let e=0;e<3;e++)this.to[e]=this.#e[e]+(this.goal[e]-this.#e[e])*this.#t;this.to[3]=this.goal[3]}super.update(e);let{x:t,y:n,z:r}=this.r.position,i=this.world.soft(),a=i?this.world.ground(t,r,n):0;if(i!==this.soft){this.soft=i;for(let e of this.solid)e.castShadow=!i}this.blot.visible=i&&n<5&&t<250,i&&this.blot.position.set(t,a+.03,r)}remove(){this.blot.removeFromParent(),super.remove()}},uv=class extends EventTarget{friends=new Map;id=null;name=``;lobby=0;#e=null;#t=0;#n=``;#r=0;#i=new Set;#a={g:null,b:!1};#o=!1;constructor(e,t){super(),this.game=e,this.world=t;let n;e.wardrobe.addEventListener(`change`,()=>{clearTimeout(n),n=setTimeout(()=>this.#s({t:`wear`,w:e.wardrobe.look}),300)})}get on(){return this.#e?.readyState===1&&!!this.id}#s(e){return this.on&&this.#e.send(JSON.stringify(e)),this.on}#c(){this.dispatchEvent(new Event(`change`))}#l(e){this.dispatchEvent(new CustomEvent(`say`,{detail:e}))}join(e){return this.#o=!1,new Promise((t,n)=>{let r=this.#e,i=!1,a=t=>t.send(JSON.stringify({t:`hi`,name:e,wear:this.game.wardrobe.look})),o=e=>{i||(i=!0,clearTimeout(s),e?n(Object.assign(Error(e[0]),{kind:e[1]})):t())},s=setTimeout(()=>{o([`The server is taking too long. Try again, or play alone.`,`offline`]),this.id||this.#u()},12e3);if(this.answer=e=>{e.t===`you`&&o(),e.t===`no`&&o([`That name is not allowed here. Please pick another one.`,`name`])},r?.readyState===1&&!this.id){a(r);return}let c=this.#e=new WebSocket(`${location.origin.replace(`http`,`ws`)}/api/play/room`);c.onopen=()=>a(c),c.onmessage=e=>{c===this.#e&&this.#g(JSON.parse(e.data))},c.onclose=()=>{if(o([`The lobby could not be reached. Try again, or play alone.`,`offline`]),c!==this.#e)return;let e=this.id;this.#e=null,this.id=null,this.#f(),this.#c(),e&&(this.#t=0,this.#d())}})}alone(e){this.#o=!0,this.name=e,this.#u()}#u(){let e=this.#e;this.#e=null,this.id=null,e?.close(),this.#f()}#d(){this.#o||(++this.#t>8?this.dispatchEvent(new Event(`over`)):setTimeout(()=>{if(this.#e||this.#o)return;let e=this.#t;this.join(this.name).catch(()=>{this.#u(),this.#t=e,this.#d()})},Math.min(15e3,1e3*1.7**this.#t)*(.7+Math.random()*.6)))}#f(){for(let e of this.friends.values())this.#p(e.id),e.remove();this.friends.clear()}#p(e){let{pong:t,seats:n,tv:r}=this.world;t?.gone(e),n?.gone(e),r?.gone(e)}#m(e){this.friends.get(e.id)?.remove(),this.friends.set(e.id,new lv(this.world,e))}#h(){let{pong:e,arcade:t,seats:n}=this.world;e?.hello(),t?.hello(),n?.hello()}say(e){return this.#s({t:`say`,text:e})}event(e){this.#s({t:`ev`,e})}room(e,t=!1){(e!==this.#a.g||t!==this.#a.b)&&(this.#a={g:e,b:t},this.#n=``,this.#s({t:`in`,g:e,b:t}),this.#c())}hidden(e){return this.#i.has(e)}hide(e,t){t?this.#i.add(e):this.#i.delete(e),this.#c()}#g(e){let t=this.friends.get(e.id),{world:n}=this;if(e.t===`no`)this.answer?.(e);else if(e.t===`you`){this.#f(),this.#i.clear(),Object.assign(this,{id:e.id,name:e.name,lobby:e.lobby}),e.players.forEach(e=>this.#m(e)),this.#n=``,this.#a.g&&this.#s({t:`in`,...this.#a}),this.#h();for(let t of e.players)t.g&&n.tv?.moved(t.id,t.g,!!t.b);this.answer?.(e),this.#c()}else if(e.t===`join`)this.#m(e.p),this.#l({id:e.p.id,name:e.p.name,text:`joined`,note:!0}),this.#h(),this.#c();else if(e.t===`left`&&t)this.#p(e.id),t.remove(),this.friends.delete(e.id),this.#i.delete(e.id),this.#l({id:e.id,name:t.name,text:`left`,note:!0}),this.#c();else if(e.t===`wear`&&t){let r=new lv(n,{...t.p,wear:e.w,g:t.g,b:t.b});r.to=[...t.to],r.goal=[...t.goal],r.r.position.copy(t.r.position),r.r.rotation.y=t.r.rotation.y,t.remove(),this.friends.set(e.id,r),this.#c()}else if(e.t===`p`&&t)t.go(e.p);else if(e.t===`say`&&t)this.#i.has(e.id)||this.#l({id:e.id,name:t.name,text:e.text});else if(e.t===`said`)this.#l({name:`You`,text:e.text,mine:!0});else if(e.t===`slow`)n.toast(`Slow down a little. That message was not sent.`);else if(e.t===`in`&&t)t.g=e.g,t.b=e.b,n.tv?.moved(e.id,e.g,e.b),this.#c();else if(e.t===`ev`&&t){let r=e.e;r.k===`swing`?t.swing=0:r.k===`pong`?n.pong.other(t,r):r.k===`arc`?n.arcade.other(t,r):r.k===`seat`?n.seats.other(t,r):(r.k===`tv`||r.k===`cu`)&&n.tv.other(t,r)}}signs(e){for(let t of this.friends.values())t.sign(e)}update(e,t){for(let t of this.friends.values())t.update(e);if(!this.on||(this.#r+=e)<av)return;this.#r=0;let n=l0(t.x),r=[ov(t.x-n*500),ov(t.y),ov(t.z),ov(t.yaw),n],i=n?`away ${n}`:r.join();i!==this.#n&&(this.#n=i,this.#s({t:`p`,p:r}))}},dv=`hub.name`,fv={k:`In Wizzbang Rally`,c:`In Cuckoo!`},pv=()=>{try{return localStorage.getItem(dv)||``}catch{return``}},mv=e=>{try{localStorage.setItem(dv,e)}catch{}},hv=class{typing=!1;started=!1;panel=null;cover=null;sideways=`The games are played with a thumb on each side.`;constructor(e){this.game=e;let t=this.root=document.getElementById(`ui`);document.documentElement.classList.toggle(`touch`,fh),document.documentElement.classList.add(`hub`),this.aim=q(`div`,{id:`aim`,hidden:!0}),this.prompt=q(`div`,{id:`prompt`,hidden:!0}),this.place=q(`div`,{id:`place`}),this.toastEl=q(`div`,{id:`toast`,role:`status`,hidden:!0}),this.flashEl=q(`div`,{id:`flash`}),this.#r(),t.append(this.chatEl,this.flashEl,this.aim,this.prompt,this.place,this.toastEl),t.addEventListener(`keydown`,t=>{t.stopPropagation(),t.key===`Escape`&&(this.typing?this.stopTyping():this.panel?this.close():this.cover&&this.started&&!this.cover.back?.()&&e.play())}),e.net.addEventListener(`change`,()=>this.cover?.onnet?.())}setPrompt(e){let t=JSON.stringify(e);t!==this.pk&&(this.pk=t,this.prompt.hidden=!e,this.aim.classList.toggle(`on`,!!e),e&&this.prompt.replaceChildren(...e.map(([e,t])=>fh?rv(q(`button`,{},t),null,t=>!t&&this.onprompt?.(String(e))):q(`span`,{},q(`kbd`,{},e),t))))}setPlace(e){e!==this.pt&&(this.pt=e,this.place.textContent=e,this.place.style.opacity=1,clearTimeout(this.ptT),this.ptT=setTimeout(()=>{this.place.style.opacity=0},3200))}toast(e,t=4){this.toastEl.textContent=e,this.toastEl.hidden=!1,clearTimeout(this.tt),this.tt=setTimeout(()=>{this.toastEl.hidden=!0},t*1e3)}flash(e){let t=this.flashEl;t.style.transition=`none`,t.style.background=e,t.style.opacity=.85,t.offsetWidth,t.style.transition=``,t.style.opacity=0}#e(e,t){this.panel?.remove(),this.panel=e,this.root.append(e),this.aim.hidden=!0,this.setPrompt(null),fh||(t||e.querySelector(`button`)).focus()}close(e=!0){let t=this.panel;t&&(this.panel=null,t.remove(),t.onclose?.(),e&&this.game.play())}#t(e,t){return q(`div`,{class:`head`},q(`div`,{class:`grow`},q(`h2`,{},e),t&&q(`div`,{class:`dim`},t)),q(`button`,{class:`x`,ariaLabel:`Close`,onclick:()=>this.close()},`×`))}#n(e,t,n,r,i){let a=q(`section`,{class:`panel ${e}`,role:`dialog`,ariaLabel:t},this.#t(t,n),r);return a.onclose=i,a}openTable(e,t,n,r){let i=this.#n(`mid table`,e,t,n,r);return this.#e(i,n.querySelector(`button:not(:disabled)`)),i}openCloset(){let e=function(e){let t=q(`div`,{class:`looks`}),n=()=>{let r=document.activeElement?.dataset?.pick;t.replaceChildren(...s0.flatMap(([t,r])=>{let i=p_.order.indexOf(r),a=p_[r];return[q(`span`,{},t),q(`div`,{class:`picks`,role:`group`,ariaLabel:t},...a.map((o,s)=>{let c=o0[r]?.[s],l=q(`button`,{type:`button`,class:c?`word`:`dab`,"aria-pressed":String(e.look[i]===s),ariaLabel:c||`${t} ${s+1} of ${a.length}`,style:c?``:`background:${o}`,onclick:()=>{let t=[...e.look];t[i]=s,e.set(t),n()}},c||``);return l.dataset.pick=`${r}${s}`,l}))]})),r&&t.querySelector(`[data-pick="${r}"]`)?.focus()};return n(),{rows:t,shuffle:()=>{e.set(h_()),n()}}}(this.game.wardrobe),t=this.game.preview=new a0(this.game.wardrobe);this.#e(this.#n(`side auto closet`,`Closet`,`This is you. Everyone here sees you like this. ${ph(`Drag`,`Swipe`)} to turn.`,q(`div`,{class:`body`},q(`div`,{class:`dressing`},t.el,e.rows),q(`div`,{class:`row`},q(`button`,{class:`btn go`,onclick:()=>this.close()},`Done`),q(`button`,{class:`btn`,onclick:e.shuffle},`Surprise me`))),()=>{this.game.preview=null,t.stop()}))}#r(){let{net:e}=this.game,t=q(`div`,{class:`lines`,role:`log`,ariaLabel:`Chat`}),n=q(`input`,{type:`text`,maxLength:200,placeholder:`Say something`,ariaLabel:`Chat message`,autocomplete:`off`,enterKeyHint:`send`,onblur:()=>this.stopTyping(),onkeydown:t=>{if(t.key===`Tab`&&t.preventDefault(),t.key!==`Enter`||t.isComposing)return;let r=n.value.trim();r&&!e.say(r)?this.toast(`You are not connected right now. Try again in a moment.`):(n.value=``,this.stopTyping())}});this.chatEl=q(`div`,{id:`chat`},t,q(`div`,{class:`typebox`},n)),this.chatBox=n,this.chatLog=t,e.addEventListener(`say`,({detail:n})=>{if(n.id&&!n.note&&e.hidden(n.id))return;let r=t.scrollHeight-t.scrollTop-t.clientHeight<40;for(t.append(q(`p`,{class:n.note?`note`:n.mine?`mine`:``},q(`b`,{},n.name),` ${n.text}`));t.children.length>100;)t.firstChild.remove();(r||!this.typing)&&(t.scrollTop=t.scrollHeight),n.mine||this.game.sound?.play(`plop`,.5),this.#i()})}#i(){this.chatEl.classList.add(`new`),clearTimeout(this.ct),this.ct=setTimeout(()=>this.chatEl.classList.remove(`new`),9e3)}startTyping(){let e=this.game.net;!e.on||!e.friends.size?this.toast(e.on?`Nobody else is here yet.`:`You are playing alone right now.`):(this.typing=!0,this.chatEl.classList.add(`open`),this.chatBox.focus(),this.chatLog.scrollTop=this.chatLog.scrollHeight)}stopTyping(){this.typing&&(this.typing=!1,this.chatEl.classList.remove(`open`),this.chatBox.blur(),this.chatLog.scrollTop=this.chatLog.scrollHeight,this.chatLog.childElementCount&&this.#i())}#a(e){this.cover?.remove(),this.cover=e,this.aim.hidden=!0,this.setPrompt(null),this.root.append(e)}title(e){this.cover||(e?this.#d():this.#o())}#o(){this.started=!1;let[e,t]=mh?this.#u():[],n=q(`input`,{id:`nick`,type:`text`,maxLength:20,value:pv(),placeholder:`Your name`,ariaLabel:`Your name`,autocomplete:`nickname`,autocapitalize:`words`,spellcheck:!1,enterKeyHint:`go`,"aria-describedby":`nickmsg`,oninput:()=>{n.removeAttribute(`aria-invalid`),i.textContent=``}}),r=q(`button`,{class:`btn go`},`Play`),i=q(`p`,{id:`nickmsg`,class:`err`,role:`alert`}),a=this.#s(r,i,()=>n.value.trim(),e=>(e||(i.textContent=`Pick a name first.`,n.focus()),!!e),()=>{n.setAttribute(`aria-invalid`,`true`),n.focus(),fh||n.select()},n);this.#a(q(`div`,{class:`cover welcome`},q(`h1`,{},`Cosmik Games`),q(`p`,{class:`lead`},`Meet up on the island, then walk into a portal to play together.`),q(`div`,{class:`row wrap`},a,q(`a`,{class:`btn`,href:`/`},`Back to Cosmik.dev`),e),i,t,this.#c())),fh||(n.focus(),n.select())}#s(e,t,n,r,i,a){let o=!1,s=e.textContent,c=q(`button`,{type:`button`,class:`btn`,hidden:!0,onclick:()=>{if(o)return;let e=n();e&&mv(e),this.game.alone(e),this.game.play()}},`Play alone`);return q(`form`,{class:`row wrap`,noValidate:!0,onsubmit:async l=>{l.preventDefault();let u=n();if(!o&&r(u)){o=!0,t.textContent=``,c.hidden=!0,e.setAttribute(`aria-disabled`,`true`),e.textContent=`Joining…`,a&&(a.readOnly=!0,a.removeAttribute(`aria-invalid`));try{await this.game.join(u),mv(u),this.game.play()}catch(e){t.textContent=e?.message||`The lobby cannot be reached right now.`,c.hidden=e?.kind===`name`,c.hidden&&i?.()}o=!1,e.removeAttribute(`aria-disabled`),e.textContent=s,a&&(a.readOnly=!1)}}},a&&q(`div`,{class:`nick`},a),e,c)}lost(e=`The connection to the lobby was lost.`){if(this.cover?.classList.contains(`welcome`))return;this.game.halt(),this.close(!1);let t=q(`button`,{class:`btn go`},`Join again`),n=q(`p`,{class:`err`,role:`alert`}),r=q(`div`,{class:`cover welcome`,role:`dialog`,ariaLabel:`Disconnected`},q(`h1`,{},`Disconnected`),q(`p`,{class:`lead`},e),q(`div`,{class:`row wrap`},this.#s(t,n,()=>this.game.net.name||pv(),()=>!0,null),q(`a`,{class:`btn`,href:`/`},`Back to Cosmik.dev`)),n);r.back=()=>!0,this.#a(r),r.querySelector(`form [type=button]`).hidden=!1,fh||t.focus()}playing(){this.cover&&this.chatLog.childElementCount&&this.#i(),this.cover?.remove(),this.cover=null,this.started=!0,this.panel&&this.close(!1),this.aim.hidden=!1,document.activeElement?.blur()}#c(){return q(`div`,{class:`keys`},...(fh?[[`Left thumb`,`walk; push far to run`],[`Right thumb`,`look around`],[`Tap`,`use things`]]:[[`W A S D`,`walk`],[`Mouse`,`look around`],[`Shift`,`run`],[`Space`,`jump`],[`E`,`use things`],[`T`,`chat`],[`Esc`,`menu`]]).map(([e,t])=>q(`span`,{},q(`kbd`,{},e),t)))}#l(){let e=this.game,t=e.settings,n=(n,r,i,a)=>[q(`span`,{},r),q(`input`,{type:`range`,min:i,max:a,step:.05,value:t[n],ariaLabel:r,oninput:t=>e.set(n,+t.target.value)})];return q(`div`,{class:`opts`},...n(`volume`,`Sound`,0,1),...n(`mouse`,ph(`Mouse speed`,`Look speed`),.2,2.5),q(`span`,{},`Graphics`),q(`select`,{ariaLabel:`Graphics`,onchange:t=>e.set(`quality`,t.target.value)},...[[`auto`,`Automatic`],[`high`,`Best looking`],[`medium`,`Balanced`],[`low`,`Fastest`]].map(([e,n])=>q(`option`,{value:e,selected:t.quality===e},n))))}#u(){let e=q(`div`,{hidden:!0},q(`p`,{},`iPhones only hide the address bar for apps on the home screen. To add the games:`),q(`ol`,{class:`steps`},q(`li`,{},/FxiOS/.test(navigator.userAgent)?`Tap the share icon in the address bar, or the menu and then Share.`:`Tap the share icon. It may be inside the ••• menu.`),q(`li`,{},`Choose Add to Home Screen. If you see Open as Web App, leave it on. Then tap Add.`),q(`li`,{},`Open Cosmik Games from your home screen.`))),t=q(`button`,{class:`btn`,"aria-expanded":`false`,onclick:()=>{e.hidden=!e.hidden,t.setAttribute(`aria-expanded`,String(!e.hidden)),e.hidden||e.scrollIntoView({block:`nearest`})}},`Full screen`);return[t,e]}#d(){let e=this.game,t=q(`span`,{class:`count`}),n={Players:()=>this.#f(),Settings:()=>this.#l(),Controls:()=>this.#c(),...mh?{"Full screen":()=>{let[,e]=this.#u();return e.hidden=!1,e}}:{}},r=null,i=null,a=()=>{if(!r)return!1;let e=r;r=i=null,e.classList.add(`away`),setTimeout(()=>e.remove(),180);for(let e of s)e.setAttribute(`aria-expanded`,`false`);return l.classList.remove(`open`),!0},o=(t,o)=>{if(i===t)a();else{a(),i=t;for(let e of s)e.setAttribute(`aria-expanded`,String(e===o));l.classList.add(`open`),r=q(`section`,{class:`panel sub${e.world?.sharp()?``:` plain`}`,ariaLabel:t},q(`div`,{class:`row`},q(`h2`,{class:`grow`},t),q(`button`,{class:`x`,ariaLabel:`Back`,onclick:()=>{a(),o.focus()}},`×`)),n[t]()),u.append(r)}},s=Object.keys(n).map(e=>{let n=q(`button`,{class:`choice`,"aria-expanded":`false`,onclick:()=>o(e,n)},e,e===`Players`&&t);return n}),c=q(`button`,{class:`choice`,onclick:()=>e.play()},`Resume`),l=q(`div`,{class:`choices`},c,...s,q(`a`,{class:`choice`,href:`/`},`Back to Cosmik.dev`));[...l.children].forEach((e,t)=>{e.style.animationDelay=`${t*35}ms`}),l.addEventListener(`keydown`,e=>{let t={ArrowDown:1,ArrowUp:-1}[e.key],n=[...l.children],r=n.indexOf(document.activeElement);t&&r>=0&&(e.preventDefault(),n[(r+t+n.length)%n.length].focus())});let u=q(`div`,{class:`cover pause`,role:`dialog`,ariaLabel:`Menu`},l);u.back=()=>{let e=s.find(e=>e.ariaExpanded===`true`||e.getAttribute(`aria-expanded`)===`true`);return a()?(e?.focus(),!0):!1},u.onnet=()=>{t.textContent=e.net.friends.size?e.net.friends.size+1:``;for(let e of u.querySelectorAll(`.people`))e.draw()},this.started=!0,this.#a(u),u.onnet(),fh||c.focus()}#f(){let{net:e}=this.game,t=q(`div`,{class:`people`});return t.draw=()=>{let n=document.activeElement?.dataset?.who,r=[...e.friends.values()];t.replaceChildren(q(`p`,{class:`dim`},e.on?r.length?`You are in lobby ${e.lobby}. ${ph(`Click`,`Tap`)} someone to hide their chat. Only you stop seeing it.`:`You are the first one in lobby ${e.lobby}. Others show up here when they join.`:`You are playing alone.`),...r.map(n=>{let r=e.hidden(n.id),i=q(`button`,{class:`person`,"aria-pressed":String(r),ariaLabel:`${n.name}, ${r?`chat hidden. Show chat`:`hide chat`}`,onclick:()=>{e.hide(n.id,!e.hidden(n.id)),t.draw()}},this.game.face(n),q(`strong`,{},n.name),q(`span`,{class:`says`},r?`Chat hidden`:fv[n.g?.[0]]||`In the lobby`),q(`span`,{class:`do`},r?`Show chat`:`Hide chat`));return i.dataset.who=n.id,i})),n&&t.querySelector(`[data-who="${n}"]`)?.focus()},t.draw(),t}},gv=new L(-.66,.55,.52).normalize(),_v=L,ey=b,{PI:J,sin:Y,cos:X,hypot:ty,min:ny,max:ry,floor:iy,abs:ay}=Math,oy=J*2,sy=16,cy=(e,t,n)=>{let r=ry(0,ny(1,(n-e)/(t-e)));return r*r*(3-2*r)},ly=(e,t,n)=>e+(t-e)*n,uy={bed:.3,in:3.02,rim:3.5,foot:4.15,first:9.6,most:13.5,more:.9},dy=(e=0)=>e<uy.first-1.2?uy.first:Math.min(uy.most,Math.max(uy.first,e+uy.more)),fy=(e,t,n,r)=>{let i=ty(e,t);return[e/i*n,t/i*n,e/i*r,t/i*r]},py=[fy(-11.5,-20.5,15.6,18.6),fy(11.5,-20.5,15.6,18.6),fy(-17,17,15.6,20.4),fy(17,17,15.6,21),[0,15.6,0,18],[0,-15.6,0,-24.2],[-15.6,1,-17,1],[15.6,1,17,1]],my=[[0,20.2,3.4],[0,-26,3]],hy=[[-11.5,-20.5,6],[11.5,-20.5,6],[-17,17,4.5],[17,17,4.9],[-9.4,-27.4,1.9],[9.4,-27.4,1.9]],gy=[[-21.5,1,5,6.5],[21.5,1,5,6.5]],_y=(e,t,n=.3)=>ty(e,t)>sy+n&&!((e,t,n)=>my.some(([r,i,a])=>ty(e-r,t-i)<a+n)||py.some(([r,i,a,o])=>{let s=a-r,c=o-i,l=ry(0,ny(1,((e-r)*s+(t-i)*c)/(s*s+c*c)));return ty(e-r-s*l,t-i-c*l)<1.5+n}))(e,t,n)&&!hy.some(([r,i,a])=>ty(e-r,t-i)<a+n)&&!gy.some(([r,i,a,o])=>ay(e-r)<a+n&&ay(t-i)<o+n),e2=(()=>{let e=rr(5);return Float32Array.from({length:4096},()=>e())})(),t2=(e,t,n=0)=>{let r=iy(e),i=iy(t),a=iy(n),o=e=>e*e*(3-2*e),s=o(e-r),c=o(t-i),l=o(n-a),u=(e,t,n)=>e2[(r+e)*73+(i+t)*1009+(a+n)*2503&4095];return ly(ly(ly(u(0,0,0),u(1,0,0),s),ly(u(0,1,0),u(1,1,0),s),c),ly(ly(u(0,0,1),u(1,0,1),s),ly(u(0,1,1),u(1,1,1),s),c),l)},n2=class{list=[];c=new ey;add(e,t,n){for(let t of Object.keys(e.attributes))t!==`position`&&t!==`normal`&&e.deleteAttribute(t);e.index||e.setIndex([...Array(e.attributes.position.count).keys()]),n&&e.applyMatrix4(n);let r=e.attributes.position,i=e.attributes.normal,a=new Float32Array(r.count*3),o=new _v,s=new _v;for(let e=0;e<r.count;e++)t(this.c,o.fromBufferAttribute(r,e),s.fromBufferAttribute(i,e)),this.c.toArray(a,e*3);return e.setAttribute(`color`,new me(a,3)),this.list.push(e),this}geometry(){let e=tr(this.list);return this.list=[],e}},r2=e=>{let t=new ey(e);return e=>e.copy(t)},i2={},a2=e=>{if(!i2[e]){let t=new na(1,e);t.deleteAttribute(`uv`),t.deleteAttribute(`normal`),i2[e]=oe(t,1e-4)}return i2[e].clone()},o2=(e,t,n,r=.2,i=2.1,a=1,o=1,s=1)=>{let c=a2(e),l=c.attributes.position;for(let e=0;e<l.count;e++){let c=l.getX(e),u=l.getY(e),d=l.getZ(e),f=t*(1-r/2+r*t2(c*i+n*7.3,u*i+n,d*i+9));l.setXYZ(e,c*f*a,u*f*o,d*f*s)}return c.computeVertexNormals(),c},s2=()=>new aa({vertexColors:!0,roughness:.92}),c2=(e,t,n,r)=>{let i=[[-t/2,0],[t/2-r,0],[t/2,r]].map(([t,r])=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,a])=>[i*(e/2-r),t,a*(n/2-r)])),a=[],o=(e,t,n,r)=>a.push(...e,...t,...n,...e,...n,...r);for(let e=0;e<2;e++)for(let t=0;t<4;t++){let n=(t+1)%4;o(i[e][n],i[e][t],i[e+1][t],i[e+1][n])}o(i[2][3],i[2][2],i[2][1],i[2][0]);let s=new ra;return s.setAttribute(`position`,new fi(a,3)),s.setAttribute(`uv`,new fi(new Float32Array(a.length/3*2),2)),s.setIndex([...Array(a.length/3).keys()]),s.computeVertexNormals(),s},l2=(e,t,n,r,i)=>{let a=new ey(e),o=new ey(t),s=new ey(n);return(e,t,n)=>{let c=ry(0,ny(1,(t.y-r)/(i-r)*.62+n.y*.3+.12+(t2(t.x*4.5,t.y*4.5,t.z*4.5)-.5)*.42));c<.5?e.lerpColors(a,o,c*2):e.lerpColors(o,s,c*2-1)}},u2=(e,t,n,r=.2,i=`#8a5f3f`)=>{let a=new nn(n*.55,n,t,9,5,!0).translate(0,t/2,0),o=a.attributes.position,s=new ey(i),c=new ey(i).multiplyScalar(.55);for(let e=0;e<o.count;e++){let n=o.getY(e)/t,i=1+.75*(1-n)**7;o.setXYZ(e,o.getX(e)*i+Y(n*2.4)*r,o.getY(e),o.getZ(e)*i)}a.computeVertexNormals(),e.add(a,(e,n)=>e.lerpColors(s,c,cy(.45,1,n.y/t)*.7+.2*t2(n.x*9,n.y*2,n.z*9)))},d2=(e,t,n,r,i=4)=>{let a=ny(...t.map(e=>e[1]-e[3])),o=ry(...t.map(e=>e[1]+e[3])),s=l2(...n,a,o);t.forEach(([t,n,a,o,c=.9],l)=>e.add(o2(o>1.2?i:ny(i,2),o,r+l,.34,2.7,1,c,1).translate(t,n,a),s))},f2=[e=>{u2(e,2.9,.24,.16),d2(e,[[.15,3.9,0,1.45],[1.15,3.35,.35,.95],[-.95,3.3,.45,1],[.2,3.2,-1.05,.98],[.3,3.1,1.1,.85],[-.35,4.75,-.2,.92]],[`#2c6138`,`#57a04a`,`#b4d862`],1,3)},e=>{u2(e,2.4,.2,-.22,`#7b5540`),d2(e,[[-.1,3.1,0,1.25],[.9,2.75,-.2,.82],[-1,2.65,.1,.8],[-.1,2.65,.95,.78],[.25,3.85,.1,.8]],[`#c25a78`,`#f493ab`,`#ffdbe0`],11,3)},e=>{u2(e,1.5,.19,0,`#6e4a35`);let t=l2(`#1f5340`,`#35805a`,`#8cc27a`,.8,6);[[1.3,1.5,1.95],[1.5,1.24,1.75],[3.45,.95,1.55],[4.4,.62,1.5]].forEach(([n,r,i],a)=>{let o=[1.05,2.15,3.2,4.15][a],s=new tt(new hr([[.02,.18],[r*.7,.02],[r,.08],[r*.86,.34],[r*.45,i*.62],[.16,i*.95],[.015,i]].map(e=>new W(...e))).getPoints(11),18),c=s.attributes.position;for(let e=0;e<c.count;e++){let t=1+.07*Y(Math.atan2(c.getZ(e),c.getX(e))*6+a);c.setXYZ(e,c.getX(e)*t,c.getY(e)+o,c.getZ(e)*t)}s.computeVertexNormals(),e.add(s,t)})}],p2=e=>{let t=new ey(`#8f8578`),n=new ey(`#cdbfa6`);e.add(o2(2,.5,31,.5,1.6,1.15,.7,.95).translate(0,.16,0),(e,r,i)=>e.lerpColors(t,n,cy(-.3,.8,i.y))),e.add(o2(2,.28,37,.5,1.6,1,.75,1).translate(.52,.08,.2),(e,r,i)=>e.lerpColors(t,n,cy(-.3,.8,i.y)))},m2=(e,t,n,{cast:r=!0,tint:i}={})=>{let a=new B(e,t,n.length),o=new ce,s=new ge,c=new _v(0,1,0),l=new ey,u=rr(n.length);return n.forEach(([e,t,n,r=0,d=0,f=1],p)=>{a.setMatrixAt(p,o.compose(new _v(e,d,t),s.setFromAxisAngle(c,r),new _v(n,n*f,n))),i&&a.setColorAt(p,i(l,u,p))}),a.castShadow=r,a.receiveShadow=!0,a.computeBoundingSphere(),a},h2=e=>35.6+2.3*(t2(X(e)*1.9+5,Y(e)*1.9+5)*2-1)+1.1*(t2(X(e)*6+9,Y(e)*6+3)*2-1),g2=(e,t)=>{let n=ty(e,t);return n<30.6?0:cy(30.6,34.5,n)*1.9*cy(.38,.8,t2(e*.09+20,t*.09+4))-.12*cy(30.6,33,n)},_2=[new ey(`#6da047`),new ey(`#93bd57`),new ey(`#b9c965`)],e4=(e,t,n)=>{let r=t2(t*.16+3,n*.16+8),i=t2(t*.5,n*.5,4);e.lerpColors(_2[0],_2[1],cy(.2,.75,r*.7+i*.3)).lerp(_2[2],.5*cy(.55,.95,i))};function t4(e,t,n,{x:r=0,y:i=0,z:a=0,n:o=72,rings:s=15,seed:c=0,haze:l=null,h:u=0}={}){let d=[],f=[],p=[new ey(`#a88a6c`),new ey(`#8a6d57`),new ey(`#6c5750`),new ey(`#c2a37e`)],m=new ey;for(let e=0;e<=o;e++){let l=e%o/o*oy,u=X(l),p=Y(l);for(let m=0;m<=s;m++){let h=m/s,g=ly(.975,.03,ly(h,(iy(h*6)+cy(.55,1,h*6%1))/6,.55)**.8),_=.8+.42*t2(u*3.4+11+c,h*5,p*3.4+7)+.2*(t2(u*9+c,h*12,p*9)-.5),v=t(l)*g*ly(1,_,cy(0,.18,h));if(d.push(r+u*v,i-.35-n*(h*.8+h*h*.2)-(1-h)*.5*t2(l*12,1)+(h===1?0:(t2(u*5,h*9,p*5+c)-.5)*n*.05),a+p*v),e<o&&m<s){let t=e*(s+1)+m,n=t+s+1;f.push(t,n,t+1,n,n+1,t+1)}}}let h=new ra;h.setAttribute(`position`,new fi(d,3)),h.setIndex(f),(h=h.toNonIndexed()).computeVertexNormals(),e.add(h,(e,t)=>{let r=(i-t.y)/n,a=Y(t.y*(11/n)*2.2+t2(t.x*.14,t.z*.14)*4);e.lerpColors(p[0],p[1],cy(0,.55,r)).lerp(p[2],cy(.45,1,r)).lerp(p[3],.4*cy(.45,.95,a)),e.multiplyScalar(.82+.3*t2(t.x*.7,t.y*.9,t.z*.7)),l&&e.lerp(m.set(l),u)})}var n4=(e,t,n)=>{let r=new pe;return r.moveTo(-e,0).lineTo(e,0).lineTo(e,t).absarc(0,t,e,0,J,!1).lineTo(-e,0),n&&r.holes.push(n),r},r4=[-12,12,-56,56,-117,117,-159,159].map(e=>[Y(e*J/180)*15.45,-X(e*J/180)*15.45]);function i4(e){let t=[],n=[],r=[],i=[];for(let e=0;e<5;e++){let a=e*2.4,o=.02+e%3*.028,s=Y(a)*o*2,c=X(a)*o*2,l=.17+e*5%7*.02,u=.017,d=Y(a)*l*.5,f=X(a)*l*.5,p=t.length/3;t.push(s-X(a)*u,0,c+Y(a)*u,s+X(a)*u,0,c-Y(a)*u,s+d*.35-X(a)*u*.75,l*.6,c+f*.35+Y(a)*u*.75,s+d*.35+X(a)*u*.75,l*.6,c+f*.35-Y(a)*u*.75,s+d,l,c+f);for(let e of[0,0,.6,.6,1])n.push(0,1,0),r.push(e);i.push(p,p+1,p+2,p+1,p+3,p+2,p+2,p+3,p+4)}let a=new ra;for(let[e,i,o]of[[`position`,t,3],[`normal`,n,3],[`up`,r,1]])a.setAttribute(e,new fi(i,o));a.setIndex(i);let o=new aa({roughness:.95,side:2});return o.onBeforeCompile=e=>{e.uniforms.t=hg,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float up; varying float vUp; uniform float t;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vUp = up; { vec3 o = instanceMatrix[3].xyz; transformed.x += up * up * .05 * sin(t * 1.7 + o.x * .5 + o.z * .3); transformed.z += up * up * .03 * sin(t * 2.3 + o.x * .3); }`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vUp;`).replace(`#include <color_fragment>`,`#include <color_fragment>
diffuseColor.rgb *= mix(.74, 1.28, vUp);`).replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
normal = normalize( vNormal );`)},m2(a,o,e,{cast:!1,tint:(t,n,r)=>(e4(t,e[r][0],e[r][1]),t.multiplyScalar(.92+n()*.14))})}var a4=(e,t,n)=>Math.max(t,Math.min(n,e)),o4=(e,t)=>Math.abs(e.x-t.x)<(e.w+t.w)/2&&Math.abs(e.y-t.y)<(e.h+t.h)/2,s4=class{score=0;over=!1;lives=3;t=0;events=[];bits=[];say(e){this.events.push(e)}boom(e,t,n,r=10){for(let i=0;i<r&&this.bits.length<160;i++){let r=Math.random()*6.28,i=40+Math.random()*150;this.bits.push({x:e,y:t,vx:Math.cos(r)*i,vy:Math.sin(r)*i,t:.5,color:n})}}dust(e){this.t+=e;for(let t of this.bits)t.x+=t.vx*e,t.y+=t.vy*e,t.t-=e;this.bits=this.bits.filter(e=>e.t>0)}hurt(){this.lives--,this.lives<=0?(this.over=!0,this.say(`lose`)):this.say(`thud`)}top(e,t=``){e.fillStyle=`#fff`,e.font=`800 24px ${_e}`,e.textBaseline=`middle`,e.textAlign=`left`,e.fillText(this.score.toLocaleString(`en-US`),16,26),e.textAlign=`center`,e.fillText(t,240,26),e.textAlign=`right`,e.fillText(`♥`.repeat(Math.max(0,this.lives)),464,26);for(let t of this.bits)e.globalAlpha=Math.min(1,t.t*3),e.fillStyle=t.color,e.fillRect(t.x-2.5,t.y-2.5,5,5);e.globalAlpha=1}},c4=class extends s4{wave=0;ship={x:240,y:554,w:34,h:22};shots=[];bombs=[];foes=[];cool=0;safe=0;dir=1;stars=Array.from({length:50},()=>[Math.random()*480,Math.random()*600,.4+Math.random()]);constructor(){super(),this.next()}next(){this.wave++,this.foes=[];let e=Math.min(6,3+Math.floor(this.wave/2));for(let t=0;t<e;t++)for(let n=0;n<8;n++)this.foes.push({x:66+n*46,y:76+t*38,w:30,h:22,kind:(e-1-t)%3,dive:0,bx:0});this.dir=1,this.many=this.foes.length}step(e,t){if(this.over)return;this.dust(e);let n=this.ship;n.x=a4(n.x+(t.right-t.left)*310*e,22,458),this.cool-=e,this.safe-=e,t.fire&&this.cool<=0&&this.shots.length<4&&(this.cool=.22,this.shots.push({x:n.x,y:n.y-18,w:4,h:14}),this.say(`zap`));for(let t of this.shots)t.y-=560*e;for(let t of this.bombs)t.y+=(190+this.wave*12)*e;let r=(26+this.wave*7)*(1+1.9*(1-this.foes.length/this.many)),i=this.foes.filter(e=>!e.dive),a=!1;for(let t of i)t.x+=this.dir*r*e,(t.x>458&&this.dir>0||t.x<22&&this.dir<0)&&(a=!0);if(a){this.dir*=-1;for(let e of i)e.y+=14}if(i.length&&Math.random()<e*(.16+this.wave*.05)){let e=i[Math.floor(Math.random()*i.length)];e.dive=1,e.bx=e.x,e.a=0}for(let t of this.foes)t.dive&&(t.a+=e,t.y+=(150+this.wave*9)*e,t.x=a4(t.bx+Math.sin(t.a*3.4)*70,18,462),t.y>620&&(t.y=60,t.dive=0));if(this.foes.length&&Math.random()<e*(.55+this.wave*.16)){let e=this.foes[Math.floor(Math.random()*this.foes.length)];e.y<430&&this.bombs.push({x:e.x,y:e.y+14,w:5,h:12})}for(let e of this.shots)for(let t of this.foes)!t.dead&&!e.dead&&o4(e,t)&&(e.dead=t.dead=!0,this.score+=[10,20,30][t.kind]*(t.dive?3:1),this.boom(t.x,t.y,[`#4cc8ff`,`#ffd14c`,`#ff5fa2`][t.kind]),this.say(`pop`));if(this.safe<=0){let e=[...this.bombs,...this.foes].find(e=>!e.dead&&o4(e,n));e?(e.dead=!0,this.boom(n.x,n.y,`#ffffff`,24),this.safe=2,this.hurt()):i.some(e=>e.y>520)&&(this.lives=1,this.hurt())}this.shots=this.shots.filter(e=>!e.dead&&e.y>-20),this.bombs=this.bombs.filter(e=>!e.dead&&e.y<620),this.foes=this.foes.filter(e=>!e.dead),!this.foes.length&&!this.over&&(this.score+=100*this.wave,this.bombs=[],this.say(`win`),this.next())}draw(e){e.fillStyle=`#070b1a`,e.fillRect(0,0,480,600),e.fillStyle=`#6f7fb5`;for(let[t,n,r]of this.stars)e.fillRect(t,(n+this.t*26*r)%600,r*2,r*2);for(let t of this.foes){let n=Math.sin(this.t*7+t.x*.05)*5;e.fillStyle=[`#4cc8ff`,`#ffd14c`,`#ff5fa2`][t.kind],e.beginPath(),e.ellipse(t.x,t.y,9,11,0,0,7),e.fill(),e.beginPath();for(let r of[-1,1])e.moveTo(t.x+r*7,t.y-4),e.lineTo(t.x+r*18,t.y-6-n),e.lineTo(t.x+r*15,t.y+8),e.closePath();e.fill(),e.fillStyle=`#070b1a`,e.fillRect(t.x-5,t.y-3,3,4),e.fillRect(t.x+2,t.y-3,3,4)}e.fillStyle=`#8dffb0`;for(let t of this.shots)e.fillRect(t.x-2,t.y-7,4,14);e.fillStyle=`#ff7a5c`;for(let t of this.bombs)e.fillRect(t.x-2.5,t.y-6,5,12);if(this.safe<=0||Math.floor(this.t*12)%2){let{x:t,y:n}=this.ship;e.fillStyle=`#f4f6f9`,e.beginPath(),e.moveTo(t,n-17),e.lineTo(t+17,n+11),e.lineTo(t,n+5),e.lineTo(t-17,n+11),e.fill(),e.fillStyle=`#ff8a3c`,e.beginPath(),e.moveTo(t-5,n+9),e.lineTo(t,n+17+Math.sin(this.t*40)*4),e.lineTo(t+5,n+9),e.fill()}this.top(e,`Wave ${this.wave}`)}},l4=class extends s4{level=0;bat={x:240,y:566,w:92,h:13};ball={x:0,y:0,vx:0,vy:0,w:13,h:13,held:!0};bricks=[];gifts=[];wide=0;constructor(){super(),this.next()}next(){this.level++,this.bricks=[];let e=Math.min(8,4+this.level);for(let t=0;t<e;t++)for(let e=0;e<9;e++)this.level%3==2&&(t+e)%4==3||this.level%3==0&&Math.abs(e-4)>t+1||this.bricks.push({x:40+e*50,y:76+t*24,w:46,h:20,hp:t<Math.floor(this.level/3)+1?2:1,row:t});this.ball.held=!0,this.gifts=[]}get speed(){return 370+this.level*22}step(e,t){if(this.over)return;this.dust(e);let n=this.bat,r=this.ball;if(this.wide-=e,n.w+=((this.wide>0?146:92)-n.w)*Math.min(1,e*8),n.x=a4(t.aim??n.x+(t.right-t.left)*460*e,n.w/2,480-n.w/2),r.held&&(r.x=n.x,r.y=n.y-14,t.fire&&!this.was)){r.held=!1;let e=(Math.random()-.5)*.7;r.vx=Math.sin(e)*this.speed,r.vy=-Math.cos(e)*this.speed,this.say(`tick`)}this.was=t.fire;let i=Math.ceil(this.speed*e/5);for(let t=0;t<i&&!r.held;t++){if(r.x+=r.vx*e/i,r.y+=r.vy*e/i,r.x<7&&(r.x=7,r.vx=Math.abs(r.vx),this.say(`tick`)),r.x>473&&(r.x=473,r.vx=-Math.abs(r.vx),this.say(`tick`)),r.y<54&&(r.y=54,r.vy=Math.abs(r.vy),this.say(`tick`)),r.vy>0&&o4(r,n)){let e=a4((r.x-n.x)/(n.w/2),-1,1)*1.05;r.vx=Math.sin(e)*this.speed,r.vy=-Math.cos(e)*this.speed,r.y=n.y-14,this.say(`putt`)}let t=this.bricks.find(e=>o4(r,e));if(t){let e=(r.w+t.w)/2-Math.abs(r.x-t.x),n=(r.h+t.h)/2-Math.abs(r.y-t.y);e<n?(r.vx=Math.abs(r.vx)*Math.sign(r.x-t.x||1),r.x+=Math.sign(r.x-t.x||1)*e):(r.vy=Math.abs(r.vy)*Math.sign(r.y-t.y||1),r.y+=Math.sign(r.y-t.y||1)*n),Math.abs(r.vy)<60&&(r.vy=60*Math.sign(r.vy||1)),--t.hp<=0?(this.bricks.splice(this.bricks.indexOf(t),1),this.score+=10+(8-t.row)*2,this.boom(t.x,t.y,u4[t.row%8],8),this.say(`pop`),Math.random()<.1&&this.gifts.push({x:t.x,y:t.y,w:26,h:26,life:Math.random()<.25})):this.say(`clank`)}r.y>612&&(r.held=!0,this.wide=0,this.hurt())}for(let t of this.gifts)t.y+=130*e,o4(t,n)&&(t.dead=!0,this.say(`win`),t.life?this.lives=Math.min(5,this.lives+1):this.wide=14,this.score+=25);this.gifts=this.gifts.filter(e=>!e.dead&&e.y<620),!this.bricks.length&&!this.over&&(this.score+=150,this.say(`win`),this.next())}draw(e){e.fillStyle=`#12101f`,e.fillRect(0,0,480,600),e.fillStyle=`#2a2744`,e.fillRect(0,44,480,3);for(let t of this.bricks)e.fillStyle=u4[t.row%8],e.beginPath(),e.roundRect(t.x-t.w/2,t.y-t.h/2,t.w,t.h,5),e.fill(),e.fillStyle=t.hp>1?`rgba(255,255,255,.55)`:`rgba(255,255,255,.2)`,e.fillRect(t.x-t.w/2+4,t.y-t.h/2+3,t.w-8,t.hp>1?14:4);for(let t of this.gifts)e.fillStyle=t.life?`#ff5f7a`:`#4cc8ff`,e.beginPath(),e.arc(t.x,t.y,13,0,7),e.fill(),e.fillStyle=`#fff`,e.font=`800 17px ${_e}`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(t.life?`♥`:`↔`,t.x,t.y+1);e.fillStyle=this.wide>0&&this.wide<3&&Math.floor(this.t*8)%2?`#9adfff`:`#f4f6f9`,e.beginPath(),e.roundRect(this.bat.x-this.bat.w/2,this.bat.y-6,this.bat.w,13,6),e.fill(),e.fillStyle=`#ffd14c`,e.beginPath(),e.arc(this.ball.x,this.ball.y,7,0,7),e.fill(),this.top(e,`Level ${this.level}`)}},u4=[`#ff5f7a`,`#ff8a3c`,`#ffd14c`,`#5be07a`,`#3fc9b8`,`#4cc8ff`,`#7d8cff`,`#c58bff`],d4=[{name:`Star Swarm`,make:c4,how:`Clear every wave before it reaches you. Divers are worth three times as much.`,keys:[[`A D`,`move`],[`Space`,`shoot`]],color:`#4cc8ff`},{name:`Brick Buster`,make:l4,how:`Hit the ball off the edge of your bat to steer it. Catch what falls.`,keys:[[`A D or mouse`,`move`],[`Space or click`,`let the ball go`]],color:`#ffd14c`},{name:`Hungry Snake`,make:class extends s4{N=20;M=23;lives=1;body=[[9,12],[8,12],[7,12]];dir=[1,0];turns=[];due=0;food=[14,12];gold=null;grow=0;eaten=0;free(){for(let e=0;e<500;e++){let e=[Math.floor(Math.random()*this.N),Math.floor(Math.random()*this.M)];if(![...this.body,this.food,this.gold||[-1,-1]].some(t=>t[0]===e[0]&&t[1]===e[1]))return e}return null}get pace(){return Math.max(.065,.145-this.eaten*.0022)}turn(e){let t=this.turns.at(-1)||this.dir;this.turns.length<3&&t[0]*e[0]+t[1]*e[1]===0&&this.turns.push(e)}step(e,t){if(this.over)return;this.dust(e);for(let[e,n]of[[`left`,[-1,0]],[`right`,[1,0]],[`up`,[0,-1]],[`down`,[0,1]]])t[e]&&!this[e]&&this.turn(n);for(let e of[`left`,`right`,`up`,`down`])this[e]=t[e];if(this.gold&&(this.gold.t-=e)<0&&(this.gold=null),this.due+=e,this.due<this.pace)return;this.due=Math.min(this.due-this.pace,this.pace),this.turns.length&&(this.dir=this.turns.shift());let n=[(this.body[0][0]+this.dir[0]+this.N)%this.N,(this.body[0][1]+this.dir[1]+this.M)%this.M];if(this.body.slice(0,this.grow?void 0:-1).some(e=>e[0]===n[0]&&e[1]===n[1])){this.boom(n[0]*24+12,n[1]*24+60,`#5be07a`,40),this.hurt();return}this.body.unshift(n),this.grow?this.grow--:this.body.pop();let r=e=>e&&e[0]===n[0]&&e[1]===n[1];if(r(this.food)){if(this.eaten++,this.grow+=2,this.score+=10+Math.floor(this.eaten/5)*5,this.say(`pop`),this.boom(n[0]*24+12,n[1]*24+60,`#ff5f7a`,8),this.food=this.free(),!this.food){this.over=!0,this.say(`win`);return}this.eaten%6==0&&(this.gold=this.free(),this.gold&&(this.gold.t=6))}else r(this.gold)&&(this.score+=75,this.gold=null,this.say(`win`))}draw(e){e.fillStyle=`#0d1a14`,e.fillRect(0,0,480,600),e.fillStyle=`#11231a`;for(let t=0;t<this.N;t++)for(let n=t%2;n<this.M;n+=2)e.fillRect(t*24,n*24+48,24,24);let t=(t,n,r)=>{e.fillStyle=n,e.beginPath(),e.arc(t[0]*24+12,t[1]*24+60,r,0,7),e.fill()};this.food&&t(this.food,`#ff5f7a`,8+Math.sin(this.t*6)),this.gold&&t(this.gold,`#ffd14c`,9+Math.sin(this.t*12)*1.5),this.body.forEach(([t,n],r)=>{e.fillStyle=r?r%2?`#4fc96b`:`#43b55e`:`#a5f5b5`,e.beginPath(),e.roundRect(t*24+1,n*24+49,22,22,7),e.fill()});let[n,r]=this.body[0],[i,a]=this.dir;e.fillStyle=`#0d1a14`;for(let t of[-1,1])e.beginPath(),e.arc(n*24+12+i*4+a*t*5,r*24+60+a*4+i*t*5,2.6,0,7),e.fill();e.fillStyle=`#081009`,e.fillRect(0,0,480,48),this.lives=Math.min(1,this.lives),this.top(e,`Length ${this.body.length}`)}},how:`Eat and grow. The edges wrap round, but do not bite yourself.`,keys:[[`W A S D`,`turn`]],color:`#5be07a`}],f4=[[`#ff4f7b`,`#4cc8ff`],[`#7d5cff`,`#ffd14c`],[`#2fbf8f`,`#ff8a3c`]],p4={KeyA:`left`,ArrowLeft:`left`,KeyD:`right`,ArrowRight:`right`,KeyW:`up`,ArrowUp:`up`,KeyS:`down`,ArrowDown:`down`,Space:`fire`},m4=class{best=d4.map((e,t)=>Math.max(0,Math.floor(+localStorage.getItem(`studio.arcade${t}`))||0));tops=d4.map(()=>null);#e=[];constructor(e){this.world=e,e.arcade=this}screen(e){let t=document.createElement(`canvas`);t.width=384,t.height=288;let n=new st(t);return n.colorSpace=en,this.#e[e]={c:t,t:n},this.#t(e),n}#t(e){let t=this.#e[e];if(!t)return;let n=t.c.getContext(`2d`),r=d4[e],i=this.top(e),a=new r.make;n.save(),n.scale(.8,.8),n.translate(0,-40),a.lives=0,a.draw(n),n.restore(),n.fillStyle=`rgba(6,8,14,.62)`,n.fillRect(0,86,384,128),n.textAlign=`center`,n.textBaseline=`middle`,n.fillStyle=r.color,n.font=`800 52px ${_e}`,n.fillText(r.name,192,126,360),n.fillStyle=`#fff`,n.font=`700 28px ${_e}`,n.fillText(i?`${i.name}: ${i.s.toLocaleString(`en-US`)}`:`No high score yet`,192,180,360),t.t.needsUpdate=!0}top(e){let t=this.best[e]?{name:`You`,s:this.best[e]}:null,n=this.tops[e];return n&&n.s>(t?.s||0)?n:t}other(e,t){let n=this.tops[t.g],r=!n||t.s>n.s;r&&(this.tops[t.g]={name:e.name,s:t.s},this.#t(t.g)),!t.old&&r&&this.world.toast(`${e.name} scored ${t.s.toLocaleString(`en-US`)} on ${d4[t.g].name}!`)}hello(){this.best.forEach((e,t)=>{e&&this.world.emit({k:`arc`,g:t,s:e,old:!0})})}#n(e,t){return t<=this.best[e]?!1:(this.best[e]=t,localStorage.setItem(`studio.arcade${e}`,t),this.world.emit({k:`arc`,g:e,s:t}),this.#t(e),!0)}open(e,t,n){let r=d4[n],i=q(`canvas`,{width:480,height:600,tabIndex:0,class:`cab`}),a=i.getContext(`2d`),o={left:!1,right:!1,up:!1,down:!1,fire:!1},s=q(`div`,{class:`cabside`}),c=null,l=!0,u=0,d=!1,f=q(`p`,{class:`says`,role:`status`}),p=q(`div`,{}),m=q(`button`,{type:`button`,class:`btn go`,onclick:()=>g()},`Start`),h=()=>{let e=this.top(n);p.replaceChildren(q(`div`,{class:`dim`},`High score`),q(`strong`,{class:`have`},e?e.s.toLocaleString(`en-US`):`0`),q(`div`,{class:`dim`},e?e.name===`You`?`Set by you`:`Set by ${e.name}`:`Be the first`))},g=()=>{c=new r.make;for(let e in o)e!==`aim`&&(o[e]=!1);f.textContent=``,m.hidden=!0,i.focus(),t.sound.play(`ding`,.5)},_=()=>{let e=c.score,t=this.best[n],r=this.#n(n,e);f.textContent=r?`${e.toLocaleString(`en-US`)} points. ${t?`A new best!`:`Your first score!`}`:`${e.toLocaleString(`en-US`)} points.`,f.className=`says ${r?`good`:``}`,m.textContent=`Play again`,m.hidden=!1,h(),setTimeout(()=>{l&&c?.over&&m.focus()},900)},v=e=>{if(!l)return;requestAnimationFrame(v);let n=Math.min(.04,Math.max(0,(e-u)/1e3));u=e;let i=c;if(i&&!i.over){o.aim=d?o.x:void 0,i.step(n,o);let e=new Set(i.events);i.events=[];for(let n of e)t.sound.play(n===`zap`?`tick`:n===`pop`?`plop`:n,n===`zap`?1:.6);i.over&&_()}else i?.dust(n);(i||S).draw(a),(!i||i.over)&&(a.fillStyle=`rgba(6,8,14,.55)`,a.fillRect(0,250,480,100),a.fillStyle=r.color,a.font=`800 46px ${_e}`,a.textAlign=`center`,a.textBaseline=`middle`,a.fillText(i?`Game over`:r.name,240,302))},y=e=>{let t=p4[e.code];!t||e.target.closest?.(`button`)&&c?.over!==!1||(e.preventDefault(),e.type===`keydown`&&t!==`fire`&&t!==`up`&&(d=!1),o[t]=e.type===`keydown`)},b=e=>{let t=i.getBoundingClientRect();o.x=(e.clientX-t.left)/t.width*480,d=!0},x=e=>{c&&!c.over&&(o.fire=e.type===`mousedown`)},S=new r.make,C=q(`div`,{class:`arcade`},i,s);if(s.append(p,q(`p`,{},r.how),q(`div`,{class:`cabkeys`},...(fh?[]:r.keys).map(([e,t])=>q(`div`,{},q(`kbd`,{},e),` `,t))),f,m),h(),C.addEventListener(`keydown`,y),C.addEventListener(`keyup`,y),n===1&&i.addEventListener(`mousemove`,b),i.addEventListener(`mousedown`,x),addEventListener(`mouseup`,x),fh){let e=(e,t,n)=>rv(q(`button`,{type:`button`,class:`act`,ariaLabel:n},e),()=>{c&&!c.over&&(d=!1,o[t]=!0)},()=>setTimeout(()=>{o[t]=!1},40));if(C.prepend(q(`div`,{class:`cabpad`},...n===2?[e(`▲`,`up`,`Up`),q(`div`,{class:`row`},e(`◀`,`left`,`Left`),e(`▶`,`right`,`Right`)),e(`▼`,`down`,`Down`)]:[q(`div`,{class:`row`},e(`◀`,`left`,`Left`),e(`▶`,`right`,`Right`))])),n!==2&&s.append(e(n?`Let go`:`Fire`,`fire`,`Fire`)),i.style.touchAction=`none`,n===1)for(let e of[`pointerdown`,`pointermove`])i.addEventListener(e,b)}return e.openTable(r.name,``,C,()=>{l=!1,removeEventListener(`mouseup`,x),c&&!c.over&&this.#n(n,c.score)}),m.focus(),requestAnimationFrame(e=>{u=e,v(e)}),{get live(){return c},keys:o}}},h4=.76,g4=1.37,_4=.785,e3=.15,t3=.02,n3=9.8,r3=1.55,i3=.88,a3=.93;function o3(e,t,n,r){return{p:[...e],v:[(t-e[0])/r,(.805-e[1])/r+n3*r/2,(n-e[2])/r]}}function s3({p:e,v:t}){let n=e[1]-_4-t3,r=(t[1]+Math.sqrt(Math.max(0,t[1]*t[1]+2*n3*n)))/n3;return{t:r,x:e[0]+t[0]*r,z:e[2]+t[2]*r}}function c3({p:e,v:t}){let n=-e[2]/t[2];return n>0?e[1]+t[1]*n-n3*n*n/2-_4-e3-t3:1}function l3(e,t){let{p:n,v:r}=e,i=s3(e),a=Math.abs(i.x)<=.78&&Math.abs(i.z)<=1.3900000000000001,o=-n[2]/r[2];if(o>0&&t>o&&c3(e)<0&&Math.abs(n[0]+r[0]*o)<.86){let e=n[1]+r[1]*o-n3*o*o/2;return[n[0]+r[0]*o,Math.max(.805,e-n3*(t-o)**2/2),Math.sign(n[2])*(.03+Math.min(.12,(t-o)*.3))]}if(t<=i.t||!a)return[n[0]+r[0]*t,Math.max(t3,n[1]+r[1]*t-n3*t*t/2),n[2]+r[2]*t];let s=t-i.t,c=(n3*i.t-r[1])*i3,l=i.x+r[0]*a3*s,u=i.z+r[2]*a3*s,d=.805+c*s-n3*s*s/2;return[l,Math.max(Math.abs(u)<1.37&&Math.abs(l)<.76?.805:t3,d),u]}function u3(e,t,n,r){let i=-Math.sign(e[2]),a=Math.min(1,Math.hypot(n,r)/5),o=Math.max(-1.2,Math.min(1.2,e[0]*.2+t*.42+n*.17)),s=i*(.72+a*.42+Math.max(0,r)*.045),c=.66-a*.24,l=o3(e,o,s,c);for(;c3(l)<.03&&c<1.1;)l=o3(e,o,s,c+=.03);return l}var d3=(e,t,n)=>o3([t,1.025,e*r3],Math.max(-.6,Math.min(.6,n)),-e*.8,.62),f3=([e,t],n)=>{let r=e+t;return(e>=10&&t>=10?r:Math.floor(r/2))%2?-n:n},p3=([e,t])=>Math.max(e,t)>=11&&Math.abs(e-t)>=2?e>t?1:-1:0,m3=(e,t,n,r,i=Math.random)=>e+Math.sign(t-e)*Math.min(Math.abs(t-e),r.speed*Math.max(0,n-.15))+(i()+i()+i()-1.5)*r.slip*Math.min(2,.95/n),h3=e=>{let t=Math.max(0,Math.min(1,.35+e*.08));return{speed:1.5+t*1.3,slip:.225-t*.09,reach:.17,power:1+t*2.6}},g3=e=>new l().cyl(`satin`,e,.085,.085,.012,0,0,0,28,0,Math.PI/2).cyl(`satin`,`#c9a06b`,.087,.087,.006,0,0,0,28,0,Math.PI/2).rbox(`satin`,`#b98a56`,.03,.12,.022,.008,0,-.13,0).build(),_3=L,e6=class{on=!1;side=1;score=[0,0];first=1;pal=null;claimed=new Map;state=`idle`;#e=null;#t=0;#n={x:0,y:1,vx:0,vy:0};#r={x:0,y:1,to:0};#i={x:0,y:1,tx:0,ty:1};#a=0;#o=0;constructor(e,t,n){this.world=t,t.pong=this;let{k:r}=e,i=this.g=new hn;i.applyMatrix4(n),e.add(i),this.m=e.m.clone().multiply(n),this.inv=this.m.clone().invert(),this.turn=Math.atan2(this.m.elements[8],this.m.elements[10]),r.at(n,()=>{r.rbox(`satin`,`#1f6f5c`,h4*2,.05,g4*2,.01,0,_4-.025,0).box(`matte`,`#ffffff`,.012,.003,g4*2-.04,0,_4+.001,0).box(`matte`,`#ffffff`,h4*2+.2,.02,.015,0,_4+.145,0).solid(h4*2,g4*2,0,0);for(let e of[-1,1]){r.box(`matte`,`#fff`,.02,.003,g4*2,e*(h4-.012),_4+.001,0).box(`matte`,`#fff`,h4*2,.003,.02,0,_4+.001,e*(g4-.012)).box(`metal`,`#2a2d31`,.02,.16,.02,e*(h4+.1),_4+.075,0);for(let t of[-1,1])r.box(`metal`,`#2a2d31`,.05,.74,.05,e*.6,.37,t)}});let a=new j(new tn(h4*2+.2,.135),new F({color:`#ffffff`,transparent:!0,opacity:.4,side:2,depthWrite:!1}));a.position.y=_4+.07,i.add(a),this.pads=[g3(`#d64545`),g3(`#2f6690`)],this.pads.forEach(e=>i.add(e)),this.ball=new j(new z(t3,14,10),new aa({color:`#ffffff`,emissive:`#ffffff`,emissiveIntensity:.25})),this.ball.castShadow=!0,i.add(this.ball),this.dot=new j(new it(.03,16).rotateX(-Math.PI/2),new F({color:`#000000`,transparent:!0,opacity:.35,depthWrite:!1})),this.dot.renderOrder=3,i.add(this.dot);let o=h(256,160,e=>{e.fillStyle=`#10141a`,e.fillRect(0,0,256,160),e.fillStyle=`#6fe3ff`;for(let t of[78,178])e.beginPath(),e.roundRect(t-16,42,32,48,14),e.fill();e.lineWidth=9,e.strokeStyle=`#6fe3ff`,e.lineCap=`round`,e.beginPath(),e.arc(128,92,30,.5,Math.PI-.5),e.stroke()}),s=new l;s.cyl(`satin`,`#2a2f37`,.24,.27,.14,0,.1,0).cyl(`metal`,`#c4c8cc`,.05,.05,.6,0,.45,0).rbox(`satin`,`#f4f2ed`,.4,.46,.28,.09,0,.93,0).rbox(`satin`,`#ff8a3c`,.42,.07,.3,.03,0,.83,0).rbox(`satin`,`#f4f2ed`,.36,.26,.26,.07,0,1.33,0).cyl(`metal`,`#c4c8cc`,.012,.012,.14,0,1.52,0,8).sph(`satin`,`#ff8a3c`,.03,0,1.6,0);for(let e of[-1,1])s.cyl(`satin`,`#ff8a3c`,.05,.05,.05,e*.2,1.33,0,14,0,0,Math.PI/2);this.bot=new hn,this.bot.add(s.build());let c=new j(new tn(.3,.19),new F({map:o}));c.position.set(0,1.33,.133),this.bot.add(c),i.add(this.bot);for(let e of[1,-1])t.interact.push({at:new _3(0,.9,e*1.2).applyMatrix4(this.m),reach:2.7,aim:.75,get label(){let n=t.pong.#s(e),r=t.pong.#s(-e);return n?`${n.name} is playing here`:r?`Play ping-pong with ${r.name}`:`Play ping-pong`},when:t=>new _3(t.x,0,t.z).applyMatrix4(this.inv).z*e>.6,use:()=>this.start(e)});this.says=q(`strong`,{}),this.info=q(`span`,{}),this.hud=q(`div`,{id:`putt`,hidden:!0},this.says,this.info,!fh&&q(`p`,{},...[[`Mouse`,`move your paddle; flick it to hit harder`],[`Click`,`serve`],[`E`,`step away`]].map(([e,t])=>q(`span`,{},q(`kbd`,{},e),t)))),document.getElementById(`ui`).append(this.hud),this.#f(),e.world.updates.push(e=>{this.on||this.#S(e)})}#s(e){for(let[t,n]of this.claimed)if(n.s===e)return{id:t,name:n.name};return null}#c(e,t){this.says.textContent=e,t!==void 0&&(this.info.textContent=t)}get them(){return this.pal?.name||`The robot`}#l(e=this.score){return this.side===1?e:[e[1],e[0]]}#u(){let[e,t]=this.#l();return`${e} to ${t}`}#d(e,t,n,r,i){e.position.set(t,n,r),e.rotation.set(-.12,i>0?0:Math.PI,-t*.5*i)}#f(){this.#d(this.pads[0],.3,_4+.02,.95,1),this.pads[0].rotation.set(-Math.PI/2,0,.4),this.#d(this.pads[1],-.3,_4+.02,-.95,1),this.pads[1].rotation.set(-Math.PI/2,0,2.6),this.ball.position.set(.1,_4+t3,.8),this.dot.visible=!1,this.bot.position.set(0,0,-2),this.bot.rotation.y=0}start(e){this.#s(e)?this.world.toast(`Someone is already playing at this end.`):(this.on=!0,this.side=e,this.cam=null,this.#n.x=0,this.#n.y=1,this.world.emit({k:`pong`,a:`sit`,s:e}),document.getElementById(`toast`).hidden=!0,this.pal=this.#s(-e),this.#p(e),this.pal&&this.world.emit({k:`pong`,a:`new`}))}#p(e){this.score=[0,0],this.first=e,this.#m(),this.#c(this.pal?`You against ${this.pal.name}`:`You against the robot`,`First to 11, two points clear.`)}#m(){this.state=`serve`,this.#e=null,this.#t=0,this.turnOf=f3(this.score,this.first)}stop(e){this.on&&(this.on=!1,this.state=`idle`,this.pal=null,this.world.emit({k:`pong`,a:`sit`,s:0}),this.#e=null,this.#f(),this.hud.hidden=!0,e&&(e.vx=e.vz=0,e.pitch=-.15))}look(e,t){if(!this.on)return;let n=this.#n;n.x=Math.max(-1.05,Math.min(1.05,n.x+e*.0021*this.side)),n.y=Math.max(.72,Math.min(1.6,n.y-t*.0017))}press(){this.on&&this.state===`serve`&&this.turnOf===this.side&&this.#t>.25&&this.#h(d3(this.side,this.#n.x,this.#n.x*.4+this.#n.vx*.15))}release(){}cancel(){}#h(e){this.world.emit({k:`pong`,a:`hit`,p:e.p.map(e=>Math.round(e*1e4)/1e4),v:e.v.map(e=>Math.round(e*1e4)/1e4)}),this.#g(e)}#g(e){if(this.#e={...e,...function(e){let t=-Math.sign(e.p[2]),n=s3(e),r=-e.p[2]/e.v[2];if(c3(e)<0&&Math.abs(e.p[0]+e.v[0]*r)<.86)return{kind:`net`,t:r};if(Math.abs(n.x)>.78||n.z*t<0||n.z*t>1.3900000000000001)return{kind:`out`,t:n.t+.25};let i=n.t+(r3*t-n.z)/(e.v[2]*a3),a=l3(e,i);return{kind:`in`,t:i,x:a[0],y:a[1]}}(e),land:0},this.#t=0,this.state=`rally`,this.from=Math.sign(e.p[2]),this.turnOf=-this.from,this.#_(`putt`,.8),this.on&&!this.pal&&this.from===this.side&&this.#e.kind===`in`){let e=this.#l();this.b=h3(e[0]-e[1]),this.#r.to=m3(this.#r.x,this.#e.x,this.#e.t,this.b)}}#_(e,t=1){this.world.sound(e,new _3(0,1,0).applyMatrix4(this.m),t)}#v(e,t){let n=[...this.score];n[e===1?0:1]++,this.pal&&this.world.emit({k:`pong`,a:`pt`,s:n,w:+(e===1),y:t}),this.#y(n,e,t)}#y(e,t,n){this.score=e,this.state=`point`,this.#o=0;let r=t===this.side,i=p3(e);this.#_(i?i===this.side?`win`:`lose`:r?`chip`:`thud`,.7),this.#c(i?i===this.side?`You win the game!`:`${this.them} ${this.pal,`wins`} the game`:n===`out`?r?`${this.them} missed the table`:`You missed the table`:r?`Your point!`:`Missed it`,this.#u())}other(e,t){let n=e.id;if(t.a===`sit`){if(t.s){if(this.claimed.set(n,{s:t.s,name:e.name,id:n}),this.on&&t.s===this.side&&n<this.world.myId()){this.stop(this.world.player),this.world.toast(`${e.name} got to that end first.`);return}}else this.claimed.delete(n);this.#b();return}let r=this.claimed.get(n);r&&(t.a===`pad`&&(r.x=t.p[0],r.y=t.p[1]),this.on&&n!==this.pal?.id||(t.a===`new`&&this.on&&this.#p(this.side),t.a===`hit`&&Math.sign(t.p[2])===r.s&&this.#g({p:t.p,v:t.v}),t.a===`pt`&&(this.on?this.#y(t.s,t.w?1:-1,t.y):(this.state=`idle`,this.#e=null))))}gone(e){this.claimed.delete(e)&&this.#b()}#b(){if(!this.on){this.claimed.size||(this.#e=null,this.#f());return}let e=this.#s(-this.side);if(e?.id===this.pal?.id)return;let t=this.pal;this.pal=e,e&&t||this.#p(this.side),this.#c(e?`${e.name} wants to play!`:`${t.name} left`,e?`New game. You serve first.`:`The robot takes over.`)}hello(){this.on&&this.world.emit({k:`pong`,a:`sit`,s:this.side})}#x(e,t){if(!e)return;let n=l3(e,t);this.ball.position.set(...n),this.ball.visible=!0,this.dot.visible=Math.abs(n[0])<.76&&Math.abs(n[2])<1.37,this.dot.position.set(n[0],_4+.004,n[2]),e.kind!==`net`&&Math.sign(e.v[2])===Math.sign(n[2])&&!e.land&&n[1]<.785+.05&&(e.land=1,this.#_(`tick`,1.6))}#S(e){if(!this.claimed.size)return;this.#t+=e;let{pads:t}=this,n=!1;for(let r of[1,-1]){let i=this.#s(r)&&this.claimed.get(this.#s(r).id),a=t[r===1?0:1];i&&(a.position.x+=((i.x??0)-a.position.x)*Math.min(1,e*14),a.position.y+=((i.y??1)-a.position.y)*Math.min(1,e*14),this.#d(a,a.position.x,a.position.y,r*(r3+.03),r),n=!0)}if(this.bot.visible=this.claimed.size<2&&n,this.bot.visible){let e=-[...this.claimed.values()][0].s,n=t[e===1?0:1];this.#d(n,this.ball.position.x*.7,1,e*r3,e),this.bot.position.set(this.ball.position.x*.7-.25*e,0,e*2),this.bot.rotation.y=e>0?Math.PI:0}this.#e&&this.#t<3&&this.#x(this.#e,this.#t)}update(e,t,n,r,i){if(this.hud.hidden=!this.on||!r,!this.on)return;let{side:a,pads:o}=this,s=this.#n,c=(e,t)=>n.has(e)||n.has(t),l=c(`KeyD`,`ArrowRight`)-c(`KeyA`,`ArrowLeft`),u=c(`KeyW`,`ArrowUp`)-c(`KeyS`,`ArrowDown`);if((l||u)&&this.look(l*e*1100,-u*e*1100),n.has(`Space`)&&this.press(),e>0){let t=this.px??s.x,n=this.py??s.y,r=Math.min(1,e*22);s.vx+=((s.x-t)/e-s.vx)*r,s.vy+=((s.y-n)/e-s.vy)*r,this.px=s.x,this.py=s.y}let d=o[a===1?0:1],f=o[+(a===1)],p=this.#i,m=this.#r,h=this.pal&&this.claimed.get(this.pal.id);this.#d(d,s.x,s.y,a*(r3+.03),a),this.#t+=e;let g=this.#e;if(this.pal){if(p.x+=((h?.x??0)-p.x)*Math.min(1,e*14),p.y+=((h?.y??1)-p.y)*Math.min(1,e*14),(this.#a+=e)>.07){this.#a=0;let e=[s.x,s.y].map(e=>Math.round(e*100)/100);e.join()!==this.last&&(this.last=e.join(),this.world.emit({k:`pong`,a:`pad`,p:e}))}}else{if(this.state===`rally`&&this.turnOf!==a&&g?.kind===`in`){let t=Math.max(0,g.t-this.#t);m.x+=(m.to-m.x)*Math.min(1,e/Math.max(e,t*.7)),m.y+=(g.y-m.y)*Math.min(1,e*7)}else m.x+=(0-m.x)*Math.min(1,e*2.2),m.y+=(1-m.y)*Math.min(1,e*3);p.x=m.x,p.y=m.y}if(this.#d(f,p.x,p.y,-a*(r3+.03),-a),this.bot.visible=!this.pal,this.bot.position.set(p.x+.25*a,0,-a*2),this.bot.rotation.y=a>0?0:Math.PI,this.state===`serve`){let e=this.turnOf===a,t=this.turnOf*r3;this.dot.visible=!1,this.ball.position.set(e?s.x:p.x,_4+.24,t),this.ball.visible=!0;let n=e?ph(`Your serve: click`,`Your serve: tap`):`${this.them} ${this.pal?`serves`:`is serving`}`;this.#t>1.6&&this.says.textContent!==n&&this.#c(n,this.#u()),!e&&!this.pal&&this.#t>2&&this.#g(d3(-a,m.x,(Math.random()-.5)*1.1))}else if(this.state===`rally`&&g){this.#x(g,this.#t);let e=this.#t>=g.t;this.turnOf===a?e&&(g.kind===`in`?Math.abs(g.x-s.x)<.2&&Math.abs(g.y-s.y)<.24?this.#h(u3([g.x,g.y,a*r3],Math.max(-1,Math.min(1,(g.x-s.x)/.16)),s.vx,Math.max(-1,s.vy))):this.#t>g.t+.05&&this.#v(-a,`miss`):this.#v(a,`out`)):e&&!this.pal?g.kind===`in`?Math.abs(m.to-g.x)>this.b.reach?this.#v(a,`miss`):(m.x=m.to,this.#g(u3([g.x,g.y,-a*r3],(Math.random()-.5)*1.5,(Math.random()-.5)*this.b.power,Math.random()*this.b.power*.4))):this.#v(-a,`out`):this.pal&&this.#t>g.t+6&&this.#m()}else this.state===`point`&&(this.#o+=e,g&&this.#t<g.t+1&&this.#x(g,this.#t),this.#o>(p3(this.score)?4:1.5)&&(p3(this.score)?this.#p(-this.first):this.#m()));let _=new _3(s.x*.35,1.6,a*2.75).applyMatrix4(this.m),v=this.turn+(a>0?0:Math.PI),y=this.cam||={p:i.position.clone(),yaw:t.yaw,pitch:t.pitch},b=1-Math.exp(-e*7);y.p.lerp(_,b),y.yaw+=Math.atan2(Math.sin(v-y.yaw),Math.cos(v-y.yaw))*b,y.pitch+=(-.24-y.pitch)*b,i.position.copy(y.p),i.rotation.set(y.pitch,y.yaw,0);let x=new _3(0,0,a*2.2).applyMatrix4(this.m);Object.assign(t,{x:x.x,z:x.z,y:0,vx:0,vz:0,vy:0,yaw:y.yaw,pitch:y.pitch,ground:!0})}},t6=Math.PI,{sin:n6,cos:r6,asin:i6}=Math,a6=`#d0a24a`,o6=`#a8754a`,s6=`#6b4630`,c6=`#f6ead2`,l6=`#cfc3ae`,u6=class{constructor(e,t,n,r){this.world=e,this.m=M(t,0,n,r),this.k=new l(e.colliders),this.k.m=this.m.clone(),this.group=new hn,this.group.applyMatrix4(this.m),e.scene.add(this.group)}add(e){return this.group.add(e),e}sign(e,t,n,r){let i=sr(e,n,r);return i.applyMatrix4(t),this.add(i)}picture(e,t,n,r,i={}){let a=new j(new tn(n,r),new F({map:e,...i}));return a.applyMatrix4(t),this.add(a)}on(){return this.back}wall(e,t,n,r,i=0){let{k:a}=this;a.walls=!0,a.solid(e,t,n,r,i),a.walls=!1}done(){this.world.scene.add(this.k.build())}},d6=(e,t,n=0)=>{let r=new pe(e.map(e=>new W(...e)));return new cr(r,{depth:t-n*2,bevelEnabled:n>0,bevelSize:n,bevelThickness:n,bevelSegments:2,curveSegments:1}).translate(0,0,-t/2+n)};function f6(e,t,n,r,i=.15,a=.42){e.rbox(`plaster`,l6,i*3.6,a,i*3.6,.07,t,a/2,n).cyl(`wood`,o6,i*.9,i,r-a+.02,t,(r+a)/2-.01,n,16).cyl(`metal`,a6,i*1.16,i*1.16,.07,t,a+.08,n,18).cyl(`metal`,a6,i*1.1,i*1.1,.06,t,r-.16,n,18).solid(i*3.4,i*3.4,t,n)}function p6(e,t,n,r,i,a){e.at(M(t,0,n,r),()=>{for(let t=0;t<3;t++)e.rbox(`wood`,t%2?`#b98355`:o6,i,.055,.15,.02,0,.46,-.16+t*.165);for(let t=0;t<2;t++)e.rbox(`wood`,t?`#b98355`:o6,i,.15,.045,.02,0,.72+t*.18,-.29-t*.04,0,-.2);let t=Math.max(2,Math.round(i/1.6));for(let n=0;n<t;n++){let r=-i/2+.25+n*(i-.5)/(t-1);e.rbox(`plaster`,l6,.17,.43,.44,.05,r,.215,0).box(`metal`,a6,.05,.56,.03,r,.72,-.345,0,-.2)}for(let t=0;t<a;t++)e.seat((t-(a-1)/2)*(i/a),.49,0,0);e.solid(i,.5,0,-.06)})}function m6(e,t,n,r,i,a,o,s){let{k:c}=e;c.rbox(`metal`,a6,n+.12,r+.12,.1,.05,0,i,a).rbox(`satin`,o,n,r,.14,.06,0,i,a+.015),e.sign(t,M(0,i,a+.09),s,{color:`#fff6e2`,weight:900,width:n-.3})}function h6(e,t,n=.05){for(let[r,i,a]of t)e.glow=2.1,e.geo(`glow`,`#ffd18a`,new z(n,8,6),r,i,a),e.glow=0,e.cyl(`metal`,a6,n*.55,n*.55,n*.9,r,i+n*1.15,a,8)}function g6(e,t,n,r,i=`#d9ccb4`,a=`#c6b798`){let o=rr(r),s=new b(i),c=new b(a),l=Math.round(n/.95),u=n/l;e.rbox(`plaster`,`#a8987c`,t+.3,.024,n+.3,.01,0,.008,0);for(let r=0;r<l;r++){let i=-t/2;for(;i<t/2-.01;){let a=.9+o()*.9;t/2-i-a<.6&&(a=t/2-i),e.geo(`plaster`,s.clone().lerp(c,o()),new k(a-.045,.02,u-.045),i+a/2,.021,-n/2+(r+.5)*u),i+=a}}}var _6=(e,t,n)=>{let r=new tn(e,t,1,12).rotateX(-t6/2),i=r.attributes.position;for(let e=0;e<i.count;e++){let r=i.getZ(e)/t*2;i.setY(e,-n*(1-r*r))}return r.computeVertexNormals(),r},eb=`/play/assets/cover-DIO3np05.jpg`,tb=`modulepreload`,nb={},rb={},ib=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},ab=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e){return`/play/`+e}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return ib(nb,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?rb[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:tb,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete rb[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(rb[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},ob={x:-20,y:3.3,z:22.715,w:9.14,h:4.8},sb=L,cb=3.62,lb=1/60,ub=a.clamp,db=e=>Math.round(e*100)/100,fb=(e,t)=>Math.abs(e-3500-ob.x)<6&&t>10.5&&t<18.5,pb=class{on=!1;m=`home`;slots=[null,null,null,null];t=0;d=1;h=null;art={cover:null,racers:null,karts:null,tracks:[]};#e={x:si/2,y:336};#t=[];#n=``;#r=0;#i=!0;#a=0;#o=0;#s=0;#c=new Map;#l={};#u=0;#d=!1;#f=null;#p=null;#m=null;cu=null;menu=!1;#h=null;#g=!1;#_=new Set;#v=0;#y=0;#b=0;#x=0;#S=0;#C=0;constructor(e,{hub:t=!1,at:n,stand:r}={}){this.hub=t,this.out=r,this.world=e;let{x:i,y:a,z:o,w:s,h:c}=ob;this.at=n||new sb(3500+i,a,o),this.group=new hn,this.group.position.copy(this.at),this.group.rotation.y=Math.PI;let l=this.canvas=document.createElement(`canvas`);l.width=si,l.height=672,this.g=l.getContext(`2d`),this.tex=new st(l),this.tex.colorSpace=en,this.tex.generateMipmaps=!1,this.tex.minFilter=rt,this.back=new j(new tn(s,c),new F({color:`#05070d`})),this.front=new j(new tn(s,c),new F({map:this.tex,transparent:!0,depthWrite:!1,color:new b(1.2,1.2,1.2)})),this.front.position.z=.004,this.front.renderOrder=9,this.dot=new j(new tn(.34,.34),new F({transparent:!0,depthWrite:!1,map:h(96,96,e=>{e.beginPath();for(let[t,n]of[[8,6],[8,70],[25,55],[38,84],[51,78],[38,50],[61,50]])e.lineTo(t,n);e.closePath(),e.lineJoin=`round`,e.lineWidth=9,e.strokeStyle=`#161b33`,e.stroke(),e.fillStyle=`#fff`,e.fill()})})),this.dot.renderOrder=10,this.dot.visible=!1;let u=new F({color:`#0b0d12`});this.frame=new j(new tn(60,30),u),this.frame.position.z=-.02,this.frame.visible=!1,this.group.add(this.frame,this.back,this.front,this.dot),e.scene.add(this.group),this.hall=e.scene,this.group.visible=!t,this.group.updateMatrixWorld(!0),this.#te()}get me(){return this.world.myId?.()||`me`}get host(){return!this.h||this.h===this.me}get mine(){return this.slots.findIndex(e=>e?.id===this.me)}get nest(){return this.m===`cuckoo`?this.cu:null}get lonely(){return this.#c.size===0}nameOf(e){return this.#T(e)}dirty(){this.#i=!0}get racing(){return!!this.race}get alone(){return this.slots.filter(Boolean).length<2&&this.#c.size===0}#w(e){this.world.emit({k:`tv`,...e})}#T(e){return e===this.me?`You`:[...this.world.net?.()?.friends.values()||[]].find(t=>t.id===e)?.name||`Friend`}#E(){return this.slots.map(e=>e?[e.id,e.c,e.k,+!!e.r]:0)}#D(){this.host&&(this.h=this.m===`home`?null:this.me,this.#w({a:`st`,m:this.m,t:this.t,d:this.d,s:this.#E(),h:this.h})),this.#i=!0}look(e,t){this.#r<.4||(this.still=0,this.#e.x=ub(this.#e.x+e*.95,2,si-2),this.#e.y=ub(this.#e.y+t*.95,2,670),this.#O())}#O(){let{x:e,y:t}=this.#e,n=this.#t.findLast(n=>n.id&&e>=n.x&&e<=n.x+n.w&&t>=n.y&&t<=n.y+n.h)?.id||``;n!==this.#n&&(this.#n=n,this.#i=!0,n&&this.#f?.fx(`move`,.6))}press(){this.nest&&!this.menu?(this.#O(),this.#n&&this.click(this.#n)):this.race&&!this.#u&&!this.menu?this.#d=!0:(this.#O(),this.#n&&this.click(this.#n))}tap(e,t){let n=(this.at.z-t.z)/e.z,r=t.x+e.x*n-this.at.x,i=t.y+e.y*n-this.at.y;n>0&&(this.#e.x=(.5-r/ob.w)*si,this.#e.y=(.5-i/ob.h)*672,this.press())}click(e){this.hub&&e===`home`&&(e=`off`);let t=this.slots[this.mine],n=+e.slice(-1);if((e=>this.#f?.fx(e))([`home`,`side`,`pick`,`off`].includes(e)?`back`:`ok`),e===`off`)this.stand();else if(e===`stay`)this.menu=!1,this.#i=!0;else if(e===`cuckoo`)this.h=this.me,this.m=`cuckoo`,this.slots.fill(null),this.#D(),this.#M().then(e=>{this.nest&&e.open()});else if(this.nest&&e!==`home`)e===`lobby`&&(this.menu=!1),this.nest.click(e);else{if(e===`kart`)this.h=this.me,this.m=`side`,this.slots.fill(null),this.slots[0]=this.#k(this.me,0),this.#N(),this.#D();else if(e.startsWith(`slot`)){if(this.slots[n]&&this.slots[n].id!==this.me)return;let e=this.mine;if(e===n)return;let t=e>=0?this.slots[e]:this.#k(this.me,n);e>=0&&(this.slots[e]=null),this.slots[n]=t,this.#A()}else if(e===`home`){if(!this.host){this.stand();return}this.#I(),this.m=`home`,this.slots.fill(null),this.#D()}else if(e===`side`||e===`pick`){if(t&&(t.r=!1,this.#A()),this.host){this.m=e;for(let e of this.slots)e&&(e.r=!1);this.#D()}}else e===`next`?(this.m=`pick`,this.#D()):/^c\d+$/.test(e)&&t?(t.c=+e.slice(1),this.#A()):/^k\d+$/.test(e)&&t?(t.k=+e.slice(1),this.#A()):e===`ready`&&t?(t.r=!t.r,this.#A(),this.#j()):/^t\d$/.test(e)?(this.t=n,this.#D()):/^d\d$/.test(e)?(this.d=n,this.#D()):e===`start`||e===`again`?this.#P():e===`tracks`&&(this.#I(),this.m=`track`,this.#D());this.#i=!0}}#k(e,t){let n=this.slots.map(e=>e?.c),r=t*3%12;for(;n.includes(r);)r=(r+1)%12;return{id:e,name:this.#T(e),c:r,k:r,r:!1}}#A(){let e=this.mine,t=this.slots[e];this.#w(t?{a:`me`,n:e,c:t.c,w:t.k,r:t.r}:{a:`me`,n:-1}),this.#i=!0,this.host&&this.#D()}#j(){this.host&&this.m===`pick`&&this.slots.some(Boolean)&&this.slots.every(e=>!e||e.r)&&(this.m=`track`,this.#D())}async#M(){return this.#m||=Promise.all([this.#N(),ab(()=>import(`./game-gzroQ1Zt.js`),__vite__mapDeps([0,1,2]))]).then(([,e])=>(this.#f.add(e.TUNES),this.#i=!0,this.cu=new e.Cuckoo(this,this.#f)))}async#N(){return this.#p||=Promise.all([ab(()=>import(`./game-D0PGRBDQ.js`),__vite__mapDeps([3,2])),ab(()=>import(`./tunes-CB55qHyi.js`),[])]).then(([e,t])=>(this.kart=e,this.courses=e.courses(),this.#f=new t.Tunes(this.world.soundBox),this.#i=!0,e))}#P(){let e=Math.floor(Math.random()*1e6),t=this.slots.map((e,t)=>e&&{o:e.id,c:e.c,k:e.k,n:t}).filter(Boolean),n=new Set(t.map(e=>e.c)),r=[...Array(12).keys()].filter(e=>!n.has(e)).sort(()=>Math.random()-.5),i=Array.from({length:8-t.length},()=>{let e=r.pop();return{o:0,c:e,k:e}});i.push(...t);let a={a:`go`,t:this.t,d:this.d,s:e,l:i.map(e=>[e.o,e.c,e.k])};this.#w(a),this.#F(a)}async#F(e,t=0){this.#I(),this.m=`load`,this.t=e.t,this.d=e.d,this.line=e,this.#i=!0;let n=this.starting={},r=await this.#N();if(await new Promise(e=>setTimeout(e,60)),n!==this.starting)return;let i=e=>e===this.me||!e&&this.host,a=this.world.tier();this.owner=e.l.map(e=>e[0]);let{race:o,view:s}=r.begin(this.courses[e.t],e.l.map(([e,t,n])=>({c:t,k:n,ai:!e,mine:i(e)})),{seed:e.s,hard:e.d,fine:a<3});this.race=o,this.view=s,this.slow=0,o.t+=t,this.names=e.l.map(([e,t])=>e?this.#T(e):r.RACERS_LIST[t].name),this.#u=0,this.#s=0,this.#l={},this.m=`race`,this.#i=!0}#I(){this.cu?.end(),this.starting=null,this.menu=!1,this.view?.dispose(),this.view=this.race=null,this.#u=0,this.#L(null),this.back.material.map&&(this.back.material.map=null,this.back.material.color.set(`#05070d`),this.back.material.needsUpdate=!0),this.#i=!0}#L(e){e?(this.motor||=this.world.engine(),this.tyre||=this.world.tyres(),this.motor?.set(ub(e.v/34,0,1),.5),this.tyre?.set(e.drift?.55:e.spin?.8:0,+!!e.rough,ub(e.v/30,0,1),.7)):(this.motor?.stop(),this.motor=null,this.tyre?.stop(),this.tyre=null)}sit(){if(this.on=!0,!this.art.nest){let e=this.art.nest=new Image;e.onload=()=>{this.#i=!0},e.src=eb}this.#r=0,this.#N(),this.#e={x:si/2,y:282.24},this.#i=!0,this.h&&!this.#z(this.h)&&this.#V(),this.m===`home`&&(this.#i=!0),this.m===`cuckoo`&&this.#M().then(e=>e.here()),this.world.crosshair(!1),this.world.toast(this.hub?fh?`Tap to choose.`:`Move the mouse to point. Q goes back to the lobby.`:fh?`Tap the TV to play.`:`Move the mouse to point at the TV. Q closes it.`,4)}stand(){this.on&&(this.hub?this.out():this.world.seats.stand())}leave(){if(!this.on)return;this.on=this.menu=!1,this.world.crosshair(!0),this.frame.visible=this.dot.visible=!1,this.#q(!1),this.#L(null),this.#f?.stop(),this.nest&&(this.world.emit({k:`cu`,a:`me`,b:-1}),this.cu.left(this.me));let e=this.mine;if(e>=0&&(this.slots[e]=null,this.#w({a:`me`,n:-1})),this.race){let e=this.owner.indexOf(this.me);e>=0&&this.#H(e,this.host&&!this.#B())}let t=this.#B();this.h===this.me&&(t?(this.h=t,this.#w({a:`host`,h:t}),this.#U()):(this.#I(),this.m=`home`,this.h=null,this.slots.fill(null),this.#w({a:`st`,m:`home`,t:this.t,d:this.d,s:this.#E(),h:null}))),this.#i=!0}#R(e,t){this.cu?.renamed(e,t);for(let n of this.slots)n?.id===e&&(n.id=t);this.h===e&&(this.h=t),this.owner&&=this.owner.map(n=>n===e?t:n),this.line&&(this.line.l=this.line.l.map(n=>[n[0]===e?t:n[0],n[1],n[2]])),this.on&&this.hello()}#z(e){return e===this.me?this.on:this.#c.has(e)}#B(){return this.nest?this.cu.who.find(e=>e.id!==this.me&&this.#c.has(e.id))?.id||null:this.slots.find(e=>e&&e.id!==this.me&&this.#c.has(e.id))?.id||null}#V(){let e=[...(this.nest?this.cu.who:this.slots).filter(e=>e&&this.#z(e.id)).map(e=>e.id),...this.on?[this.me]:[]];this.h=e[0]||null,this.h||(this.#I(),this.m=`home`,this.slots.fill(null)),this.#U(),this.h===this.me&&this.#D(),this.#i=!0}#H(e,t){let n=this.race.karts[e];this.owner[e]=0,n.ai=!0,n.mine=t,n.to=null}#U(){this.race&&this.race.karts.forEach((e,t)=>{let n=this.owner[t]?this.owner[t]===this.me:this.host;n!==e.mine&&(e.mine=n,e.to=null)})}gone(e){this.#c.delete(e),this.#W(e),this.h===e&&this.#V()}#W(e){this.cu?.left(e);let t=this.slots.findIndex(t=>t?.id===e);if(t>=0&&(this.slots[t]=null),this.race){let t=this.owner.indexOf(e);t>=0&&this.#H(t,this.host)}this.#i=!0,this.host&&this.h&&(this.#D(),this.#j())}seat(e,t){t&&fb(t[0],t[2])?this.#c.set(e,!0):this.#c.delete(e)&&(this.#W(e),this.h===e&&this.#V()),this.#i=!0}hello(){this.h===this.me&&(this.#D(),this.nest?.hello(),this.hub&&!this.race&&this.m===`load`&&this.#w(this.line),this.race&&this.#w({...this.line,l:this.line.l.map((e,t)=>[this.owner[t],e[1],e[2]]),e:db(this.race.t+3.6)}))}other(e,t){let n=e.id,r=this.race;if(this.hub&&t.a===`st`&&this.h===this.me){if(!t.h)return;if(!this.#G(n)){this.hello();return}this.#w({a:`host`,h:n}),this.cu&&(this.cu.who=[]),this.h=n}if(t.a===`st`){if(this.h&&this.h!==n&&this.h!==this.me&&this.#z(this.h))return;if(this.h===this.me&&t.h&&n>this.me){this.#D();return}this.h=t.h,this.m!==t.m&&t.m!==`race`&&t.m!==`load`&&this.#I(),this.race&&t.m===`race`||(this.m=t.m===`race`||t.m===`load`?this.m:t.m),this.t=t.t,this.d=t.d;let e=this.slots[this.mine];this.slots=t.s.map(t=>t?t[0]===this.me&&e?{...e}:{id:t[0],name:this.#T(t[0]),c:t[1],k:t[2],r:!!t[3]}:null),this.m===`cuckoo`?this.#M().then(e=>{this.hub&&this.nest&&e.here()}):this.m!==`home`&&this.#N(),this.hub&&!this.h&&(this.#b=.3),this.#i=!0}else if(t.a===`host`)this.h=t.h,this.#U(),this.#i=!0,this.h===this.me&&(this.hub?this.hello():this.#D());else if(t.a===`me`){let e=this.slots.findIndex(e=>e?.id===n);if(e>=0&&(this.slots[e]=null),t.n<0)e>=0&&(this.slots[e]=null),r&&this.owner.includes(n)&&this.#H(this.owner.indexOf(n),this.host);else{let e=this.slots[t.n];if(e&&e.id<n){this.#i=!0,this.host&&this.#D();return}this.slots[t.n]={id:n,name:this.#T(n),c:t.c,k:t.w,r:t.r}}this.#i=!0,this.host&&this.h&&(this.#D(),this.#j())}else if(t.a===`go`){if((this.race||this.hub&&this.m===`load`)&&this.line?.s===t.s)return;this.h=n,Math.hypot(this.world.player.x-this.at.x,this.world.player.z-this.at.z)<40&&this.#F(t,t.e||0)}else if(r){if(t.a===`p`)for(let e of t.l)(this.owner[e[0]]===n||!this.owner[e[0]]&&this.h===n)&&r.unpack(e);if(t.a===`th`&&r.add({...t.o,age:0}),t.a===`hit`&&(r.things=r.things.filter(e=>e.id!==t.i)),t.a===`horn`&&r.horn(r.karts[t.n]),t.a===`box`){let e=r.boxes[t.n];e&&(e.off=3)}t.a===`fin`&&!r.karts[t.n].mine&&r.finish(r.karts[t.n],t.t)}}flock(e,t){this.nest&&this.cu.other(e.id,t)}enter(e,t){this.only=e,this.#I(),this.m=`home`,this.h=null,this.slots.fill(null),this.cu&&(this.cu.who=[]),this.#c=new Map(t.map(e=>[e,!0])),this.#_=new Set(t),this.#v=this.#y=this.#x=this.#S=this.#C=0,this.#b=2.5,this.sit(),this.#r=1,this.group.visible=!0,t.length||this.click(e),Promise.all([this.#N(),e===`cuckoo`&&this.#M()]).catch(()=>{this.#p=this.#m=null,this.out(`The game could not be loaded. Reload the page to try again.`)})}exit(){this.leave(),this.#I(),this.m=`home`,this.h=null,this.slots.fill(null),this.#c.clear(),this.group.visible=!1}near(e,t){t?this.#c.has(e)||(this.#c.set(e,!0),this.#i=!0,this.hello()):this.#c.has(e)&&this.gone(e)}#G(e){return this.#_.has(e)?!0:(this.#v<3||++this.#y>3)&&e<this.me}get company(){return[...this.#c.keys()]}get busy(){return this.m===`load`||!!this.race&&!this.#u||!!this.nest?.busy||!!this.nest?.load}get holding(){return!this.busy&&!this.lonely&&(this.h===this.me||this.m===`pick`&&!!this.slots[this.mine]&&!this.slots[this.mine].r)}get crowded(){return this.#C>2}#K(e){if(this.#v+=e,!this.h){let t=[...this.#c.keys()].filter(e=>e<this.me).length;(this.#b-=e)<-.6*t&&this.click(this.only);return}if(this.#z(this.h)?this.#S=0:(this.#S+=e)>.6&&(this.#S=0,this.#V(),this.h||(this.#b=0)),this.only!==`kart`||this.m===`home`)return;let t=this.mine,n=this.slots[t];if(n){this.#C=0,this.slots.some((e,r)=>e&&r<t&&e.c===n.c)&&(n.c=[...Array(12).keys()].find(e=>!this.slots.some(t=>t?.c===e)),this.#A());return}let r=this.slots.findIndex(e=>!e);r<0?this.#C+=e:(this.#C=0,(this.#x-=e)<0&&(this.#x=.8,this.slots[r]=this.#k(this.me,r),this.#A()))}key(e){return this.on?this.nest?.key(e)?!0:e===`KeyQ`?(this.race&&!this.#u||this.nest?.busy?(this.menu=!this.menu,this.#e={x:si/2,y:672*(this.host?.376:.49)},this.#a=0,this.#i=!0):this.stand(),!0):e===`KeyE`?(this.press(),!0):![`KeyV`,`KeyT`].includes(e):!1}get buttons(){return this.nest?.busy?`both`:this.race&&!this.#u&&!this.menu?`race`:`menu`}update(e,t,n,r,i,o){let s=this.me;this.was&&this.was!==s&&(this.#_=new Set(this.#c.keys()),this.#v=0,this.#R(this.was,s)),this.was=s;let c=this.world,l=c.seats?.on,u=this.hub?this.on:!!l&&fb(l.x,l.z);u&&!this.on&&this.sit(),!u&&this.on&&this.leave();let d=Math.hypot(t.x-this.at.x,t.z-this.at.z);if(d>60)this.race&&!this.on&&this.#I();else{if(this.hub){if(!this.on)return;this.#K(e)}if(this.on){this.#r=Math.min(1,this.#r+e*1.5);let n=a.smootherstep(this.#r,0,1),r=Math.max(cb,ob.w/.97/2/(Math.tan(i.fov*Math.PI/360)*i.aspect));i.position.lerp(mb.set(this.at.x,this.at.y,this.at.z-r),n),t.yaw=Math.PI,t.pitch=0,i.rotation.set(0,Math.PI,0);let o=this.#r>=1;this.frame.visible=o,(o===this.hall.visible||this.dim!==o)&&this.#q(o),this.dot.visible=!fh&&(!this.race||!!this.#u||this.menu)&&(!this.nest?.splash||this.menu)&&!(this.nest?.walking&&!this.menu&&(this.still=(this.still||0)+e)>1.6),this.dot.position.set((this.#e.x/si-.5)*ob.w+.13,(.5-this.#e.y/672)*ob.h-.14,.008)}if(this.kart&&!this.#g&&(this.#h||!this.art.cover)&&this.on&&this.#r>=1&&(!this.hub||this.only===`kart`&&this.#v>.3)&&(this.#h||=this.kart.portraits(o,this.art),this.#g=this.#h.next().done,this.#i=!0),this.nest){let t=this.cu;if(this.on&&this.#r>=1&&t.portraits(o),t.update(e,n,r),t.shows&&(this.on||d<25)){let[e,n]=this.#Q();t.draw(o,this.#$(),e,n),this.#ee(!0)}else this.#ee(!1);(this.#a-=e)<0&&t.shows&&(this.#a=t.pace,this.#i=!0)}else if(this.race)this.#X(e,n,r);else if(this.m===`pick`&&this.kart&&(this.on||d<25)){this.stage||=this.kart.stage();let t=this.slots[this.mine]||this.slots.find(Boolean);t&&(this.stage.show(t.c,t.k,e),this.stage.draw(o,this.#$())),this.#ee(!0)}else this.m!==`race`&&this.#ee(!1);if(this.race&&(this.on||d<25)){let[e,t]=this.#Q();this.view.draw(o,this.#$(),this.#J(),e,t),this.#ee(!0)}this.on&&this.#f?.play(r?this.nest?this.cu.tune:this.race?this.#u||this.race.t<-2.9?`menu`:this.race.course.id:`menu`:``,!!this.race&&this.race.karts[this.#J()]?.lap===2),(this.#a-=e)<0&&this.race&&(this.#a=this.race.t<1?.033:c.tier()<3?.066:.1,this.#i=!0),this.#i&&this.#te()}}#q(e){this.dim=e,e?(this.hall.remove(this.group),this.world.root.add(this.group)):this.hall.add(this.group),this.hall.visible=!e}#J(){let e=this.owner.indexOf(this.me);return e>=0?e:Math.max(0,this.owner.findIndex(Boolean))}#Y(){let e={};return this.owner?.forEach((t,n)=>{t&&(e[n]=Math.max(0,this.slots.findIndex(e=>e?.id===t)))}),e}#X(e,t,n){let r=this.race,i=this.owner.indexOf(this.me);if((!n||this.menu)&&this.alone){this.#L(null);return}let a=this.world.stick?.(),o=(...e)=>e.some(e=>t.has(e)),s=n&&!this.menu?{go:fh?!o(`PadBack`):o(`KeyW`,`ArrowUp`),back:o(`KeyS`,`ArrowDown`,`PadBack`),steer:a?ub(a.x*1.25,-1,1):o(`KeyD`,`ArrowRight`)-o(`KeyA`,`ArrowLeft`),slide:o(`Space`,`ShiftLeft`,`ShiftRight`),use:this.#d,behind:o(`KeyS`,`ArrowDown`)}:{};for(this.#s=Math.min(.12,this.#s+e);this.#s>=lb;)this.#s-=lb,r.step(lb,i>=0?{[i]:s}:{}),this.#d=!1,s.use=!1;for(let e of r.events.splice(0))this.#Z(e,i);this.view.update(e);for(let t in this.#l)this.#l[t][1]-=e;if(this.on&&this.#L(i>=0?r.karts[i]:null),(this.#o+=e)>.1&&this.#c.size+ +!!this.on>1){this.#o=0;let e=r.karts.filter(e=>e.mine).map(e=>r.pack(e));e.length&&this.#w({a:`p`,l:e})}let c=this.owner.map((e,t)=>e?r.karts[t]:null).filter(Boolean);this.hub&&c.some(e=>e.done)&&(this.slow+=e),!this.#u&&(c.length?c.every(e=>e.done)||this.slow>45:r.finished>0)?this.wait=(this.wait||0)+e:this.#u||(this.wait=0),this.wait>3.4&&!this.#u&&(this.#u=1,this.menu=!1,this.#i=!0,this.#e={x:si/2,y:537.6})}#Z(e,t){let n=this.race,r=n.karts[e.n],i=this.#f,a=e.n===t,o=n.karts[this.#J()],s=r?Math.hypot(r.x-o.x,r.z-o.z):e.x===void 0?0:Math.hypot(e.x-o.x,e.z-o.z),c=this.on?a||!r&&e.x===void 0?1:s<30?.4*(1-s/30):0:0;this.view.show(e);let l=(t,n=1.3)=>{this.#l[e.n]=[t,n]},u={count:`count`,go:`go`,boost:`boost`,pad:`boost`,spark:`spark`,box:`box`,got:`got`,hop:`hop`,land:`land`,splat:`splat`,hit:`hit`,horn:`horn`,shield:`shield`,pop:`pop`,wall:`wall`};u[e.k]&&c>.02&&i?.fx(u[e.k],c),e.k===`thing`&&(c>.02&&i?.fx(e.o.k===`duck`?`quack`:`throw`,c),n.karts[e.o.by].mine&&this.#w({a:`th`,o:Object.fromEntries([`k`,`by`,`id`,`x`,`z`,`vx`,`vz`,`i`,`to`].filter(t=>e.o[t]!==void 0).map(t=>[t,typeof e.o[t]==`number`?db(e.o[t]):e.o[t]]))})),e.k===`lap`&&(l(e.lap===3?`Final lap!`:`Lap ${e.lap}`),a&&i?.fx(`lap`)),e.k===`trick`&&l(`Nice spin!`,.8),e.k===`finish`&&(a&&i?.fx(e.place<=3?`win`:`done`),r.mine&&this.#w({a:`fin`,n:e.n,t:db(e.t)})),(r?.mine||e.k===`splat`)&&(e.k===`splat`&&e.id&&n.karts.some(t=>t.mine&&Math.hypot(t.x-e.x,t.z-e.z)<3)&&this.#w({a:`hit`,i:e.id}),e.k===`horn`&&this.#w({a:`horn`,n:e.n}),e.k===`box`&&this.#w({a:`box`,n:e.b}))}#Q(){return[[1600,840],[1360,714],[1180,620],[960,504],[800,420],[620,326]][this.world.tier()]}#$(){let[e,t]=this.#Q(),n=this.world.tier()<2?4:this.world.tier()<4?2:0;return!this.rt||this.rt.samples!==n?(this.rt?.dispose(),this.rt=new N(e,t,{type:an,samples:n}),this.shown=null):this.rt.width!==e&&this.rt.setSize(e,t),this.rt}#ee(e){let t=this.back.material,n=e?this.rt.texture:null;t.map!==n&&(t.map=n,t.color.set(e?`#ffffff`:`#05070d`),t.needsUpdate=!0)}#te(){this.#i=!1;let e=this.g,t={m:this.m,t:this.t,d:this.d,slots:this.slots,me:this.me,host:this.host,hostName:this.h?this.#T(this.h):``,seated:this.#c.size+ +!!this.on,courses:this.courses||[],over:this.#u,team:this.#Y(),menu:this.menu,on:this.on,touch:fh,art:this.art,hub:this.hub};if(!this.on&&this.m===`home`){let t=e.createLinearGradient(0,0,si,672);t.addColorStop(0,`#1c2350`),t.addColorStop(1,`#4a2f7e`),e.fillStyle=t,e.fillRect(0,0,si,672),or(e,`COSMIK`,si/2,296,150,{edge:null}),e.font=`700 40px ${_e}`,e.fillStyle=`#cfd8ff`,e.textAlign=`center`,e.fillText(`Sit on a couch to play`,si/2,414),this.#t=[]}else this.#t=this.hub&&this.m===`home`?pr(e,t,this.#n):this.m===`cuckoo`?this.cu?this.cu.paint(e,t,this.#n):(e.fillStyle=`#0b1230`,e.fillRect(0,0,si,672),or(e,`Loading…`,si/2,336,54),[]):this.race?R(e,this.race,this.#J(),this.names,this.#l,t,this.#n,fh):ii(e,t,this.art,this.#n);this.tex.needsUpdate=!0;let n=this.#n;this.#O(),this.#n!==n&&(this.#i=!0)}},mb=new sb,hb={kart:{x:-11.5,z:-20.5,name:`Wizzbang Rally`},cuckoo:{x:11.5,z:-20.5,name:`Cuckoo!`}},gb={kart:{ids:[`k0`,`k1`,`k2`,`k3`],seats:4},cuckoo:{ids:[`c0`,`c1`],seats:10}};function _b(e,t,n=null){let{ids:r,seats:i}=gb[e],a=r.filter(e=>e!==n).map(e=>{let n=[...t].filter(t=>t.g===e);return{g:e,n:n.length,busy:n.some(e=>e.b)}}),o=e=>e.sort((e,t)=>t.n-e.n)[0]?.g;return o(a.filter(e=>e.n&&!e.busy&&e.n<i))||a.find(e=>!e.n)?.g||o(a.filter(e=>e.n<i))||null}var e8=class{on=!1;room=null;idle=0;away=0;#e=null;#t=!1;constructor(e){this.world=e,this.at=new L(500,3.3,0),this.tv=new pb(e,{hub:!0,at:this.at,stand:e=>this.leave(e)}),this.clock=setInterval(()=>this.tick(),1e3),this.clock.unref?.()}get#n(){return[...this.world.net()?.friends.values()||[]]}get nest(){return this.tv.nest}get menu(){return this.tv.menu}get buttons(){return this.tv.buttons}count(e){return this.#n.filter(t=>gb[e].ids.includes(t.g)).length+(this.on&&this.name===e?1:0)}enter(e,t=null){if(this.on)return!1;let n=_b(e,this.#n,t),r=this.world.player;if(!n)return this.#r(e),this.world.toast(`Every ${hb[e].name} room is full. Try again in a minute.`,5),!1;this.on=!0,this.name=e,this.room=n,this.idle=this.away=0,this.#t=!1,this.#e=!1,Object.assign(r,{x:this.at.x,y:0,z:this.at.z-5,vx:0,vy:0,vz:0,yaw:Math.PI,pitch:0,ground:!0});let i=this.#i().some(e=>e.b);return this.world.enterGame(n,!1),this.tv.enter(e,this.#i().map(e=>e.id)),i&&this.world.toast(`A round is under way. You are in the next one.`,6),!0}leave(e){this.on&&(this.on=!1,this.tv.exit(),this.room=null,this.world.enterGame(null,!1),this.#r(this.name),e&&this.world.toast(e,7))}#r(e){let{x:t,z:n}=hb[e],r=Math.hypot(t,n);Object.assign(this.world.player,{x:t-t/r*4.2,y:.2,z:n-n/r*4.2,vx:0,vy:0,vz:0,yaw:Math.atan2(t,n),pitch:0,ground:!0})}#i(){return this.#n.filter(e=>e.g===this.room)}#a(){if(!this.on)return;let e=new Set(this.#i().map(e=>e.id));for(let t of this.tv.company)e.has(t)||this.tv.near(t,!1);for(let t of e)this.tv.near(t,!0)}moved(){this.#a()}hello(){this.#a()}gone(e){this.on&&this.tv.near(e,!1)}other(e,t){this.on&&e.g===this.room&&(this.#a(),t.k===`cu`?this.tv.flock(e,t):this.tv.other(e,t))}tick(){this.on&&(this.idle++,this.away=typeof document==`object`&&document.hidden?this.away+1:0,this.tv.lonely?this.idle=this.away=0:this.away>=20?this.leave(`You were away, so you are back in the lobby.`):this.tv.holding?this.idle>=45?this.leave(`The others were waiting, so you are back in the lobby.`):this.idle>=35&&!this.#t&&(this.#t=!0,this.world.toast(`Still there? The others are waiting for you.`,6)):this.idle=Math.min(this.idle,30))}#o(){this.idle=0,this.#t=!1}look(e,t){this.#o(),this.tv.look(e,t)}press(){this.#o(),this.tv.press()}tap(e,t){this.#o(),this.tv.tap(e,t)}key(e){return this.#o(),this.tv.key(e)}update(e,t,n,r,i,a){if(!this.on||((n.size||this.world.stick?.())&&this.#o(),this.#a(),this.tv.update(e,t,n,r,i,a),!this.on))return;let o=this.tv.busy;if(o!==this.#e&&(this.#e=o,this.world.enterGame(this.room,o)),this.tv.crowded){let{name:e,room:t}=this;_b(e,this.#n,t)&&(this.leave(),this.enter(e,t))}}},t8=Math.PI,n8=`#1d2233`,r8=`#fbf7ee`,i8=.2,a8=new pt,o8=a.smoothstep,s8=`varying vec3 vP; void main(){ vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,c8=(e,t=sn)=>{let n=new j(e,t);return n.castShadow=n.receiveShadow=!0,n},l8=new F({vertexColors:!0});function u8(e,t,n,r){let i=document.createElement(`canvas`);i.width=n,i.height=Math.round(n*t/e);let a=i.getContext(`2d`),o=new st(i);o.colorSpace=en,o.anisotropy=8;let s=new j(new tn(e,t),new F({map:o,transparent:!0,color:new b(1.22,1.22,1.22)}));return s.say=(...e)=>{a.clearRect(0,0,i.width,i.height),r(a,i.width,i.height,...e),o.needsUpdate=!0},s}var d8=(e,t,n,r,i,a,o=800)=>{e.font=`${o} ${i}px ${_e}`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillStyle=a,e.fillText(t,n,r)},f8=(e,t,n,r,i,a,o)=>{d8(e,r,t/2,n,50,a,750);let s=i?`${i} playing now`:`Walk in to play`;e.font=`850 46px ${_e}`;let c=e.measureText(s).width+72;e.beginPath(),e.roundRect((t-c)/2,n+38,c,70,35),e.fillStyle=i?`#36c275`:o,e.fill(),d8(e,s,t/2,n+75,46,i?`#fff`:`#2a1c08`,850)},p8=(e,t)=>{let n=e.coarse;e.coarse=!0,t(),e.coarse=n};function m8(e,t,n,r){e.cyl(r,t+.3,t+.55,.16,0,.06,0,0,0,0,56).cyl(n,t,t+.1,.14,0,.13,0,0,0,0,56)}var h8=class{constructor(e,t,n,r,i,a,o){let s=rr(o);this.r=r,this.y=i,this.l=Array.from({length:n},()=>[s()*6.28,s(),.35+s()*.75,.5+s()]),this.mesh=new B(e,t,n),this.mesh.frustumCulled=!1,a&&this.l.forEach((e,t)=>this.mesh.setColorAt(t,new b(a[t%a.length])))}update(e){this.l.forEach(([t,n,r,i],a)=>{let o=(e*.16*i+n)%1,s=this.r*r*(1.25-o*.95),c=t+e*.5+o*3.2;a8.position.set(Math.cos(c)*s,this.y+Math.sin(c)*s,(1-o)**1.5*3.4+.05),a8.rotation.set(c*1.3,e*i+t,c),a8.scale.setScalar(o8(o,0,.15)*(1-o8(o,.75,1))*(.7+i*.35)),a8.updateMatrix(),this.mesh.setMatrixAt(a,a8.matrix)}),this.mesh.instanceMatrix.needsUpdate=!0}},g8=2.38,_8=2.36;function ex(e){let t=new hn,n=new ta;m8(n,4.75,`#5d6473`,`#474d5a`);for(let e=0;e<40;e++){let t=e/40*t8*2;n.box(e%2?`#e8433a`:r8,.72,.17,.36,.05,Math.sin(t)*4.72,.23,Math.cos(t)*4.72,0,t)}n.coarse=!0;for(let e=0;e<12;e++)for(let t=0;t<3;t++)n.box((e+t)%2?`#23283a`:r8,.42,.02,.42,0,(e-5.5)*.42,.20600000000000002,1.5+t*.42);for(let e of[-1.15,0,1.15])for(let t=0;t<2;t++)n.slab(`#ffcf3a`,[[-.36,-.2],[0,.16],[.36,-.2],[.36,.02],[0,.38],[-.36,.02]],.01,e,.21000000000000002,3.55+t*.5-Math.abs(e)*.18,-t8/2,0,0,0);n.coarse=!1,n.at(0,g8,0,()=>{let e=(e,t)=>n.geo(e,new tt(t.map(e=>new W(...e)),72),0,0,0,t8/2);e(`#2b2f3b`,[[2.62,-.56],[3.1,-.64],[3.42,-.58],[3.6,-.38],[3.64,0],[3.6,.38],[3.42,.58],[3.1,.64],[2.62,.56]]),e(`#ffc22e`,[[2.64,-.6],[2.5,-.62],[_8,-.5],[_8,.5],[2.5,.62],[2.64,.6],[2.72,.5]]);for(let e of[-1,1])n.geo(r8,new H(3.02,.055,8,72),0,0,e*.63);p8(n,()=>{for(let e=0;e<46;e++){let t=e/46*t8*2;for(let e of[-1,1])n.at(Math.sin(t+e*.02)*3.62,Math.cos(t+e*.02)*3.62,e*.27,()=>n.box(`#3a3f4d`,.32,.17,.48,.045,0,0,0,0,e*.35),0,0,-t)}}),p8(n,()=>{for(let e=0;e<18;e++){let t=(e+.5)/18*t8*2;n.ball(`#e8433a`,.085,Math.sin(t)*2.53,Math.cos(t)*2.53,.6,1,1,.6)}})}),n.pair(e=>{n.at(e*4.12,0,-.1,()=>{n.box(`#3c4354`,.95,.5,.95,.1,0,.4,0).cyl(`#ffc22e`,.56,.56,.1,0,.68,0);for(let[e,t]of[[-.2,-.2],[.2,-.2],[-.2,.2],[.2,.2]])n.cyl(`#e9edf5`,.055,.055,7.3,e,4.2,t,0,0,0,10);for(let e=0;e<9;e++)for(let t of[-.2,.2])n.cyl(`#c7cedb`,.032,.032,.86,0,1.1+e*.78,t,0,0,(e%2?1:-1)*.5,6);n.ball(`#ff5a4d`,.3,0,8.05,0)}),function(e,t,n,r,i,a,o,s,c,l){for(let u=0;u<2;u++){let d=[],f=(e,a)=>{let o=e/r,s=a/i;return[l*o*t,n/2-s*n-o*o*.18,Math.sin(o*5.4+s*.7)*.13*o]};for(let e=0;e<r;e++)for(let t=0;t<i;t++)if((e+t)%2===u){let n=f(e,t),r=f(e+1,t),i=f(e,t+1),a=f(e+1,t+1);d.push(...n,...i,...r,...r,...i,...a)}let p=new ra().setAttribute(`position`,new me(new Float32Array(d),3));p.computeVertexNormals(),e.geo(u?n8:r8,p,a,o,s,0,c)}}(n,1.75,1.15,7,5,e*4.35,8.85,-.1,0,e),n.cyl(`#e9edf5`,.045,.045,1.7,e*4.3,8.65,-.1,0,0,0,8).ball(`#ffc22e`,.1,e*4.3,9.55,-.1)}),n.box(`#262c42`,7.9,2.2,.34,.16,0,7.72,.1).box(`#ffc22e`,8.12,.14,.44,.06,0,8.86,.1).box(`#ffc22e`,8.12,.14,.44,.06,0,6.58,.1).box(`#1a1e2e`,3.9,.86,.44,.2,0,6.05,.72).pair(e=>n.cyl(`#c7cedb`,.05,.05,.7,e*1.5,6.5,.5,.6,0,0,8));for(let e=0;e<5;e++)n.at((e-2)*.72,6.1,.94,()=>n.geo(`#0d101a`,new nn(.33,.33,.3,20,1,!0,t8/2,t8),0,0,.1,t8/2).cyl(`#0d101a`,.31,.31,.05,0,0,0,t8/2));let r=(e,t,r,i)=>n.geo(e,new H(.4,.19,8,16),t,r,i,t8/2);n.at(-3.95,i8,2.35,()=>{for(let[e,t,n]of[[0,0,4],[.98,.2,2],[-.1,1.02,3]])for(let i=0;i<n;i++)r(i%2?r8:`#e8433a`,e+i%2*.03,.17+i*.33,t)},0,.3);for(let[e,t]of[[-2.5,3.75],[2.35,3.95]])n.box(`#2b2f3b`,.5,.06,.5,.03,e,.23,t).cone(`#ff7a1c`,.19,.66,e,.5800000000000001,t).cyl(r8,.085,.13,.15,e,.6000000000000001,t);n.cyl(`#ffc22e`,1.4,1.5,.3,3.75,.35,2.5,0,0,0,44).cyl(`#39405a`,1.3,1.3,.05,3.75,.51,2.5,0,0,0,44);for(let e=0;e<22;e++){let t=e/22*t8*2;n.box(e%2?n8:r8,.42,.17,.05,.02,3.75+Math.sin(t)*1.455,.34,2.5+Math.cos(t)*1.455,0,t)}t.add(c8(n.melt()));let i=new ui(0,0);i.root.position.set(3.75,.53,2.5),i.root.scale.setScalar(1.32),i.root.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),t.add(i.root);let a=new B(new z(.27,18,12).scale(1,1,.5),new F,5);for(let e=0;e<5;e++)a8.position.set((e-2)*.72,6.1,.99),a8.rotation.set(0,0,0),a8.scale.setScalar(1),a8.updateMatrix(),a.setMatrixAt(e,a8.matrix),a.setColorAt(e,new b(`#3a1216`));t.add(a);let o=new j(new it(2.42,64),gg(s8,`
    varying vec3 vP; void main(){ vec2 p=vP.xy/${_8.toFixed(2)}; float r=length(p)+1e-4, th=atan(p.y,p.x), z=.62/r+t*1.5, a=th/6.2832*12.+.55/r*1.1;
      float w=clamp(.16/r*.35,.03,.5), c=smoothstep(-w,w,sin(a*3.1416)*sin(z*3.1416)), sp=pow(.5+.5*sin(th*26.+sin(z*.7)*2.),8.)*smoothstep(.25,.9,r);
      vec3 hot=vec3(1.,.48,.07), sun=vec3(1.,.83,.32), deep=vec3(.36,.07,.32), k=mix(deep,hot,c); k=mix(k,vec3(.13,.42,.95),.55*smoothstep(.2,1.,fbm(vec2(a*.35,z*.45)))*(1.-c)); k+=sp*.25*sun;
      k=mix(k,sun*1.5,smoothstep(.5,.04,r)); k*=.72+.5*smoothstep(1.,.3,r); k+=sun*.9*smoothstep(.9,1.,r); gl_FragColor=vec4(k*1.12,1.); }`,{},{side:2}));o.position.y=g8,t.add(o);let s=new pe(Array.from({length:10},(e,t)=>{let n=t/10*t8*2,r=t%2?.05:.12;return new W(Math.sin(n)*r,Math.cos(n)*r)})),c=new h8(new dn(s),new F({side:2}),30,2.2,g8,[`#ffd84a`,`#ff8a2b`,`#ffffff`,`#58b4ff`],4);t.add(c.mesh);let l=u8(7.6,2.04,1216,(e,t,n,r)=>{let i=e.createLinearGradient(0,0,t,0);i.addColorStop(0,`#ff5a3c`),i.addColorStop(.5,`#ff8f1f`),i.addColorStop(1,`#ff5a3c`),e.fillStyle=i,e.beginPath(),e.roundRect(6,6,t-12,n-12,26),e.fill();for(let n=0;n<2;n++)for(let r=0;r<7;r++)for(let i of[0,1])(n+r)%2||(e.fillStyle=`rgba(20,24,44,.85)`,e.fillRect(i?t-22-(n+1)*43:22+n*43,14+r*43,43,43));or(e,`WIZZBANG RALLY`,t/2,92,128,{italic:!0,max:t-250}),f8(e,t,192,`Race, up to 4 players`,r,`#fff`,`#ffe27a`)});l.position.set(0,7.72,.285),t.add(l),e(1.7,1.3,-3,0),e(1.7,1.3,3,0),e(.9,.9,-4.12,-.1),e(.9,.9,4.12,-.1),e(2.3,2.3,3.75,2.5,t8/4,.53),e(2,1.9,-3.5,2.75);let u=-1,d=new b(1.5,.07,.05),f=new b(`#3a1216`),p=new b(.07,1.2,.2);return{g:t,sign:l,update(e,t){c.update(t),i.root.rotation.y=t*.35,i.roll(e*2,Math.sin(t*.9)*.5),i.head.rotation.y=Math.sin(t*.7)*.4;let n=Math.floor(t*1.15%9);if(n!==u){u=n;for(let e=0;e<5;e++)a.setColorAt(e,n===6||n===7?p:n<6&&e<n?d:f);a.instanceColor.needsUpdate=!0}}}}var tx=1.85,nx=2.62,rx=(e,t,n)=>{let r=new re;return r.moveTo(-e,n),r.lineTo(e,n),r.lineTo(e,t),r.absarc(0,t,e,0,t8,!1),r.lineTo(-e,n),r};function ix(e){let t=new hn,n=new ta,r=rr(11),i=[`#8a5430`,`#7a4828`,`#946039`],a=`#e3b06a`,o=`#4d2d1a`,s=[`#5da23c`,`#77b848`,`#4a8a3a`,`#c9a23a`];m8(n,4.75,`#a79a83`,`#7d7361`),n.coarse=!0;for(let e=0,t=0;t<70;t++){let r=t*2.4,i=.55*Math.sqrt(t)+.2;i>4.5||n.ball([`#bdb099`,`#cabda5`,`#b0a48d`,`#c3b49a`][e++%4],.34,Math.sin(r)*i,.19,Math.cos(r)*i,1,.13,.84,0,r)}n.coarse=!1;let c=new pe([[-3.55,.1],[3.55,.1],[3.55,6],[0,8.95],[-3.55,6]].map(e=>new W(...e)));c.holes.push(rx(tx,nx,.14)),n.geo([i[2],i[1]],new cr(c,{depth:1.6,bevelEnabled:!1,curveSegments:28}).translate(0,0,-.8));for(let e=-7;e<=7;e++){let t=e*.47,r=8.8-Math.abs(t)*.83,a=Math.abs(t)<1.9500000000000002?nx+Math.sqrt(Math.max(0,1.9700000000000002**2-t*t))+.06:.25;for(let o of[-1,1])n.box(i[(e+7)%3],.4,r-a,.07,.03,t,(r+a)/2,o*.82)}n.pair(e=>{n.box(o,.5,6,.5,.09,e*3.5,3.1,.72).box(o,.5,6,.5,.09,e*3.5,3.1,-.72).box(a,.72,.5,.72,.09,e*3.5,.42,.72).box(a,.68,.24,.68,.07,e*3.5,5.72,.72),n.at(e*1.98,0,.86,()=>n.box(a,.3,nx,.26,.07,0,1.4300000000000002,0))});for(let[e,t,r]of[[1.98,a,.155],[2.21,o,.1]])n.geo(t,new H(e,r,10,40,t8),0,nx,.86);n.box(a,7.2,.2,.34,.07,0,5.92,.84);let l=(e,t,r,i,a,o)=>n.at(e,t,r,()=>p8(n,()=>n.ball(o,.3*a,0,.26*a,0,.52,1,.22).box(`#3d6e2e`,.025,.46*a,.03,.01,0,.27*a,.06*a)),.18,0,i);for(let e=0;e<=16;e++){let t=e/16*t8;Math.abs(Math.cos(t))<.72||l(Math.cos(t)*2.21,nx+Math.sin(t)*2.21,.98,t-t8/2+(e%2?.55:-.55),.95,s[e%3])}n.pair(e=>{for(let t=0;t<9;t++)l(e*(2.35+t%2*.16),.5+t*.27,.98,e*-.6*(t%2?1:-.6),.8,s[(t+1)%3]);for(let[t,r]of[[2.32,3.55]])n.ball(`#e0413a`,.085,e*t,r,1.1).ball(`#e0413a`,.085,e*(t-.13),r+.12,1.1)});let u=Math.atan2(2.95,3.55);n.pair(e=>n.at(0,9.12,0,()=>{n.box(o,5.35,.2,2.7,.05,e*5.35/2,-.1,0);for(let t=0;t<9;t++)for(let i=0;i<5;i++)n.box([`#b8452f`,`#a63a29`,`#c9573a`,`#983425`][(t*3+i*5+Math.floor(r()*2))%4],.74,.1,.58,.045,e*(.3+t*.6),.06+t%2*.015,(i-2)*.57+(t%2?.14:-.14),0,0,e*-.1);for(let t of[-1,1])n.box(a,5.3999999999999995,.34,.16,.06,e*5.35/2,-.12,t*1.4);p8(n,()=>{for(let t=0;t<8;t++)n.ball(s[3],.13,e*(.75+t*.6),-.33,1.42,1,1,.5)})},0,0,-e*u)),n.cyl(o,.17,.17,2.95,0,9.16,0,t8/2);for(let e=-2;e<=2;e++)l(e*.16,9.2-Math.abs(e)*.05,1.45,-e*.55,1.75,s[Math.abs(e)%3]);n.ball(`#e0413a`,.17,0,9.28,1.62),n.cyl(o,1.3,1.3,.2,0,7.05,.9,t8/2,0,0,48).geo(a,new H(1.24,.13,10,48),0,7.05,1.02),n.pair(e=>{n.tube(`#caa54a`,[[e*4.28,5.45,.6],[e*4.28,4.4,.6],[e*4.28,3.6-e*.35,.6]],.035,6),n.at(e*4.28,3.1-e*.35,.6,()=>{p8(n,()=>{for(let e=0;e<7;e++)for(let t=0;t<7;t++){let r=t/7*t8*2+e*.45,i=Math.sin((e+.8)/7.6*t8)*.25;n.ball(e%2?`#8b5a34`:`#a06b3e`,.115,Math.sin(r)*i,.45-e*.145,Math.cos(r)*i,1,.72,.9)}}),n.ball(o,.2,0,0,0,1,2.4,1)})}),n.at(3.7,i8,2.4,()=>{n.cyl(`#d63a32`,.46,.46,1.25,0,.72,0).cyl(`#2b2f3b`,.5,.52,.16,0,.08,0).cyl(`#b52d28`,.55,.55,.13,0,1.38,0).ball(`#d63a32`,.5,0,1.42,0,1,.42,1).box(`#1a1e2e`,.46,.08,.1,.03,0,1.12,.43).box(`#ffe9bd`,.4,.26,.04,.02,0,.76,.455)},0,-.35);let d=(e,t,r,i,a,o,s,c)=>n.at(a,i8+o+r/2,s,()=>n.box(e,t,r,i,.04,0,0,0).box(`#e0413a`,t+.02,r+.02,.09,.01,0,0,0).box(`#e0413a`,.09,r+.02,i+.02,.01,0,0,0).ball(`#e0413a`,.07,.08,r/2+.05,0,1.3,.8,.7).ball(`#e0413a`,.07,-.08,r/2+.05,0,1.3,.8,.7),0,c);d(`#c9935a`,1.25,.72,1.05,-3.75,0,2.35,.35),d(`#dcb07a`,.7,.5,.62,-2.75,0,2.95,-.3),d(`#b67d47`,.55,.4,.5,-3.55,0,3.45,.6);let f=new ta;n.pair(e=>{n.at(e*2.95,3.55,1.25,()=>{n.box(o,.1,.1,.7,.03,0,.5,-.2).cone(`#33384a`,.3,.24,0,.36,0,0,0,0,6).cyl(`#33384a`,.24,.24,.06,0,-.26,0,0,0,0,6);for(let e=0;e<6;e++){let t=(e+.5)/6*t8*2;n.cyl(`#33384a`,.02,.02,.5,Math.sin(t)*.21,0,Math.cos(t)*.21,0,0,0,5)}}),f.cyl(`#ffd88a`,.17,.17,.46,e*2.95,3.55,1.25,0,0,0,12)}),n.box(o,6.3,1.18,.16,.1,0,5.28,.94),t.add(c8(n.melt()));let p=new j(f.melt(),l8);t.add(p);let m=new pe(rx(1.9000000000000001,nx,.1).getPoints(40)),h=new j(new dn(m),gg(s8,`
    varying vec3 vP; void main(){ vec2 p=(vP.xy-vec2(0.,2.35))/2.2; float r=length(p), th=atan(p.y,p.x), q=th-3.4*exp(-r*1.2)+r*2.2-t*.45;
      float n=fbm(vec2(cos(q),sin(q))*2.1+r*2.4-vec2(0.,t*.12)), arm=.5+.5*sin(q*3.+n*3.2);
      vec3 k=mix(vec3(.025,.07,.24),vec3(.07,.36,.62),smoothstep(.2,.9,arm)); k=mix(k,vec3(.42,.24,.72),smoothstep(.5,.85,n)*.65); k+=vec3(.5,.95,.9)*pow(arm,7.)*.32;
      vec2 s=vec2(q*2.6,r*7.-t*.55), i=floor(s), f=fract(s)-.5; float h=hash(i+3.), star=step(.72,h)*smoothstep(.2,.0,length(f*vec2(max(r,.2)*1.1,1.)))*(.55+.45*sin(t*3.+h*40.)); k+=star*vec3(1.,.93,.7);
      k+=vec3(1.,.78,.36)*(pow(max(0.,1.-r),2.4)*1.5); k*=.85+.3*smoothstep(1.2,.3,r); gl_FragColor=vec4(k*1.25,1.); }`,{},{side:2}));t.add(h);let g=new ta;g.box(`#fff8e6`,.34,.23,.02,.008,0,0,0).slab(`#f0e0bd`,[[-.16,.11],[.16,.11],[0,-.02]],.03,0,0,0,0,0,0,0).ball(`#e0413a`,.032,0,0,.012,1,1,.7);let _=new h8(g.melt(),l8,20,1.9,2.4,null,9);t.add(_.mesh);let v=u8(6.1,1.06,1160,(e,t,n)=>{let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,`#2a4b9c`),r.addColorStop(1,`#172a62`),e.fillStyle=r,e.beginPath(),e.roundRect(8,8,t-16,n-16,34),e.fill(),e.lineWidth=9,e.strokeStyle=`#e3b06a`,e.stroke(),or(e,`CUCKOO!`,t/2,n/2+6,168,{fill:`#ffd23f`,italic:!0})});v.say(),v.position.set(0,5.28,1.035),t.add(v);let y=u8(4.1,1.08,840,(e,t,n,r)=>{e.fillStyle=`#fff3d6`,e.beginPath(),e.roundRect(6,6,t-12,n-12,30),e.fill(),e.lineWidth=10,e.strokeStyle=`#4d2d1a`,e.stroke(),f8(e,t,62,`Spot the cuckoo, up to 10 players`,r,`#3a2416`,`#ffd23f`)});y.position.set(0,4.2,1.16),t.add(y);let b=u8(2.3,2.3,512,(e,t)=>{let n=t/2;e.beginPath(),e.arc(n,n,n-4,0,7),e.fillStyle=`#fff4da`,e.fill(),e.lineWidth=6,e.strokeStyle=`#b98a4a`,e.beginPath(),e.arc(n,n,n*.62,0,7),e.stroke(),[`XII`,`I`,`II`,`III`,`IIII`,`V`,`VI`,`VII`,`VIII`,`IX`,`X`,`XI`].forEach((t,r)=>{e.save(),e.translate(n,n),e.rotate(r/12*t8*2),e.font=`700 58px Georgia, serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillStyle=`#4d2d1a`,e.fillText(t,0,-n*.79),e.restore()})});b.say(),b.position.set(0,7.05,1.01),t.add(b);let x=(e,n)=>{let r=new ta;r.slab(`#2b1a10`,[[-n,-.16],[n,-.16],[n*.7,e*.7],[n*1.7,e*.74],[0,e],[-n*1.7,e*.74],[-n*.7,e*.7]],.03,0,0,0).cyl(`#caa54a`,.09,.09,.07,0,0,0,t8/2);let i=new j(r.melt(),sn);return i.position.set(0,7.05,1.05),t.add(i),i},S=x(.62,.055),C=x(.95,.04);C.position.z+=.04;let w=[[0,-3.75,.9199999999999999,2.35,.55,1.3],[4,2.55,i8,3.15,-.45,1.3]].map(([e,n,r,i,a,o],s)=>{let c=new hn,l=s?1:-1,u=[ca(e).clone()],d=(e,t,n,r,i)=>u.push(e.clone().applyMatrix4(new ce().makeRotationZ(i).setPosition(t,n,r)));for(let e of[-1,1])d(sa(),e*.16,0,0,0);d(oa(e,-l),-l*.46,.74,0,-l*.2),c.add(c8(tr(u)));let f=new j(oa(e,l),sn);return f.position.set(l*.46,.74,0),c.add(f),c.position.set(n,r,i),c.rotation.y=t8+a,c.scale.setScalar(o),t.add(c),{o:c,w:f,q:l,y:r,i:s}});return e(1.95,1.9,-2.85,0),e(1.95,1.9,2.85,0),e(1.1,1.1,3.7,2.4),e(1.4,1.2,-3.75,2.35,.35),e(.8,.8,2.55,3.15),{g:t,sign:y,update(e,t){_.update(t);let n=new Date,r=n.getMinutes()+n.getSeconds()/60;C.rotation.z=-r/60*t8*2,S.rotation.z=-(n.getHours()%12+r/60)/12*t8*2;for(let e of w){let n=(t*.32+e.i*.5)%1,r=n<.4?o8(n,0,.06)*(1-o8(n,.34,.4)):0;e.w.rotation.z=e.q*(.2+r*(2.2+Math.sin(t*13)*.35)),e.o.position.y=e.y+Math.abs(Math.sin(t*2.6+e.i))*.05*(1+r*2)}}}}function ax(e){let t=new hn,n=new ta,r=rr(21),i=[`#9aa0a6`,`#8b9198`,`#a8adb1`,`#828890`],a=[`#5f9a46`,`#78ad52`,`#4c843c`];m8(n,2.7,`#9c9a90`,`#7f7d75`);let o=1.98;for(let e=0;e<18;e++){let t=(e+.5)/18*t8*2;n.box(i[e%4],.72+r()*.05,.56+r()*.08,.74+r()*.1,.1,Math.sin(t)*2,o+Math.cos(t)*2,0,0,0,-t)}n.geo(`#747a82`,new H(1.7,.09,8,48),0,o,.2),n.pair(e=>n.box(i[1],.95,.6,1.2,.12,e*1.75,.45,0)),p8(n,()=>{for(let e=0;e<54;e++){let t=-2.3+e/54*3.1+r()*.1,i=2+(r()-.5)*.5;n.ball(a[e%3],.15+r()*.08,Math.sin(t)*i,o+Math.cos(t)*i,.38+r()*.1,1,.8,.42,0,0,r()*3)}for(let e=0;e<9;e++){let t=-2.1+e*.33;n.ball(`#fff4f0`,.07,Math.sin(t)*2.12,o+Math.cos(t)*2.12,.52).ball(`#ffc94a`,.03,Math.sin(t)*2.12,o+Math.cos(t)*2.12,.58)}}),n.at(0,i8,1.75,()=>n.pair(e=>n.box(`#6b4428`,.13,1,.13,.03,e*.95,.45,0)).box(`#8a5a35`,2.5,.72,.12,.06,0,.9,.04)),t.add(c8(n.melt()));let s=new j(new it(1.72,48),gg(s8,`varying vec3 vP; void main(){ vec2 p=vP.xy/1.72; float r=length(p), n=fbm(p*2.2+vec2(t*.03,-t*.02)); gl_FragColor=vec4(mix(vec3(.16,.21,.27),vec3(.33,.41,.46),n)*(1.1-.5*r),1.); }`,{},{side:2}));s.position.y=o,t.add(s);let c=u8(2.4,.64,600,(e,t,n)=>{d8(e,`Coming soon`,t/2,n/2+4,92,`#fff3d6`,850)});return c.say(),c.position.set(0,1.1,1.86),t.add(c),e(4.9,.9,0,0),e(2.5,.3,0,1.79),{g:t}}var ox={x:-17,z:17,r:2.7},sx=class{#e=9;#t={};constructor(e){this.world=e,this.spots=[];let t=new l(e.colliders);this.all=[[hb.kart,ex,`kart`],[hb.cuckoo,ix,`cuckoo`],[ox,ax,null]].map(([n,r,i])=>{let a=Math.atan2(-n.x,-n.z),o=Math.cos(a),s=Math.sin(a),c=r((e,r,i,c,l=0,u)=>{t.top=u,t.solid(e,r,n.x+i*o+c*s,n.z-i*s+c*o,a+l),t.top=void 0});return c.g.position.set(n.x,0,n.z),c.g.rotation.y=a,e.scene.add(c.g),this.spots.push({x:n.x,z:n.z,r:n.r||4.75}),Object.assign(c,{name:i,at:n,c:o,s})}),this.label({kart:0,cuckoo:0})}label(e){for(let t of this.all)t.name&&this.#t[t.name]!==e[t.name]&&(this.#t[t.name]=e[t.name],t.sign.say(e[t.name]))}ground(e,t){for(let n of this.spots){let r=Math.hypot(e-n.x,t-n.z);if(r<n.r+.5)return i8*(1-o8(r,n.r+.1,n.r+.5))}return null}update(e,t,n){let r=this.world.tv;if(!r?.on){for(let n of this.all)n.update?.(e,t);(this.#e+=e)>.5&&r&&(this.#e=0,this.label({kart:r.count(`kart`),cuckoo:r.count(`cuckoo`)}));for(let e of this.all)if(e.name){let t=n.x-e.at.x,i=n.z-e.at.z,a=t*e.c-i*e.s,o=t*e.s+i*e.c;if(Math.abs(a)<1.95&&Math.abs(o)<.8&&n.y<3){r?.enter(e.name);return}}}}},cx=document.getElementById(`load`),lx=(e,t)=>(cx.querySelector(`i`).style.transform=`scaleX(${e})`,t&&(cx.querySelector(`span`).textContent=t),new Promise(e=>{let t=!1,n=()=>{t||(t=!0,e())};requestAnimationFrame(()=>setTimeout(n)),setTimeout(n,90)})),ux=()=>{cx.isConnected&&(cx.querySelector(`span`).textContent=`Something went wrong while loading. Reload the page to try again.`)};addEventListener(`error`,ux),addEventListener(`unhandledrejection`,ux),le.hurry=!0,await lx(.1),await Promise.all([document.fonts.load(`800 40px "Figtree Variable"`),document.fonts.load(`500 40px "Figtree Variable"`)]).catch(()=>{});var dx=`hub.settings`,fx={volume:.6,mouse:1,quality:`auto`};try{Object.assign(fx,JSON.parse(localStorage.getItem(dx)))}catch{}var px=document.getElementById(`view`),mx=(()=>{let e=document.createElement(`canvas`).getContext(`webgl2`,{powerPreference:`high-performance`});if(!e)return``;let t=e.getExtension(`WEBGL_debug_renderer_info`),n=String(e.getParameter(t?t.UNMASKED_RENDERER_WEBGL:e.RENDERER));return e.getExtension(`WEBGL_lose_context`)?.loseContext(),n})(),hx={high:0,medium:2,low:4},gx=(()=>{try{let e=JSON.parse(localStorage.getItem(`hub.sharp`));return e?.gpu===mx&&ch[e.tier]?e:null}catch{return null}})(),_x=gx?.tier??function(e){return uh(e)?lh:/nvidia|geforce|quadro/i.test(e)?+!!/laptop|\bMX ?\d|GTX (?:[4-9]\d\d|10[0-5]\d)\D|\bM\b|\d{3}M\b/i.test(e):/apple/i.test(e)?2:/intel(?!.*\barc\b)|mali|adreno|powervr|radeon(?:\(tm\))? (?:r\d |vega \d+ )?graphics|radeon(?:\(tm\))? \d{3}m\b/i.test(e)?3:1}(mx),e5=hx[fx.quality]??_x,t5=new om({canvas:px,antialias:!ch[e5].fancy,stencil:!1,powerPreference:`high-performance`});t5.shadowMap.enabled=!0,t5.shadowMap.type=1,t5.shadowMap.autoUpdate=!1,t5.toneMapping=4,t5.toneMappingExposure=.92;var n5=new rn,r5=new hn,i5=new ti(72,1,.05,1700);i5.rotation.order=`YXZ`,n5.add(i5,r5),n5.environment=new rs(t5).fromScene(new sm,.04).texture;var a5=new mi(`#eaf4ff`,`#cdb898`,.62),o5=new er(`#fff1da`,1.25);o5.castShadow=!0,o5.shadow.mapSize.set(2048,2048),n5.add(a5,o5,o5.target),function(e,t,n){for(let[e,t]of Object.entries({zenith:[.045,.32,1.05],horizon:[.7,.96,1.14],low:[.8,.95,1.1],cloud:[1.2,1.1,.98],warm:[.75,.4,.12],sunDir:gv.toArray(),moonDir:[0,-1,0],shallow:[.16,.66,.66],deep:[.03,.24,.42],foam:[1,.94,.86],shine:[2,1.5,1],shineDir:gv.toArray()}))pg[e].value.fromArray(t);pg.stars.value=0,t.color.setRGB(1,.8,.56),t.intensity=3.9,n.color.setRGB(.66,.8,1),n.groundColor.setRGB(.62,.5,.32),n.intensity=1.15,e.environmentIntensity=.2,t.target.position.set(0,0,0),t.position.copy(gv).multiplyScalar(60),Object.assign(t.shadow.camera,{left:-37,right:37,top:27,bottom:-27,near:12,far:112}),t.shadow.camera.updateProjectionMatrix(),t.shadow.bias=-5e-4,t.shadow.normalBias=.06}(n5,o5,a5);var s5=new l_(()=>fx.volume),Z={x:(Math.random()-.5)*5,y:0,z:19+Math.random()*2,vx:0,vy:0,vz:0,yaw:0,pitch:0,bob:0,ground:!0},Q={settings:fx,sound:s5,player:Z},$={scene:r5,root:n5,camera:i5,player:Z,colliders:[],interact:[],updates:[],chair:{on:null},soundBox:s5,guest:!1,tier:()=>e5,sharp:()=>ch[e5].fancy,net:()=>Q.net,myId:()=>Q.net.id||``,emit:e=>Q.net.event(e),friend:e=>Q.net.friends.get(e),friends:()=>[...Q.net.friends.values()],others:()=>[...Q.net.friends.values()].map(e=>e.r.position),play:(e,t)=>s5.play(e,t),sound:(e,t,n=1)=>s5.play(e,n*Math.max(0,1-t.distanceTo(i5.position)/22)),engine:()=>s5.engine(),tyres:()=>s5.tyres(),toast:(e,t)=>f5.toast(e,t),flash:e=>f5.flash(e),crosshair:e=>{f5.aim.style.display=e?``:`none`},open:e=>Q.open(e),play2:e=>{c7(),$.arcade.open(f5,Q,e)},enterGame:(e,t)=>Q.net.room(e,t)};Q.world=$,Q.wardrobe=$.wardrobe=new e0,Q.net=new uv(Q,$),await lx(.2,`Raising the island`);var c5=function(e){let t=new hn,n=new l(e.colliders),r=rr(17),i=function(){let e=new hn,t=new j(new z(400,32,20),gg(`varying vec2 vUv; varying vec3 vP; void main(){ vUv=uv; vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,`
    varying vec3 vP; uniform vec3 zenith, horizon, low, cloud, warm, sunDir, moonDir; uniform float stars;
    void main(){ vec3 d=normalize(vP); float h=d.y, s=max(dot(d,sunDir),0.), up=smoothstep(-.02,.02,h);
      vec3 c=mix(horizon, zenith, smoothstep(-.02,.65,h));
      c+=warm*(pow(s,5.)*.45+pow(s,40.)*.5)*(1.-smoothstep(.0,.75,h)); // the glow round a low sun
      c=mix(low, c, smoothstep(-.35,.02,h));
      if(h>-.03){ float cl=h>.02?smoothstep(.5,.85,fbm(d.xz/(h+.25)*1.6+t*.006))*.8*smoothstep(.02,.2,h):0.;
        if(stars>.01&&h>.0){ vec2 q=d.xz/(h+.6)*62., i=floor(q); float r=hash(i); if(r>.9){ vec2 o=fract(q)-.5-(vec2(hash(i+3.1),hash(i+7.7))-.5)*.7; c+=vec3(.8,.88,1.)*smoothstep(.13,.02,length(o))*(.25+(r-.9)*11.)*(.75+.25*sin(t*2.+r*900.))*stars*(1.-cl)*smoothstep(.0,.25,h); }
          float m=dot(d,moonDir); vec3 a=(d-moonDir)*46.; c+=vec3(.20,.27,.45)*pow(max(m,0.),160.)*.35*stars; c=mix(c, vec3(1.25,1.3,1.35)*(.72+.4*noise(a.xy+a.zx+4.)), smoothstep(.99925,.99938,m)*min(1.,stars*1.6)*(1.-cl*.6)); }
        c+=(vec3(1.,.8,.5)+warm)*smoothstep(.99935,.9997,s)*2.2*(1.-cl)*up*(1.-stars); // the sun itself
        c=mix(c, cloud+warm*pow(s,8.)*.6, cl); }
      gl_FragColor=vec4(c*.92,1.); }`,pg,{side:1,depthWrite:!1}));return t.renderOrder=.9,e.add(t),e}(),a=(...e)=>e.forEach(e=>t.add(e));n.m=new ce,a(i,function(){let e=new it(395,64).rotateX(-J/2),t=new j(e,gg(`varying vec3 w; varying vec3 e; void main(){ w=(modelMatrix*vec4(position,1.)).xyz; e=cameraPosition; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,`
    varying vec3 w; varying vec3 e; uniform vec3 horizon, cloud, warm, sunDir;
    float puff(vec2 p){ vec2 q=p+vec2(noise(p*.9+3.),noise(p*.9+11.))*1.1; float f=fbm(q); return f*f*1.5+f*.35; }
    void main(){ vec2 p=w.xz*.021+vec2(t*.008,t*.003); float d=length(w.xz-e.xz), a=puff(p), b=puff(p+normalize(sunDir.xz)*.34), l=clamp(.56+(a-b)*1.5,0.,1.);
      vec3 shade=vec3(.46,.59,.92), lit=cloud; vec3 c=mix(shade,lit,clamp(l*.82+a*.24,0.,1.)); c=mix(c,shade*.86,smoothstep(.34,.08,a)*.6);
      float far=smoothstep(110.,385.,d); c=mix(c,horizon+warm*.45*pow(max(dot(normalize(w.xz-e.xz),normalize(sunDir.xz)),0.),3.),far); gl_FragColor=vec4(c,1.); }`,pg));return t.position.y=-31,t.renderOrder=.8,t}());let o=function(){let e=rr(71),t=[],n=(n,r,i,a,o)=>{for(let s=0;s<o;s++){let c=s/o,l=s*2.4,u=i*Math.sqrt(c)*1.25;t.push([n+Y(l)*u*1.35,a+i*.55*(1-c)*(.7+e()*.6),r+X(l)*u,i*(.72-c*.38)*(.8+e()*.4)])}};for(let t=0;t<30;t++){let r=t/30*oy+e()*.16,i=[68,120,185,262][t%4]+e()*34,a=6.5+i*.065+e()*6;n(Y(r)*i,X(r)*i,a,-31-a*.16,9)}let r=new z(1,11,7),i=new B(r,gg(`varying vec3 n; varying vec3 w; void main(){ n=normalize(mat3(instanceMatrix)*normal); vec4 q=instanceMatrix*vec4(position,1.); w=(modelMatrix*q).xyz; n=mat3(modelMatrix)*n; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,`
    varying vec3 n; varying vec3 w; uniform vec3 horizon, cloud, warm, sunDir; void main(){ vec3 N=normalize(n+(vec3(noise(w.xz*.5+w.y*.4),noise(w.zy*.5),noise(w.xy*.5+9.))-.5)*.85); float l=smoothstep(-.35,.9,dot(N,sunDir)), d=length(w.xz);
      vec3 shade=vec3(.46,.58,.9), lit=cloud; vec3 c=mix(shade,lit,l)*(1.+.08*N.y); c=mix(mix(shade,lit,.45),c,smoothstep(${(-32).toFixed(1)},${(-22).toFixed(1)},w.y+noise(w.xz*.2)*4.));
      c=mix(c,horizon,smoothstep(70.,370.,d)*.82); gl_FragColor=vec4(c,1.); }`,pg),t.length),a=new ce;return t.forEach(([e,t,n,r],o)=>i.setMatrixAt(o,a.makeScale(r*1.18,r*.8,r).setPosition(e,t,n))),i.frustumCulled=!1,i.renderOrder=.7,i}(),s=function(){let e=[[`#ff5f45`,`#fff2da`],[`#1fb5a6`,`#ffd257`],[`#3a8dff`,`#fff2da`],[`#ffbe2e`,`#ff5f45`]];return[[-44,13,-62,1],[52,21,-84,1.25],[66,11,38,1],[-78,25,12,1.3]].map(([t,n,r,i],a)=>{let o=new n2,[s,c]=e[a].map(e=>new ey(e)),l=new tt(new hr([[.55,0],[1.1,.75],[2.15,2.1],[2.85,3.7],[2.75,5.2],[1.75,6.4],[.02,6.9]].map(e=>new W(...e))).getPoints(18),48),u=l.attributes.position;for(let e=0;e<u.count;e++){let t=.97+.045*ay(X(Math.atan2(u.getZ(e),u.getX(e))*8));u.setXYZ(e,u.getX(e)*t,u.getY(e),u.getZ(e)*t)}l.computeVertexNormals();let d=l.toNonIndexed(),f=d.attributes.position,p=[];for(let e=0;e<f.count;e+=3){let t=Math.atan2(f.getZ(e)+f.getZ(e+1)+f.getZ(e+2),f.getX(e)+f.getX(e+1)+f.getX(e+2));p.push(iy((t/oy+1)*16)%2)}let m=0;o.add(d,(e,t)=>{let n=p[iy(m++/3)];e.copy(n?c:s),t.y>3.2&&t.y<3.75&&e.copy(n?s:c)}),o.add(new nn(.5,.42,.62,12).translate(0,-1.5,0),r2(`#a97345`)).add(new H(.5,.06,6,16).rotateX(J/2).translate(0,-1.18,0),r2(`#7b4d30`));for(let e=0;e<4;e++){let t=e*J/2+J/4;o.add(new nn(.015,.015,1.3,4).translate(Y(t)*.5,-.55,X(t)*.5),r2(`#5d4634`))}let h=s2();h.emissive.set(`#40302a`),h.emissiveIntensity=.35;let g=new j(o.geometry(),h);return g.scale.setScalar(i),Object.assign(g.userData,{x:t,y:n,z:r,n:a}),g})}();a(o,function(){let e=new n2,t=`#b9d3e6`,n=rr(90),r=new ey(t),i=(e,t)=>(n,i,a)=>{e(n,i,a),n.lerp(r,t)};for(let[r,a,o,s,c]of[[-96,2,-88,15,.16],[74,-9,-128,19,.26],[128,9,22,13,.24],[-142,-4,46,20,.34],[58,4,112,12,.2],[-36,14,-196,17,.46],[-70,-12,104,11,.18]]){let l=e=>s*(.86+.3*t2(X(e)*1.7+s,Y(e)*1.7+s)),u=(e,t)=>{let n=ty(e,t)/s;return 2.6*(1-n*n)*(.4+t2(e*.16+s,t*.16))};t4(e,l,s*1.25,{x:r,y:a,z:o,n:30,rings:9,seed:s,haze:t,h:c});let d=new ft(.01,1,30,6).rotateX(-J/2),f=d.attributes.position;for(let e=0;e<f.count;e++){let t=Math.atan2(f.getZ(e),f.getX(e)),n=ty(f.getX(e),f.getZ(e)),i=l(t)*n;f.setXYZ(e,r+X(t)*i,a+u(X(t)*i,Y(t)*i)-+(n>.99),o+Y(t)*i)}d.computeVertexNormals(),e.add(d,i((e,t)=>e4(e,t.x,t.z),c));for(let t=0;t<s*.85;t++){let l=t*2.4,d=s*.72*Math.sqrt((t+.5)/(s*.85)),f=Y(l)*d,p=X(l)*d,m=1.5+n()*1.1,h=a+u(f,p);if(e.add(new nn(.14*m,.22*m,1.6*m,5,1,!0).translate(r+f,h+.7*m,o+p),i(r2(`#7c5640`),c)),t%3==1)e.add(new ei(1.15*m,3.3*m,9).translate(r+f,h+2.5*m,o+p),i(l2(`#1f5340`,`#35805a`,`#8cc27a`,h,h+4*m),c));else for(let[n,a,s,l]of[[0,2.3,0,1.25],[.8,1.8,.3,.8]])e.add(o2(1,l*m,t,.2).translate(r+f+n*m,h+a*m,o+p+s*m),i(l2(`#2c6138`,`#57a04a`,`#b4d862`,h+m,h+3.6*m),c))}}let a=new j(e.geometry(),s2());return a.frustumCulled=!1,a}(),...s,function(){let e=[0,.06,.16,.28,.42,.56,.68,.78,.87,.94,.985,1,.995,.975],t=[0,0,0,0,0,0,0,0,0,.03,.18,.5,.95,1.35],n=[],r=[],i=[],a=[],o=new ey,s=new ey(`#4c6b36`);for(let c=0;c<=176;c++){let l=c/176*oy,u=h2(l);e.forEach((d,f)=>{let p=ly(15.95,u,d),m=X(l)*p,h=Y(l)*p,g=f>11?t2(l*26,2)*1.5:0;if(n.push(m,g2(m,h)-t[f]-g*(f-11)*.5,h),r.push(m/5,h/5),e4(o,m,h),f>9&&o.lerp(s,[.2,.45,.75,1][f-10]),i.push(o.r,o.g,o.b),c<176&&f<e.length-1){let t=c*e.length+f,n=t+e.length;a.push(t,n,t+1,n,n+1,t+1)}})}let c=new ra;for(let[e,t,a]of[[`position`,n,3],[`uv`,r,2],[`color`,i,3]])c.setAttribute(e,new fi(t,a));c.setIndex(a),c.computeVertexNormals();let l=new j(c,new aa({vertexColors:!0,map:h(1024,1024,(e,t,n)=>{let r=rr(3);e.fillStyle=`#dcdcdc`,e.fillRect(0,0,t,n);let i=(e,r,i)=>{for(let a of[0,-t,t])for(let o of[0,-n,n])e+a>-60&&e+a<t+60&&r+o>-60&&r+o<n+60&&i(e+a,r+o)};for(let a=0;a<260;a++){let a=r()*t,o=r()*n,s=30+r()*30,c=r()>.5?`255,255,250`:`120,140,110`;i(a,o,(t,n)=>{let r=e.createRadialGradient(t,n,0,t,n,s);r.addColorStop(0,`rgba(${c},.13)`),r.addColorStop(1,`rgba(${c},0)`),e.fillStyle=r,e.fillRect(t-s,n-s,s*2,s*2)})}e.lineCap=`round`;for(let a=0;a<15e3;a++){let a=r()*t,o=r()*n,s=7+r()*13,c=-J/2+(r()-.5)*2.2;e.strokeStyle=r()>.5?`rgba(255,255,236,${.12+r()*.3})`:`rgba(84,112,78,${.1+r()*.26})`,e.lineWidth=1+r()*1.8,i(a,o,(t,n)=>{e.beginPath(),e.moveTo(t,n),e.quadraticCurveTo(t+X(c)*s*.5,n+Y(c)*s*.6,t+X(c)*s+(r()-.5)*4,n+Y(c)*s),e.stroke()})}},1),roughness:.95,side:2,shadowSide:0}));return l.receiveShadow=!0,l}(),function(){let e=[],t=[],n=[],r=[];for(let i=0;i<=128;i++)for(let a=0;a<=10;a++){let o=i/128*oy,s=ly(3.7,sy,a/10),c=Y(o)*s,l=-X(o)*s,u=.9+.16*t2(c*.3+40,l*.3+40);if(e.push(c,0,l),t.push(o/(oy/8)+.5,a/10),n.push(u,u*.995,u*.985),i<128&&a<10){let e=i*11+a,t=e+10+1;r.push(e,t,e+1,t,t+1,e+1)}}let i=new ra;for(let[r,a,o]of[[`position`,e,3],[`uv`,t,2],[`color`,n,3]])i.setAttribute(r,new fi(a,o));i.setIndex(r),i.computeVertexNormals();let a=new j(i,new aa({map:function(){let e=2048,t=oy/8,n=rr(44),r=h(e,e,r=>{let i=n=>(n/t+.5)*e,a=t=>(1-(t-3.7)/12.3)*e,o=(e,t)=>{let n=new ey(e).convertLinearToSRGB();return`rgb(${[n.r,n.g,n.b].map(e=>Math.round(ry(0,ny(255,e*255*t))))})`},s=(e,t,s,c,l,{j:u=.014,vary:d=.1,g2:f=r}={})=>{let p=1-d/2+n()*d,m=u/((s+c)/2),h=i(e+m),g=i(t-m)-h,_=a(c-u),v=a(s+u)-_,y=ny(9,g/4,v/4);f.fillStyle=o(l,p),f.beginPath(),f.roundRect(h,_,g,v,y),f.fill(),f.save(),f.clip();for(let e=0;e<g*v/1500;e++){f.fillStyle=n()>.55?`rgba(255,250,236,${.05+n()*.09})`:`rgba(70,48,34,${.03+n()*.08})`;let e=1+n()*n()*9;f.beginPath(),f.ellipse(h+n()*g,_+n()*v,e,e*(.4+n()*.5),n()*3,0,7),f.fill()}f.lineWidth=4,f.strokeStyle=`rgba(255,248,230,.34)`,f.beginPath(),f.moveTo(h+1,_+v),f.lineTo(h+1,_+1),f.lineTo(h+g,_+1),f.stroke(),f.strokeStyle=`rgba(60,38,26,.26)`,f.beginPath(),f.moveTo(h+g-1,_),f.lineTo(h+g-1,_+v-1),f.lineTo(h,_+v-1),f.stroke(),f.restore()},c=(e,n,r,i,a=0,o)=>{for(let c=-1;c<=r;c++){let l=i[(c+i.length*4)%i.length],u=-t/2+(c+a)*t/r;u>t/2-1e-6||u+t/r<-t/2+1e-6||s(u,u+t/r,e,n,l,o)}},l=(t,n,i)=>{r.fillStyle=i,r.fillRect(0,a(t+n/2),e,n*166.5040650406504)},u=`#e6d3b0`,d=`#d3b88d`,f=`#dcc49c`,p=`#c8683f`,m=`#2f8a8c`,h=`#2c4a63`,g=`#f4e7cd`,_=`#dd9a6c`;r.fillStyle=`#8d7458`,r.fillRect(0,0,e,e),c(3.7,4.55,4,[h,`#345672`]),c(4.55,4.95,12,[g,p]);for(let[e,t,n,r]of[[4.95,6,4,.5],[6,7.05,5,0],[7.05,8.15,5,.5],[8.15,9.25,6,0],[9.25,10.35,7,.5],[10.35,11.4,7,0]])c(e,t,n,[u,f,d,f],r,{vary:.14});let v=(t,o,s,c,l,u)=>{for(let d of[-1,1]){let f=[];for(let e=0;e<=24;e++){let n=e/24,r=ly(o,s,n);f.push([i(t+d*c*(1-n)/r),a(r)])}let p=()=>{r.beginPath(),r.moveTo(i(t),a(o));for(let[e,t]of f)r.lineTo(e,t);r.lineTo(i(t),a(s)),r.closePath()};r.lineJoin=`round`,p(),r.lineWidth=15,r.strokeStyle=`#c99a45`,r.stroke(),p(),r.fillStyle=d<0?l:u,r.fill(),r.save(),p(),r.clip();for(let c=0;c<1500;c++){r.fillStyle=n()>.5?`rgba(255,246,226,${n()*.1})`:`rgba(40,24,18,${n()*.12})`;let c=i(t)+d*n()*e*.35,l=a(ly(o,s,n())),u=1+n()*7;r.beginPath(),r.ellipse(c,l,u,u*.5,n()*3,0,7),r.fill()}r.strokeStyle=`rgba(70,42,28,.3)`,r.lineWidth=2.5;for(let t=o+1.15;t<s;t+=1.15)r.beginPath(),r.moveTo(0,a(t)),r.lineTo(e,a(t)),r.stroke();r.restore()}};for(let e of[-t/2,t/2])v(e,4.98,8.9,.82,`#46a5a2`,`#26706f`);v(0,4.98,11.25,1.28,`#e2855a`,`#b2512f`),c(11.4,11.72,26,[m,g,p,g]);for(let e=0;e<3;e++)c(11.72+e*.27,11.99+e*.27,30,[d,u,_,f,u],e%2/2,{vary:.2,j:.01});c(12.53,12.85,28,[g,p,g,m]),c(12.85,13.9,8,[u,f],0,{vary:.13}),c(13.9,14.95,9,[f,d,u],.5,{vary:.13}),c(14.95,15.3,20,[p,_]),c(15.3,16,8,[h,`#345672`],.5);for(let e of[4.55,4.95,11.4,12.85,15.3])l(e,.05,`#c99a45`);for(let t=0;t<130;t++){let t=n()*e,i=n()*e,a=60+n()*190,o=n()>.45?`255,244,220`:`84,60,44`;for(let n of[0,-2048,e]){let e=r.createRadialGradient(t+n,i,0,t+n,i,a);e.addColorStop(0,`rgba(${o},.07)`),e.addColorStop(1,`rgba(${o},0)`),r.fillStyle=e,r.fillRect(t+n-a,i-a,a*2,a*2)}}});return r.wrapS=ct,r}(),vertexColors:!0,roughness:.66}));return a.receiveShadow=!0,a}(),function(e){let t=[],n=(e,n)=>{e.applyMatrix4(n);let r=e.attributes.position,i=e.attributes.uv;for(let e=0;e<r.count;e++)i.setXY(e,i.getX(e),i.getY(e));t.push(e)},r=rr(12),i=[`#d9c3a0`,`#c9b08c`,`#e6d4b4`,`#bfa685`],a=(t,n,a)=>{ty(t,n)<16.1||e.geo(`matte`,i[iy(r()*4)],c2(.24,.16,.5+r()*.1,.035),t,.03+r()*.02,n,a+(r()-.5)*.08,0,0)};for(let[e,t,r,i]of py){let o=ty(r-e,i-t),s=Math.atan2(r-e,i-t),c=new tn(3,o).rotateX(-J/2),l=c.attributes.uv;for(let e=0;e<4;e++)l.setXY(e,l.getX(e),l.getY(e)*o/3);n(c,M((e+r)/2,.014,(t+i)/2,s));let u=iy(o/.62);for(let n=0;n<u;n++)for(let o of[-1,1]){let c=(n+.5)/u,l=ly(e,r,c)+X(s)*o*1.6,d=ly(t,i,c)-Y(s)*o*1.6;my.some(e=>ty(l-e[0],d-e[1])<e[2])||a(l,d,s)}}for(let[t,r,i]of my){let o=new it(i,48).rotateX(-J/2),s=o.attributes.position,c=o.attributes.uv;for(let e=0;e<s.count;e++)c.setXY(e,(s.getX(e)+1.5)/3,s.getZ(e)/3);n(o,M(t,.02,r));let l=iy(oy*i/.6);for(let e=0;e<l;e++){let n=e/l*oy,o=t+Y(n)*(i+.1),s=r+X(n)*(i+.1);(ay(o)>1.5||(r>0?s>r:s<r))&&a(o,s,n+J/2)}e.geo(`metal`,`#d8a548`,new ft(i-.62,i-.56,56),t,.026,r,0,-J/2)}let o=new j(tr(t),new aa({map:h(1024,1024,(e,t)=>{let n=rr(9);e.fillStyle=`#8d7458`,e.fillRect(0,0,t,t);let r=t/4,i=[`#e6d3b0`,`#d3b88d`,`#dcc49c`,`#e0c79f`,`#d8b48a`];for(let a=0;a<4;a++){let o=a%2?-r/2:0;for(;o<t;){let s=r,c=new ey(i[iy(n()*5)]).convertLinearToSRGB(),l=.94+n()*.1,u=o,d=t=>{e.fillStyle=`rgb(${[c.r,c.g,c.b].map(e=>Math.round(ny(255,e*255*l)))})`,e.beginPath(),e.roundRect(t+5,a*r+5,s-10,r-10,16),e.fill(),e.lineWidth=5,e.strokeStyle=`rgba(255,248,230,.3)`,e.beginPath(),e.moveTo(t+10,a*r+r-18),e.lineTo(t+10,a*r+10),e.lineTo(t+s-18,a*r+10),e.stroke(),e.strokeStyle=`rgba(60,38,26,.22)`,e.beginPath(),e.moveTo(t+s-9,a*r+18),e.lineTo(t+s-9,a*r+r-9),e.lineTo(t+18,a*r+r-9),e.stroke()};if(d(u),u<0&&d(u+t),o+=s,a%2&&o>t-r)break}}for(let r=0;r<2600;r++){e.fillStyle=n()>.5?`rgba(255,250,236,${n()*.12})`:`rgba(70,48,34,${n()*.1})`;let r=1+n()*n()*8;e.beginPath(),e.ellipse(n()*t,n()*t,r,r*.6,n()*3,0,7),e.fill()}},1),roughness:.72}));return o.receiveShadow=!0,o}(n));let c=new n2;t4(c,h2,25),a(new j(c.geometry(),s2()));let u=function(e,t){let{bed:n,in:r,rim:i,foot:a}=uy,o=[`#2f9be0`,`#ffffff`];t.geo(`wood`,`#a8734a`,new tt([[a,0],[a-.03,.03],[i+.1,n-.02],[i-.02,n-.02]].map(e=>new W(...e)),64),0,0,0).geo(`metal`,`#d8a548`,new H(a-.02,.03,6,72),0,.02,0,0,J/2).geo(`matte`,`#1a222b`,new it(i,48),0,.02,0,0,-J/2);for(let e=0;e<16;e++){let r=e/16*oy,i=new H(3.28,.235,10,6,oy/16-.012).scale(1,1,.52);t.geo(`satin`,o[e%2],i,0,n+.005,0,r,J/2)}for(let e=0;e<64;e++){let i=e/64*oy;t.cyl(`metal`,`#d5dae0`,.016,.016,.2,X(i)*(r-.04),n-.012,Y(i)*(r-.04),5,-i,0,J/2)}let s=r-.12,c=h(1024,1024,(e,t)=>{let n=t/2;e.fillStyle=`#232a36`,e.fillRect(0,0,t,t),e.strokeStyle=`rgba(130,150,180,.16)`,e.lineWidth=2;for(let n=0;n<t;n+=8)e.beginPath(),e.moveTo(n,0),e.lineTo(n,t),e.moveTo(0,n),e.lineTo(t,n),e.stroke();let r=(t,r,i)=>{e.beginPath(),e.arc(n,n,t*n,0,7),e.lineWidth=r*n,e.strokeStyle=i,e.stroke()};r(.97,.06,`#ffd23f`),r(.66,.018,`rgba(255,255,255,.75)`),e.fillStyle=`#ffd23f`,e.beginPath();for(let t=0;t<10;t++){let r=t/10*oy-J/2,i=(t%2?.17:.4)*n;e.lineTo(n+X(r)*i,n+Y(r)*i)}e.closePath(),e.lineJoin=`round`,e.lineWidth=26,e.strokeStyle=`#ffd23f`,e.stroke(),e.fill()}),l=new ft(.001,s,48,9).rotateX(-J/2),u={value:0},d={value:new W},f=new aa({map:c,roughness:.7});f.onBeforeCompile=e=>{Object.assign(e.uniforms,{dip:u,at:d}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float dip; uniform vec2 at;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
float edge = 1. - dot(position.xz, position.xz) / ${(s*s).toFixed(3)}; vec2 off = position.xz - at; transformed.y += dip * edge * exp(-dot(off, off) * .42);`)};let p=new j(l,f);p.position.y=n,p.receiveShadow=!0;let m=0,g=-1e9,_=!1;return{net:p,hit(e,t,n){d.value.set(e,t),m=-n*.62},update(t){let i=0;for(let t of e.others?.()||[]){let e=t.y-.92-n;ty(t.x,t.z)<r&&e<.16&&(i=1,_||this.hit(t.x,t.z,7))}_=!!i,m+=(-u.value*150-m*6.5)*t,u.value=ry(-.34,ny(.16,u.value+m*t)),ay(m)+ay(u.value)<.002&&(m=u.value=0)},spring(t,i=0){if(!t.ground||ty(t.x,t.z)>r||t.y>n+.2)return!1;t.vy=dy(ay(i)),t.ground=!1,this.hit(t.x,t.z,t.vy);let a=performance.now();return a-g>200&&(g=a,e.play?.(`spring`,.7+(t.vy-9.6)*.08)),!0}}}(e,n);a(u.net),function(e){let t=-27.4,n=1.25,r=(e,t,n,r,i=18,a=0,o=0)=>Array.from({length:i+1},(s,c)=>{let l=ly(n,r,c/i);return[a+X(l)*e,o+Y(l)*t]}),i=[[[r(1.05,n,.72,oy-.72)],`#ff5f45`,2.9],[[r(1.05,n,0,oy,28)],`#ffbe2e`,3.05],[[[...r(.86,.645,.45,J*1.5,14,0,n/2),...r(.86,.645,J/2,-J+.45,14,0,-.625)]],`#1fb5a6`,2.72],[[[[-1.22,-1.25],[-1.22,n]],[[-1.22,n],[0,-.3125],[1.22,n]],[[1.22,n],[1.22,-1.25]]],`#3a8dff`,3.4],[[[[0,-1.25],[0,n]]],`#ff78ad`,1.25],[[[[-.82,-1.25],[-.82,n]],[[.92,n],[-.72,-.05]],[[-.3,.3],[.98,-1.25]]],`#74c94a`,2.8]],a=i.reduce((e,t)=>e+t[2],0)+1.1,o=e=>8.05+1.05*(1-(e/9)**2),s=-a/2,c=(t,n,r)=>{let i=ty(t[0][0]-t.at(-1)[0],t[0][1]-t.at(-1)[1])<.01,a=(i?t.slice(0,-1):t).map(([e,t])=>new _v(e,t,0));if(r)for(let t=1;t<a.length;t++)e.geo(`gloss`,n,new pn(new gi(a[t-1],a[t]),1,.5,16));else e.geo(`gloss`,n,new pn(new S(a,i),t.length*2,.5,16,i));if(r)for(let t of a)e.geo(`gloss`,n,new z(.5,18,12),t.x,t.y,0);else if(!i)for(let t of[a[0],a.at(-1)])e.geo(`gloss`,n,new z(.5,18,12),t.x,t.y,0)};for(let[n,r,a]of i){let i=s+a/2,l=-Math.atan(2.1*i/81);e.at(M(i,o(i)+.18+1.75,t,0,0,l),()=>n.forEach(e=>c(e,r,e.length<4))),s+=a+.22}let l=(n,r,i)=>e.geo(`satin`,`#f6ead2`,new pn(new S(Array.from({length:13},(e,i)=>{let a=-9.4+i*18.8/12;return new _v(a,o(a)+n,t+r)})),30,i,8));for(let e of[-1,1])l(0,e*.34,.15),l(-.95,e*.34,.11);for(let n=0;n<22;n++){let r=-8.6+n*17.2/21,i=o(r)-.47;for(let a of[-1,1])e.cyl(`satin`,`#d9a24a`,.05,.05,1.08,r,i,t+a*.34,7,0,0,n%2?.5:-.5);e.box(`satin`,`#f6ead2`,.1,.1,.7,r,o(r),t)}e.glow=1.7;for(let t=0;t<25;t++){let n=-8.7+t*17.4/24;e.geo(`glow`,`#ffdb94`,new z(.1,8,6),n,o(n)-.02,-26.869999999999997)}e.glow=0;for(let n of[-1,1])e.at(M(n*9.4,0,t),()=>{let t=new tt([[1.62,0],[1.62,.35],[1.5,.5],[1.34,.62],[1.2,2.4],[1.13,5.9],[1.18,6.1],[1.5,6.5],[1.56,6.75],[1.56,7.1],[1.4,7.14]].map(e=>new W(...e)),28);e.geo(`plaster`,`#f0dfc0`,t);let r=rr(n+7);for(let t=0;t<46;t++){let n=r()*oy,i=.9+r()*4.8,a=ly(1.32,1.14,(i-.6)/5.3);e.box(`matte`,[`#dcc39a`,`#e9d4ae`,`#cfae82`][t%3],.34+r()*.24,.2,.1,Y(n)*a,i,X(n)*a,n)}e.geo(`metal`,`#d8a548`,new H(1.24,.05,6,36),0,2.2,0,0,J/2).geo(`metal`,`#d8a548`,new H(1.57,.06,6,36),0,6.92,0,0,J/2);let i=new tt(new hr([[1.86,7.02],[1.72,7.12],[1.25,7.75],[.62,8.75],[.2,9.75],[.04,10.1]].map(e=>new W(...e))).getPoints(16),28);e.geo(`satin`,n<0?`#e2603f`:`#2c9a98`,i).geo(`satin`,`#8d5a3a`,new ft(.9,1.86,28),0,7.03,0,0,J/2).sph(`metal`,`#e0ad4d`,.17,0,10.2,0).cyl(`metal`,`#d8a548`,.03,.03,1.3,0,10.9,0,6);for(let t of[-.55,.55,J]){let n=Y(t),r=X(t);e.at(M(n*1.14,4.6,r*1.14,t),()=>{e.glow=1.15,e.geo(`glow`,`#ffcf7d`,new dn(n4(.24,.5)),0,-.5,.055),e.glow=0,e.geo(`satin`,`#8d5a3a`,new cr(n4(.33,.52,n4(.24,.5)),{depth:.1,bevelEnabled:!1,curveSegments:10}),0,-.52,-.02).box(`satin`,`#8d5a3a`,.05,1,.05,0,-.02,.06)})}e.solid(2.9,2.9,0,0).solid(2.9,2.9,0,0,J/4)})}(n),a(function(){let e=[-1,1].map(e=>{let t=new tn(1.5,.8,12,2).translate(.75,0,0),n=t.attributes.position,r=new ey(e<0?`#ffbe2e`:`#ff5f45`),i=new Float32Array(n.count*4);for(let e=0;e<n.count;e++){let t=n.getX(e)/1.5;n.setY(e,n.getY(e)*(1-t*.55)),i.set([r.r,r.g,r.b,t],e*4)}return t.setAttribute(`tone`,new me(i,4)),t.translate(e*9.4,11.15,-27.4)});return new j(tr(e),gg(`attribute vec4 tone; varying vec4 c; varying float f; void main(){ c=tone; vec3 p=position; float w=sin(tone.w*7.-t*5.+position.x); p.z+=w*.16*tone.w; p.y+=sin(tone.w*4.-t*3.)*.06*tone.w; f=cos(tone.w*7.-t*5.+position.x)*tone.w; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`,`varying vec4 c; varying float f; void main(){ gl_FragColor=vec4(c.rgb*(.95+.3*f),1.); }`,{},{side:2}))}()),function(e){let t=rr(6),n=e=>{let t=e/76*oy;return[X(t)*30.15,Y(t)*30.15,t]};for(let r=0;r<76;r++){let[i,a,o]=n(r),[s,c]=n(r+1),l=ty(s-i,c-a),u=Math.atan2(s-i,c-a);e.geo(`wood`,`#a77850`,c2(.17,1.12,.17,.03),i,.53,a,-o+(t()-.5)*.1).geo(`satin`,`#f3dfb8`,new z(.105,9,5).scale(1,.72,1),i,1.13,a);for(let n of[.48,.86])e.box(`wood`,n>.5?`#bd8c60`:`#b07f55`,.07,.12,l-.1,(i+s)/2,n+(t()-.5)*.02,(a+c)/2,u)}}(n),function(e){for(let[t,n]of r4)e.at(M(t,0,n),()=>{let t=`#24505a`;e.geo(`paint`,t,new tt(new hr([[.3,0],[.29,.1],[.19,.18],[.16,.42],[.085,.62],[.06,1.3],[.052,2.9],[.1,3]].map(e=>new W(...e))).getPoints(20),16)).geo(`metal`,`#d8a548`,new H(.185,.03,6,20),0,.3,0,0,J/2).geo(`metal`,`#d8a548`,new H(.075,.02,6,16),0,2.7,0,0,J/2).cyl(`metal`,`#d8a548`,.2,.1,.1,0,3.05,0,18),e.glow=1.55,e.geo(`glow`,`#ffd68c`,new z(.25,18,12),0,3.31,0),e.glow=0,e.geo(`paint`,t,new z(.262,18,6,0,oy,0,J*.33),0,3.335,0).sph(`metal`,`#e0ad4d`,.055,0,3.64,0),e.solid(.34,.34,0,0)})}(n),a(n.build());let d=[[],[],[]],f=[],p=(t,n,i,a)=>{f.push([t,n,1.5*i]),d[a].push([t,n,i,r()*6,g2(t,n)-.05]),ty(t,n)<30&&e.colliders.push({x:t,z:n,c:1,s:0,hw:a===2?.75:.2,hd:a===2?.75:.2,r:a===2?1.1:.3})};for(let[e,t,n,r]of[[-62,25,1.25,0],[-52,27.3,1,2],[-70,27.6,1.1,1],[60,25.3,1.2,0],[70,27.6,1.15,2],[52,27.4,.95,1],[-113,24,1.1,1],[-117,27.6,1.2,0],[113,23.8,1.15,0],[118,27.5,1.05,2],[-158,25.4,1.15,0],[-151,27.9,1,2],[158,25.2,1.1,1],[150,27.9,1.15,0],[-168,28,.95,1],[169,28,1,2]]){let i=e*J/180,a=Y(i)*t,o=-X(i)*t;_y(a,o,.7)&&p(a,o,n,r)}for(let e=0;e<400&&f.length<46;e++){let e=r()*oy,t=31.6+r()*4.6,n=X(e)*t,i=Y(e)*t;t>h2(e)-1.5||ay(n)<7&&i>0||i<-22&&ay(n)<12||f.some(e=>ty(e[0]-n,e[1]-i)<2.5)||p(n,i,.85+r()*.4,r()<.5?0:r()<.55?2:1)}let m=s2();d.forEach((e,t)=>{let n=new n2;f2[t](n),a(m2(n.geometry(),m,e,{tint:(e,t)=>{let n=.9+t()*.16;return e.setRGB(n*(.96+t()*.08),n,n*.97)}}))});let g=(e,t,n,i,a,o)=>{let s=[];for(let c=0;c<e*30&&s.length<e;c++){let e=r()*oy,c=ly(t,n,r()),l=X(e)*c,u=Y(e)*c;c>h2(e)-.9||ay(c-30.15)<.55*(i>.5)||!_y(l,u,a)||i&&s.some(e=>ty(e[0]-l,e[1]-u)<i)||s.push([l,u,o(r),r()*6,g2(l,u)-.02])}return s},_=new n2;(e=>d2(e,[[0,.34,0,.58,.86],[.5,.25,.14,.42],[-.46,.27,-.1,.46]],[`#28573a`,`#4f9648`,`#a5cf5c`],23,2))(_);let v=g(56,18,35,1.3,.75,e=>.75+e()*.75);a(m2(_.geometry(),m,v,{tint:(e,t)=>e.setRGB(.9+t()*.16,.92+t()*.12,.9)})),p2(_),a(m2(_.geometry(),m,g(34,18,35,1.6,.5,e=>.45+e()*.7)));let y=[[],[],[],[],[],[]];for(let e of g(3300,16.05,33.5,0,.02,e=>.7+e()*.75))y[iy((Math.atan2(e[1],e[0])/oy+1)*6)%6].push(e);let b=y.map(i4);a(...b);let x=function(e){let t=new n2,n=r2(`#ffffff`);t.add(new nn(.008,.01,.2,4,1,!0).translate(0,.1,0),r2(`#3f7d3a`));for(let e=0;e<5;e++){let r=e/5*oy;t.add(new ei(.036,.016,5,1,!0).translate(Y(r)*.042,.207,X(r)*.042),n)}t.add(new z(.024,5,3).translate(0,.217,0),r2(`#ffc23a`));let r=[`#ffffff`,`#ffd0dc`,`#ffe28a`,`#c9b6ff`,`#ff9d84`];return m2(t.geometry(),s2(),e,{cast:!1,tint:(e,t,n)=>e.set(r[iy(n/9)%5])})}(g(30,17,32,2,.5,()=>1).flatMap(([e,t])=>Array.from({length:9},()=>{let n=r()*oy,i=r()*.9;return[e+Y(n)*i,t+X(n)*i,.8+r()*.5,r()*6,g2(e,t)-.02]})).map(e=>_y(e[0],e[1],.1)?e:[e[0],e[1],1e-4,0,-1]));a(x),b.push(x),t.traverse(e=>{e!==o&&!s.includes(e)&&(e.updateMatrix(),e.matrixAutoUpdate=!1)});let{bed:C,rim:w,foot:T}=uy;return{group:t,update(t,n){u.update(t);let r=!(e.tier?.()>=4);if(r!==x.visible)for(let e of b)e.visible=r;o.rotation.y=n*.0011;for(let e of s){let t=e.userData,r=n*.0035*(t.n%2?1:-1);e.position.set(t.x*X(r)-t.z*Y(r),t.y+Y(n*.22+t.n*2)*1.1,t.x*Y(r)+t.z*X(r)),e.rotation.set(Y(n*.4+t.n)*.025,n*.03+t.n,X(n*.33+t.n)*.025)}},ground(e,t){let n=ty(e,t);return n<w?C:n<T?C*(T-n)/(T-w):0},spring:(e,t)=>u.spring(e,t),keep(e){let t=ty(e.x,e.z);if(t<=29.4)return!1;let n=29.4/t,r=e.x/t,i=e.z/t,a=(e.vx||0)*r+(e.vz||0)*i;return e.x*=n,e.z*=n,a>0&&(e.vx-=a*r,e.vz-=a*i),!0}}}($);r5.add(c5.group),await lx(.42,`Opening the pavilions`);var l5=function(e){return function(e){let t=new u6(e,-21.5,1,t6/2),{k:n}=t,r=12.059523809523807,i=i6(6.8/r),a=(e,t=r)=>[n6(e)*t,-6.459523809523807+r6(e)*t];g6(n,12.6,9.4,5);let o=e=>{let t=Math.round(e/.42);n.rbox(`plaster`,l6,e,.62,.3,.05,0,.31,0);for(let r=0;r<t;r++)n.rbox(`wood`,r%2?`#2f6f78`:`#2a656e`,e/t-.012,2.9,.12,.014,(r+.5)*e/t-e/2,2.05,0);n.rbox(`metal`,a6,e,.05,.2,.01,0,.65,.02)};n.at(M(0,0,-4.7),()=>o(12.6)),t.wall(12.6,.34,0,-4.7);for(let e of[-1,1]){n.at(M(e*6.3,0,-2.35-.2,-e*t6/2),()=>o(4.8)),t.wall(.34,4.8,e*6.3,-2.35-.2),n.rbox(`plaster`,l6,.34,.66,3.8000000000000003,.07,e*6.3,.33,2.25).rbox(`wood`,o6,.46,.07,3.9000000000000004,.03,e*6.3,.69,2.25).solid(.36,3.9000000000000004,e*6.3,2.25);for(let t of[.25,4.7])f6(n,e*6.3,t,3.5,.15,.82)}n.rbox(`wood`,s6,13.1,.26,.24,.04,0,3.5,4.7),n.rbox(`wood`,s6,13.1,.26,.24,.04,0,3.5,.1);for(let e of[-1,1])n.rbox(`wood`,s6,.26,.26,9.9,.04,e*6.3,3.5,0);let s=10.700000000000001,c=d6([[-.5,0],[.5,0],[.5,.05],[.38,.1],[-.38,.1],[-.5,.05]],1).scale(2*i*r/22-.02,1,1.6285714285714288).translate(0,-.05,0);for(let e=0;e<22;e++){let t=-i+(e+.5)*2*i/22,o=2*i*r/22,[l,u]=a(t),[d,f]=a(t,12.179523809523806);n.geo(`wood`,e%2?`#d6a877`:`#cb9b69`,new k(o+.01,.06,10.600000000000001),l,u,0,0,0,-t);for(let r=0;r<7;r++)n.geo(`satin`,[`#e8694e`,`#df5d45`,`#ee7a5a`][(e*2+r*3)%3],c,d,f+.03,(r-3)*s/7,0,.035,-t)}for(let e of[-1,1]){let t=[];for(let e=0;e<=26;e++)t.push(a(-i+e*2*i/26,12.259523809523806));for(let e=26;e>=0;e--)t.push(a(-i+e*2*i/26,11.899523809523807));n.geo(`wood`,s6,d6(t,.16,.02),0,0,e*s/2)}for(let e of[-1,1]){let t=[];for(let e=0;e<=22;e++)t.push(a(-i+e*2*i/22,12.029523809523807));t.push([6.6,3.4],[-6.6,3.4]),n.geo(`matte`,e>0?c6:`#2a656e`,d6(t,.1),0,0,e*4.680000000000001)}for(let e=-6;e<=6;e++){let[t,r]=a(e/6*i*.8,11.859523809523807);Math.abs(t)>3.1&&n.rbox(`wood`,o6,.1,Math.max(.1,r-3.5),.06,.02,t,(r+3.5)/2,4.75)}m6(t,`ARCADE`,5.3,1.22,4.36,4.82,`#1f5a64`,1.18),h6(n,Array.from({length:27},(e,t)=>{let[n,r]=a(-i*.97+t*2*i*.97/26,11.759523809523806);return[n,r,5.37]}),.06);let l=h(1408,320,(e,t,n)=>{let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,`#264a78`),r.addColorStop(.55,`#e8775a`),r.addColorStop(1,`#ffd27a`),e.fillStyle=r,e.fillRect(0,0,t,n),e.save(),e.beginPath(),e.arc(t/2,220,150,0,7),e.clip();let i=e.createLinearGradient(0,70,0,320);i.addColorStop(0,`#fff3b8`),i.addColorStop(1,`#ff9a4a`),e.fillStyle=i,e.fillRect(0,0,t,n),e.restore(),e.fillStyle=r;for(let n=0;n<5;n++)e.fillRect(t/2-155,180+n*26,310,3+n*2.5);for(let[r,i,a,o,s]of[[`#3c7f86`,236,30,.006,0],[`#2a656e`,262,24,.009,2],[`#1c4750`,288,16,.013,4]]){e.fillStyle=r,e.beginPath(),e.moveTo(0,n);for(let n=0;n<=t;n+=8)e.lineTo(n,i+n6(n*o+s)*a+n6(n*o*2.3+s*2)*a*.4);e.lineTo(t,n),e.fill()}});n.rbox(`wood`,s6,11.24,2.44,.06,.02,0,2.02,-4.7+.1);let u=new j(new tn(11,2.2),new aa({map:l,roughness:.9,emissive:`#ffffff`,emissiveMap:l,emissiveIntensity:.22}));u.position.set(0,2.02,-4.7+.14),u.receiveShadow=!0,t.add(u);let d=new m4(e);f4.forEach(([r,i],a)=>{let o=(a-1)*3.1,s=M(o,.1,-4.7+1.15),c=(e,t,r,i,a,s)=>{let c=[];for(let t=0;t<=20;t++){let n=t6*t/20;c.push([r6(n)*e,2.15+n6(n)*e])}if(t){c.push([-e,0],[t-e,0]);for(let n=20;n>=0;n--){let r=t6*n/20;c.push([r6(r)*(e-t),2.15+n6(r)*(e-t)])}c.push([e-t,0],[e,0])}else c.push([-e,0],[e,0]);n.geo(a,s,d6(c,r),o,0,i)};c(1.12,0,.1,-4.46,`matte`,a===1?`#3a2b5c`:a?`#17453f`:`#4a1f38`),c(1.22,.16,.3,-4.38,`satin`,c6),n.glow=1.5,c(1.1,.05,.06,-4.24,`glow`,r),n.glow=0,t.sign(d4[a].name,M(o,2.42,-4.4),.27,{color:`#fff6e2`,weight:800,width:1.8}),n.rbox(`wood`,s6,1.7,.1,1.5,.04,o,.05,-3.58),n.glow=1.7,n.box(`glow`,r,1.5,.025,.02,o,.05,-4.7+1.88),n.glow=0,((e,t,n,r)=>e.at(t,()=>{e.box(`satin`,`#1b1c26`,.8,1.95,.7,0,.98,-.02).box(`satin`,n,.03,1.95,.74,-.41,.98,0).box(`satin`,n,.03,1.95,.74,.41,.98,0).box(`satin`,`#2a2c3a`,.78,.08,.34,0,.95,.42,0,.2),e.glow=1.3,e.box(`glow`,r,.6,.45,.02,0,1.38,.34,0,-.12),e.glow=1.8,e.box(`glow`,n,.7,.18,.02,0,1.82,.34),e.glow=0;for(let t=0;t<3;t++)e.sph(`satin`,r,.025,.06+t*.09,1.01,.44);e.cyl(`metal`,`#ddd`,.01,.01,.1,-.2,1.05,.42,6).sph(`satin`,`#e5484d`,.03,-.2,1.11,.42),e.solid(.86,.95,0,.1)}))(n,s,r,i),n.rbox(`fabric`,r,1.5,.016,1.1,.007,o,.036,-4.7+2.75).rbox(`fabric`,c6,1.3,.016,.9,.007,o,.039,-4.7+2.75).rbox(`fabric`,i,1.1,.016,.7,.007,o,.042,-4.7+2.75),t.picture(d.screen(a),s.clone().multiply(M(0,1.38,.353,0,-.12)),.6,.45),e.interact.push({at:new L(0,1.3,.3).applyMatrix4(t.m.clone().multiply(s)),reach:3,aim:.86,label:`Play ${d4[a].name}`,use:()=>e.play2(a)})});for(let e of[-1,1])p6(n,e*5.55,2.5,-e*t6/2,2.6,2),g1(n,e*4.9,5.15,1.7,.5,.46,e>0?4:9);n.glow=1.6,n.box(`glow`,`#ffe0ae`,11.799999999999999,.04,.05,0,3.34,-4.46);for(let e of[-1,1])n.box(`glow`,`#ffe0ae`,.05,.04,8.4,e*6.14,3.34,0);n.glow=0,t.done()}(e),function(e){let t=new u6(e,21.5,1,-t6/2),{k:n}=t;g6(n,12.6,9.4,11,`#e0d2b8`,`#cdbd9d`),n.rbox(`matte`,`#f7f1e2`,9.3,.012,4.5,.004,0,.032,.5).rbox(`matte`,`#2f7f8c`,9.16,.012,4.36,.004,0,.036,.5).box(`matte`,`#3b919d`,5.4,.008,3,0,.0405,.5),new e6(t,e,M(0,0,.5,t6/2));let r=(e,t,r,i)=>{n.at(M(e,0,t,i),()=>{n.rbox(`plaster`,l6,r,.7,.34,.08,0,.35,0).rbox(`wood`,o6,r+.06,.07,.46,.03,0,.73,0)}),n.solid(i?.4:r,i?r:.4,e,t)};r(0,-4.7,12.6,0);for(let e of[-1,1])r(e*6.3,0,9.4,t6/2);for(let e of[-1,1])for(let t of[-4.7,0,4.7])f6(n,e*6.3,t,3.5,.15,.86);for(let e of[-1,1])n.rbox(`wood`,s6,.22,.26,10.700000000000001,.05,e*6.3,3.52,0);for(let e of[-4.7,0,4.7])n.rbox(`wood`,s6,14.1,.26,.22,.05,0,3.76,e);let i=1.1181818181818182;for(let e=0;e<11;e++)for(let t of[-1,1])n.geo(`fabric`,e%2?c6:`#f08a5d`,_6(1.1221818181818182,4.5,.26+e%3*.02),(e-5)*i,3.92,t*4.7/2);for(let e=0;e<11;e++)n.geo(`fabric`,e%2?c6:`#f08a5d`,d6([[-.5390909090909091,.05],...Array.from({length:9},(e,t)=>{let n=t6*t/8;return[-r6(n)*(i/2-.02),-.16-n6(n)*.2]}),[i/2-.02,.05]],.02),(e-5)*i,3.86,4.83);m6(t,`PING-PONG`,5,.95,4.48,4.84,`#c4523a`,.95);for(let e of[-1,1])n.rbox(`wood`,s6,.12,1,.1,.03,e*1.9,4.2,4.72);for(let e of[-4.45,4.45])h6(n,Array.from({length:21},(t,n)=>{let r=n/20*4%1;return[-6+n*12/20,3.52-n6(r*t6)*.24,e]}));for(let e of[-1,1])p6(n,e*2.25,-3.85,0,3.6,3),g1(n,e*5.05,-4.7+.6,1.5,.5,.46,e>0?7:2),g1(n,e*5.1,5.05,1.6,.5,.46,e>0?12:15);t.done()}(e),function(e){let t=new u6(e,17,17,-t6*3/4),{k:n}=t,r=3.35;n.cyl(`plaster`,l6,3.5500000000000003,3.63,.024,0,.012,0,48);for(let e=0;e<16;e++){let t=-3.35+(e+.5)*r/8,i=2*Math.sqrt(r*r-t*t);n.geo(`wood`,e%2?`#c08a5c`:`#b57f52`,new k(r/8-.014,.016,i),t,.026,0)}let i=t6*1.02,a=6.5*Math.tan(i/9/2);for(let e=0;e<9;e++){let r=t6-i/2+(e+.5)*i/9,o=n6(r)*3.25,s=r6(r)*3.25;n.at(M(o,0,s,r+t6),()=>{n.rbox(`plaster`,l6,a+.06,.5,.26,.05,0,.25,0).box(`plaster`,`#f2dfc0`,a+.02,2.65,.14,0,1.825,0).box(`wood`,o6,a+.03,.07,.24,0,.53,.01).box(`wood`,s6,a+.05,.22,.24,0,3.09,0),n.glow=1.6,n.box(`glow`,`#ffe0ae`,a,.035,.04,0,2.9499999999999997,.13),n.glow=0}),t.wall(a+.06,.28,o,s,r+t6)}for(let e of[-1.3,-.62,.62,1.3])f6(n,n6(e)*r,r6(e)*r,3.15,.13);for(let e=0;e<14;e++){let t=-t6/2+(e+.5)*t6/14;n.rbox(`wood`,s6,r*t6/14+.06,.24,.2,.03,n6(t)*r,3.13,r6(t)*r,t)}let o=new hr([[3.97,3.1],[r*.72,3.77],[r*.34,4.5],[.05,5.5]].map(e=>new W(...e))).getPoints(14);for(let e=0;e<16;e++){let t=e%2?c6:`#4f9a8b`,r=e*2*t6/16;n.geo(`fabric`,t,new tt(o,3,r,2*t6/16));let i=r+t6/16,a=7.92*Math.tan(t6/16);n.geo(`fabric`,t,d6([[-a/2,.02],...Array.from({length:9},(e,t)=>{let n=t6*t/8;return[-r6(n)*a/2,-.16-n6(n)*.19]}),[a/2,.02]],.02),n6(i)*3.96*.985,3.11,r6(i)*3.96*.985,i)}n.sph(`metal`,a6,.17,0,5.609999999999999,0).cyl(`metal`,a6,.05,.14,.3,0,5.4,0),t.back=M(0,0,-2.63),function(e,t,n){let r=e.on(`left`,n,0,.6),{k:i}=e,a=`#84583a`,o=`#8f6242`;i.at(r,()=>{for(let e=0;e<6;e++)i.box(`wood`,e%2?`#6b4730`:`#654229`,t0/6-.004,2.46,.02,(e+.5)/6*t0-t0/2,1.25,-.385);i.box(`satin`,`#2a1c13`,t0,2.46,.02,0,1.25,-.395).rbox(`wood`,a,1.7000000000000002,.04,.8500000000000001,.01,0,2.52,.012).rbox(`wood`,`#754d32`,1.6600000000000001,.055,.8200000000000001,.008,0,2.475,.006).box(`wood`,`#4a3122`,1.58,.07,.7200000000000001,0,.035,-.02).rbox(`wood`,a,t0,.035,.8,.008,0,.085,0).solid(t0,.8,0,0);for(let e of[-.81,.06,t0/2])i.rbox(`wood`,a,.045,2.4,.79,.008,e,1.27,0).rbox(`wood`,o,.055,2.4,.024,.007,e,1.27,.394);i.box(`satin`,`#d9dfe6`,.74,2.3,.02,n0,1.27,-.35).cyl(`metal`,`#c9a24b`,.3,.32,.04,n0,.12,-.02,32),i.glow=1.7;for(let e of[-1,1])i.box(`glow`,`#fff1dc`,.025,2.1,.02,n0+e*.37,1.3,.3);i.glow=0,i.cyl(`metal`,`#c9a24b`,.013,.013,.72,.44,2.1,0,10,0,0,Math.PI/2),p_.top.slice(0,9).forEach((e,t)=>{let n=.15+t*.072;i.geo(`fabric`,e,r0(t),n,1.99,(t%3-1)*.012,(t%2?1:-1)*.07).geo(`metal`,`#c9ced3`,new H(.019,.0025,5,12,4.2),n,2.092,0,Math.PI/2,0,-.6).cyl(`metal`,`#c9ced3`,.0025,.0025,.07,n,2.04,0,6).cap(`wood`,`#a87648`,.008,.3,n,1.985,0,0,Math.PI/2)});for(let e of[1.12,.62])i.rbox(`wood`,a,.7,.03,.74,.006,.435,e,0).rbox(`wood`,o,.7,.042,.018,.006,.435,e-.003,.37);i.glow=1.4,i.box(`glow`,`#ffe2b8`,.66,.008,.014,.435,2.44,.34).box(`glow`,`#ffe2b8`,.66,.006,.012,.435,1.1,.34),i.glow=0,p_.legs.forEach((e,t)=>{for(let n=0;n<3;n++)i.geo(`fabric`,e,s1(.195,.066,.3,.03,.006),.2+t*.235+(n%2?.004:-.003),.668+n*.061,.06,(n-1)*.03).geo(`fabric`,e,s1(.19,.03,.29,.014,.003),.2+t*.235,.68+n*.061,.069,(n-1)*.03)});for(let e=0;e<3;e++)for(let t of[-1,1])i0(i,p_.shoes[e%2],.2+e*.235+t*.05,.103,.12,t)}),e.sign(`CLOSET`,r.clone().multiply(M(0,2.68,.36)),.2,{color:`#4b3222`});let s=new hn;s.applyMatrix4(r),e.add(s);let c=null,l=t.wardrobe,u=()=>{c&&(s.remove(c.root),c.root.traverse(e=>{e.geometry?.dispose(),e.skeleton?.dispose()})),c=e1(__(l.look,`#ffffff`)),c.root.position.set(n0,1.06,0),c.root.rotation.y=Math.PI,c.L[0].rotation.z=-.12,c.R[0].rotation.z=.12,s.add(c.root)};u(),l.addEventListener(`change`,u),t.updates.push((e,t)=>{c.torso.position.y=Math.sin(t*1.7)*.006,c.head.rotation.y=Math.sin(t*.6)*.25});let d=e.m.clone().multiply(r),f=new L(0,1.35,.2).applyMatrix4(d),p=new L(n0,0,2.1).applyMatrix4(d),m=new L(n0,0,0).applyMatrix4(d);t.interact.push({at:f,reach:3,aim:.75,label:`Change your look`,use:()=>{let e=t.player;Object.assign(e,{x:p.x,z:p.z,y:0,vx:0,vz:0,pitch:-.13,yaw:Math.atan2(p.x-m.x,p.z-m.z)-.27}),t.open(`closet`)}})}(t,e,0),n.at(M(0,.03,0),()=>function(e,t,n,r,i,a,o){e.rbox(`fabric`,a,r,.018,i,.008,t,.011,n).box(`fabric`,o,2.4499999999999997,.004,1.75,t,.021,n).box(`fabric`,a,2.25,.003,1.55,t,.0235,n).box(`fabric`,o,2.19,.003,1.4900000000000002,t,.0255,n);for(let r of[-1,1])for(let a=0;a<19;a++)e.box(`fabric`,`#e6dcc8`,.09,.006,.035,t+r*1.4349999999999998,.005,n+(a+.5)*i/19-i/2)}(n,0,.35,2.8,2.1,`#c4523a`,`#f0cf9a`));for(let e of[-1,1])p6(n,e*2.45,-.45,-e*t6/2,1.5,1),g1(n,e*2.55,3.45,1.3,.46,.44,e>0?21:24);m6(t,`CLOSET`,3,.84,3.57,3.87,`#2f6f63`,.82);for(let e of[-1,1])n.rbox(`wood`,s6,.1,.12,.7,.03,e*1.2,3.25,3.5500000000000003);h6(n,Array.from({length:13},(e,t)=>{let n=(t-6)/6*1.32;return[n6(n)*3.65,2.63,r6(n)*3.65]})),t.done()}(e),{update(){},ground:()=>null}}($);await lx(.56,`Lighting the portals`);var u5=new sx($,Q);$.tv=new e8($,Q);var d5=(e,t,n)=>l0(e)?0:Math.max(c5.ground(e,t,n),l5.ground(e,t)??-99,u5.ground(e,t)??-99);$.ground=d5,$.soft=()=>ch[e5].every>=8,$.seats=new a_($,{walls:()=>$.colliders,floor:d5}),r5.updateMatrixWorld(!0),n5.traverse(e=>{for(let t of[e.material].flat())t?.transparent&&t.side===2&&(t.forceSinglePass=!0)});var f5=Q.ui=new hv(Q),p5=[-1,1].map(e=>{let t=new hn;return t.add(c0(e,Q.wardrobe.look)),t.userData.s=e,i5.add(t),t}),m5=9,h5=0;Q.wardrobe.addEventListener(`change`,()=>{for(let e of p5){let t=e.children[0];t.traverse(e=>e.geometry?.dispose()),e.remove(t),e.add(c0(e.userData.s,Q.wardrobe.look))}});var g5=()=>{m5<.32||(m5=0,h5^=1,s5.play(`swing`),$.emit({k:`swing`}))},_5=new Set,e7=new L,t7=new L,n7=!1,r7=null,i7=0,a7=!1,o7=null;Q.set=(e,t)=>{fx[e]=t,localStorage.setItem(dx,JSON.stringify(fx)),e===`quality`&&(e5=r9.tier=hx[t]??_x,r9.rest(3),i9())},Q.face=e=>function(e,t,n){let r=m_(n.p.wear)||n.p.look,i=f0[n.p.look%6],a=JSON.stringify([r,i]);if(!p0.has(a)){if(!m0){let e=new rn,t=new er(`#fff3e2`,1.9),n=new ti(24,1,.1,10);t.position.set(-2,3,-4),e.add(new mi(`#eaf4ff`,`#8d93a5`,1.5),t),n.position.set(-.34,.78,-1.32),n.lookAt(0,.68,0),m0={s:e,cam:n}}let n=e1(__(r,i)).root;m0.s.environment=t,m0.s.environmentIntensity=.4,m0.s.add(n),p0.set(a,_i(e,192,192,m0.s,[[m0.cam,0,0,192,192]])),m0.s.remove(n),n.traverse(e=>{e.geometry?.dispose(),e.skeleton?.dispose()}),p0.size>40&&p0.delete(p0.keys().next().value)}let o=document.createElement(`canvas`);return o.width=o.height=192,o.setAttribute(`aria-hidden`,`true`),o.getContext(`2d`).drawImage(p0.get(a),0,0),o}(t5,n5.environment,e),Q.join=e=>Q.net.join(e),Q.alone=e=>Q.net.alone(e),Q.play=()=>{s5.start(),f5.playing(),n7=!0,_5.clear(),px.focus(),s7()};var s7=async()=>{if(fh)document.fullscreenElement||document.documentElement.requestFullscreen?.({navigationUI:`hide`}).then(()=>screen.orientation?.lock?.(`landscape`)).catch(()=>{});else if(!(i7>3))try{await px.requestPointerLock(),i7=0,r7=null}catch{i7++}},c7=Q.halt=()=>{f5.stopTyping(),n7=!1,_5.clear(),p7?.show(!1),document.pointerLockElement&&document.exitPointerLock()};Q.open=e=>{c7(),e===`closet`&&f5.openCloset()},document.addEventListener(`pointerlockchange`,()=>{let e=a7;a7=!!document.pointerLockElement,e&&!a7&&f5.typing?f5.stopTyping():e&&!a7&&n7&&(n7=!1,_5.clear(),f5.title(!0))});var l7=()=>$.tv.on?$.tv:$.pong.on?$.pong:null,u7=(e,t)=>{let n=fx.mouse,r=l7();if(r){r.look(e*n,t*n);return}let i=.0021*n;Z.yaw-=e*i,Z.pitch=Math.max(-1.5,Math.min(1.5,Z.pitch-t*i))};document.addEventListener(`mousemove`,e=>{n7&&(document.pointerLockElement?u7(Math.max(-250,Math.min(250,e.movementX)),Math.max(-250,Math.min(250,e.movementY))):r7&&(r7.d+=Math.abs(e.movementX)+Math.abs(e.movementY),u7(e.movementX*1.6,e.movementY*1.6)))}),px.addEventListener(`mousedown`,e=>{n7&&(f5.typing?f5.stopTyping():document.pointerLockElement?e.button===0&&(l7()?l7().press():g5()):(r7={d:0},s7()))}),window.addEventListener(`mouseup`,()=>{let e=r7;r7=null,e&&n7&&e.d<5&&(l7()?l7().press():g5())}),px.addEventListener(`contextmenu`,e=>e.preventDefault()),px.tabIndex=0;var d7=e=>$.tv.on&&$.tv.key(e)?!0:$.pong.on&&[`KeyE`,`KeyF`,`KeyQ`].includes(e)?(e===`KeyE`&&$.pong.stop(Z),!0):(e===`KeyF`&&!l7()&&g5(),e===`KeyE`&&o7&&o7.use(new L(Z.x,0,Z.z)),!1);window.addEventListener(`keydown`,e=>{!n7||e.ctrlKey||e.altKey||e.metaKey||([`Space`,`Tab`,`ArrowUp`,`ArrowDown`,`KeyE`,`Quote`,`Slash`].includes(e.code)&&e.preventDefault(),e.code===`Escape`?(c7(),f5.title(!0)):e.repeat||(_5.add(e.code),d7(e.code)||e.code===`KeyT`&&(e.preventDefault(),_5.clear(),f5.startTyping())))}),window.addEventListener(`keyup`,e=>_5.delete(e.code),!0),window.addEventListener(`blur`,()=>_5.clear());var f7=(e,t)=>e7.set(e/innerWidth*2-1,1-t/innerHeight*2,.5).unproject(i5).sub(i5.position).normalize(),p7=fh?new iv(f5,_5,{turn:(e,t)=>{let n=$.pong.on?4:3.2;u7(e*n,t*n)},pause:()=>{c7(),f5.title(!0)},tap:(e,t)=>{n7&&(f5.typing?f5.stopTyping():$.tv.on?$.tv.buttons!==`race`&&$.tv.tap(f7(e,t),i5.position):$.pong.on?$.pong.press():(h7(f7(e,t))||o7)?.use(new L(Z.x,0,Z.z)))}}):null;$.stick=()=>p7?.stick.on?p7.stick:null,f5.onprompt=e=>d7(`Key${e}`);var m7=()=>{let{tv:e,pong:t,seats:n}=$,r=(e,t,n)=>[e,t,null,e=>!e&&d7(n)];return e.on?e.buttons===`race`?[r(`up`,`Quit`,`KeyQ`),[`brake`,`Brake`,()=>_5.add(`PadBack`),()=>_5.delete(`PadBack`)],[`use`,`Gadget`,()=>e.press(),null],[`slide`,`Slide`,()=>_5.add(`Space`),()=>_5.delete(`Space`),!0]]:[r(`up`,e.menu||e.nest?.job||e.nest?.map?`Back`:e.buttons===`both`?`Quit`:`Leave`,`KeyQ`),...e.nest?.walking&&!e.menu?[r(`map`,`Map`,`KeyM`)]:[]]:t.on?[r(`out`,`Leave`,`KeyE`),[`serve`,`Serve`,()=>t.press(),null,!0]]:n.on?[[`up`,`Stand up`,null,e=>!e&&n.stand()]]:[[`hit`,`Punch`,g5,null],[`jump`,`Jump`,()=>_5.add(`Space`),()=>setTimeout(()=>_5.delete(`Space`),60),!0]]};function h7(e){if(l7()||$.seats.on)return null;e?e7.copy(e):i5.getWorldDirection(e7);let t=null,n=0;for(let e of $.interact){if(e.when&&!e.when(Z))continue;let r=t7.subVectors(e.at,i5.position),i=r.length(),a=r.dot(e7)/i;i<e.reach&&a>Math.max(n,e.aim)&&(t=e,n=a)}return t}var g7=null,_7=null,e9=!0,t9=0,n9=0,r9=new dh(e5,async e=>{fx.quality===`auto`&&localStorage.setItem(`hub.sharp`,JSON.stringify({tier:e,gpu:mx,top:r9.top,at:Date.now()}));let t=++n9;ch[e].fancy!==ch[e5].fancy&&(r9.rest(30),await a9(ch[e].fancy).catch(()=>{}),t!==n9||fx.quality!==`auto`)||(e5=e,i9(),r9.rest(1.2))},Math.max(fh?2:0,gx&&Date.now()-gx.at<6048e5&&gx.top||0));function i9(){let e=innerWidth,t=innerHeight,n=ch[e5],r=Math.min(devicePixelRatio,fh?Math.max(2,n.dpr):n.dpr,Math.sqrt(n.px/(e*t)));t5.setPixelRatio(r),t5.setSize(e,t,!1),i5.aspect=e/t,i5.updateProjectionMatrix(),g7?.renderTarget1.dispose(),g7?.renderTarget2.dispose(),g7?.passes.forEach(e=>e.dispose?.()),g7?.dispose(),g7=null,_7!==!n.fancy&&(_7=!n.fancy,sh(n5,_7)),o5.shadow.mapSize.x!==n.shadow&&(o5.shadow.mapSize.set(n.shadow,n.shadow),o5.shadow.map?.dispose(),o5.shadow.map=null),e9=!0,n.fancy&&((g7=new _m(t5,new N(e*r,t*r,{type:an,samples:4}))).setPixelRatio(1),g7.setSize(e*r,t*r),g7.addPass(new eh(n5,i5)),g7.addPass(new nh(new W(e/2,t/2),.3,.45,1.25)),g7.addPass(new ih))}if(addEventListener(`resize`,i9),i9(),fh){let e=``;setInterval(()=>{let t=`${innerWidth}x${innerHeight}`;e&&e!==t&&i9(),e=t},700),addEventListener(`focusout`,()=>setTimeout(()=>scrollTo(0,0),60))}function a9(e){let t=t5.getRenderTarget(),n=e?g7?.renderTarget1||new N(4,4,{type:1016,samples:4}):null,r=_7;t5.setRenderTarget(n),r===e&&sh(n5,!e);try{return t5.compileAsync(n5,i5)}finally{r===e&&sh(n5,r),t5.setRenderTarget(t)}}var o9=()=>{g7?g7.render():t5.render(n5,i5)},s9=0,c9=0,l9={game:!1,menu:!1};function u9(e){requestAnimationFrame(u9);let t=Math.max(0,e-s9)/1e3,n=Math.min(.05,t);s9=e,hg.value+=n;let r=hg.value,{tv:i,pong:a,seats:o}=$;if(fx.quality===`auto`&&n7&&!document.hidden&&r9.tick(t),n7&&!l7()&&!o.seated(Z,_5,n)&&function(e){let t=$.stick(),n=(...e)=>+!!e.some(e=>_5.has(e)),r=t?-t.y:n(`KeyW`,`ArrowUp`)-n(`KeyS`,`ArrowDown`),i=t?t.x:n(`KeyD`,`ArrowRight`)-n(`KeyA`,`ArrowLeft`),a=t?1:Math.hypot(r,i)||1,o=n(`ShiftLeft`,`ShiftRight`)?7.6:4.4,s=Math.sin(Z.yaw),c=Math.cos(Z.yaw),l=(-s*r+c*i)/a*o,u=(-c*r-s*i)/a*o,d=Math.min(1,e*(Z.ground?13:4));Z.vx+=(l-Z.vx)*d,Z.vz+=(u-Z.vz)*d;let p=Math.ceil(Math.hypot(Z.vx,Z.vz)*e/.15)||1;for(let t=0;t<p;t++)Z.x+=Z.vx*e/p,Z.z+=Z.vz*e/p,f($.colliders,Z,.34),c5.keep(Z);let m=d5(Z.x,Z.z,Z.y),h=0;Z.ground&&_5.has(`Space`)&&(Z.vy=5,Z.ground=!1),Z.ground&&m>Z.y-.4?Z.y+=(m-Z.y)*Math.min(1,e*18):(Z.ground=!1,Z.vy-=14*e,Z.y+=Z.vy*e,Z.y<=m&&((h=-Z.vy)>2&&s5.play(`step`,.8),Z.y=m,Z.vy=0,Z.ground=!0)),Z.ground&&c5.spring(Z,h);let g=Math.hypot(Z.vx,Z.vz),_=Math.floor(Z.bob/Math.PI);Z.ground&&(Z.bob+=g*e*1.75),Math.floor(Z.bob/Math.PI)!==_&&g>1&&s5.play(`step`,.3)}(n),f5.started)i5.position.set(Z.x,Z.y+1.66+Math.sin(Z.bob*2)*.022,Z.z),i5.rotation.set(Z.pitch,Z.yaw,0);else{let e=r*.045+.5;i5.position.set(Math.sin(e)*42,15,Math.cos(e)*42),i5.lookAt(0,1,0)}u5.update(n,r,Z),i.update(n,Z,_5,n7,i5,t5),a.update(n,Z,_5,n7,i5);let s=l0(Z.x);if(s!==c9&&(c9=s,r9.rest(1.5),e9=!0),s||i.on||r5.visible||(r5.visible=!0),m5+=n,p5.forEach((e,t)=>{let n=e.userData.s,r=t===h5&&m5<.32?Math.sin(Math.min(1,m5/.32)*Math.PI):0;e.visible=n7&&!l7(),e.position.set(n*(.33-.26*r),-.37+.24*r+Math.sin(Z.bob+t*3)*.012,-.52-.3*r),e.rotation.set(.32-.25*r,n*(.28+.1*r),0)}),Q.net.update(n,Z),!s){c5.update(n,r),l5.update(n,r);for(let e of $.updates)e(n,r);o.friends(Q.net.friends),Q.net.signs(i5.position)}n7&&(o7=h7(),f5.setPrompt(o7?[[`E`,o7.label]]:null));let c=ch[e5];!s&&(e9||c.every<8&&++t9%c.every===0)&&(e9=!1,t5.shadowMap.needsUpdate=!0);let l=i.on,u=l&&i.buttons!==`race`&&i.buttons!==`both`;(l!==l9.game||u!==l9.menu)&&(l9.game=l,l9.menu=u,document.body.classList.toggle(`ingame`,l),document.body.classList.toggle(`inmenu`,u)),Q.preview?.draw(t5,n,n5.environment),p7?.show(n7,n7?m7():[],Q.net.on&&Q.net.friends.size>0),o9()}Q.net.addEventListener(`over`,()=>{c7(),f5.lost(`The lobby could not be reached any more.`)}),t5.debug.checkShaderErrors=!1,f5.title(!1),(uh(mx)||!mx)&&f5.toast(`This browser is not using your graphics chip, so the game will be slow. Turn on hardware acceleration in the browser settings, then restart the browser.`,14),r9.loading=!0;var d9=!1,f9=()=>{d9||(d9=!0,le.hurry=!1,cx.classList.add(`gone`),setTimeout(()=>cx.remove(),500),removeEventListener(`error`,ux),removeEventListener(`unhandledrejection`,ux),performance.mark(`ready`),s9=performance.now(),requestAnimationFrame(u9),setTimeout(()=>{r9.loading=!1,r9.rest(2.5)},1500))};setTimeout(f9,2e4);try{await lx(.7,`Waking up the sun`),await Promise.race([a9(ch[e5].fancy),new Promise(e=>setTimeout(e,12e3))]);for(let e=0;e<120&&!fe().userData.done;e++)await new Promise(e=>setTimeout(e,25));for(let e=0;e<6;e++)i5.position.set(0,1.66,19),i5.rotation.set(0,e*Math.PI/3,0),t5.shadowMap.needsUpdate=e<1,o9(),await lx(.84+e*.025)}catch{}f9(),[`localhost`,`127.0.0.1`].includes(location.hostname)&&(window.hub={game:Q,world:$,P:Z,keys:_5,renderer:t5,camera:i5,scene:n5,lobby:r5,ui:f5,pad:p7,pace:r9,gpu:mx,isle:c5,get tier(){return e5}});