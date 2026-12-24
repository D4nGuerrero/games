const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/DRACOLoader-RB3DMMCq.js","assets/three.core-Dy3xZ1WG.js","assets/KTX2Loader-BgJSRBcg.js"])))=>i.map(i=>d[i]);
import{$ as e,$n as t,A as n,At as r,Bn as i,C as a,Cn as o,Cr as s,Ct as c,D as l,Dn as u,Dt as d,E as f,En as p,Et as m,F as h,Fn as g,Ft as _,G as v,Gn as y,H as b,Hn as x,I as S,In as C,It as w,J as T,Jn as E,K as D,Kn as O,L as k,Lt as A,M as j,Mt as M,N,Nn as ee,Nt as te,O as ne,On as P,Ot as re,P as ie,Pn as ae,Pt as oe,Q as F,R as se,Rn as ce,S as le,Sn as ue,Sr as I,St as de,T as L,Tt as fe,U as pe,Un as me,Ut as he,V as R,Vn as z,W as ge,Wn as _e,Wt as ve,X as ye,Xn as be,Y as xe,Yn as Se,Z as Ce,Zn as we,_ as Te,_r as Ee,_t as et,a as B,ar as tt,at as V,bn as nt,br as H,bt as rt,c as U,cr as W,ct as it,d as at,dr as ot,dt as st,et as ct,fr as lt,ft as ut,g as G,gr as dt,gt as K,h as ft,hr as pt,ht as mt,i as ht,ir as gt,it as _t,j as vt,jt as yt,k as bt,kt as xt,l as St,lr as Ct,lt as wt,m as Tt,mr as Et,mt as q,n as en,nr as tn,nt as nn,o as rn,or as J,ot as an,p as on,pr as sn,pt as Y,qn as cn,r as ln,rr as un,rt as dn,s as fn,sr as pn,st as mn,tr as hn,tt as gn,u as _n,ur as vn,ut as yn,vr as bn,vt as xn,w as Sn,wn as Cn,wt as wn,x as Tn,xn as En,xr as er,xt as tr,yr as nr,yt as rr,z as ir,zn as ar,zt as or}from"./three.core-Dy3xZ1WG.js";import{a as sr,i as cr,n as lr,r as ur,u as dr}from"./servo-DYYjIMLv.js";import{t as fr}from"./ServoAudioEngine-mxbAlrql.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();function pr(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function mr(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var X={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},hr=class extends vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new a(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new St(5,5,5),i=new C({name:`CubemapFromEquirect`,uniforms:lt(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new K(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=V),new Tn(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},gr=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Tn(1,10,null),this._boxMesh=new K(new St(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=br(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yr(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=br(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yr(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function _r(e,t,n){return new hr(e,{minFilter:an,generateMipmaps:t,type:b,colorSpace:it,depthBuffer:n})}function vr(e,t,n){return new C({name:e,uniforms:t,vertexShader:X.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function yr(e){return vr(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function br(e){return vr(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var xr=256,Sr=256,Cr=512,wr=class{constructor(e){this._cubeMapGenerator=new gr(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(dt(6/i),16),xr),o=Math.min(2*a,Sr),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=_r(a,!1,!1),n.texture.minFilter=V);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Tr());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(dt(n),Sr),Cr);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=_r(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Tr(){return vr(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Z={common:{diffuse:{value:new G(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new q}},envmap:{envMap:{value:null},envMapRotation:{value:new q},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new q}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new q}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new q},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new q},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new q},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new q}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new q}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new q}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new G(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0},uvTransform:{value:new q}},sprite:{diffuse:{value:new G(0xffffff)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}}},Er={basic:{uniforms:H([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:X.meshbasic_vert,fragmentShader:X.meshbasic_frag},lambert:{uniforms:H([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new G(0)},envMapIntensity:{value:1}}]),vertexShader:X.meshlambert_vert,fragmentShader:X.meshlambert_frag},phong:{uniforms:H([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:X.meshphong_vert,fragmentShader:X.meshphong_frag},standard:{uniforms:H([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag},toon:{uniforms:H([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new G(0)}}]),vertexShader:X.meshtoon_vert,fragmentShader:X.meshtoon_frag},matcap:{uniforms:H([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:X.meshmatcap_vert,fragmentShader:X.meshmatcap_frag},points:{uniforms:H([Z.points,Z.fog]),vertexShader:X.points_vert,fragmentShader:X.points_frag},dashed:{uniforms:H([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:X.linedashed_vert,fragmentShader:X.linedashed_frag},depth:{uniforms:H([Z.common,Z.displacementmap]),vertexShader:X.depth_vert,fragmentShader:X.depth_frag},normal:{uniforms:H([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:X.meshnormal_vert,fragmentShader:X.meshnormal_frag},sprite:{uniforms:H([Z.sprite,Z.fog]),vertexShader:X.sprite_vert,fragmentShader:X.sprite_frag},background:{uniforms:{uvTransform:{value:new q},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:X.background_vert,fragmentShader:X.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new q}},vertexShader:X.backgroundCube_vert,fragmentShader:X.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:X.cube_vert,fragmentShader:X.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:X.equirect_vert,fragmentShader:X.equirect_frag},distance:{uniforms:H([Z.common,Z.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:X.distance_vert,fragmentShader:X.distance_frag},shadow:{uniforms:H([Z.lights,Z.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:X.shadow_vert,fragmentShader:X.shadow_frag}};Er.physical={uniforms:H([Er.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new q},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new q},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new q},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new q},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new q},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new q},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new q},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new q},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new q},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new q},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new q},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new q},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new q}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag};var ei={r:0,b:0,g:0},ti=new mt,ni=new q;ni.set(-1,0,0,0,1,0,0,0,1);function ri(e,t,n,r,i,a){let o=new G(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new wr(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(ei,bn(e)),n.buffers.color.setClear(ei.r,ei.g,ei.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new K(new St(1,1,1),new C({name:`BackgroundCubeMaterial`,uniforms:lt(Er.backgroundCube.uniforms),vertexShader:Er.backgroundCube.vertexShader,fragmentShader:Er.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ti.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ni),l.material.toneMapped=Te.getTransfer(i.colorSpace)!==ae,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new K(new yt(2,2),new C({name:`BackgroundMaterial`,uniforms:lt(Er.background.uniforms),vertexShader:Er.background.vertexShader,fragmentShader:Er.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Te.getTransfer(i.colorSpace)!==ae,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function ii(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function ai(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function oi(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(I(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&I(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&I(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function si(e){let t=this,n=null,i=0,a=!1,o=!1,s=new r,c=new q,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||i!==0||a;return a=t,i=e.length,n},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(r,s,c){let d=r.clippingPlanes,f=r.clipIntersection,p=r.clipShadows,m=e.get(r);if(!a||d===null||d.length===0||o&&!p)o?u(null):(l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0);else{let e=o?0:i,t=e*4,r=m.clippingState||null;l.value=r,r=u(d,s,t,c);for(let e=0;e!==t;++e)r[e]=n[e];m.clippingState=r,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function u(e,n,r,i){let a=e===null?0:e.length,o=null;if(a!==0){if(o=l.value,i!==!0||o===null){let t=r+a*4,i=n.matrixWorldInverse;c.getNormalMatrix(i),(o===null||o.length<t)&&(o=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)s.copy(e[t]).applyMatrix4(i,c),s.normal.toArray(o,n),o[n+3]=s.constant}l.value=o,l.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,o}}var ci=256,li=3,ui=20,di=256,fi=16,pi=3,mi=new J,hi=new G,gi=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new gr(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=mi}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(hi));let h=new Tn(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ci,dt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?ci:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=_r(e,!1,!1),n=Math.log2(e)-li;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=_r(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=_i(),this._integrationMaterial=vi());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/fi);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-pi)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(di*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=yi());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function _i(){return vr(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${di}u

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
	`)}function vi(){return vr(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fi}},`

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
	`)}function yi(){return vr(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ui}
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
	`)}function bi(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new hr(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new gi(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new gi(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function xi(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&s(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Si(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?Se:E)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function Ci(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function wi(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:pt(`WebGLInfo: Unknown draw mode:`,r)}}}}function Ti(e,t,n){let r=new WeakMap,i=new pn;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],p=0;e===!0&&(p=1),n===!0&&(p=2),a===!0&&(p=3);let m=o.attributes.position.count*p,h=1;m>t.maxTextureSize&&(h=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let g=new Float32Array(m*h*4*u),_=new f(g,m,h,u);_.type=k,_.needsUpdate=!0;let v=p*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=m*h*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new tt(m,h)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function Ei(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var ea={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function ta(e,r,i,a,o,s){let c=new vn(r,i,{type:e,depthBuffer:o,stencilBuffer:s,samples:a?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,u=null,d=null,f=new at;f.setAttribute(`position`,new S([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute(`uv`,new S([0,2,0,0,2,0],2));let p=new ue({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new K(f,p),h=new re(-1,1,1,-1,0,1),g=null,_=null,v=!1,y,x=null,C=[],w=!1,T=performance.now();this.setSize=function(e,t){c.setSize(e,t),l!==null&&l.setSize(e,t),u!==null&&u.setSize(e,t);for(let n=0;n<C.length;n++){let r=C[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){C=e,w=C.length>0&&C[0].isRenderPass===!0;let r=c.width,i=c.height;C.length>0&&l===null&&(l=new vn(r,i,{type:b,depthBuffer:!1,stencilBuffer:!1}),u=new vn(r,i,{type:b,depthBuffer:!1,stencilBuffer:!1}));let a=o===!0&&C.some(e=>e.needsDepthTexture===!0);a!==(c.depthTexture!==null)&&(a===!0&&d===null&&(d=new n(r,i),s===!0&&(d.format=bt,d.type=t)),c.dispose(),c.depthTexture=a?d:null,c.resolveDepthBuffer=a,c.storeMultisampledDepthBuffer=a);for(let e=0;e<C.length;e++){let t=C[e];t.setSize&&t.setSize(r,i),a&&t.needsDepthTexture===!0&&t.setDepthTexture&&t.setDepthTexture(d)}},this.begin=function(e,t){if(v||e.toneMapping===0&&C.length===0)return!1;if(x=t,t!==null){let e=t.width,n=t.height;(c.width!==e||c.height!==n)&&this.setSize(e,n)}return w===!1&&e.setRenderTarget(c),y=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return w},this.end=function(e){e.toneMapping=y,v=!0;let t=performance.now(),n=(t-T)/1e3;T=t;let r=c,i=l;for(let t=0;t<C.length;t++){let a=C[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===l?u:l))}if(g!==e.outputColorSpace||_!==e.toneMapping){g=e.outputColorSpace,_=e.toneMapping,p.defines={},Te.getTransfer(g)===`srgb`&&(p.defines.SRGB_TRANSFER=``);let t=ea[_];t&&(p.defines[t]=``),p.needsUpdate=!0}p.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(x),e.render(m,h),x=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){c.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),d!==null&&d.dispose(),f.dispose(),p.dispose()}}var na=new O,ra=new n(1,1),ia=new le(1),aa=new f,oa=new L,sa=new a,ca=[],la=[],ua=new Float32Array(16),da=new Float32Array(9),fa=new Float32Array(4);function pa(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ca[i];if(a===void 0&&(a=new Float32Array(i),ca[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function ma(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ha(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ga(e,t){let n=la[t];n===void 0&&(n=new Int32Array(t),la[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function _a(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function va(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ma(n,t))return;e.uniform2fv(this.addr,t),ha(n,t)}}function ya(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ma(n,t))return;e.uniform3fv(this.addr,t),ha(n,t)}}function ba(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ma(n,t))return;e.uniform4fv(this.addr,t),ha(n,t)}}function xa(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ma(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ha(n,t)}else{if(ma(n,r))return;fa.set(r),e.uniformMatrix2fv(this.addr,!1,fa),ha(n,r)}}function Sa(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ma(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ha(n,t)}else{if(ma(n,r))return;da.set(r),e.uniformMatrix3fv(this.addr,!1,da),ha(n,r)}}function Ca(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ma(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ha(n,t)}else{if(ma(n,r))return;ua.set(r),e.uniformMatrix4fv(this.addr,!1,ua),ha(n,r)}}function wa(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Ta(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ma(n,t))return;e.uniform2iv(this.addr,t),ha(n,t)}}function Ea(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ma(n,t))return;e.uniform3iv(this.addr,t),ha(n,t)}}function eo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ma(n,t))return;e.uniform4iv(this.addr,t),ha(n,t)}}function to(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function no(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ma(n,t))return;e.uniform2uiv(this.addr,t),ha(n,t)}}function ro(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ma(n,t))return;e.uniform3uiv(this.addr,t),ha(n,t)}}function io(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ma(n,t))return;e.uniform4uiv(this.addr,t),ha(n,t)}}function ao(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function oo(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?ao(ra):na,n.setTexture2D(t||a,i)}function so(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||oa,i)}function co(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?ao(ia):sa,n.setTextureCube(t||a,i)}function lo(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||aa,i)}function uo(e){switch(e){case 5126:return _a;case 35664:return va;case 35665:return ya;case 35666:return ba;case 35674:return xa;case 35675:return Sa;case 35676:return Ca;case 5124:case 35670:return wa;case 35667:case 35671:return Ta;case 35668:case 35672:return Ea;case 35669:case 35673:return eo;case 5125:return to;case 36294:return no;case 36295:return ro;case 36296:return io;case 35678:case 36198:case 36298:case 36306:case 35682:return oo;case 35679:case 36299:case 36307:return so;case 35680:case 36300:case 36308:case 36293:return co;case 36289:case 36303:case 36311:case 36292:return lo}}function fo(e,t){e.uniform1fv(this.addr,t)}function po(e,t){let n=pa(t,this.size,2);e.uniform2fv(this.addr,n)}function mo(e,t){let n=pa(t,this.size,3);e.uniform3fv(this.addr,n)}function ho(e,t){let n=pa(t,this.size,4);e.uniform4fv(this.addr,n)}function go(e,t){let n=pa(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function _o(e,t){let n=pa(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function vo(e,t){let n=pa(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function yo(e,t){e.uniform1iv(this.addr,t)}function bo(e,t){e.uniform2iv(this.addr,t)}function xo(e,t){e.uniform3iv(this.addr,t)}function So(e,t){e.uniform4iv(this.addr,t)}function Co(e,t){e.uniform1uiv(this.addr,t)}function wo(e,t){e.uniform2uiv(this.addr,t)}function To(e,t){e.uniform3uiv(this.addr,t)}function Eo(e,t){e.uniform4uiv(this.addr,t)}function es(e,t,n){let r=this.cache,i=t.length,a=ga(n,i),o;ma(r,a)||(e.uniform1iv(this.addr,a),ha(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?ao(ra):na;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function ts(e,t,n){let r=this.cache,i=t.length,a=ga(n,i);ma(r,a)||(e.uniform1iv(this.addr,a),ha(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||oa,a[e])}function ns(e,t,n){let r=this.cache,i=t.length,a=ga(n,i),o;ma(r,a)||(e.uniform1iv(this.addr,a),ha(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?ao(ia):sa;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function rs(e,t,n){let r=this.cache,i=t.length,a=ga(n,i);ma(r,a)||(e.uniform1iv(this.addr,a),ha(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||aa,a[e])}function is(e){switch(e){case 5126:return fo;case 35664:return po;case 35665:return mo;case 35666:return ho;case 35674:return go;case 35675:return _o;case 35676:return vo;case 5124:case 35670:return yo;case 35667:case 35671:return bo;case 35668:case 35672:return xo;case 35669:case 35673:return So;case 5125:return Co;case 36294:return wo;case 36295:return To;case 36296:return Eo;case 35678:case 36198:case 36298:case 36306:case 35682:return es;case 35679:case 36299:case 36307:return ts;case 35680:case 36300:case 36308:case 36293:return ns;case 36289:case 36303:case 36311:case 36292:return rs}}var as=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=uo(t.type)}},os=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=is(t.type)}},ss=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},cs=/(\w+)(\])?(\[|\.)?/g;function ls(e,t){e.seq.push(t),e.map[t.id]=t}function us(e,t,n){let r=e.name,i=r.length;for(cs.lastIndex=0;;){let a=cs.exec(r),o=cs.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){ls(n,l===void 0?new as(s,e,t):new os(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new ss(s),ls(n,e)),n=e}}}var ds=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);us(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function fs(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var ps=37297,ms=0;function hs(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var gs=new q;function _s(e){Te._getMatrix(gs,Te.workingColorSpace,e);let t=`mat3( ${gs.elements.map(e=>e.toFixed(4))} )`;switch(Te.getTransfer(e)){case wt:return[t,`LinearTransferOETF`];case ae:return[t,`sRGBTransferOETF`];default:return I(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function vs(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+hs(e.getShaderSource(t),r)}return i}var ys={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},bs=new J;function xs(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Ss(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Cs(e){return e!==``}function ws(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ts(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Es=/^[ \t]*#include +<([\w\d./]+)>/gm;function ec(e){return e.replace(Es,tc)}function tc(e,t){let n=X[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return ec(n)}var nc=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rc(e){return e.replace(nc,ic)}function ic(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ac(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var oc={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},sc={302:`ENVMAP_MODE_REFRACTION`},cc={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function lc(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return oc[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:sc[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:cc[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Cs).join(`
`),p=xs(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Cs).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Cs).join(`
`)).length>0&&(g+=`
`)):(h=[ac(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Cs).join(`
`),g=[ac(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:X.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=ys[t];return n===void 0?(I(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,X.colorspace_pars_fragment,function(e,t){let n=_s(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(Te.getLuminanceCoefficients(bs),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${bs.x.toFixed(4)}, ${bs.y.toFixed(4)}, ${bs.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Cs).join(`
`)),o=ec(o),o=ws(o,n),o=Ts(o,n),s=ec(s),s=ws(s,n),s=Ts(s,n),o=rc(o),s=rc(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=fs(i,i.VERTEX_SHADER,v),x=fs(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=vs(i,b,`vertex`),n=vs(i,x,`fragment`);pt(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):I(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new ds(i,m),w=Ss(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,ps)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ms++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var uc=0,dc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new fc(e),t.set(e,n)),n}},fc=class{constructor(e){this.id=uc++,this.code=e,this.usedTimes=0}};function pc(e,t,n,r,i,a){let o=new ct,s=new dc,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&I(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=Er[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,ee=m.isBatchedMesh===!0,te=!!i.map,ne=!!i.matcap,P=!!x,re=P&&x.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,F=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,le=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,L=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,R=i.sheen>0,z=i.transmission>0,ge=de&&!!i.anisotropyMap,_e=L&&!!i.clearcoatMap,ve=L&&!!i.clearcoatNormalMap,ye=L&&!!i.clearcoatRoughnessMap,be=fe&&!!i.diffuseRoughnessMap,xe=he&&!!i.iridescenceMap,Se=he&&!!i.iridescenceThicknessMap,Ce=R&&!!i.sheenColorMap,we=R&&!!i.sheenRoughnessMap,Ee=!!i.specularMap,et=!!i.specularColorMap,B=!!i.specularIntensityMap,tt=z&&!!i.transmissionMap,V=z&&!!i.thicknessMap,nt=!!i.gradientMap,H=!!i.alphaMap,rt=i.alphaTest>0,U=!!i.alphaHash,W=!!i.extensions,it=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(it=e.toneMapping);let at=re?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ot={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:ee,batchingColor:ee&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Te.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:ne,envMap:P,envMapMode:P&&x.mapping,envMapPMREM:re,envMapMaxLod:re?at.length-1:null,envMapSize:re?at[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:F,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:F&&i.normalMapType===1,normalMapTangentSpace:F&&i.normalMapType===0,packedNormalMap:F&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:le,roughnessMap:ue,anisotropy:de,anisotropyMap:ge,clearcoat:L,clearcoatMap:_e,clearcoatNormalMap:ve,clearcoatRoughnessMap:ye,diffuseRoughness:fe,diffuseRoughnessMap:be,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:xe,iridescenceThicknessMap:Se,sheen:R,sheenColorMap:Ce,sheenRoughnessMap:we,specularMap:Ee,specularColorMap:et,specularIntensityMap:B,transmission:z,transmissionMap:tt,thicknessMap:V,gradientMap:nt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:H,alphaTest:rt,alphaHash:U,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:F&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:le&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ge&&p(i.anisotropyMap.channel),clearcoatMapUv:_e&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ve&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:be&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:xe&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:we&&p(i.sheenRoughnessMap.channel),specularMapUv:Ee&&p(i.specularMap.channel),specularColorMapUv:et&&p(i.specularColorMap.channel),specularIntensityMapUv:B&&p(i.specularIntensityMap.channel),transmissionMapUv:tt&&p(i.transmissionMap.channel),thicknessMapUv:V&&p(i.thicknessMap.channel),alphaMapUv:H&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(F||de),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(te||H),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&F===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:it,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&Te.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&Te.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:W&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(W&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ot.vertexUv1s=c.has(1),ot.vertexUv2s=c.has(2),ot.vertexUv3s=c.has(3),c.clear(),ot},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=Er[t];n=be.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new lc(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function mc(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function hc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function gc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function _c(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||hc),r.length>1&&r.sort(t||gc),i.length>1&&i.sort(t||gc)}}}function vc(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new _c,e.set(t,[i])):n>=r.length?(i=new _c,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function yc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new J,color:new G};break;case`SpotLight`:n={position:new J,direction:new J,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new J,color:new G,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new J,skyColor:new G,groundColor:new G};break;case`RectAreaLight`:n={color:new G,position:new J,halfWidth:new J,halfHeight:new J}}return e[t.id]=n,n}}}function bc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var xc=0;function Sc(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Cc(e){let t=new yc,n=bc(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new J,a=new mt,o=new mt;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(Sc);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Z.LTC_FLOAT_1,r.rectAreaLTC2=Z.LTC_FLOAT_2):(r.rectAreaLTC1=Z.LTC_HALF_1,r.rectAreaLTC2=Z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=xc++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function wc(e){let t=new Cc(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function Tc(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new wc(e),t.set(n,[a])):r>=i.length?(a=new wc(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var Ec=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,el=`uniform sampler2D shadow_pass;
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
}`,tl=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],nl=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],rl=new mt,il=new J,al=new J;function ol(e,t,r){let i=new se,a=new tt,o=new tt,s=new pn,l=new xn,u=new rr,d={},f=r.maxTextureSize,p={0:1,1:0,2:2},m=new C({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:Ec,fragmentShader:el}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let g=new at;g.setAttribute(`position`,new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new K(g,m),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,r,l){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(I(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=y!==this.type;h&&r.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){I(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let g=p.getFrameExtents();a.multiply(g),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/g.x),a.x=o.x*g.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/g.y),a.y=o.y*g.y,p.mapSize.y=o.y));let _=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=_,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){I(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new vn(a.x,a.y,{format:nt,type:b,minFilter:V,magFilter:V,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new n(a.x,a.y,k),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=ne,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=c,p.map.depthTexture.magFilter=c}else d.isPointLight?(p.map=new hr(a.x),p.map.depthTexture=new le(a.x,hn)):(p.map=new vn(a.x,a.y),p.map.depthTexture=new n(a.x,a.y,hn)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=ne,this.type===1?(p.map.depthTexture.compareFunction=_?518:515,p.map.depthTexture.minFilter=V,p.map.depthTexture.magFilter=V):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=c,p.map.depthTexture.magFilter=c);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let v=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let y=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<v;t++){let n=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),il.setFromMatrixPosition(d.matrixWorld),e.position.copy(il),al.copy(e.position),al.add(tl[t]),e.up.copy(nl[t]),e.lookAt(al),e.updateMatrixWorld(),n.makeTranslation(-il.x,-il.y,-il.z),rl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(rl,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);s.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(s)}i=p.getFrustum(t),w(r,l,n,d,y,this.type)}p.isPointLightShadow!==!0&&this.type===3&&x(p,l),p.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(u,d,p)};function x(n,r){let i=t.update(_);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new vn(a.x,a.y,{format:nt,type:b}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,_,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,h,_,null)}function S(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,T)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=S(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=S(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)w(l[e],r,a,o,s,c)}function T(e){e.target.removeEventListener(`dispose`,T);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function sl(e,t){let n=new function(){let t=!1,n=new pn,r=null,i=new pn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?F(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=P[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?F(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new G(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,ee={},te=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new pn().fromArray(te),ie=new pn().fromArray(ne);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),F(e.DEPTH_TEST),r.setFunc(3),I(!1),de(1),F(e.CULL_FACE),ue(0);function F(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function se(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ce={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ce[103]=e.MIN,ce[104]=e.MAX;let le={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(se(e.BLEND),p=!1);else if(p===!1&&(F(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:pt(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:pt(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:pt(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:pt(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ce[n],ce[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(le[r],le[i],le[o],le[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function I(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function de(t){t===0?se(e.CULL_FACE):(F(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function L(t,n,i){t?(F(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):se(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:F,disable:se,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ue,setMaterial:function(t,a){t.side===2?se(e.CULL_FACE):F(e.CULL_FACE);let o=t.side===1;a&&(o=!o),I(o),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),L(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?F(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:I,setCullFace:de,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:L,setScissorTest:function(t){t?F(e.SCISSOR_TEST):se(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ee[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){pt(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){pt(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){pt(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){pt(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){pt(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){pt(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){pt(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){pt(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){pt(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){pt(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,ee={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new G(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function cl(e,t,n,r,i,a,o){let l=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,d=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),f=new tt,p=new WeakMap,m=new Set,h,g=new WeakMap,_=new Set,v=new FinalizationRegistry(e=>_.delete(e)),y=!1;try{y=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function b(e,t){return y?new OffscreenCanvas(e,t):Et(`canvas`)}function x(e,t,n){let r=1,i=xe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);h===void 0&&(h=b(n,a));let o=t?b(n,a):h;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),I(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&I(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function S(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function C(t){e.generateMipmap(t)}function w(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function T(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];I(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||I(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?wt:Te.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function E(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,I(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function D(e,t){return S(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function O(e){let t=new WeakRef(e);r.get(e).__ref=t,_.add(t),v.register(e,t,t)}function k(e){let t=r.get(e).__ref;t!==void 0&&(_.delete(t),v.unregister(t))}function A(e){M(e.target)}function j(e){N(e.target)}function M(e){e.removeEventListener(`dispose`,A),k(e),ee(e),e.isVideoTexture&&p.delete(e),e.isHTMLTexture&&m.delete(e)}function N(e){e.removeEventListener(`dispose`,j),k(e),ne(e)}function ee(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=g.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&te(e),Object.keys(i).length===0&&g.delete(n)}r.remove(e)}function te(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=g.get(i);delete a[n.__cacheKey],o.memory.textures--}function ne(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&M(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let P=0;function re(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ie(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;p.get(e)!==t&&(p.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)I(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)I(`WebGLRenderer: Texture marked for update but image is incomplete`);else{pe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ae(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?me(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let oe={[u]:e.REPEAT,[ft]:e.CLAMP_TO_EDGE,[de]:e.MIRRORED_REPEAT},F={[c]:e.NEAREST,[fe]:e.NEAREST_MIPMAP_NEAREST,[wn]:e.NEAREST_MIPMAP_LINEAR,[V]:e.LINEAR,[mn]:e.LINEAR_MIPMAP_NEAREST,[an]:e.LINEAR_MIPMAP_LINEAR},se={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ce(n,a){let o=a.magFilter,l=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||l!==1003&&l!==1004)&&s(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=c,l=l!==1003&&l!==1006&&a.mipmaps.length>0?fe:c),e.texParameteri(n,e.TEXTURE_WRAP_S,oe[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,oe[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,oe[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,F[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,F[l]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,se[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function le(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,A),O(n));let i=n.source,a=g.get(i);a===void 0&&(a={},g.set(i,a));let s=re(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&te(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ue(e,t,n){return Math.floor(Math.floor(e/n)/t)}function L(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ue(n.start,r.width,4),c=ue(t.start,r.width,4);n.start<=i+1&&a===c&&ue(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function pe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=le(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Te.getPrimaries(Te.workingColorSpace),r=o.colorSpace===``?null:Te.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=x(o.image,!1,i.maxTextureSize);r=be(o,r);let f=a.convert(o.format,o.colorSpace),p=a.convert(o.type),h=T(o.internalFormat,f,p,o.normalized,o.colorSpace,o.isVideoTexture);ce(c,o);let g,_=o.mipmaps,v=o.isVideoTexture!==!0,y=d.__version===void 0||l===!0,b=u.dataReady,w=D(o,r);if(o.isDepthTexture)h=E(o.format===bt,o.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,f,p,null));else if(o.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,w,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,f,p,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,f,p,g.data);o.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,w,h,r.width,r.height),b&&L(o,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,f,p,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,w,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(f!==null){if(v){if(b){if(o.layerUpdates.size>0){let r=Ee(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,f,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,f,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,f,p,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,f,p,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,w,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,f,p,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,f,p,g.data):f===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,f,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,w,h,r.width,r.height,r.depth),b){if(o.layerUpdates.size>0){let t=Ee(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,f,p,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,f,p,r.data)}else if(o.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,w,h,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,f,p,r.data);else if(o.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,w,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<w;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),m.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of m)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=xe(_[0]);n.texStorage2D(e.TEXTURE_2D,w,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,g):n.texImage2D(e.TEXTURE_2D,t,h,f,p,g);o.generateMipmaps=!1}else if(v){if(y){let t=xe(r);n.texStorage2D(e.TEXTURE_2D,w,h,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,h,f,p,r);S(o)&&o.mipmapsAutoUpdate===!0&&C(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function me(t,o,s){if(o.image.length!==6)return;let c=le(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Te.getPrimaries(Te.workingColorSpace),r=o.colorSpace===``?null:Te.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=x(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=be(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=T(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,w=l.dataReady,O=D(o,h),k;if(ce(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(v=E(o.format===bt,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,v,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?y?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?w&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,y&&b){k.length>0&&O++;let t=xe(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;y?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];y?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}S(o)&&o.mipmapsAutoUpdate===!0&&C(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function he(t,i,o,s,c,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=T(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);c===e.TEXTURE_3D||c===e.TEXTURE_2D_ARRAY?n.texImage3D(c,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(c,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ye(i)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,c,h.__webglTexture,0,ve(i)):(c===e.TEXTURE_2D||c>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&c<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,c,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function R(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=E(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ye(n)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],s=a.convert(o.format,o.colorSpace),c=a.convert(o.type),u=T(o.internalFormat,s,c,o.normalized,o.colorSpace);ye(n)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function z(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?ae(i.depthTexture,0):ie(i.depthTexture,0);let u=s.__webglTexture,d=ve(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ye(i)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ye(i)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ge(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)z(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?z(i.__webglFramebuffer[0],t,0):z(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),R(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),R(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let _e=[];function ve(e){return Math.min(i.maxSamples,e.samples)}function ye(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function be(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Te.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&I(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):pt(`WebGLTextures: Unsupported texture color space:`,n)),t}function xe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(f.width=e.naturalWidth||e.width,f.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(f.width=e.displayWidth,f.height=e.displayHeight):(f.width=e.width,f.height=e.height),f}this.allocateTextureUnit=function(){let e=P;return e>=i.maxTextures&&I(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=ie,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ae,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&he(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ge(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,j),O(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ye(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=T(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ve(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),R(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ce(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)he(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else he(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);S(i)?C(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ce(c,a),he(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),S(a)&&C(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ce(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)he(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else he(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);S(i)?C(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ge(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(S(a)&&a.mipmapsAutoUpdate===!0){let t=w(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),C(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ye(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),d===!0&&(_e.length=0,_e.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_e.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,_e))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&d){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=he,this.useMultisampledRTT=ye,this.dispose=function(){for(let e of _){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?N(t):M(t))}_.clear(),m.clear()}}function ll(e,t){return{convert:function(n,r=``){let i,a=Te.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var ul=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dl=`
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

}`,fl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ie(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new C({vertexShader:ul,fragmentShader:dl,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new K(new yt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pl=class extends N{constructor(e,r){super();let i=this,a=null,o=1,s=null,c=`local-floor`,l=1,u=null,d=null,f=null,p=null,m=null,h=null,g=typeof XRWebGLBinding<`u`,_=new fl,v={},y=r.getContextAttributes(),b=null,x=null,S=[],C=[],w=new tt,T=null,E=null,D=new xt;D.viewport=new pn;let O=new xt;O.viewport=new pn;let k=[D,O],A=new ln,j=null,M=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=S[e];return t===void 0&&(t=new ot,S[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=S[e];return t===void 0&&(t=new ot,S[e]=t),t.getGripSpace()},this.getHand=function(e){let t=S[e];return t===void 0&&(t=new ot,S[e]=t),t.getHandSpace()};function N(e){let t=C.indexOf(e.inputSource);if(t===-1)return;let n=S[t];n!==void 0&&(n.update(e.inputSource,e.frame,u||s),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){a.removeEventListener(`select`,N),a.removeEventListener(`selectstart`,N),a.removeEventListener(`selectend`,N),a.removeEventListener(`squeeze`,N),a.removeEventListener(`squeezestart`,N),a.removeEventListener(`squeezeend`,N),a.removeEventListener(`end`,ee),a.removeEventListener(`inputsourceschange`,te);for(let e=0;e<S.length;e++){let t=C[e];t!==null&&(C[e]=null,S[e].disconnect(t))}j=null,M=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(b),m=null,p=null,f=null,a=null,x=null,oe.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(w.width,w.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}i.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){o=e,i.isPresenting===!0&&I(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){c=e,i.isPresenting===!0&&I(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return u||s},this.setReferenceSpace=function(e){u=e},this.getBaseLayer=function(){return p===null?m:p},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(a,r)),f},this.getFrame=function(){return h},this.getSession=function(){return a},this.setSession=async function(d){if((a=d)!==null){if(b=e.getRenderTarget(),a.addEventListener(`select`,N),a.addEventListener(`selectstart`,N),a.addEventListener(`selectend`,N),a.addEventListener(`squeeze`,N),a.addEventListener(`squeezestart`,N),a.addEventListener(`squeezeend`,N),a.addEventListener(`end`,ee),a.addEventListener(`inputsourceschange`,te),y.xrCompatible!==!0&&await r.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(w),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let i=null,s=null,c=null;y.depth&&(c=y.stencil?r.DEPTH24_STENCIL8:r.DEPTH_COMPONENT24,i=y.stencil?bt:ne,s=y.stencil?t:hn);let l={colorFormat:r.RGBA8,depthFormat:c,scaleFactor:o};f=this.getBinding(),p=f.createProjectionLayer(l),a.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),x=new vn(p.textureWidth,p.textureHeight,{format:he,type:we,depthTexture:new n(p.textureWidth,p.textureHeight,s,void 0,void 0,void 0,void 0,void 0,void 0,i),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let t={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:o};m=new XRWebGLLayer(a,r,t),a.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),x=new vn(m.framebufferWidth,m.framebufferHeight,{format:he,type:we,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),u=null,s=await a.requestReferenceSpace(c),oe.setContext(a),oe.start(),i.isPresenting=!0,i.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function te(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=C.indexOf(n);r>=0&&(C[r]=null,S[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=C.indexOf(n);if(r===-1){for(let e=0;e<S.length;e++)if(e>=C.length){C.push(n),r=e;break}else if(C[e]===null){C[e]=n,r=e;break}if(r===-1)break}let i=S[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(a===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),A.near=O.near=D.near=t,A.far=O.far=D.far=n,(j!==A.near||M!==A.far)&&(a.updateRenderState({depthNear:A.near,depthFar:A.far}),j=A.near,M=A.far),A.layers.mask=e.layers.mask|6,D.layers.mask=A.layers.mask&-5,O.layers.mask=A.layers.mask&-3;let r=e.parent,i=A.cameras;P(A,r);for(let e=0;e<i.length;e++)P(i[e],r);A.projectionMatrix.copy(D.projectionMatrix),A.projectionMatrixInverse.copy(D.projectionMatrixInverse),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),re(e,A,r)};function re(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=or*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(p!==null||m!==null)return l},this.setFoveation=function(e){l=e,p!==null&&(p.fixedFoveation=e),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(A)},this.getCameraTexture=function(e){return v[e]};let ae=null,oe=new pr;oe.setAnimationLoop(function(t,n){if(d=n.getViewerPose(u||s),h=n,d!==null){let t=d.views;m!==null&&(e.setRenderTargetFramebuffer(x,m.framebuffer),e.setRenderTarget(x));let n=!1;t.length!==A.cameras.length&&(A.cameras.length=0,n=!0);for(let r=0;r<t.length;r++){let i=t[r],a=null;if(m!==null)a=m.getViewport(i);else{let t=f.getViewSubImage(p,i);a=t.viewport,r===0&&(e.setRenderTargetTextures(x,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(x))}let o=k[r];o===void 0&&(o=new xt,o.layers.enable(r),o.viewport=new pn,k[r]=o),o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(i.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),r===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),n===!0&&A.cameras.push(o)}let r=a.enabledFeatures;if(r&&r.includes(`depth-sensing`)&&a.depthUsage==`gpu-optimized`&&g){f=i.getBinding();let e=f.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,a.renderState)}if(r&&r.includes(`camera-access`)&&g){e.state.unbindTexture(),f=i.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new ie,v[n]=e);let t=f.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<S.length;e++){let t=C[e],r=S[e];t!==null&&r!==void 0&&r.update(t,n,u||s)}ae&&ae(t,n),n.detectedPlanes&&i.dispatchEvent({type:`planesdetected`,data:n}),h=null}),this.setAnimationLoop=function(e){ae=e},this.dispose=function(){}}},ml=new mt,hl=new q;hl.set(-1,0,0,0,1,0,0,0,1);function gl(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(ml.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(hl),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,bn(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function _l(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?I(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):I(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var vl=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yl=null;function bl(){return yl===null&&(yl=new l(vl,16,16,nt,b),yl.name=`DFG_LUT`,yl.minFilter=V,yl.magFilter=V,yl.wrapS=ft,yl.wrapT=ft,yl.generateMipmaps=!1,yl.needsUpdate=!0),yl}var xl=class{constructor(e={}){let{canvas:n=sn(),context:r=null,depth:i=!0,stencil:a=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u=`default`,failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:m=we}=e;this.isWebGLRenderer=!0;let h;if(r!==null){if(typeof WebGLRenderingContext<`u`&&r instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);h=r.getContextAttributes().alpha}else h=o;let g=m,_=new Set([ve,En,p]),v=new Set([we,hn,gt,t,tn,un]),y=new Uint32Array(4),x=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,w=null,T=[],E=[],D=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let O=this,k=!1,A=null,j=null,M=null,N=null;this._outputColorSpace=ee;let te=0,ne=0,P=null,re=-1,ie=null,ae=new pn,oe=new pn,F=null,ce=new G(0),le=0,ue=n.width,de=n.height,L=1,fe=null,pe=null,me=new pn(0,0,ue,de),he=new pn(0,0,ue,de),R=!1,z=new se,ge=new ir,_e=!1,ye=!1,be=new mt,xe=new J,Se=new pn,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ee=!1;function et(){return P===null?L:1}let B=r;function tt(e,t){return n.getContext(e,t)}let V,nt,H,rt,U,W,it,at,ot,st,ct,lt,ut,dt,K,ft,ht,_t,vt,yt,bt,xt,St;try{let e={alpha:!0,depth:i,stencil:a,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if(`setAttribute`in n&&n.setAttribute(`data-engine`,`three.js r188`),n.addEventListener(`webglcontextlost`,Et,!1),n.addEventListener(`webglcontextrestored`,q,!1),n.addEventListener(`webglcontextcreationerror`,en,!1),B===null){let t=`webgl2`;if((B=tt(t,e))===null)throw tt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}wt()}catch(e){throw n.removeEventListener(`webglcontextlost`,Et,!1),n.removeEventListener(`webglcontextrestored`,q,!1),n.removeEventListener(`webglcontextcreationerror`,en,!1),pt(`WebGLRenderer: `+e.message),e}function wt(){V=new xi(B),V.init(),bt=new ll(B,V),nt=new oi(B,V,e,bt),H=new sl(B,V),nt.reversedDepthBuffer&&f&&H.buffers.depth.setReversed(!0),j=B.createFramebuffer(),M=B.createFramebuffer(),N=B.createFramebuffer(),rt=new wi(B),U=new mc,W=new cl(B,V,H,U,nt,bt,rt),it=new bi(O),at=new mr(B),xt=new ii(B,at),ot=new Si(B,at,rt,xt),st=new Ei(B,ot,at,xt,rt),_t=new Ti(B,nt,W),K=new si(U),ct=new pc(O,it,V,nt,xt,K),lt=new gl(O,U),ut=new vc,dt=new Tc(V),ht=new ri(O,it,H,st,h,c),ft=new ol(O,st,nt),St=new _l(B,rt,nt,H),vt=new ai(B,V,rt),yt=new Ci(B,V,rt),rt.programs=ct.programs,O.capabilities=nt,O.extensions=V,O.properties=U,O.renderLists=ut,O.shadowMap=ft,O.state=H,O.info=rt}g!==1009&&(D=new ta(g,n.width,n.height,s,i,a));let Tt=new pl(O,B);this.xr=Tt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let e=V.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=V.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(e){e!==void 0&&e!==L&&(L=e,this.setSize(ue,de,!1))},this.getSize=function(e){return e.set(ue,de)},this.setSize=function(e,t,r=!0){Tt.isPresenting?I(`WebGLRenderer: Can't change size while VR device is presenting.`):(ue=e,de=t,n.width=Math.floor(e*L),n.height=Math.floor(t*L),r===!0&&(n.style.width=e+`px`,n.style.height=t+`px`),D!==null&&D.setSize(n.width,n.height),this.setViewport(0,0,e,t))},this.getDrawingBufferSize=function(e){return e.set(ue*L,de*L).floor()},this.setDrawingBufferSize=function(e,t,r){ue=e,de=t,L=r,n.width=Math.floor(e*r),n.height=Math.floor(t*r),D!==null&&D.setSize(n.width,n.height),this.setViewport(0,0,e,t)},this.setEffects=function(e){if(g===1009)pt(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){I(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}D.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ae)},this.getViewport=function(e){return e.copy(me)},this.setViewport=function(e,t,n,r){e.isVector4?me.set(e.x,e.y,e.z,e.w):me.set(e,t,n,r),H.viewport(ae.copy(me).multiplyScalar(et()).round())},this.getScissor=function(e){return e.copy(he)},this.setScissor=function(e,t,n,r){e.isVector4?he.set(e.x,e.y,e.z,e.w):he.set(e,t,n,r),H.scissor(oe.copy(he).multiplyScalar(et()).round())},this.getScissorTest=function(){return R},this.setScissorTest=function(e){H.setScissorTest(R=e)},this.setOpaqueSort=function(e){fe=e},this.setTransparentSort=function(e){pe=e},this.getClearColor=function(e){return e.copy(ht.getClearColor())},this.setClearColor=function(){ht.setClearColor(...arguments)},this.getClearAlpha=function(){return ht.getClearAlpha()},this.setClearAlpha=function(){ht.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(P!==null){let t=P.texture.format;e=_.has(t)}if(e){let e=P.texture.type,t=v.has(e),n=ht.getClearColor(),r=ht.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(y[0]=i,y[1]=a,y[2]=o,y[3]=r,B.clearBufferuiv(B.COLOR,0,y)):(x[0]=i,x[1]=a,x[2]=o,x[3]=r,B.clearBufferiv(B.COLOR,0,x))}else r|=B.COLOR_BUFFER_BIT}t&&(r|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&B.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),A=e},this.dispose=function(){n.removeEventListener(`webglcontextlost`,Et,!1),n.removeEventListener(`webglcontextrestored`,q,!1),n.removeEventListener(`webglcontextcreationerror`,en,!1),D!==null&&D.dispose(),ht.dispose(),ut.dispose(),dt.dispose(),W.dispose(),U.dispose(),it.dispose(),st.dispose(),ot.dispose(),xt.dispose(),St.dispose(),ct.dispose(),Tt.dispose(),Tt.removeEventListener(`sessionstart`,Y),Tt.removeEventListener(`sessionend`,cn),ln.stop()};function Et(e){e.preventDefault(),nr(`WebGLRenderer: Context Lost.`),k=!0}function q(){nr(`WebGLRenderer: Context Restored.`),k=!1;let e=rt.autoReset,t=ft.enabled,n=ft.autoUpdate,r=ft.needsUpdate,i=ft.type;wt(),rt.autoReset=e,ft.enabled=t,ft.autoUpdate=n,ft.needsUpdate=r,ft.type=i}function en(e){pt(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function nn(e){let t=e.target;t.removeEventListener(`dispose`,nn),function(e){(function(e){let t=U.get(e).programs;t!==void 0&&(t.forEach(function(e){ct.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&ct.releaseShaderCache(e)})(e),U.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ce);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=wn(e,t,n,r,i);H.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=ot.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;xt.setup(i,r,s,n,c);let h,g=vt;if(c!==null&&(h=at.get(c),(g=yt).setIndex(h)),i.isMesh)r.wireframe===!0?(H.setLineWidth(r.wireframeLinewidth*et()),g.setMode(B.LINES)):g.setMode(B.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),H.setLineWidth(e*et()),i.isLineSegments?g.setMode(B.LINES):i.isLineLoop?g.setMode(B.LINE_LOOP):g.setMode(B.LINE_STRIP)}else i.isPoints?g.setMode(B.POINTS):i.isSprite&&g.setMode(B.TRIANGLES);if(i.isBatchedMesh){if(V.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?at.get(c).bytesPerElement:1,o=U.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(B,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function rn(e,t,n,r){A!==null&&e.isNodeMaterial&&A.setObject(r,e),_e===!0&&K.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,bn(e,t,r),e.side=0,e.needsUpdate=!0,bn(e,t,r),e.side=2):bn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),A!==null&&A.renderStart(e,t,n),w=dt.get(n),w.init(t),E.push(w),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(w.pushLight(e),e.castShadow&&w.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(w.pushLight(e),e.castShadow&&w.pushShadow(e))}),w.setupLights(),A!==null&&A.updateLights(w.state.lightsArray),ye=this.localClippingEnabled,(_e=K.init(this.clippingPlanes,ye))===!0&&K.setGlobalState(this.clippingPlanes,t),A!==null&&ft.render(w.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];rn(o,n,t,e),r.add(o)}else rn(i,n,t,e),r.add(i)}}),w=E.pop(),A!==null&&A.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=U.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}V.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let on=null;function Y(){ln.stop()}function cn(){ln.start()}let ln=new pr;ln.setAnimationLoop(function(e){on&&on(e)}),typeof self<`u`&&ln.setContext(self),this.setAnimationLoop=function(e){on=e,Tt.setAnimationLoop(e),e===null?ln.stop():ln.start()},Tt.addEventListener(`sessionstart`,Y),Tt.addEventListener(`sessionend`,cn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){pt(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(k===!0)return;A!==null&&A.renderStart(e,t);let n=Tt.enabled===!0&&Tt.isPresenting===!0,r=D!==null&&(P===null||n)&&D.begin(O,P);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Tt.enabled===!0&&Tt.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(Tt.cameraAutoUpdate===!0&&Tt.updateCamera(t),t=Tt.getCamera()),e.isScene===!0&&e.onBeforeRender(O,e,t,P),w=dt.get(e,E.length),w.init(t),w.state.textureUnits=W.getTextureUnits(),E.push(w),be.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ge.setFromArrayCamera(t):z.setFromProjectionMatrix(be,Ct,t.reversedDepth),ye=this.localClippingEnabled,_e=K.init(this.clippingPlanes,ye),C=ut.get(e,T.length),C.init(),T.push(C),this.info.render.frame++,Tt.enabled===!0&&Tt.isPresenting===!0){let e=O.xr.getDepthSensingMesh();e!==null&&dn(e,t,-1/0,O.sortObjects)}dn(e,t,0,O.sortObjects),C.finish(),A!==null&&A.updateLights(w.state.lightsArray),O.sortObjects===!0&&C.sort(fe,pe),(Ee=Tt.enabled===!1||Tt.isPresenting===!1||Tt.hasDepthSensing()===!1)&&ht.addToRenderList(C,e),this.info.autoReset===!0&&this.info.reset(),_e===!0&&K.beginShadows();let i=w.state.shadowsArray;if(ft.render(i,e,t),_e===!0&&K.endShadows(),(r&&D.hasRenderPass())===!1){let n=C.opaque,r=C.transmissive;if(w.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)mn(n,r,e,i[t]);Ee&&ht.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];fn(C,e,n,n.viewport)}}else r.length>0&&mn(n,r,e,t),Ee&&ht.render(e),fn(C,e,t)}P!==null&&ne===0&&(W.updateMultisampleRenderTarget(P),W.updateRenderTargetMipmap(P)),r&&D.end(O),e.isScene===!0&&e.onAfterRender(O,e,t),xt.resetDefaultState(),re=-1,ie=null,E.pop(),E.length>0?(w=E[E.length-1],W.setTextureUnits(w.state.textureUnits),_e===!0&&K.setGlobalState(O.clippingPlanes,w.state.camera)):w=null,T.pop(),C=T.length>0?T[T.length-1]:null,A!==null&&A.renderEnd()};function dn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)w.pushLight(e),e.castShadow&&w.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ge:z;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Se.setFromMatrixPosition(e.matrixWorld).applyMatrix4(be);let i=st.update(e),a=e.material;a.visible&&C.push(e,i,a,n,Se.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ge:z;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=st.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Se.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Se.copy(e.boundingSphere.center)),Se.applyMatrix4(e.matrixWorld).applyMatrix4(be)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&C.push(e,i,c,n,Se.z,s,t)}}else a.visible&&C.push(e,i,a,n,Se.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)dn(i[e],t,n,r)}function fn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;w.setupLightsView(n),_e===!0&&K.setGlobalState(O.clippingPlanes,n),r&&H.viewport(ae.copy(r)),i.length>0&&gn(i,t,n),a.length>0&&gn(a,t,n),o.length>0&&gn(o,t,n),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function mn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[r.id]===void 0){let e=V.has(`EXT_color_buffer_half_float`)||V.has(`EXT_color_buffer_float`);w.state.transmissionRenderTarget[r.id]=new vn(1,1,{generateMipmaps:!0,type:e?b:we,minFilter:an,samples:Math.max(4,nt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Te.workingColorSpace})}let i=w.state.transmissionRenderTarget[r.id],o=r.viewport||ae;i.setSize(o.z*O.transmissionResolutionScale,o.w*O.transmissionResolutionScale);let s=O.getRenderTarget(),c=O.getActiveCubeFace(),l=O.getActiveMipmapLevel();O.setRenderTarget(i),O.getClearColor(ce),(le=O.getClearAlpha())<1&&O.setClearColor(0xffffff,.5),O.clear(),Ee&&ht.render(n);let u=O.toneMapping;O.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),w.setupLightsView(r),_e===!0&&K.setGlobalState(O.clippingPlanes,r),gn(e,n,r),W.updateMultisampleRenderTarget(i),W.updateRenderTargetMipmap(i),V.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,_n(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(W.updateMultisampleRenderTarget(i),W.updateRenderTargetMipmap(i))}O.setRenderTarget(s,c,l),O.setClearColor(ce,le),d!==void 0&&(r.viewport=d),O.toneMapping=u}function gn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&_n(o,t,n,s,l,c)}}function _n(e,t,n,r,i,a){A!==null&&i.isNodeMaterial&&A.setObject(e,i),e.onBeforeRender(O,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(O,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,O.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,O.renderBufferDirect(n,t,r,i,e,a),i.side=2):O.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(O,t,n,r,i,a)}function yn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function bn(e,t,n){t.isScene!==!0&&(t=Ce);let r=U.get(e),i=w.state.lights,a=w.state.shadowsArray,o=i.state.version,s=ct.getParameters(e,i.state,a,t,n,w.state.lightProbeGridArray),c=ct.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=it.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,nn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Cn(e,s),d}else s.uniforms=ct.getUniforms(e),A!==null&&e.isNodeMaterial&&A.build(e,n,s),e.onBeforeCompile(s,O),d=ct.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=K.uniform),Cn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=yn(w.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function xn(e,t,n,r,i){let a=U.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=bn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Sn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ds.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Cn(e,t){let n=U.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function wn(e,t,n,r,i){t.isScene!==!0&&(t=Ce),W.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=P===null?O.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Te.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=it.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(h=O.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=U.get(r),y=w.state.lights;if(_e===!0&&(ye===!0||e!==ie)){let t=e===ie&&r.id===re;K.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==K.numPlanes||v.numIntersection!==K.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===yn(w.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let C=v.currentProgram;(b===!0||x===!0)&&(C=x===!0?xn(r,t,i,s,h):bn(r,t,i),A&&r.isNodeMaterial&&A.onUpdateProgram(r,C,v));let T=!1,E=!1,D=!1,k=C.getUniforms(),j=v.uniforms;if(H.useProgram(C.program)&&(D=E=T=!0),r.id!==re&&(re=r.id,E=!0),T||ie!==e){H.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(B,`projectionMatrix`,e.projectionMatrix),k.setValue(B,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(B,xe.setFromMatrixPosition(e.matrixWorld)),nt.logarithmicDepthBuffer&&k.setValue(B,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(B,`isOrthographic`,e.isOrthographicCamera===!0),ie!==e&&(ie=e,D=E=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&k.setValue(B,`sunShadowMap`,y.state.sunShadowMap,W),y.state.directionalShadowMap.length>0&&k.setValue(B,`directionalShadowMap`,y.state.directionalShadowMap,W),y.state.spotShadowMap.length>0&&k.setValue(B,`spotShadowMap`,y.state.spotShadowMap,W),y.state.pointShadowMap.length>0&&k.setValue(B,`pointShadowMap`,y.state.pointShadowMap,W)),i.isSkinnedMesh){k.setOptional(B,i,`bindMatrix`),k.setOptional(B,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(B,`boneTexture`,e.boneTexture,W))}i.isBatchedMesh&&(k.setOptional(B,i,`batchingTexture`),k.setValue(B,`batchingTexture`,i._matricesTexture,W),k.setOptional(B,i,`batchingIdTexture`),k.setValue(B,`batchingIdTexture`,i._indirectTexture,W),k.setOptional(B,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(B,`batchingColorTexture`,i._colorsTexture,W));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&_t.update(i,n,C),(E||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,k.setValue(B,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=bl()),E){if(k.setValue(B,`toneMappingExposure`,O.toneMappingExposure),v.needsLights&&Tn(j,D),a&&r.fog===!0&&lt.refreshFogUniforms(j,a),lt.refreshMaterialUniforms(j,r,L,de,w.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=S,t=0;for(let n of w.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}ds.upload(B,Sn(v),j,W)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ds.upload(B,Sn(v),j,W),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(B,`center`,i.center),k.setValue(B,`modelViewMatrix`,i.modelViewMatrix),k.setValue(B,`normalMatrix`,i.normalMatrix),k.setValue(B,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];St.update(n,C),St.bind(n,C)}}return C}function Tn(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return te},this.getActiveMipmapLevel=function(){return ne},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(e,t,n){let r=U.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),U.get(e.texture).__webglTexture=t,U.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=U.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){P=e,te=t,ne=n;let r=null,i=!1,a=!1;if(e){let o=U.get(e);if(o.__useDefaultFramebuffer!==void 0){H.bindFramebuffer(B.FRAMEBUFFER,o.__webglFramebuffer),ae.copy(e.viewport),oe.copy(e.scissor),F=e.scissorTest,H.viewport(ae),H.scissor(oe),H.setScissorTest(F),re=-1;return}if(o.__webglFramebuffer===void 0)W.setupRenderTarget(e);else if(o.__hasExternalTextures)W.rebindTextures(e,U.get(e.texture).__webglTexture,U.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&U.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);W.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=U.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&W.useMultisampledRTT(e)===!1?U.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ae.copy(e.viewport),oe.copy(e.scissor),F=e.scissorTest}else ae.copy(me).multiplyScalar(L).round(),oe.copy(he).multiplyScalar(L).round(),F=R;if(n!==0&&(r=j),H.bindFramebuffer(B.FRAMEBUFFER,r)&&H.drawBuffers(e,r),H.viewport(ae),H.scissor(oe),H.setScissorTest(F),i){let r=U.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=U.get(e.textures[t]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=U.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,t.__webglTexture,n)}re=-1};function tr(e){let t=U.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=nt.textureFormatReadable(e.format),t.__typeReadable=nt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){pt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=U.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=H.getBoundFramebuffer(B.READ_FRAMEBUFFER);H.bindFramebuffer(B.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let u=tr(o);if(u.__formatReadable===!1){pt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){pt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&B.readPixels(t,n,r,i,bt.convert(c),bt.convert(l),a)}finally{H.bindFramebuffer(B.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=U.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=H.getBoundFramebuffer(B.READ_FRAMEBUFFER);H.bindFramebuffer(B.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let f=tr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,p),B.bufferData(B.PIXEL_PACK_BUFFER,a.byteLength,B.STREAM_READ),B.readPixels(t,n,r,i,bt.convert(u),bt.convert(d),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),H.bindFramebuffer(B.READ_FRAMEBUFFER,o);let m=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await er(B,m,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,p),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,a),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(p),B.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;W.setTexture2D(e,0),H.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,n,0,0,o,s,i,a),H.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=bt.convert(t.format),_=bt.convert(t.type),v;t.isData3DTexture?(W.setTexture3D(t,0),v=B.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(W.setTexture2DArray(t,0),v=B.TEXTURE_2D_ARRAY):(W.setTexture2D(t,0),v=B.TEXTURE_2D),H.activeTexture(B.TEXTURE0),H.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,t.flipY),H.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),H.pixelStorei(B.UNPACK_ALIGNMENT,t.unpackAlignment);let y=H.getParameter(B.UNPACK_ROW_LENGTH),b=H.getParameter(B.UNPACK_IMAGE_HEIGHT),x=H.getParameter(B.UNPACK_SKIP_PIXELS),S=H.getParameter(B.UNPACK_SKIP_ROWS),C=H.getParameter(B.UNPACK_SKIP_IMAGES);H.pixelStorei(B.UNPACK_ROW_LENGTH,h.width),H.pixelStorei(B.UNPACK_IMAGE_HEIGHT,h.height),H.pixelStorei(B.UNPACK_SKIP_PIXELS,l),H.pixelStorei(B.UNPACK_SKIP_ROWS,u),H.pixelStorei(B.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=U.get(e),r=U.get(t),h=U.get(n.__renderTarget),g=U.get(r.__renderTarget);H.bindFramebuffer(B.READ_FRAMEBUFFER,h.__webglFramebuffer),H.bindFramebuffer(B.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,U.get(e).__webglTexture,i,d+n),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,U.get(t).__webglTexture,a,m+n)),B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.DEPTH_BUFFER_BIT,B.NEAREST);H.bindFramebuffer(B.READ_FRAMEBUFFER,null),H.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||U.has(e)){let n=U.get(e),r=U.get(t);H.bindFramebuffer(B.READ_FRAMEBUFFER,M),H.bindFramebuffer(B.DRAW_FRAMEBUFFER,N);for(let e=0;e<c;e++)w?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,n.__webglTexture,i),T?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,r.__webglTexture,a),i===0?T?B.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):B.copyTexSubImage2D(v,a,f,p,l,u,o,s):B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.COLOR_BUFFER_BIT,B.NEAREST);H.bindFramebuffer(B.READ_FRAMEBUFFER,null),H.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?B.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h);H.pixelStorei(B.UNPACK_ROW_LENGTH,y),H.pixelStorei(B.UNPACK_IMAGE_HEIGHT,b),H.pixelStorei(B.UNPACK_SKIP_PIXELS,x),H.pixelStorei(B.UNPACK_SKIP_ROWS,S),H.pixelStorei(B.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&B.generateMipmap(v),H.unbindTexture()},this.initRenderTarget=function(e){U.get(e).__webglFramebuffer===void 0&&W.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?W.setTextureCube(e,0):e.isData3DTexture?W.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?W.setTexture2DArray(e,0):W.setTexture2D(e,0),H.unbindTexture()},this.resetState=function(){te=0,ne=0,P=null,H.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ct}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Te._getDrawingBufferColorSpace(e),t.unpackColorSpace=Te._getUnpackColorSpace()}};function Sl(e){return e.updateWorldMatrix(!0,!1),new U().setFromObject(e)}function Cl(e,t,n,r,i,a=1/0){let o=wl(e,-a,a),s=wl(t,-a,a),c=!1,l=!1;for(let e of i)o>e.min.x-r&&o<e.max.x+r&&n>e.min.z-r&&n<e.max.z+r&&(o=o-(e.min.x-r)<e.max.x+r-o?e.min.x-r:e.max.x+r,c=!0);for(let e of i)o>e.min.x-r&&o<e.max.x+r&&s>e.min.z-r&&s<e.max.z+r&&(s=s-(e.min.z-r)<e.max.z+r-s?e.min.z-r:e.max.z+r,l=!0);return{x:o,z:s,hitX:c,hitZ:l}}function wl(e,t,n){return Math.max(t,Math.min(n,e))}var Tl={id:`pistol`,automatic:!1,fireInterval:.14,soundPitch:1.3,fovKick:.8,spread:{hip:.017,moving:.01,perShot:.008,max:.06,adsMultiplier:.12},recoil:{verticalKick:.024,horizontalVariation:.006,horizontalBias:0,maxVertical:1/0,maxHorizontal:.03,stiffness:2200,damping:70,recoverySpeed:10,recoveryDelay:.09,sustainedRecovery:0,adsMultiplier:.65,cameraRoll:.007,shakeIntensity:.0025,shakeStiffness:2600,shakeDamping:40,cosmeticAdsMultiplier:.3,weapon:{stiffness:480,damping:30,back:.04,lift:.012,side:.003,pitch:.15,yaw:.018,roll:.035,adsMultiplier:.4}}},El={walkSpeed:4.4,sprintSpeed:7.2,adsWalkScale:.6,mouseSensitivity:.0022,adsLookScale:.55,hipFov:72,adsFov:52,adsBlend:14},eu={walkSpeed:El.walkSpeed,sprintSpeed:El.sprintSpeed,adsWalkScale:El.adsWalkScale,jumpSpeed:7.2,gravity:22,radius:.42,eyeHeight:1.7,bound:1/0,groundAccel:12,airAccel:3},tu=class{position=new J;velocity=new J;settings;onGround=!0;speed=0;constructor(e={},t){this.settings={...eu,...e},t?this.position.copy(t):this.position.set(0,this.settings.eyeHeight,0)}update(e,t,n){let r=this.settings,i=Math.min(1,Math.hypot(t.forward,t.strafe)),a=t.sprint&&t.forward>0&&!t.aiming,o=(t.aiming?r.walkSpeed*r.adsWalkScale:a?r.sprintSpeed:r.walkSpeed)*i,s=0,c=0;if(i>.001){let e=Math.hypot(t.forward,t.strafe),n=Math.sin(t.yaw),r=Math.cos(t.yaw);s=(-n*t.forward+r*t.strafe)/e*o,c=(-r*t.forward-n*t.strafe)/e*o}let l=this.onGround?r.groundAccel:r.airAccel;this.velocity.x=Y.damp(this.velocity.x,s,l,e),this.velocity.z=Y.damp(this.velocity.z,c,l,e),t.jump&&this.onGround&&(this.velocity.y=r.jumpSpeed,this.onGround=!1),this.velocity.y-=r.gravity*e,this.position.y+=this.velocity.y*e,this.position.y<=r.eyeHeight&&(this.position.y=r.eyeHeight,this.velocity.y=0,this.onGround=!0);let u=Cl(this.position.x+this.velocity.x*e,this.position.z+this.velocity.z*e,this.position.z,r.radius,n,r.bound);u.hitX&&(this.velocity.x=0),u.hitZ&&(this.velocity.z=0),this.position.x=u.x,this.position.z=u.z,this.speed=Math.hypot(this.velocity.x,this.velocity.z)}},nu=class{padding;recovery;ray=new o;point=new J;boxes;length=1/0;constructor(e,t,n){this.padding=t,this.recovery=n,this.boxes=e.map(e=>e.clone().expandByScalar(t))}place(e,t,n,r,i=-1/0){let{origin:a,direction:o}=this.ray;a.copy(t),o.copy(n).normalize();let s=n.length();o.y<0&&(s=Math.min(s,Math.max(0,(a.y-i-this.padding)/-o.y)));for(let e of this.boxes)e.containsPoint(a)?s=0:this.ray.intersectBox(e,this.point)&&(s=Math.min(s,this.point.distanceTo(a)));return this.length=this.length>=s?s:Y.damp(this.length,s,this.recovery,r),this.ray.at(this.length,e),this.length}},ru=class{root;info;center;anchor;constructor(e,t,n=new J,r=e){this.root=e,this.info=t,this.center=n,this.anchor=r}},iu=class{options;blockers;targets=new Set;screen=new J;correction=new J;point=new J;ray=new Cn;hits=[];current;state=`idle`;distance=0;progress=0;timer=0;nextCheck=0;hold=0;constructor(e,t){this.options=e,this.blockers=t}project(e,t,n,r){if(!e.root.parent)return 1/0;for(let t=e.anchor;t;t=t.parent)if(!t.visible)return 1/0;if(e.anchor.localToWorld(this.point.copy(e.center)),this.distance=t.position.distanceTo(this.point),this.distance>this.options.distance)return 1/0;let i=this.screen.copy(this.point).project(t);return Math.abs(i.x)>1||Math.abs(i.y)>1||Math.abs(i.z)>1?1/0:(i.x=(1+i.x)*n/2,i.y=(1-i.y)*r/2,Math.hypot(i.x-n/2,i.y-r/2))}visible(e,t){this.ray.ray.origin.copy(t.position),this.ray.ray.direction.subVectors(this.point,t.position).normalize(),this.ray.far=this.distance,this.hits.length=0,this.ray.intersectObjects(this.blockers,!0,this.hits);for(let t of this.hits)if(t.object.visible){for(let n=t.object;n;n=n.parent)if(n===e.root)return!0;return!1}return!0}change(e){this.state=e,this.timer=0,(e===`lost`||e===`idle`)&&(this.current=void 0,this.progress=0,this.correction.set(0,0,0))}override(e=.32){this.hold=e,this.current&&this.change(`lost`)}update(e,t,n,r,i=!0){if(this.correction.set(0,0,0),!i){this.change(`idle`);return}if(this.timer+=e,this.nextCheck-=e,this.hold-=e,this.state===`lost`&&this.timer>=.14&&this.change(`idle`),this.hold>0||this.state===`lost`)return;let a=this.options;t.updateMatrixWorld();let o=this.nextCheck<=0;if(o&&(this.nextCheck=1/15),!this.current&&o){let e=a.radius;for(let i of this.targets){let a=this.project(i,t,n,r);a<=e&&this.visible(i,t)&&(e=a,this.current=i)}this.current&&this.change(`candidate`)}let s=this.current;if(!s)return;let c=this.project(s,t,n,r),l=this.state===`candidate`?a.radius:Math.max(a.radius,a.retention);if(!this.targets.has(s)||c>l||o&&!this.visible(s,t)){this.change(`lost`);return}if(this.state===`candidate`){if(this.timer<a.delay)return;this.change(`acquiring`)}this.state===`acquiring`&&(this.progress=Math.min(1,this.timer/a.duration),this.progress>=1&&this.change(`locked`));let u=this.point.applyMatrix4(t.matrixWorldInverse),d=1-Math.exp(-e*a.strength/Math.max(.01,a.smoothing)),f=e*1.5*a.strength;this.correction.set(-Math.atan2(u.x,-u.z),Math.atan2(u.y,-u.z),0).multiplyScalar(d).clampLength(0,f)}},au=class{material;copies=[];originals=[];constructor(e){this.material=e}setTarget(e){for(let e of this.copies)e.removeFromParent();if(this.copies.length=this.originals.length=0,e){e.traverse(e=>{e instanceof K&&this.originals.push(e)});for(let e of this.originals){let t=e.clone(!1);t.material=this.material,t.position.setScalar(0),t.quaternion.identity(),t.scale.setScalar(1),t.updateMatrix(),t.visible=!0,t.morphTargetInfluences=e.morphTargetInfluences,t.renderOrder=e.renderOrder+1,t.raycast=()=>{},e.add(t),this.copies.push(t)}}}},ou={radius:105,retention:150,distance:45,delay:.05,duration:1.05,strength:.8,smoothing:.14,opacity:.38,thickness:1,lineOpacity:.85,volume:.55,showRadius:!1,zoom:1.7},su={hostile:{classification:`HUMANOID`,status:`ARMED`,threat:`HIGH`},civilian:{classification:`HUMANOID`,status:`CIVILIAN`,threat:`NONE`}},cu={hostile:{shirt:`#8c3b2a`,pants:`#2e2a2a`,trim:`#d9a441`,screen:`#ff8a5c`},civilian:{shirt:`#3f6f9e`,pants:`#a08a62`,trim:`#e8e2d2`,screen:`#9fe3ff`}};function lu(e){let t=document.createElement(`canvas`);t.width=256,t.height=192;let n=t.getContext(`2d`);n.fillStyle=`#0b0f0e`,n.fillRect(0,0,256,192);let r=cu[e].screen;n.strokeStyle=n.fillStyle=r,n.shadowColor=r,n.shadowBlur=10,n.lineWidth=11,n.lineCap=n.lineJoin=`round`,e===`hostile`?(n.beginPath(),n.moveTo(40,46),n.lineTo(108,76),n.moveTo(216,46),n.lineTo(148,76),n.stroke(),n.beginPath(),n.moveTo(62,92),n.lineTo(104,92),n.lineTo(92,108),n.closePath(),n.fill(),n.beginPath(),n.moveTo(194,92),n.lineTo(152,92),n.lineTo(164,108),n.closePath(),n.fill(),n.beginPath(),n.moveTo(66,160),n.lineTo(96,140),n.lineTo(128,156),n.lineTo(160,140),n.lineTo(190,160),n.stroke(),n.lineWidth=5,n.beginPath(),n.moveTo(222,22),n.lineTo(236,36),n.moveTo(236,22),n.lineTo(222,36),n.stroke()):(n.beginPath(),n.arc(88,80,18,0,Math.PI*2),n.arc(168,80,18,0,Math.PI*2),n.fill(),n.fillStyle=`#0b0f0e`,n.beginPath(),n.arc(94,74,6,0,Math.PI*2),n.arc(174,74,6,0,Math.PI*2),n.fill(),n.beginPath(),n.arc(128,112,52,.12*Math.PI,.88*Math.PI),n.stroke(),n.globalAlpha=.5,n.fillStyle=`#ff9fb0`,n.beginPath(),n.ellipse(52,128,16,9,0,0,Math.PI*2),n.ellipse(204,128,16,9,0,0,Math.PI*2),n.fill());let i=new on(t);return i.colorSpace=ee,i}function uu(e,t,n,r,i){let a=new K(e,t);return a.position.set(n,r,i),a.castShadow=!0,a}function du(e,t,n,r){let i=n.distanceTo(r),a=new K(new Tt(t,Math.max(.01,i-t*2),4,10),e);return a.position.copy(n).add(r).multiplyScalar(.5),a.quaternion.setFromUnitVectors(new J(0,1,0),r.clone().sub(n).normalize()),a.castShadow=!0,a}var fu=(e,t,n)=>new J(e,t,n);function pu(e){let t=cu[e],n=new R;n.name=`${e}-dummy`;let r=new tr({color:t.shirt,roughness:.85}),i=new tr({color:t.pants,roughness:.9}),a=new tr({color:t.trim,roughness:.6,metalness:.2}),o=new tr({color:`#5b6168`,roughness:.45,metalness:.7}),s=new tr({color:`#d8d4cc`,roughness:.55});n.add(uu(new Sn(.34,.38,.06,6),o,0,.03,0)),n.add(uu(new Sn(.035,.035,.5,8),o,0,.3,0)),n.add(du(i,.085,fu(-.12,.98,0),fu(-.13,.52,.02))),n.add(du(i,.075,fu(-.13,.52,.02),fu(-.13,.1,0))),n.add(du(i,.085,fu(.12,.98,0),fu(.13,.52,.02))),n.add(du(i,.075,fu(.13,.52,.02),fu(.13,.1,0))),n.add(uu(new St(.42,.18,.24),i,0,1,0));let c=uu(new Tt(.21,.34,4,12),r,0,1.33,0);c.scale.set(1.12,1,.68),n.add(c),n.add(uu(new St(.44,.05,.27),a,0,1.1,0)),n.add(uu(new z(.075,12,8),s,-.27,1.55,0)),n.add(uu(new z(.075,12,8),s,.27,1.55,0)),n.add(uu(new Sn(.06,.07,.1,10),s,0,1.68,0));let l=uu(new St(.34,.27,.26),s,0,1.87,0);n.add(l),n.add(uu(new St(.36,.04,.28),a,0,2.02,0));let u=new K(new yt(.29,.21),new et({map:lu(e),toneMapped:!1}));if(u.position.set(0,1.87,.131),n.add(u),n.add(uu(new Sn(.008,.008,.14,6),o,.12,2.09,0)),e===`hostile`){n.add(du(r,.06,fu(-.27,1.55,0),fu(-.14,1.42,.26))),n.add(du(r,.055,fu(-.14,1.42,.26),fu(-.04,1.4,.44))),n.add(du(r,.06,fu(.27,1.55,0),fu(.14,1.42,.26))),n.add(du(r,.055,fu(.14,1.42,.26),fu(.04,1.4,.44)));let e=new R;e.position.set(0,1.43,.5),e.add(uu(new St(.1,.12,.3),o,0,0,.04)),e.add(uu(new Sn(.035,.035,.22,10).rotateX(Math.PI/2),a,0,.02,.28)),e.add(uu(new St(.06,.13,.07),o,0,-.1,-.04)),n.add(e),c.rotation.x=.08}else n.add(du(r,.06,fu(-.27,1.55,0),fu(-.46,1.78,.04))),n.add(du(r,.055,fu(-.46,1.78,.04),fu(-.5,2.1,.06))),n.add(uu(new z(.06,10,8),s,-.51,2.17,.06)),n.add(du(r,.06,fu(.27,1.55,0),fu(.3,1.25,.08))),n.add(du(r,.055,fu(.3,1.25,.08),fu(.26,1.2,.3))),n.add(uu(new Sn(.045,.038,.11,12),new tr({color:`#f2efe6`,roughness:.6}),.26,1.25,.35));return n}var mu=new Set([`MI_RoboHelmet_01_Blue`,`MI_RoboHelmet_01_Graver_Blue`,`MI_RoboShoulders_01`,`MI_RoboChest_01`,`MI_RoboForeArm_01`,`MI_RoboThigh_01`,`MI_RoboLowerLeg_FixedShin`]),hu=`
  vec3 eye = normalize(vViewPosition);
  vec3 reflection = inverseTransformDirection(reflect(-eye, normal), viewMatrix);
  float facing = clamp(dot(normal, eye), 0.0, 1.0);
  float value = dot(diffuseColor.rgb, vec3(0.21, 0.72, 0.07));
  float coat = smoothstep(0.015, 0.105, value);
  float violet = 0.5 + 0.5 * sin(8.3 * facing + 2.65 * reflection.y + 1.25 * reflection.x);
  // Keep the broad faces steel blue and reserve violet for narrow reflections.
  float violetAccent = 0.72 * pow(violet, 4.0);
  vec3 steel = mix(vec3(0.085, 0.415, 0.86), vec3(0.39, 0.22, 0.78), violetAccent);
  float sky = smoothstep(-0.55, 0.85, reflection.y);
  float rim = pow(1.0 - facing, 3.0);
  float panel = max(dot(reflection, normalize(vec3(-0.45, 0.76, 0.46))), 0.0);
  float strip = max(dot(reflection, normalize(vec3(0.66, 0.48, -0.58))), 0.0);
  float gloss = 1.0 - 0.65 * roughnessFactor;
  vec3 sheenColor = steel * (0.06 + 0.49 * sky + 0.28 * rim);
  sheenColor += vec3(0.76, 0.84, 1.0) * pow(panel, 16.0) * 0.85;
  sheenColor += vec3(0.56, 0.89, 1.0) * pow(strip, 27.0) * 0.9;
  // Reflections of long overhead lights follow the curvature of each plate.
  float band = reflection.y - 0.18 * reflection.x;
  float softbox = smoothstep(0.08, 0.43, band) * (1.0 - smoothstep(0.45, 0.82, band));
  float streak = 1.0 - smoothstep(0.002, 0.075, abs(band - 0.48));
  float edge = 1.0 - smoothstep(0.0, 0.06, abs(reflection.x + 0.84));
  sheenColor += vec3(0.49, 0.72, 0.96) * softbox * 0.35;
  sheenColor += vec3(0.89, 0.93, 1.0) * streak * pow(gloss, 3.0) * (0.68 + 0.56 * reflection.x);
  sheenColor += vec3(0.28, 0.7, 1.0) * edge * sky * 0.55;
  vec3 coated = outgoingLight * (0.27 + steel * 0.58)
    + sheenColor * gloss * sqrt(value);
  outgoingLight = mix(outgoingLight, coated, coat);
`;function gu(e){e.traverse(e=>{if(!(e instanceof K))return;let t=e.material;t instanceof tr&&mu.has(t.name)&&(t.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,hu+`
#include <opaque_fragment>`)},t.customProgramCacheKey=()=>`robocop-blue-violet`,t.needsUpdate=!0)})}var _u=Y.smoothstep;function vu(e,t){let n=new Int32Array(e.attributes.position.count).fill(-1),r=[],i=new Uint32Array(t.length),a=0;for(let e=0;e<t.length;e++){let o=t[e],s=n[o];s===-1&&(s=a++,n[o]=s,r.push(o)),i[e]=s}let o=new at;for(let[t,n]of Object.entries(e.attributes)){let e=n,i=e.itemSize,a=new e.array.constructor(r.length*i);for(let t=0;t<r.length;t++){let n=r[t]*i;for(let r=0;r<i;r++)a[t*i+r]=e.array[n+r]}o.setAttribute(t,new _n(a,i,e.normalized))}return o.setIndex(new _n(i,1)),o.computeBoundingBox(),o.computeBoundingSphere(),o}function yu(e){let t=[],n=[],r=[];for(let i of e){let e=i.geometry.clone();e.applyMatrix4(i.matrixWorld),e.computeBoundingBox();let a=e.boundingBox,o=i.material,s=a.min.y<-.085||/grip/i.test(o.name??``),c=a.min.y>.0215&&a.min.z>=-.168&&a.max.z<=.012;a.max.y>.046&&!(a.min.z>=-.065&&a.max.y<=.06)&&(c=!1),a.max.y<=.0295&&(c=!1),a.max.x-a.min.x>=.008&&a.max.y<=.044&&a.max.z<=-.06&&(c=!1),a.max.y>.0455&&a.min.z<-.1&&(c=!1);let l=new K(e,o);s?r.push(l):c?n.push(l):t.push(l),i.geometry.dispose()}if(!r.length||!n.length||!t.length)throw Error(`Could not find the Auto-9 slide and magazine`);let i=new R;i.name=`auto9`;let a=new R;a.name=`auto9-body`,a.add(...t);let o=new R;o.name=`auto9-slide`,o.add(...n);let s=new U;for(let e of r)s.union(e.geometry.boundingBox);let c=s.getCenter(new J);for(let e of r)e.geometry.translate(-c.x,-c.y,-c.z),e.geometry.computeBoundingBox(),e.geometry.computeBoundingSphere();let l=(e,t)=>{let n=new R;n.name=e,n.position.copy(c),n.visible=t,n.userData.seat=c.clone();for(let e of r)n.add(new K(e.geometry,e.material));return n};return i.add(a,o,l(`magazine-in`,!0),l(`magazine-out`,!1)),i}function bu(e){e.updateMatrixWorld(!0);let t=[];if(e.traverse(e=>{e instanceof K&&t.push(e)}),!t.length||t.some(e=>Array.isArray(e.material)))throw Error(`Expected single-material Auto-9 meshes`);if(t.length>1)return yu(t);let n=t[0],r=n.geometry,i=r.index,a=r.attributes.position;if(!i||!a)throw Error(`Expected indexed Auto-9 geometry`);let o=a.count,s=new Int32Array(o);for(let e=0;e<o;e++)s[e]=e;function c(e){for(;s[e]!==e;)s[e]=s[s[e]],e=s[e];return e}function l(e,t){e=c(e),t=c(t),e!==t&&(s[t]=e)}let u=new Map;for(let e=0;e<o;e++){let t=`${Math.round(a.getX(e)*1e3)},${Math.round(a.getY(e)*1e3)},${Math.round(a.getZ(e)*1e3)}`,n=u.get(t);n===void 0?u.set(t,e):l(n,e)}for(let e=0;e<i.count;e+=3)l(i.getX(e),i.getX(e+1)),l(i.getX(e),i.getX(e+2));let d=r.clone();d.applyMatrix4(n.matrixWorld);let f=new J,p=new Map;for(let e=0;e<o;e++){f.fromBufferAttribute(a,e).applyMatrix4(n.matrixWorld);let t=c(e),r=p.get(t);(r===void 0||f.y<r)&&p.set(t,f.y)}let m=-1,h=1/0;for(let[e,t]of p)t<h&&(h=t,m=e);let g=new Set;{let e=d.index,t=d.attributes.position,n=t.count,r=new Map,i=new Int32Array(n);for(let e=0;e<n;e++){let n=`${Math.round(t.getX(e)*1e5)},${Math.round(t.getY(e)*1e5)},${Math.round(t.getZ(e)*1e5)}`;r.has(n)||r.set(n,r.size),i[e]=r.get(n)}let a=e.count/3,o=[],s=[],c=new Map,l=new J,u=new J,f=new J;for(let n=0;n<a;n++){let r=e.getX(n*3),a=e.getX(n*3+1),d=e.getX(n*3+2);l.fromBufferAttribute(t,r),u.fromBufferAttribute(t,a),f.fromBufferAttribute(t,d);let p=u.sub(l).cross(f.sub(l)).normalize();o.push([p.x,p.y,p.z]);let m=[i[r],i[a],i[d]];s.push(m);for(let e=0;e<3;e++){let t=m[e],r=m[(e+1)%3],i=t<r?`${t},${r}`:`${r},${t}`,a=c.get(i);a?a.push(n):c.set(i,[n])}}let p=new Int32Array(a);for(let e=0;e<a;e++)p[e]=e;let m=e=>{for(;p[e]!==e;)p[e]=p[p[e]],e=p[e];return e},h=(e,t)=>{e=m(e),t=m(t),e!==t&&(p[t]=e)},_=Math.cos(35*Math.PI/180);for(let e of c.values()){if(e.length!==2)continue;let[t,n]=e,r=o[t],i=o[n];r[0]*i[0]+r[1]*i[1]+r[2]*i[2]>_&&h(t,n)}let v=new Map;for(let e=0;e<n;e++)v.has(i[e])||v.set(i[e],[t.getX(e),t.getY(e),t.getZ(e)]);let y=new Map;for(let e=0;e<a;e++){let t=m(e),n=y.get(t);n||(n={triangles:[],min:[1/0,1/0,1/0],max:[-1/0,-1/0,-1/0]},y.set(t,n)),n.triangles.push(e);for(let t of s[e]){let e=v.get(t);for(let t=0;t<3;t++)e[t]<n.min[t]&&(n.min[t]=e[t]),e[t]>n.max[t]&&(n.max[t]=e[t])}}for(let e of y.values()){let[t,n,r]=e.min,[i,a,o]=e.max,s=n>.0215&&r>=-.168&&o<=.012;if(a>.046&&!(r>=-.065&&a<=.06)&&(s=!1),a<=.0295&&(s=!1),i-t>=.008&&a<=.044&&o<=-.06&&(s=!1),a>.0455&&r<-.1&&(s=!1),s)for(let t of e.triangles)g.add(t)}}let _=[],v=[],y=[];for(let e=0;e<i.count;e+=3){let t=e/3;c(i.getX(e))===m?y.push(i.getX(e),i.getX(e+1),i.getX(e+2)):g.has(t)?v.push(i.getX(e),i.getX(e+1),i.getX(e+2)):_.push(i.getX(e),i.getX(e+1),i.getX(e+2))}if(!y.length||!v.length||!_.length)throw Error(`Could not find the Auto-9 slide and magazine`);let b=vu(d,_),x=vu(d,v),S=vu(d,y),C=S.boundingBox.getCenter(new J);S.translate(-C.x,-C.y,-C.z),S.computeBoundingBox(),S.computeBoundingSphere(),d.dispose(),r.dispose();let w=n.material,T=new K(b,w);T.name=`auto9-body`;let E=new K(x,w);E.name=`auto9-slide`;let D=(e,t)=>{let n=new K(S,w);return n.name=e,n.position.copy(C),n.visible=t,n.userData.seat=C.clone(),n},O=new R;return O.name=`auto9`,O.add(T,E,D(`magazine-in`,!0),D(`magazine-out`,!1)),O}function xu(e){let t=new R;return t.position.set(-.008,-.012,-.052),e.parent.add(t),e.position.sub(t.position),t.add(e),t}function Su(e,t){t.updateWorldMatrix(!0,!1);let n;if(e.traverse(e=>{e instanceof ar&&e.material.name===`MI_RoboThigh_01`&&(n=e)}),!n||Array.isArray(n.material))throw Error(`Missing right thigh armor`);let r=n.geometry,i=r.index,a=r.attributes.position.count,o=new Uint32Array(a),s=new Map,c=[],l=t.matrixWorld.clone().invert(),u=0;function d(e){for(;o[e]!==e;)o[e]=o[o[e]],e=o[e];return e}for(let e=0;e<a;e++){let t=n.getVertexPosition(e,new J).applyMatrix4(n.matrixWorld),r=t.toArray().map(e=>Math.round(e*1e4)).join();o[e]=s.get(r)??e,s.set(r,e),c.push(t.applyMatrix4(l)),t.x<c[u].x&&(u=e)}for(let e=0;e<i.count;e+=3){let t=d(i.getX(e));o[d(i.getX(e+1))]=t,o[d(i.getX(e+2))]=t}let f=c.findIndex(e=>e.x<.065&&e.z<-.085&&Math.abs(e.y)<.09),p=[],m=[],h=[];for(let e=0;e<i.count;e+=3){let t=d(i.getX(e));(t===d(u)?p:f>=0&&t===d(f)?m:h).push(i.getX(e),i.getX(e+1),i.getX(e+2))}let g=new Se(h,1),_=n.material.clone();_.side=2;function v(e){let t=new at().setFromPoints(c);return t.setAttribute(`uv`,r.attributes.uv),t.setIndex(e),t.computeVertexNormals(),new K(t,_)}let y=new R,b=v(p),x=v(m);y.add(b,x),t.add(y),y.visible=!1;let S=new tr({color:4541268,metalness:.45});for(let e of[-.113,.098]){let t=new K(new St(.016,.012,.15),S);t.position.set(.026,e,.038),y.add(t)}return e=>{y.visible!==e>0&&(y.visible=e>0,r.setIndex(y.visible?g:i));for(let t of y.children)t!==b&&t!==x&&(t.visible=e>.28);let t=Math.min(1,e*3);b.position.set(-.022*t,0,e*.087),x.position.set(-.014*t,0,-e*.058),b.rotation.y=-e*.14}}function Cu(e,t){let n=e.getObjectByName(`thigh_r_08`),r=new R;n.add(r),r.quaternion.copy(n.getWorldQuaternion(new w).invert()),r.scale.setScalar(1/n.getWorldScale(new J).x),r.position.set(-.245,.804,-.018),n.worldToLocal(r.position);let i=Su(e,r),a=t.clone();r.add(a);let o=new d;r.add(o),o.quaternion.setFromEuler(new j(-Math.PI/2,Math.PI,0,`YXZ`));let s=new mt;return e=>{let n=_u(e,.35,.57)*(1-_u(e,.81,.99));if(i(n),t.visible=e<.6,a.visible=e>=.6&&e<1,!a.visible)return;r.updateWorldMatrix(!0,!1),t.updateWorldMatrix(!0,!1),s.copy(r.matrixWorld).invert().multiply(t.matrixWorld),s.decompose(a.position,a.quaternion,a.scale),o.position.set(-.076+.148*_u(e,.68,.81),.101,.008);let c=_u(e,.6,.73);a.position.lerp(o.position,c),a.quaternion.slerp(o.quaternion,c)}}var wu=new J(0,.034,-.294),Tu=new J(.011,.039,-.055);function Eu(e){let t=document.createElement(`canvas`);t.width=t.height=128;let n=t.getContext(`2d`);function r(e,t,r,i){let a=n.createRadialGradient(e,t,0,e,t,r);a.addColorStop(0,i),a.addColorStop(1,`#ffae5500`),n.fillStyle=a,n.fillRect(e-r,t-r,r*2,r*2)}r(64,64,64,`#ff9f4299`);for(let e=0;e<24;e++){let t=16+19*Math.sin(e*5.8);r(64+t*Math.cos(e*2.4),64+t*Math.sin(e*2.4),27,`#ffad6038`)}r(64,64,27,`#fff3ceee`);let i=new on(t);i.colorSpace=ee;let a=new R;a.position.copy(wu),e.add(a);let o=new M(0xffcc91,0,2.8);o.position.copy(wu),e.add(o);function s(e,t,n,r,o,s,c){let l=new R;l.position.set(e,t,n),a.add(l);let u=new _e({map:i,blending:2,transparent:!0,depthWrite:!1,toneMapped:!1});for(let e=0;e<9;e++){let t=e/8,n=new me(u),i=c*t*.14;n.position.set(r*t,o*t+i*Math.sin(e*3.7),s*t+i*Math.cos(e*2.7)),n.scale.setScalar(c*(.34+.66*Math.sin(2.8*t**1.3))),l.add(n)}return{jet:l,material:u}}let c=[s(0,0,0,0,0,-.39,.185),s(-.014,0,.026,-.19,0,0,.105),s(.014,0,.026,.19,0,0,.105)],l=1;return a.visible=!1,(e,t)=>{if(l=e?0:l+t,a.visible=l<.06,o.intensity=0,!a.visible)return;let n=1-(l/.06)**1.5;o.intensity=3.2*n;for(let{jet:t,material:r}of c)e&&(t.scale.setScalar(.79+Math.random()*.34),r.rotation=Math.random()*Math.PI*2),r.opacity=n*.3}}var ed=Y.smoothstep,td=1.5,nd=.16,rd=.38,id=.68,ad=new J(.0142,-.9488,.3156).normalize(),od=.32,sd=new J(-.005,-.05,.017);function cd(e){return{tilt:ed(e,0,.22)*(1-ed(e,.76,1)),reach:ed(e,rd,id)*(1-ed(e,.72,.94)),seat:ed(e,.65,.69)*(1-ed(e,.69,.76))}}function ld(e,t,n){let r=t.clone();r.scale.x=-1,e.add(r);let i=n.map(e=>{let t=e.getObjectByName(`magazine-in`),n=e.getObjectByName(`magazine-out`);if(!t||!n)throw Error(`Missing Auto-9 magazine meshes`);return{entering:t,falling:n,seat:new J().copy(t.userData.seat)}});return e=>{let{reach:t}=cd(e),n=e>0,a=e>=rd,o=n&&a?ed(e,rd,id):1,s=Math.max(0,(e-nd)*td),c=.35*s+3*s*s;for(let{entering:t,falling:r,seat:l}of i)t.visible=!n||e<.16||a,t.visible&&(t.position.copy(l).addScaledVector(ad,od*(1-o)),t.rotation.set(.12*(1-o),0,0)),r.visible=n&&e>=.16&&c<1.1,r.visible&&(r.position.copy(l).addScaledVector(ad,c),r.rotation.set(-1.8*s*s,.35*s*s,.6*s*s));r.visible=t>0,r.rotation.set(.14,-.95,-.22),r.position.copy(i[0].seat).addScaledVector(ad,od*(1-t)).add(sd)}}var ud=Y.smoothstep,dd=.05,fd=.06,pd=.16,md=.4,hd=.435,gd=.55,_d=.36,vd=.4,yd=.92,bd=.475,xd=.05,Sd=.105,Cd=.32,wd=.016,Td=.026,Ed=.06,ef=.026,tf=.052,nf=.06,rf={"pull-release":`slide-pull-release`,"pull-lock":`slide-pull-lock`,release:`slide-release`},af=class{mode=`closed`;time=0;shotTime=-1;shotLock=!1;get locked(){return this.mode===`locked`}get position(){if(this.mode===`closed`&&this.shotTime>=0){let e=this.shotTime;return e<wd?ud(e,0,wd):this.shotLock?e<ef?1:e<tf?1-.07999999999999996*ud(e,ef,tf):yd:e<Td?1:e<Ed?1-ud(e,Td,Ed):0}let e=this.time;switch(this.mode){case`closed`:return 0;case`locked`:return yd;case`pull-release`:return e<fd?0:e<pd?ud(e,fd,pd):e<md?1:e<hd?1-ud(e,md,hd):0;case`pull-lock`:return e<fd?0:e<pd?ud(e,fd,pd):e<_d?1:e<vd?1-.07999999999999996*ud(e,_d,vd):yd;case`release`:return e<xd?yd:e<Sd?yd*(1-ud(e,xd,Sd)):0}}get status(){switch(this.mode){case`closed`:return this.shotLock&&this.shotTime>=0?`Locking back`:`Closed`;case`locked`:return`Locked back`;case`pull-release`:return`Pull + release`;case`pull-lock`:return`Pull + lock`;case`release`:return`Releasing`}}fire(e=!1){this.mode===`closed`&&(this.shotTime=0,this.shotLock=e)}override(e){if(this.shotTime=-1,this.shotLock=!1,e)return this.mode===`locked`||this.mode===`pull-lock`?void 0:(this.mode=`pull-lock`,this.time=0,rf[`pull-lock`]);if(this.mode===`locked`)return this.mode=`release`,this.time=0,rf.release;this.mode=`closed`,this.time=0}trigger(e){if(e===`pull-release`&&this.mode===`closed`||e===`pull-lock`&&this.mode===`closed`)return this.shotTime=-1,this.shotLock=!1,this.mode=e,this.time=0,rf[e];if(e===`release`&&this.mode===`locked`)return this.mode=e,this.time=0,rf[e]}update(e){if(this.mode===`closed`){if(this.shotTime<0)return;this.shotTime+=e,this.shotLock?this.shotTime>=nf&&(this.mode=`locked`,this.shotTime=-1,this.shotLock=!1,this.time=0):this.shotTime>=Ed&&(this.shotTime=-1)}else this.mode!==`locked`&&(this.time+=e,this.mode===`pull-release`&&this.time>=gd?(this.mode=`closed`,this.time=0):this.mode===`pull-lock`&&this.time>=bd?(this.mode=`locked`,this.time=0):this.mode===`release`&&this.time>=Cd&&(this.mode=`closed`,this.time=0))}};function of(e){let t=e.map(e=>{let t=e.getObjectByName(`auto9-slide`);if(!t)throw Error(`Missing Auto-9 slide mesh`);return t});return e=>{for(let n of t)n.position.z=dd*e}}var sf=e=>Math.max(0,Math.min(100,Math.round(e))),cf={ident:[`OMNI CIVIC SYSTEMS`,`LAW ENFORCEMENT DIVISION`,`CYBERNETIC PATROL UNIT MK-IV`],directivesTitle:`PRIME DIRECTIVES`,directives:[`SAFEGUARD THE CITIZENRY`,`SHIELD THE VULNERABLE`,`ENFORCE THE STATUTE`,`[RESTRICTED]`],boot:[`UNIT OS 4.1 // COLD START`,`MEMORY CHECK ........ OK`,`OPTICAL ARRAY ....... ONLINE`,`SERVO BUS ........... ONLINE`,`TARGETING ........... STANDBY`,`DIRECTIVES LOADED`]},lf={scanlines:.5,noise:.35,vignette:.55,glow:.6,frame:.35,interference:!0,damageDistortion:!0,typewriter:!0},uf=12,df=55,ff=class{element;target=``;shown=0;constructor(e){this.element=e}set(e){this.target=e,this.shown=lf.typewriter?0:e.length,this.element.textContent=this.target.slice(0,this.shown)}get done(){return this.shown>=this.target.length}update(e){if(this.done)return;let t=Math.min(this.target.length,this.shown+Math.max(1,Math.round(e*df)));t!==this.shown&&(this.shown=t,this.element.textContent=this.target.slice(0,t))}};function pf(e){let t=[];for(let n=0;n<uf;n++)t.push(e.appendChild(document.createElement(`i`)));return t}var mf=``;function hf(){if(mf)return mf;let e=document.createElement(`canvas`);e.width=e.height=96;let t=e.getContext(`2d`),n=t.createImageData(96,96);for(let e=0;e<n.data.length;e+=4){let t=Math.random()*255;n.data[e]=n.data[e+1]=n.data[e+2]=t,n.data[e+3]=Math.random()<.5?0:60}return t.putImageData(n,0,0),mf=`url(${e.toDataURL()})`}function gf(){let e=document.querySelector(`#pov-hud`);e&&(e.style.setProperty(`--fx-scan`,String(lf.scanlines)),e.style.setProperty(`--fx-noise`,String(lf.noise)),e.style.setProperty(`--fx-vignette`,String(lf.vignette)),e.style.setProperty(`--fx-glow`,String(lf.glow)),e.style.setProperty(`--fx-frame`,String(lf.frame)),e.classList.toggle(`no-noise`,lf.noise<=0))}var _f=class{root=document.querySelector(`#pov-hud`);armorValue=document.querySelector(`#hud-armor`);armorStat=document.querySelector(`#hud-armor-stat`);healthValue=document.querySelector(`#hud-health`);healthStat=document.querySelector(`#hud-health-stat`);armorCells=pf(document.querySelector(`#hud-armor-bar`));healthCells=pf(document.querySelector(`#hud-health-bar`));enemiesValue=document.querySelector(`#hud-enemies`);enemyStat=document.querySelector(`#hud-enemies-stat`);roundsValue=document.querySelector(`#hud-rounds`);reserveValue=document.querySelector(`#hud-reserve`);modeValue=document.querySelector(`#hud-mode`);weaponMsg=document.querySelector(`#hud-weapon-status`);ammoStat=document.querySelector(`#hud-ammo-stat`);warnEl=document.querySelector(`#hud-warn`);diagEl=document.querySelector(`#hud-diagnostic`);diagWrap=this.diagEl.parentElement;damageOverlay=document.querySelector(`#hud-damage`);directivesEl=document.querySelector(`#hud-directives`);directiveItems=[];bootEl=document.querySelector(`#hud-boot`);armor=100;health=100;enemies=0;damage=0;lastAmmo=``;lastStatus=``;lastWarn=``;diag=new ff(this.diagEl);warn=new ff(this.warnEl);diagTime=0;directiveTime=0;interferenceIn=12;booted=!1;bootLines=[];bootIndex=0;bootTime=0;scan=`off`;flashTimers=new Map;constructor(){let e=this.root.querySelector(`.hud-ident-text`);for(let t of cf.ident)e.appendChild(document.createElement(`span`)).textContent=t;this.directivesEl.querySelector(`.hud-title`).textContent=cf.directivesTitle;let t=this.directivesEl.querySelector(`ol`);cf.directives.forEach((e,n)=>{let r=t.appendChild(document.createElement(`li`));r.textContent=`${n+1}: ${e}`,this.directiveItems.push(r)}),this.root.querySelector(`.hud-noise`).style.backgroundImage=hf(),gf(),this.setArmor(this.armor),this.setHealth(this.health),this.setEnemies(this.enemies)}scale=1;margin=1;setScale(e,t=this.margin){e!==this.scale&&(this.scale=e,this.root.style.setProperty(`--hud-scale`,String(e))),t!==this.margin&&(this.margin=t,this.root.style.setProperty(`--hud-margin`,String(t)))}setVisible(e){this.root.hidden!==!e&&(this.root.hidden=!e,e&&!this.booted&&this.boot())}boot(){this.booted=!0,this.root.classList.add(`booting`),this.bootEl.replaceChildren(),this.bootLines=cf.boot.map(()=>new ff(this.bootEl.appendChild(document.createElement(`div`)))),this.bootIndex=0,this.bootTime=0,this.bootLines[0]?.set(cf.boot[0]),this.showDirective(-1,7)}setAmmo(e,t,n,r=`AUTO`){let i=String(Math.max(0,e)).padStart(2,`0`),a=String(Math.max(0,t)).padStart(3,`0`),o=`${i}/${a}/${r}`;o!==this.lastAmmo&&(this.lastAmmo=o,this.roundsValue.textContent=i,this.reserveValue.textContent=a,this.modeValue.textContent=r,this.ammoStat.classList.toggle(`low`,e>0&&e<=10),this.ammoStat.classList.toggle(`empty`,e<=0));let s=n===`RELOADING`?`RELOADING`:n===`STOWED`?`WEAPON STOWED`:n===`EMPTY`||e<=0?`RELOAD REQUIRED`:e<=10?`LOW AMMO`:`WEAPON READY`;s!==this.lastStatus&&(this.lastStatus=s,this.weaponMsg.textContent=s,this.weaponMsg.dataset.kind=s===`WEAPON READY`?`ok`:s===`RELOADING`||s===`WEAPON STOWED`?`busy`:`warn`)}setBar(e,t){let n=Math.ceil(t/100*uf);e.forEach((e,t)=>e.classList.toggle(`off`,t>=n))}setArmor(e){this.armor=sf(e),this.armorValue.textContent=`${this.armor}%`,this.setBar(this.armorCells,this.armor),this.armorStat.classList.toggle(`low`,this.armor<=25)}setHealth(e){this.health=sf(e),this.healthValue.textContent=`${this.health}%`,this.setBar(this.healthCells,this.health),this.healthStat.classList.toggle(`low`,this.health<=25)}setEnemies(e){let t=Math.max(0,Math.round(e));t>0&&this.enemies===0&&this.showDirective(1,4),this.enemies=t,this.enemiesValue.textContent=String(this.enemies).padStart(2,`0`),this.enemyStat.classList.toggle(`alert`,this.enemies>0)}setScanState(e){e!==this.scan&&((e===`analyzing`||e===`locked`)&&this.showDirective(2,4),this.scan=e,this.root.dataset.scan=e)}showDirective(e,t){this.directiveItems.forEach((t,n)=>t.classList.toggle(`active`,n===e)),this.directiveTime=Math.max(this.directiveTime,t),this.directivesEl.classList.add(`shown`)}message(e){this.diag.set(e),this.diagTime=3.4,this.diagWrap.classList.add(`shown`)}flash(e,t,n){e.classList.remove(t),e.offsetWidth,e.classList.add(t),clearTimeout(this.flashTimers.get(e)),this.flashTimers.set(e,window.setTimeout(()=>e.classList.remove(t),n*1e3))}takeDamage(e){let t=Math.max(0,e);if(t<=0)return;this.damage=Math.min(1,this.damage+Math.max(.35,t/55)),this.damageOverlay.classList.add(`active`),this.damageOverlay.style.opacity=String(Math.min(1,.35+this.damage*.65));let n=Math.min(this.armor,t);n>0&&this.flash(this.armorStat,`hit`,.6),this.setArmor(this.armor-n);let r=t-n;r>0&&(this.setHealth(this.health-r),this.flash(this.healthStat,`hit`,.6)),lf.damageDistortion&&this.flash(this.root,`distort`,.28),this.message(`IMPACT DETECTED // -${Math.round(t)} INTEGRITY`),this.showDirective(1,3)}update(e){if(this.root.hidden)return;this.bootLines.length&&this.updateBoot(e),this.diag.update(e),this.warn.update(e),this.diagTime>0&&this.diag.done&&(this.diagTime-=e,this.diagTime<=0&&this.diagWrap.classList.remove(`shown`)),this.directiveTime>0&&(this.directiveTime-=e,this.directiveTime<=0&&this.scan!==`analyzing`&&this.scan!==`locked`?(this.directivesEl.classList.remove(`shown`),this.directiveItems.forEach(e=>e.classList.remove(`active`))):this.directiveTime<=0&&(this.directiveTime=.5));let t=this.armor<=25&&this.health<=25?`WARNING // ARMOR AND VITALS CRITICAL`:this.health<=25?`WARNING // VITAL SYSTEMS CRITICAL`:this.armor<=25?`WARNING // ARMOR INTEGRITY CRITICAL`:``;t!==this.lastWarn&&(this.lastWarn=t,this.warn.set(t),this.warnEl.classList.toggle(`shown`,!!t)),lf.interference&&(this.interferenceIn-=e,this.interferenceIn<=0&&(this.interferenceIn=9+Math.random()*14,this.flash(this.root,`interfere`,.22))),this.damage<=0||(this.damage=Math.max(0,this.damage-e*1.6),this.damage===0?(this.damageOverlay.style.opacity=`0`,this.damageOverlay.classList.remove(`active`)):this.damageOverlay.style.opacity=String(Math.min(1,.35+this.damage*.65)))}updateBoot(e){let t=this.bootLines[this.bootIndex];if(t){if(t.update(e),!t.done||(this.bootTime+=e,this.bootTime<.12))return;this.bootTime=0,this.bootIndex++,this.bootLines[this.bootIndex]?.set(cf.boot[this.bootIndex])}else this.bootTime+=e,this.bootTime>.9&&(this.bootLines=[],this.bootEl.replaceChildren(),this.root.classList.remove(`booting`))}},vf=`0 0 750 630.455`,yf=`<g class="gc-gv-base-layer">
  <path d="M664.368 213.96c-6.72-16.682-20.542-20.877-21.818-22.003-11.701-10.336-2.474-21.214-19.946-30.695-18.278-9.914-71.979-36.997-114.22-31.375-9.225 1.235-27.837 17.608-41.214 17.608H282.84c-13.377 0-31.99-16.374-41.215-17.608-42.248-5.622-95.939 21.461-114.22 31.375-17.472 9.481-8.243 20.359-19.941 30.695-1.281 1.125-15.104 5.321-21.823 22.003C22.889 369.983-1.741 469.114.095 529.129c2.891 94.416 76.578 101.326 76.578 101.326 37.033-8.617 111.55-129.135 168.535-129.135h259.594c56.985 0 131.502 120.518 168.538 129.135 0 0 73.678-6.91 76.563-101.326 1.864-60.015-22.81-159.146-85.535-315.169z"/>
  <path d="M106.249 192.642c.541-.289.941-.487 1.155-.65-.39.223-.771.423-1.155.65zm536.31-.676c.217.177.757.435 1.527.819-.491-.271-1.017-.542-1.527-.819z"/>
  <path d="M664.368 213.96c-3.344-8.304-8.445-13.518-12.894-16.797-3.021-2.237-5.732-3.563-7.392-4.378-.772-.384-1.313-.642-1.527-.819-33.563-18.007-97.459-38.153-117.479-34.305-26.01 5.024-65.536 79.714-88.969 79.714H315.123c-23.435 0-62.966-74.69-88.973-79.714-19.583-3.779-85.589 16.456-118.749 34.331-.214.163-.614.362-1.155.65-1.761.849-5.067 2.418-8.698 5.268-4.194 3.308-8.812 8.352-11.911 16.051C22.889 369.983-1.741 469.114.095 529.129c2.891 94.416 76.578 101.326 76.578 101.326 37.033-8.617 111.55-129.135 168.535-129.135h259.594c56.985 0 131.502 120.518 168.538 129.135 0 0 73.678-6.91 76.563-101.326 1.864-60.015-22.81-159.146-85.535-315.169z"/>
  <path d="M107.464 191.957v1.562m535.086-2.047v.95"/>
  <path d="M277.671 462.114c-33.437 0-60.64-27.197-60.64-60.627 0-33.428 27.203-60.623 60.64-60.623 33.428 0 60.624 27.195 60.624 60.623 0 33.43-27.196 60.627-60.624 60.627z"/>
  <path d="M277.671 341.865c32.876 0 59.624 26.747 59.624 59.623 0 32.878-26.747 59.627-59.624 59.627-32.885 0-59.64-26.749-59.64-59.627.001-32.878 26.755-59.623 59.64-59.623m0-2c-34.036 0-61.64 27.577-61.64 61.623 0 34.05 27.604 61.627 61.64 61.627 34.037 0 61.624-27.577 61.624-61.627 0-34.046-27.587-61.623-61.624-61.623z"/>
  <path d="M277.671 452.698c-7.132 0-12.742-1.323-13.049-3.078a1.058 1.058 0 0 1-.014-.148v-34.424a.5.5 0 0 0-.5-.5h-34.42c-1.82 0-3.246-5.735-3.246-13.057s1.426-13.057 3.246-13.057h34.42a.5.5 0 0 0 .5-.5v-34.429c0-.043.007-.093.014-.144l.06-.227c.029-.041.066-.107.082-.134.495-.81 2.105-1.517 4.535-1.991.295-.064.592-.127.889-.183.351-.063.658-.112.958-.136a1.76 1.76 0 0 0 .162-.025c.255-.029.579-.072.907-.111a42.27 42.27 0 0 1 2.041-.189l2.369-.077c.353-.009.701-.015 1.047-.015 7.325 0 13.063 1.418 13.063 3.229l.001 34.427a.5.5 0 0 0 .5.5h34.419c1.809 0 3.226 5.734 3.226 13.059 0 7.319-1.417 13.057-3.226 13.057h-34.419a.5.5 0 0 0-.5.5v34.424a.943.943 0 0 1-.015.152c-.306 1.754-5.917 3.077-13.05 3.077z"/>
  <path d="M277.671 350.781c8.089 0 12.563 1.612 12.563 2.729l.001.044v34.383c0 .551.448 1 1 1h34.419c1.138 0 2.726 4.776 2.726 12.558s-1.588 12.557-2.726 12.557h-34.419a1 1 0 0 0-1 1v34.423c0 .021-.004.046-.006.063-.195 1.117-4.668 2.664-12.558 2.664-7.889 0-12.361-1.547-12.556-2.656-.004-.027-.008-.054-.008-.07V415.05a1 1 0 0 0-1-1h-34.42c-1.146 0-2.746-4.773-2.746-12.556s1.6-12.56 2.747-12.56h34.419a1 1 0 0 0 1-1v-34.422c0-.021.004-.044.004-.044l.002-.011.001-.003c.013-.035.029-.095.04-.136l.036-.055c.153-.25.906-1.113 4.186-1.76.296-.066.594-.128.893-.184l.082-.014a7.61 7.61 0 0 1 .795-.115.991.991 0 0 0 .188-.021c.309-.042.612-.082.919-.118l.024-.003c.667-.078 1.337-.14 2.007-.187l.117-.008c.19-.008.382-.013.575-.017l.395-.011c.382-.018.765-.03 1.148-.04l.124-.001c.341.001.685-.003 1.028-.003m0-1c-.392-.001-.785.003-1.177.014-.387.013-.773.024-1.16.041-.327.011-.654.015-.977.028l-.138.007c-.333.022-.665.05-.996.081-.014.001-.027.003-.041.003-.348.032-.691.069-1.027.11h-.002c-.35.041-.699.086-1.048.135-.315.025-.628.07-.938.13l-.074.012c-.301.058-.596.116-.88.181l-.013.002c-2.427.478-4.25 1.217-4.865 2.225a.597.597 0 0 0-.106.165l-.009.019c-.017.061-.03.119-.045.184l-.017.041a1.72 1.72 0 0 0-.033.142c-.011.075-.02.149-.02.216v34.426h-34.42c-4.995 0-4.995 27.113 0 27.113h34.42v34.424c0 .07.007.152.021.234.408 2.329 6.975 3.491 13.542 3.491 6.568 0 13.135-1.162 13.542-3.491.014-.082.021-.165.021-.234v-34.424h34.419c4.967 0 4.967-27.113 0-27.113h-34.419v-34.424h-.001v-.002c.004-2.509-6.792-3.737-13.559-3.736z"/>
  <path d="M264.108 387.937l-3.602-3.625h-30.817c-.863 0-1.822.228-2.784.848l2.784 2.775c-.001.002 15.454.002 34.419.002z"/>
  <path d="M229.688 387.937l-2.783-2.776c-1.367.93-2.679 2.737-3.525 6.144-.664 2.745-1.032 6.357-1.032 10.188 0 3.835.368 7.444 1.032 10.19.845 3.402 2.158 5.212 3.525 6.146l2.783-2.774c-4.996-.006-4.996-27.118 0-27.118z"/>
  <path d="M269.202 350.524l.013-.002c.284-.064.579-.125.88-.184l.074-.012c.33-.063.663-.11.997-.139.333-.045.658-.088.989-.129h.002c.342-.041.684-.076 1.027-.107.014 0 .027-.002.041-.003.377-.035.755-.064 1.134-.089.323-.016.649-.02.977-.027.387-.02.773-.031 1.16-.041l.125-.002c.35-.008.702-.014 1.052-.014 6.768 0 13.563 1.229 13.563 3.729l2.755-2.771c-.901-1.367-2.713-2.709-6.144-3.524-2.743-.673-6.357-1.036-10.175-1.036-3.846 0-7.459.362-10.18 1.036-2.939.718-4.715 1.796-5.725 2.964l2.57 2.569c.616-1.003 2.438-1.743 4.865-2.218z"/>
  <path d="M325.655 387.937l2.755-2.776a4.99 4.99 0 0 0-2.755-.849h-30.819l-3.601 3.625h34.42z"/>
  <path d="M291.234 353.51l.001 34.425 3.601-3.625v-30.8a4.979 4.979 0 0 0-.846-2.772l-2.756 2.772z"/>
  <path d="M264.108 353.509c.002-.121.02-.24.053-.357l.017-.041c.015-.063.028-.122.045-.185l.009-.017a.597.597 0 0 1 .106-.165l-2.57-2.57c-.969 1.121-1.261 2.293-1.261 3.333v30.803l3.602 3.625-.001-34.426z"/>
  <path d="M325.654 415.049h-34.419l3.6 3.62h32.315l.34-.345c.308-.128.617-.303.925-.498l-2.761-2.777z"/>
  <path d="M291.235 449.473l2.754 2.771c.624-.945.846-1.92.846-2.771v-30.804l-3.6-3.62v34.424zm40.728-58.173c-.845-3.402-2.181-5.213-3.553-6.143l-2.755 2.777c4.967 0 4.967 27.111 0 27.111l2.76 2.777c1.369-.933 2.705-2.747 3.548-6.147.664-2.746 1.032-6.354 1.032-10.189 0-3.829-.368-7.441-1.032-10.186z"/>
  <path d="M291.214 449.707c-.407 2.329-6.975 3.491-13.542 3.491s-13.134-1.162-13.542-3.491a1.404 1.404 0 0 1-.021-.234l-2.785 2.771c.929 1.367 2.743 2.702 6.168 3.521 2.721.672 6.333 1.041 10.18 1.041 3.818 0 7.432-.369 10.175-1.041 3.43-.817 5.243-2.154 6.143-3.521l-2.754-2.771a1.683 1.683 0 0 1-.022.234z"/>
  <path d="M264.108 449.473v-34.424l-3.602 3.62v31.651l.093.233c.128.545.345 1.119.724 1.689l2.785-2.769z"/>
  <path d="M229.688 415.049l-2.783 2.774c.961.62 1.92.846 2.783.846h30.818l3.602-3.62h-34.42z"/>
  <path d="M448.915 280.366c0 10.397-8.42 18.817-18.789 18.817-10.398 0-18.819-8.42-18.819-18.817 0-10.371 8.421-18.805 18.819-18.805 10.369.001 18.789 8.434 18.789 18.805z"/>
  <path d="M446.228 280.366c0 8.902-7.229 16.103-16.102 16.103-8.902 0-16.103-7.201-16.103-16.103 0-8.896 7.198-16.103 16.103-16.103 8.873.001 16.102 7.208 16.102 16.103z"/>
  <path d="M422.931 275.741h14.361v1.552h-14.361v-1.552zm0 3.919h14.361v1.552h-14.361v-1.552zm0 3.809h14.361v1.533h-14.361v-1.533z"/>
  <path d="M340.938 280.366c0 10.397-8.422 18.817-18.817 18.817-10.368 0-18.789-8.42-18.789-18.817 0-10.371 8.42-18.805 18.789-18.805 10.395.001 18.817 8.434 18.817 18.805z"/>
  <path d="M338.221 280.366c0 8.902-7.201 16.103-16.103 16.103-8.872 0-16.104-7.201-16.104-16.103 0-8.896 7.231-16.103 16.104-16.103 8.902.001 16.103 7.208 16.103 16.103z"/>
  <path d="M319.602 280.266h-3.029v-3.785h5.472v1.321h1.8v-3.059h-8.891v7.389h4.648v-1.866z"/>
  <path d="M320.353 278.427v7.584h8.96v-7.584h-8.96zm7.16 5.783h-5.47v-3.945h5.47v3.945z"/>
  <path d="M185.468 351.49c-37.328 0-67.695-30.365-67.695-67.688 0-37.323 30.366-67.686 67.695-67.686 37.336 0 67.707 30.363 67.707 67.686 0 37.323-30.37 67.688-67.707 67.688z"/>
  <path d="M241.571 279.865c0 30.977-25.106 56.084-56.103 56.084-30.981 0-56.092-25.107-56.092-56.084 0-31 25.111-56.106 56.092-56.106 30.997 0 56.103 25.106 56.103 56.106z"/>
  <path d="M473.042 465.461c-37.324 0-67.688-30.364-67.688-67.686 0-37.326 30.363-67.706 67.688-67.706 37.322 0 67.707 30.379 67.707 67.706 0 37.323-30.385 67.686-67.707 67.686z"/>
  <path d="M529.151 393.815c0 30.999-25.106 56.104-56.109 56.104-30.975 0-56.083-25.104-56.083-56.104 0-30.979 25.108-56.086 56.083-56.086 31.003 0 56.109 25.107 56.109 56.086z"/>
  <path d="M375.615 156.499s-88.917-1.067-100.548-2.973l-16.384 30.538c20.238 23.271 41.583 53.312 56.441 53.312H436.11c14.872 0 36.194-30.041 56.463-53.312l-16.383-30.538c-11.63 1.905-100.575 2.973-100.575 2.973z"/>
  <path d="M476.191 153.526l-3.641-6.778c-1.854.48-3.65.748-5.384.748h-184.33c-1.392 0-2.818-.189-4.282-.501l-3.49 6.531c11.631 1.905 100.548 2.973 100.548 2.973s88.948-1.068 100.579-2.973z"/>
  <path d="M642.55 191.957c-8.979-7.938-5.636-16.16-11.469-23.844.24.326.486.652.698.979-.028-.013-96.527-42.059-120.803-34.478-15.566 4.869-27.239 15.331-32.828 18.224l15.876 29.583c11.169-12.678 21.939-23.005 31.057-24.761 20.02-3.848 83.914 16.298 117.479 34.305-.003-.001-.007-.005-.01-.008z"/>
  <path d="M510.979 134.615c24.273-7.582 120.772 34.465 120.803 34.478-.212-.328-.458-.654-.698-.979-.029-.039-.063-.078-.091-.117a10.045 10.045 0 0 0-.428-.536c-.086-.093-.172-.212-.273-.332-.055-.051-.108-.097-.155-.159a1.776 1.776 0 0 0-.28-.301c-.063-.067-.112-.136-.166-.204-.102-.104-.2-.18-.289-.286a1.559 1.559 0 0 0-.199-.199c-.104-.083-.19-.185-.286-.287-.077-.069-.155-.117-.23-.188-.088-.106-.19-.2-.304-.279-.076-.063-.142-.137-.223-.21-.113-.097-.219-.168-.316-.263a14.123 14.123 0 0 0-.267-.219c-.095-.071-.214-.167-.333-.263a1.462 1.462 0 0 0-.267-.195c-.124-.096-.227-.19-.354-.28-.097-.05-.177-.125-.272-.199a7.068 7.068 0 0 0-.381-.258 3.608 3.608 0 0 1-.289-.22c-.143-.082-.29-.165-.408-.262a5.662 5.662 0 0 0-.3-.192 5.302 5.302 0 0 1-.448-.293c-.108-.055-.209-.104-.298-.171-.182-.111-.351-.22-.529-.303-.098-.056-.167-.112-.256-.167-.277-.151-.56-.302-.833-.467-18.281-9.914-71.979-36.997-114.223-31.375-7.606 1.005-21.634 12.342-33.817 16.281l3.583 6.671c5.584-2.895 17.257-13.357 32.827-18.226zm-269.354-4.728c-42.248-5.622-95.939 21.461-114.22 31.375-.274.164-.557.313-.828.464-.083.054-.157.11-.25.164-.183.083-.351.192-.533.303-.09.066-.188.123-.29.168a7.994 7.994 0 0 1-.452.297c-.084.046-.183.113-.288.182-.133.1-.273.189-.419.268-.082.068-.17.137-.269.206-.134.087-.259.171-.397.27-.091.068-.163.137-.251.19a3.528 3.528 0 0 0-.377.29c-.088.061-.173.106-.244.172a5.237 5.237 0 0 1-.362.287c-.067.059-.147.125-.226.191-.116.105-.224.184-.348.288a3.46 3.46 0 0 0-.193.19c-.118.081-.24.189-.341.299a1.145 1.145 0 0 1-.186.154c-.12.112-.214.226-.326.325a1.294 1.294 0 0 0-.167.155c-.095.119-.209.221-.323.328a2.37 2.37 0 0 0-.125.156 3.144 3.144 0 0 0-.325.348.615.615 0 0 1-.107.121 4.841 4.841 0 0 0-.315.37.938.938 0 0 0-.095.104c-.118.146-.219.266-.315.403a5.159 5.159 0 0 1-.068.087c-.119.138-.216.285-.321.442a.362.362 0 0 1-.036.042c-.124.152-.227.328-.333.473.025-.01 97.688-41.961 121.984-34.379 15.54 4.869 27.223 15.331 32.802 18.224l3.423-6.342c-12.411-3.594-27.031-15.578-34.879-16.615z"/>
  <path d="M273.57 153.096l.464.187c-.158-.064-.307-.126-.464-.187zm-.473-.249c-5.579-2.882-17.262-13.358-32.815-18.231-24.208-7.554-121.307 34.092-121.977 34.376-4.971 7.435-2.211 15.331-10.841 22.966-.016.013-.042.023-.06.034 33.159-17.875 99.165-38.11 118.749-34.331 9.123 1.756 19.905 12.083 31.08 24.761l15.851-29.583.013.008z"/>
  <path d="M273.097 152.847c.172.088.313.173.473.249-.161-.077-.301-.161-.473-.249z"/>
  <path d="M257.959 183.228c.234.296.466.565.725.835l16.384-30.538 3.49-6.531c-.344-.066-.688-.131-1.038-.226-.335-.092-.673-.19-1.013-.271l-3.423 6.342-15.851 29.583c.235.268.467.535.726.806m220.188-30.389l-3.583-6.671c-.333.093-.666.207-.996.311-.34.089-.681.176-1.018.27l3.641 6.778 16.383 30.538c.229-.27.492-.539.723-.836.232-.27.494-.537.729-.805l-15.879-29.585z"/>
  <path d="M356.946 169.294l-.003.002.003-.002z"/>
  <path d="M407.579 196.412c0 17.993-14.58 32.577-32.574 32.577-17.995 0-32.574-14.584-32.574-32.577 0-17.983 14.579-32.575 32.574-32.575 17.994 0 32.574 14.592 32.574 32.575z"/>
  <path d="M384.006 182.009s8.935-9.444 13.771-8.876l-.009-.006a36.07 36.07 0 0 0-2.262-2.018.035.035 0 0 1-.021-.012 19.343 19.343 0 0 0-1.184-.909c-.022-.019-.05-.036-.062-.054-.386-.278-.771-.549-1.173-.835l-.004-.003c-.382-.06-.776-.125-1.188-.166-5.25-.494-16.869 4.511-16.869 4.511s-11.62-5.005-16.869-4.511c-.413.041-.81.105-1.188.166l-.003.002c-.407.29-.795.563-1.182.843a.25.25 0 0 1-.056.046c-.407.291-.803.596-1.188.916l-.019.007a36.239 36.239 0 0 0-2.269 2.023v.001c4.836-.567 13.768 8.877 13.768 8.877s-17.73 20.884-16.965 34.084a34.72 34.72 0 0 0 3.618 4.026c-.44-11.992 22.349-30.134 22.349-30.134s22.789 18.14 22.352 30.134a34.063 34.063 0 0 0 3.574-3.98.587.587 0 0 0 .041-.046c.77-13.202-16.962-34.086-16.962-34.086zM549.249 5.475a24.041 24.041 0 0 0-1.212-.9l-2.349 110.179L599 122C586.926 4.982 555.996 10.78 549.249 5.475z"/>
  <path d="M522.191.142C511.359.546 510.119 11.601 510 15.358v1.229s2.899 40.784 0 93.25c9.934 2.293 38.564 5.307 38.564 5.307s.032-20.949.686-50.681c.803-37.564-1.212-59.888-1.212-59.888C541.616.091 534.459-.308 522.191.142z"/>
  <path d="M200.752 5.475c.401-.319.805-.619 1.212-.9l2.323 110.179L151 122C163.076 4.982 193.991 10.78 200.752 5.475z"/>
  <path d="M227.798.142C238.639.546 239.876 11.601 240 15.358v1.229s-2.903 40.784 0 93.25c-9.933 2.293-38.568 5.307-38.568 5.307s-.051-20.949-.68-50.681c-.812-37.564 1.212-59.888 1.212-59.888C208.386.091 215.54-.308 227.798.142z"/>
  <path d="M566.491 354.511c-13.786 0-25.002-11.221-25.002-25.013 0-13.791 11.216-25.009 25.002-25.009 13.796 0 25.02 11.218 25.02 25.009s-11.224 25.013-25.02 25.013z"/>
  <path d="M566.491 305.978c13.004 0 23.531 10.526 23.531 23.521 0 12.996-10.527 23.523-23.531 23.523-12.985 0-23.516-10.526-23.516-23.523.002-12.995 10.531-23.521 23.516-23.521m0-2.978C551.884 303 540 314.888 540 329.498 540 344.11 551.885 356 566.491 356 581.108 356 593 344.11 593 329.498c0-14.61-11.892-26.498-26.509-26.498z"/>
  <path d="M566.491 253.51c-13.786 0-25.002-11.224-25.002-25.021 0-13.786 11.216-25.001 25.002-25.001 13.796 0 25.02 11.216 25.02 25.001 0 13.798-11.224 25.021-25.02 25.021z"/>
  <path d="M566.491 204.978c13.004 0 23.531 10.527 23.531 23.513 0 13.004-10.527 23.532-23.531 23.532-12.985 0-23.516-10.528-23.516-23.532.002-12.986 10.531-23.513 23.516-23.513m0-2.978C551.884 202 540 213.884 540 228.49c0 14.616 11.885 26.51 26.491 26.51C581.108 255 593 243.106 593 228.49c0-14.607-11.892-26.49-26.509-26.49z"/>
  <path d="M516.486 304.511c-13.784 0-24.997-11.224-24.997-25.019 0-13.788 11.213-25.005 24.997-25.005 13.799 0 25.022 11.218 25.022 25.005.003 13.796-11.223 25.019-25.022 25.019z"/>
  <path d="M516.486 255.978c13.009 0 23.536 10.527 23.536 23.516 0 13.002-10.526 23.529-23.536 23.529-12.98 0-23.511-10.527-23.511-23.529.004-12.989 10.531-23.516 23.511-23.516m0-2.978C501.882 253 490 264.885 490 279.493 490 294.108 501.882 306 516.486 306c14.62 0 26.514-11.892 26.514-26.507C543 264.885 531.105 253 516.486 253z"/>
  <path d="M616.493 304.511c-13.787 0-25.004-11.224-25.004-25.018 0-13.789 11.217-25.004 25.004-25.004 13.795 0 25.018 11.217 25.018 25.004 0 13.795-11.223 25.018-25.018 25.018z"/>
  <path d="M616.493 255.978c13 0 23.528 10.527 23.528 23.517 0 13.002-10.528 23.528-23.528 23.528-12.988 0-23.518-10.526-23.518-23.528.002-12.99 10.53-23.517 23.518-23.517m0-2.978C601.885 253 590 264.885 590 279.493 590 294.108 601.885 306 616.493 306 631.109 306 643 294.108 643 279.493 643 264.885 631.109 253 616.493 253z"/>
</g>
<g class="gc-gv-trigger" data-gc-trigger="lt" transform="translate(151 0)">
  <path d="M74.809 56.17v-.669c.014.414 0 .669 0 .669zM49.752 5.475c.401-.319.806-.619 1.212-.9l2.324 110.179L0 122C12.075 4.982 42.991 10.78 49.752 5.475z"/>
  <path d="M76.799.142C87.64.546 88.876 11.601 89 15.358v1.229s-2.902 40.784 0 93.251c-9.934 2.293-38.567 5.307-38.567 5.307s-.052-20.949-.681-50.682c-.812-37.564 1.212-59.888 1.212-59.888C57.386.091 64.54-.308 76.799.142z"/>
</g>
<g class="gc-gv-trigger" data-gc-trigger="rt" transform="translate(599 0) scale(-1 1)">
  <path d="M74.809 56.17v-.669c.014.414 0 .669 0 .669zM49.752 5.475c.401-.319.806-.619 1.212-.9l2.324 110.179L0 122C12.075 4.982 42.991 10.78 49.752 5.475z"/>
  <path d="M76.799.142C87.64.546 88.876 11.601 89 15.358v1.229s-2.902 40.784 0 93.251c-9.934 2.293-38.567 5.307-38.567 5.307s-.052-20.949-.681-50.682c-.812-37.564 1.212-59.888 1.212-59.888C57.386.091 64.54-.308 76.799.142z"/>
</g>
<g class="gc-gv-bumper" data-gc-input="lb" transform="translate(107 129)">
  <path d="M134.221.76C91.974-4.862 38.282 22.221 20.001 32.135c-.274.164-.557.313-.828.464-.083.054-.157.11-.25.164-.183.083-.351.192-.533.303a1.621 1.621 0 0 1-.29.168 8.024 8.024 0 0 1-.452.297c-.084.046-.183.113-.288.182a3.428 3.428 0 0 1-.419.268c-.082.068-.17.137-.269.206-.134.087-.259.171-.397.27-.091.068-.163.137-.251.19a3.393 3.393 0 0 0-.377.29c-.088.061-.173.106-.244.172a5.2 5.2 0 0 1-.362.287c-.067.059-.147.125-.226.191-.116.105-.224.184-.348.288a2.907 2.907 0 0 0-.193.19c-.118.081-.24.189-.341.299a1.08 1.08 0 0 1-.186.154c-.12.112-.214.226-.326.325a1.264 1.264 0 0 0-.167.155c-.095.119-.209.221-.323.328a2.439 2.439 0 0 0-.125.156 3.162 3.162 0 0 0-.325.348.626.626 0 0 1-.107.121 4.513 4.513 0 0 0-.315.37.972.972 0 0 0-.095.104c-.118.144-.219.266-.315.403a5.159 5.159 0 0 1-.068.087c-.119.138-.216.285-.321.442a.304.304 0 0 1-.036.042c-.124.152-.227.328-.333.473.025-.01 97.688-41.961 121.984-34.379 15.54 4.869 27.223 15.331 32.802 18.224l3.423-6.342C156.689 13.781 142.069 1.797 134.221.76z"/>
  <path d="M166.167 23.969l.464.187c-.159-.064-.308-.126-.464-.187zm-.474-.249c-5.579-2.882-17.262-13.358-32.815-18.231C108.67-2.066 11.571 39.581 10.901 39.864 5.931 47.299 8.69 55.195.06 62.83c-.016.013-.042.024-.06.034 33.159-17.875 99.165-38.11 118.749-34.331 9.123 1.756 19.905 12.083 31.08 24.761l15.851-29.583c.005.004.008.007.013.009z"/>
  <path d="M165.693 23.72c.172.088.313.173.473.249-.161-.077-.301-.161-.473-.249z"/>
  <path d="M150.555 54.101c.234.296.466.565.725.835l16.384-30.538 3.49-6.531c-.344-.066-.688-.131-1.038-.226-.335-.092-.673-.19-1.013-.271l-3.423 6.342-15.851 29.583c.235.268.467.535.726.806"/>
</g>
<g class="gc-gv-bumper" data-gc-input="rb" transform="translate(643 129) scale(-1 1)">
  <path d="M134.221.76C91.974-4.862 38.282 22.221 20.001 32.135c-.274.164-.557.313-.828.464-.083.054-.157.11-.25.164-.183.083-.351.192-.533.303a1.621 1.621 0 0 1-.29.168 8.024 8.024 0 0 1-.452.297c-.084.046-.183.113-.288.182a3.428 3.428 0 0 1-.419.268c-.082.068-.17.137-.269.206-.134.087-.259.171-.397.27-.091.068-.163.137-.251.19a3.393 3.393 0 0 0-.377.29c-.088.061-.173.106-.244.172a5.2 5.2 0 0 1-.362.287c-.067.059-.147.125-.226.191-.116.105-.224.184-.348.288a2.907 2.907 0 0 0-.193.19c-.118.081-.24.189-.341.299a1.08 1.08 0 0 1-.186.154c-.12.112-.214.226-.326.325a1.264 1.264 0 0 0-.167.155c-.095.119-.209.221-.323.328a2.439 2.439 0 0 0-.125.156 3.162 3.162 0 0 0-.325.348.626.626 0 0 1-.107.121 4.513 4.513 0 0 0-.315.37.972.972 0 0 0-.095.104c-.118.144-.219.266-.315.403a5.159 5.159 0 0 1-.068.087c-.119.138-.216.285-.321.442a.304.304 0 0 1-.036.042c-.124.152-.227.328-.333.473.025-.01 97.688-41.961 121.984-34.379 15.54 4.869 27.223 15.331 32.802 18.224l3.423-6.342C156.689 13.781 142.069 1.797 134.221.76z"/>
  <path d="M166.167 23.969l.464.187c-.159-.064-.308-.126-.464-.187zm-.474-.249c-5.579-2.882-17.262-13.358-32.815-18.231C108.67-2.066 11.571 39.581 10.901 39.864 5.931 47.299 8.69 55.195.06 62.83c-.016.013-.042.024-.06.034 33.159-17.875 99.165-38.11 118.749-34.331 9.123 1.756 19.905 12.083 31.08 24.761l15.851-29.583c.005.004.008.007.013.009z"/>
  <path d="M165.693 23.72c.172.088.313.173.473.249-.161-.077-.301-.161-.473-.249z"/>
  <path d="M150.555 54.101c.234.296.466.565.725.835l16.384-30.538 3.49-6.531c-.344-.066-.688-.131-1.038-.226-.335-.092-.673-.19-1.013-.271l-3.423 6.342-15.851 29.583c.235.268.467.535.726.806"/>
</g>
<g class="gc-gv-face gc-gv-face-a" data-gc-input="a">
  <g class="gc-gv-face-idle" transform="translate(540 303)"><path class="gc-gv-face-bg" d="M26.491 0C41.14 0 53 11.868 53 26.5 53 41.133 41.14 53 26.491 53 11.861 53 0 41.133 0 26.5 0 11.868 11.861 0 26.491 0z"/><path class="gc-gv-letter gc-gv-letter-a" d="M35.251 41.654l-2.778-7.663H20.345L17.7 41.654h-5.481l11.467-30.309h5.583l11.512 30.309h-5.53zm-8.79-25.756h-.129c-.107.847-.238 1.577-.45 2.174l-4.137 11.68h9.293l-4.164-11.68c-.132-.366-.282-1.09-.413-2.174z"/></g>
  <g class="gc-gv-face-lit" transform="translate(540 250)"><path class="gc-gv-face-lit-bg" d="M26.491 53C41.14 53 53 64.867 53 79.5S41.14 106 26.491 106C11.861 106 0 94.133 0 79.5S11.861 53 26.491 53z"/><path class="gc-gv-letter gc-gv-letter-a" d="M35.251 94.654l-2.778-7.662H20.345L17.7 94.654h-5.481l11.467-30.309h5.583l11.513 30.309h-5.531zm-8.79-25.756h-.129c-.107.848-.238 1.578-.45 2.174l-4.138 11.68h9.293l-4.163-11.68c-.132-.365-.282-1.09-.413-2.174z"/></g>
</g>
<g class="gc-gv-face gc-gv-face-b" data-gc-input="b">
  <g class="gc-gv-face-idle" transform="translate(537 253)"><path class="gc-gv-face-bg" d="M79.493.001c14.646 0 26.508 11.871 26.508 26.503S94.139 53.001 79.493 53.001C64.86 53.001 53 41.135 53 26.503S64.86.001 79.493.001z"/><path class="gc-gv-letter gc-gv-letter-b" d="M89.699 32.828c0 2.628-.983 4.783-2.926 6.386-1.957 1.633-4.469 2.437-7.565 2.437h-9.907V11.35h9.571c2.898 0 5.194.646 6.867 1.884 1.686 1.266 2.522 2.952 2.522 5.089 0 1.646-.504 3.097-1.5 4.349-1.015 1.279-2.322 2.149-3.956 2.67v.091c2.164.273 3.842 1.075 5.068 2.372 1.201 1.326 1.826 2.98 1.826 5.023zM82.931 19.29c0-1.204-.454-2.144-1.332-2.795-.907-.648-2.225-.973-3.979-.973h-3.276v8.383h3.231c1.693 0 3.021-.399 3.955-1.201.925-.801 1.401-1.921 1.401-3.414zm1.433 13.402c0-1.449-.508-2.585-1.558-3.409-1.051-.813-2.596-1.206-4.674-1.206h-3.79v9.413h4.238c1.802 0 3.212-.438 4.237-1.308 1.045-.856 1.547-2.026 1.547-3.49z"/></g>
  <g class="gc-gv-face-lit" transform="translate(537 200)"><path class="gc-gv-face-lit-bg" d="M79.493 53C94.139 53 106 64.871 106 79.504 106 94.134 94.139 106 79.493 106 64.86 106 53 94.133 53 79.501 53 64.871 64.86 53 79.493 53z"/><path class="gc-gv-letter gc-gv-letter-b" d="M89.699 85.828c0 2.628-.984 4.783-2.925 6.386-1.957 1.633-4.47 2.438-7.566 2.438h-9.907V64.349h9.571c2.898 0 5.194.646 6.867 1.886 1.685 1.266 2.523 2.952 2.523 5.089 0 1.646-.504 3.097-1.5 4.349-1.015 1.279-2.322 2.149-3.956 2.671v.09c2.164.273 3.842 1.076 5.068 2.373 1.2 1.323 1.825 2.978 1.825 5.021zm-6.768-13.539c0-1.204-.454-2.144-1.332-2.795-.907-.649-2.225-.974-3.979-.974h-3.276v8.384h3.231c1.693 0 3.021-.399 3.955-1.201.925-.8 1.401-1.92 1.401-3.414zm1.433 13.403c0-1.449-.508-2.586-1.558-3.409-1.051-.813-2.596-1.206-4.674-1.206h-3.79v9.413h4.238c1.802 0 3.212-.438 4.237-1.308 1.045-.856 1.547-2.027 1.547-3.49z"/></g>
</g>
<g class="gc-gv-face gc-gv-face-x" data-gc-input="x">
  <g class="gc-gv-face-idle" transform="translate(384 253)"><path class="gc-gv-face-bg" d="M132.484 0C147.141 0 159 11.872 159 26.503s-11.859 26.498-26.516 26.498C117.861 53.001 106 41.134 106 26.503S117.861 0 132.484 0z"/><path class="gc-gv-letter gc-gv-letter-x" d="M139.613 41.65l-6.406-11.019a5.813 5.813 0 0 1-.309-.764 5.461 5.461 0 0 0-.212-.763h-.093c-.115.275-.189.523-.266.775a6.077 6.077 0 0 1-.338.75l-6.521 11.019h-6.123l10.137-15.188-9.259-15.111h6.187l5.4 9.954c.52.885.861 1.64 1.048 2.266h.073c.305-.793.537-1.311.656-1.56.108-.237 2.209-3.797 6.271-10.66h5.675l-9.459 15.02 9.58 15.281h-6.041z"/></g>
  <g class="gc-gv-face-lit" transform="translate(384 200)"><path class="gc-gv-face-lit-bg" d="M132.484 53C147.141 53 159 64.87 159 79.503 159 94.133 147.141 106 132.484 106 117.861 106 106 94.133 106 79.503 106 64.87 117.861 53 132.484 53z"/><path class="gc-gv-letter gc-gv-letter-x" d="M139.615 94.651l-6.406-11.02a5.906 5.906 0 0 1-.311-.764 5.21 5.21 0 0 0-.211-.764h-.094c-.115.274-.188.522-.266.774a5.796 5.796 0 0 1-.336.75l-6.523 11.021h-6.123l10.137-15.189-9.26-15.111h6.188l5.4 9.955c.52.885.859 1.641 1.047 2.267h.074c.305-.793.535-1.312.656-1.562.107-.236 2.209-3.797 6.27-10.66h5.676l-9.459 15.021 9.58 15.281h-6.039v.001z"/></g>
</g>
<g class="gc-gv-face gc-gv-face-y" data-gc-input="y">
  <g class="gc-gv-face-idle" transform="translate(381 202)"><path class="gc-gv-face-bg" d="M185.49 0C200.141 0 212 11.876 212 26.504c0 14.631-11.859 26.497-26.51 26.497-14.631 0-26.49-11.866-26.49-26.497C159 11.876 170.859 0 185.49 0z"/><path class="gc-gv-letter gc-gv-letter-y" d="M187.897 30.663V41.65h-4.996V30.786l-9.848-19.437h5.721l6.096 12.646c.214.411.34.783.438 1.121.101.336.177.609.257.825h.045c.152-.66.387-1.3.694-1.903l6.323-12.689h5.318l-10.048 19.314z"/></g>
  <g class="gc-gv-face-lit" transform="translate(381 149)"><path class="gc-gv-face-lit-bg" d="M185.49 53C200.141 53 212 64.874 212 79.504 212 94.136 200.141 106 185.49 106 170.859 106 159 94.136 159 79.504 159 64.874 170.859 53 185.49 53z"/><path class="gc-gv-letter gc-gv-letter-y" d="M187.897 83.662V94.65h-4.996V83.785l-9.848-19.436h5.721l6.096 12.646c.214.41.34.783.438 1.121.101.336.177.609.257.824h.045a8.27 8.27 0 0 1 .694-1.902l6.323-12.689h5.318l-10.048 19.313z"/></g>
</g>
<g class="gc-gv-meta-btn" data-gc-input="view" transform="translate(305.897 263.897)">
  <path class="gc-gv-meta-bg" d="M32.706 16.603c0 8.903-7.201 16.103-16.103 16.103C7.731 32.706.5 25.506.5 16.603.5 7.707 7.731.5 16.603.5c8.902 0 16.103 7.207 16.103 16.103z"/>
  <path class="gc-gv-meta-icon" d="M14.087 16.502h-3.031v-3.784h5.472v1.321h1.8v-3.06H9.437v7.39h4.65z"/>
  <path class="gc-gv-meta-icon" d="M14.837 14.663v7.584h8.96v-7.584h-8.96zm7.161 5.784h-5.47v-3.945h5.47v3.945z"/>
</g>
<g class="gc-gv-meta-btn" data-gc-input="start" transform="translate(379.693 263.897)">
  <path class="gc-gv-meta-bg" d="M66.909 16.603c0 8.903-7.229 16.103-16.102 16.103-8.901 0-16.102-7.2-16.102-16.103C34.705 7.707 41.905.5 50.807.5c8.874 0 16.102 7.207 16.102 16.103z"/>
  <path class="gc-gv-meta-icon" d="M43.612 11.978h14.361v1.552H43.612zm0 3.918h14.361v1.552H43.612zm0 3.81h14.361v1.532H43.612z"/>
</g>
<g class="gc-gv-dpad-dir" data-gc-input="dpadUp"><path d="M265 356 Q265 348 272 347 H283.5 Q290.5 348 290.5 356 V394 H265 Z"/></g>
<g class="gc-gv-dpad-dir" data-gc-input="dpadDown"><path d="M265 394 H290.5 V433 Q290.5 440 283.5 441 H272 Q265 440 265 433 Z"/></g>
<g class="gc-gv-dpad-dir" data-gc-input="dpadLeft"><path d="M278 381 H237 Q230 381 230 388 V399.6 Q230 406.8 237 406.8 H278 Z"/></g>
<g class="gc-gv-dpad-dir" data-gc-input="dpadRight"><path d="M277.7 381 H318.6 Q325.7 381 325.7 388 V399.6 Q325.7 406.8 318.6 406.8 H277.7 Z"/></g>
<g class="gc-gv-stick-press" data-gc-input="l3"><circle cx="185.5" cy="280.5" r="48"/></g>
<g class="gc-gv-stick-press" data-gc-input="r3"><circle cx="473" cy="393.8" r="48"/></g>
<g class="gc-gv-stick" data-gc-stick="leftStick" data-gc-input="leftStick">
  <circle class="gc-gv-stick-cap" cx="185.5" cy="280.5" r="41.5"/>
  <circle class="gc-gv-stick-ridge" cx="185.5" cy="280.5" r="36.5"/>
  <circle class="gc-gv-stick-dish" cx="185.5" cy="280.5" r="25"/>
  <circle class="gc-gv-stick-center" cx="185.5" cy="280.5" r="9.5"/>
</g>
<g class="gc-gv-stick" data-gc-stick="rightStick" data-gc-input="rightStick">
  <circle class="gc-gv-stick-cap" cx="473" cy="393.8" r="41.5"/>
  <circle class="gc-gv-stick-ridge" cx="473" cy="393.8" r="36.5"/>
  <circle class="gc-gv-stick-dish" cx="473" cy="393.8" r="25"/>
  <circle class="gc-gv-stick-center" cx="473" cy="393.8" r="9.5"/>
</g>`,bf=17,xf=.2,Sf=[[`a`,0],[`b`,1],[`x`,2],[`y`,3],[`lb`,4],[`rb`,5],[`view`,8],[`start`,9],[`l3`,10],[`r3`,11],[`dpadUp`,12],[`dpadDown`,13],[`dpadLeft`,14],[`dpadRight`,15],[`guide`,16]],Cf=[`a`,`b`,`x`,`y`,`lb`,`rb`,`lt`,`rt`,`view`,`start`,`guide`,`l3`,`r3`,`leftStick`,`rightStick`,`dpad`,`dpadUp`,`dpadDown`,`dpadLeft`,`dpadRight`];function wf(e,t,n){return Math.min(n,Math.max(t,e))}function Tf(e,t=0){return typeof e==`number`&&Number.isFinite(e)?e:t}function Ef(e){return Math.abs(e)<.05?0:e}function ep(e){if(!e||e.connected===!1)return{connected:!1,id:``,buttons:[],axes:[]};let t=Math.max(e.buttons?.length??0,bf),n=Array.from({length:t},(t,n)=>{let r=e.buttons?.[n],i=wf(Tf(r?.value,+!!r?.pressed),0,1);return{pressed:!!r?.pressed||i>=.5,value:i}}),r=Math.max(e.axes?.length??0,4),i=Array.from({length:r},(t,n)=>function(e){return wf(Tf(e),-1,1)}(e.axes?.[n]));return{connected:!0,id:e.id??``,buttons:n,axes:i}}function tp(e){let t=ep(e),n=new Set;if(!t.connected)return{connected:!1,active:n,triggers:{lt:0,rt:0},sticks:{left:{x:0,y:0,dx:0,dy:0,active:!1},right:{x:0,y:0,dx:0,dy:0,active:!1}}};let r=e=>t.buttons[e]?.pressed??!1,i=e=>t.buttons[e]?.value??0;for(let[e,t]of Sf)r(t)&&n.add(e);(n.has(`dpadUp`)||n.has(`dpadDown`)||n.has(`dpadLeft`)||n.has(`dpadRight`))&&n.add(`dpad`);let a=wf(i(6),0,1),o=wf(i(7),0,1);a>=.2&&n.add(`lt`),o>=.2&&n.add(`rt`);let s=t.axes[0]??0,c=t.axes[1]??0,l=t.axes[2]??0,u=t.axes[3]??0,d=Ef(s),f=Ef(c),p=Ef(l),m=Ef(u),h=Math.hypot(s,c)>=xf,g=Math.hypot(l,u)>=xf;return h&&n.add(`leftStick`),g&&n.add(`rightStick`),{connected:!0,active:n,triggers:{lt:a,rt:o},sticks:{left:{x:d,y:f,dx:d*25,dy:f*25,active:h},right:{x:p,y:m,dx:p*25,dy:m*25,active:g}}}}var np=198,rp=702,ip=30,ap=22,op=5,sp=8,cp=10,lp=`0 0 900 460`,up=`translate(230 54) scale(0.58666667)`,dp={lt:{side:`left`,y:66,key:`LT`,keyWidth:40,line:`M 198 66 H 252 L 322 84`,anchor:[322,84]},lb:{side:`left`,y:112,key:`LB`,keyWidth:40,line:`M 198 112 H 252 L 295 140`,anchor:[295,140]},view:{side:`left`,y:160,key:`VIEW`,keyWidth:46,line:`M 198 160 H 250 L 405 214`,anchor:[405,214]},leftStick:{side:`left`,y:214,key:`LEFT STICK`,keyWidth:84,line:`M 198 214 H 252 L 314 219`,anchor:[314,219]},l3:{side:`left`,y:254,key:`L3`,keyWidth:34,line:`M 198 254 H 252 L 314 234`,anchor:[314,234]},dpad:{side:`left`,y:324,key:`D-PAD`,keyWidth:54,line:`M 198 324 H 252 L 364 285`,anchor:[364,285]},rt:{side:`right`,y:66,key:`RT`,keyWidth:40,line:`M 702 66 H 648 L 581 84`,anchor:[581,84]},rb:{side:`right`,y:112,key:`RB`,keyWidth:40,line:`M 702 112 H 648 L 607 140`,anchor:[607,140]},y:{side:`right`,y:160,key:`Y`,keyWidth:28,line:`M 702 160 H 656 L 579 182`,anchor:[579,182]},b:{side:`right`,y:200,key:`B`,keyWidth:28,line:`M 702 200 H 652 L 607 217`,anchor:[607,217]},a:{side:`right`,y:240,key:`A`,keyWidth:28,line:`M 702 240 H 652 L 578 246`,anchor:[578,246]},x:{side:`right`,y:280,key:`X`,keyWidth:28,line:`M 533 236 V 280 H 702`,anchor:[533,236]},rightStick:{side:`right`,y:318,key:`RIGHT STICK`,keyWidth:86,line:`M 702 318 H 654 L 532 286`,anchor:[532,286]},start:{side:`center`,y:17,key:`START`,keyWidth:68,line:`M 482.6 50 V 205`,anchor:[482.6,205]}},fp=482.6;function pp(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&apos;`)}function mp(e){return Math.max(20,Math.ceil(e.length*7.300000000000001))}function hp(e){return String(Math.round(e*100)/100)}function gp(e,t,n){let r=n.anchor,i=`<path class="gc-gv-callout-line" data-gc-input="${e}" d="${n.line}"/><circle class="gc-gv-callout-anchor" data-gc-input="${e}" cx="${r[0]}" cy="${r[1]}" r="3"/>`;if(n.side===`center`){let r=fp-n.keyWidth/2;return{connector:i,callout:[`<g class="gc-gv-callout gc-gv-callout-center gc-gv-callout-start" data-gc-input="${e}" data-gc-callout="${e}" data-gc-side="center">`,`  <rect class="gc-gv-callout-keycap" data-gc-keycap="" x="${hp(r)}" y="4" width="${n.keyWidth}" height="26" rx="5" />`,`  <text class="gc-gv-callout-key" data-gc-key-text="" x="${fp}" y="22" text-anchor="middle">${pp(n.key)}</text>`,`  <text class="gc-gv-callout-action" data-gc-action-text="" x="${fp}" y="46" text-anchor="middle">${pp(t)}</text>`,`</g>`].join(`
`)}}let a=mp(t),o=op+n.keyWidth+sp+a+cp,s=n.side===`left`?np-o:rp,c=n.y-ip/2,l=s+op,u=c+4,d=l+n.keyWidth+sp,f=c+20;return{connector:i,callout:[`<g class="gc-gv-callout gc-gv-callout-${n.side}" data-gc-input="${e}" data-gc-callout="${e}" data-gc-side="${n.side}">`,`  <rect class="gc-gv-callout-box" data-gc-box="" x="${hp(s)}" y="${hp(c)}" width="${hp(o)}" height="${ip}" rx="5" />`,`  <rect class="gc-gv-callout-keycap" data-gc-keycap="" x="${hp(l)}" y="${hp(u)}" width="${n.keyWidth}" height="${ap}" rx="4" />`,`  <text class="gc-gv-callout-key" data-gc-key-text="" x="${hp(l+n.keyWidth/2)}" y="${f}" text-anchor="middle">${pp(n.key)}</text>`,`  <text class="gc-gv-callout-action" data-gc-action-text="" x="${hp(d)}" y="${f}" text-anchor="start">${pp(t)}</text>`,`</g>`].join(`
`)}}var _p=`
.gc-gv-root { display: block; width: 100%; height: auto; overflow: visible; }
.gc-gv-base-layer path {
  fill: var(--gc-gv-surface, #121612);
  stroke: var(--gc-gv-line, #8f9984);
  stroke-width: var(--gc-gv-base-stroke, 2.2);
  stroke-linecap: round;
  stroke-linejoin: round;
}
.gc-gv-trigger {
  fill: var(--gc-gv-active, #6c7e3f);
  stroke: var(--gc-gv-active-strong, #f3f1e7);
  stroke-width: 1.6;
  stroke-linejoin: round;
  opacity: 0;
  pointer-events: none;
}
.gc-gv-bumper {
  fill: var(--gc-gv-active, #6c7e3f);
  stroke: var(--gc-gv-active-strong, #f3f1e7);
  stroke-width: 1.6;
  stroke-linejoin: round;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.08s ease;
}
.gc-gv-bumper.is-active { opacity: 1; }
.gc-gv-face-idle, .gc-gv-face-lit { transition: opacity 0.07s ease; }
.gc-gv-face-idle { opacity: 1; }
.gc-gv-face-lit { opacity: 0; }
.gc-gv-face.is-active .gc-gv-face-idle { opacity: 0; }
.gc-gv-face.is-active .gc-gv-face-lit { opacity: 1; }
.gc-gv-face-bg {
  fill: var(--gc-gv-face-bg, #171c17);
  stroke: var(--gc-gv-line, #8f9984);
  stroke-width: 1.4;
}
.gc-gv-face-lit-bg {
  fill: var(--gc-gv-face-active-bg, #e7e3d8);
  stroke: var(--gc-gv-active-strong, #ffffff);
  stroke-width: 1.4;
}
.gc-gv-letter { pointer-events: none; }
.gc-gv-letter-a { fill: var(--gc-gv-color-a, #7fbe54); }
.gc-gv-letter-b { fill: var(--gc-gv-color-b, #d16258); }
.gc-gv-letter-x { fill: var(--gc-gv-color-x, #4f9bd8); }
.gc-gv-letter-y { fill: var(--gc-gv-color-y, #d7b74a); }
.gc-gv-meta-btn {
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.08s ease;
}
.gc-gv-meta-btn.is-active { opacity: 1; }
.gc-gv-meta-bg {
  fill: var(--gc-gv-active-strong, #f3f1e7);
  stroke: var(--gc-gv-active-strong, #ffffff);
  stroke-width: 1;
}
.gc-gv-meta-icon { fill: var(--gc-gv-surface, #121612); }
.gc-gv-dpad-dir {
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.06s ease;
}
.gc-gv-dpad-dir.is-active { opacity: 1; }
.gc-gv-dpad-dir path {
  fill: var(--gc-gv-active, #6c7e3f);
  stroke: var(--gc-gv-active-strong, #f3f1e7);
  stroke-width: 1.6;
  stroke-linejoin: round;
}
.gc-gv-stick-press {
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.08s ease;
}
.gc-gv-stick-press.is-active { opacity: 1; }
.gc-gv-stick-press circle {
  fill: none;
  stroke: var(--gc-gv-active-strong, #f3f1e7);
  stroke-width: 2.4;
}
.gc-gv-stick-cap {
  fill: var(--gc-gv-stick-surface, #1a201a);
  stroke: var(--gc-gv-line, #8f9984);
  stroke-width: 2.2;
  transition: fill 0.08s ease, stroke 0.08s ease;
}
.gc-gv-stick-ridge {
  fill: none;
  stroke: var(--gc-gv-stick-ridge, #7f8a75);
  stroke-width: 5.5;
  stroke-dasharray: 2.2 3.1;
  opacity: 0.8;
  transition: stroke 0.08s ease;
}
.gc-gv-stick-dish {
  fill: var(--gc-gv-surface, #121612);
  stroke: var(--gc-gv-line, #8f9984);
  stroke-width: 1.8;
  transition: fill 0.08s ease, stroke 0.08s ease;
}
.gc-gv-stick-center {
  fill: var(--gc-gv-stick-center, #6f7a66);
  stroke: var(--gc-gv-line, #8f9984);
  stroke-width: 1.2;
  transition: fill 0.08s ease;
}
.gc-gv-stick.is-active .gc-gv-stick-cap {
  fill: var(--gc-gv-stick-active, #2b3524);
  stroke: var(--gc-gv-active-strong, #f3f1e7);
  stroke-width: 2.4;
}
.gc-gv-stick.is-active .gc-gv-stick-ridge { stroke: var(--gc-gv-active-strong, #f3f1e7); }
.gc-gv-stick.is-active .gc-gv-stick-dish { stroke: var(--gc-gv-active-strong, #f3f1e7); }
.gc-gv-stick.is-active .gc-gv-stick-center { fill: var(--gc-gv-active-strong, #f3f1e7); }
.gc-gv-callout-box {
  fill: var(--gc-gv-callout-bg, rgba(17, 21, 17, 0.94));
  stroke: var(--gc-gv-callout-line, #454e40);
  stroke-width: 1.1;
  transition: fill 0.1s ease, stroke 0.1s ease;
}
.gc-gv-callout-keycap {
  fill: var(--gc-gv-callout-key-bg, #2c3524);
  stroke: var(--gc-gv-callout-key-line, #8e9c72);
  stroke-width: 1.1;
  transition: fill 0.1s ease, stroke 0.1s ease;
}
.gc-gv-callout-key {
  fill: var(--gc-gv-callout-key-text, #e9ecdd);
  font-family: var(--gc-gv-font, "Bahnschrift", "DIN Condensed", "Roboto Condensed", "Arial Narrow", "Helvetica Neue", sans-serif);
  font-size: 11px;
  font-weight: 700;
  font-stretch: 85%;
  letter-spacing: 0.06em;
  pointer-events: none;
}
.gc-gv-callout-action {
  fill: var(--gc-gv-callout-text, #dfddd3);
  font-family: var(--gc-gv-font, "Bahnschrift", "DIN Condensed", "Roboto Condensed", "Arial Narrow", "Helvetica Neue", sans-serif);
  font-size: 12px;
  font-weight: 700;
  font-stretch: 85%;
  letter-spacing: 0.065em;
  pointer-events: none;
}
.gc-gv-callout-start .gc-gv-callout-key,
.gc-gv-callout-start .gc-gv-callout-action { font-size: 12px; }
.gc-gv-callout-line {
  fill: none;
  stroke: var(--gc-gv-line, #8e9984);
  stroke-width: 1.3;
  stroke-opacity: 0.72;
  stroke-linecap: round;
  stroke-linejoin: round;
  pointer-events: none;
  transition: stroke 0.1s ease, stroke-opacity 0.1s ease;
}
.gc-gv-callout-anchor {
  fill: var(--gc-gv-line-bright, #aab990);
  pointer-events: none;
  transition: fill 0.1s ease;
}
.gc-gv-callout-line.is-active {
  stroke: var(--gc-gv-active-strong, #f0ecdf);
  stroke-opacity: 0.95;
  stroke-width: 1.8;
}
.gc-gv-callout-anchor.is-active { fill: var(--gc-gv-active-strong, #f0ecdf); }
.gc-gv-callout.is-active .gc-gv-callout-box {
  fill: var(--gc-gv-callout-active-bg, #232b20);
  stroke: var(--gc-gv-active-strong, #e7e3d8);
}
.gc-gv-callout.is-active .gc-gv-callout-keycap {
  fill: var(--gc-gv-callout-active-key-bg, #4f6039);
  stroke: var(--gc-gv-active-strong, #eef0e4);
}
.gc-gv-callout.is-active .gc-gv-callout-key,
.gc-gv-callout.is-active .gc-gv-callout-action {
  fill: var(--gc-gv-callout-active-text, #ffffff);
}
`;function vp(e={}){let t=e.labels??{},n=Object.keys(dp).filter(e=>{let n=t[e];return typeof n==`string`&&n.length>0}),r=n.length>0,i=pp(e.ariaLabel??`Xbox controller input diagram`),a=[`gc-gv-root`,e.className].filter(Boolean).join(` `),o=``,s=``;if(r)for(let e of n){let n=dp[e],r=t[e];if(!n||!r)continue;let i=gp(e,r,n);o+=`${i.connector}
`,s+=`${i.callout}
`}let c=r?lp:vf,l=r?` transform="${up}"`:``;return[`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${c}" class="${pp(a)}" role="img" aria-label="${i}" data-gc-gamepad-viewer="">`,`  <title>${i}</title>`,`  <metadata>Xbox controller artwork adapted from e7d/gamepad-viewer (https://github.com/e7d/gamepad-viewer). MIT License, Copyright (c) 2017-2020 Michaël "e7d" Ferrand. See THIRD_PARTY_NOTICES.md.</metadata>`,`  <style>${_p}</style>`,`  <g class="gc-gv-controller"${l}>`,`    ${yf}`,`  </g>`,r?`  <g class="gc-gv-connectors">
${o}  </g>`:``,r?`  <g class="gc-gv-callouts">
${s}  </g>`:``,`</svg>`].filter(Boolean).join(`
`)}var yp=class{element;inputElements=new Map;triggerElements=new Map;stickElements=new Map;calloutLayouts=[];inputCache=new Map;triggerCache=new Map;stickCache=new Map;resizeObserver=null;active=new Set;layoutFrame=0;connected=!1;fitMargin;constructor(e={}){if(this.fitMargin=e.fitContent?typeof e.fitContent==`object`?e.fitContent.margin??6:6:null,typeof DOMParser>`u`||typeof document>`u`)throw Error(`GamepadViewer requires a browser DOM. Use renderXboxControllerSvg() for markup only.`);let t=new DOMParser().parseFromString(vp(e),`image/svg+xml`);if(t.documentElement.nodeName.toLowerCase()!==`svg`)throw Error(`GamepadViewer could not create the controller SVG.`);this.element=document.importNode(t.documentElement,!0),this.collectElements(),typeof ResizeObserver<`u`&&(this.resizeObserver=new ResizeObserver(()=>this.scheduleLayout()),this.resizeObserver.observe(this.element)),this.reset(),this.scheduleLayout()}get activeInputs(){return this.active}update(e){let t=tp(e);if(!t.connected)this.connected&&(this.connected=!1,this.reset());else{this.connected=!0,this.active.clear();for(let e of t.active)this.active.add(e);for(let e of Cf)this.setInputActive(e,t.active.has(e));this.setTrigger(`lt`,t.triggers.lt),this.setTrigger(`rt`,t.triggers.rt),this.setStick(`leftStick`,t.sticks.left),this.setStick(`rightStick`,t.sticks.right)}}reset(){this.inputCache.clear();for(let e of this.inputElements.values())for(let t of e)t.classList.remove(`is-active`);this.triggerCache.clear();for(let e of this.triggerElements.values())for(let t of e)t.style.opacity=`0`;this.stickCache.clear();for(let e of this.stickElements.values())for(let t of e)t.setAttribute(`transform`,`translate(0 0)`);this.active.clear()}refreshLayout(){for(let e of this.calloutLayouts){if(e.side===`center`||!e.box||!e.actionText)continue;let t=dp[e.id];if(!t)continue;let n=0,r=0;try{n=e.actionText.getBBox().width}catch{}try{r=e.keyText?.getBBox().width??0}catch{}n>0||(n=mp(e.actionText.textContent??``));let i=Math.max(t.keyWidth,Math.ceil(r)+12),a=op+i+sp+n+cp,o=e.side===`left`?np-a:rp,s=o+op,c=s+i+sp;e.box.setAttribute(`x`,hp(o)),e.box.setAttribute(`width`,hp(a)),e.keycap&&(e.keycap.setAttribute(`x`,hp(s)),e.keycap.setAttribute(`width`,hp(i))),e.keyText&&e.keyText.setAttribute(`x`,hp(s+i/2)),e.actionText.setAttribute(`x`,hp(c))}this.fitMargin!==null&&this.fitViewBox(this.fitMargin)}fitViewBox(e){let t;try{t=this.element.getBBox()}catch{}if(!t||!(t.width>0)||!(t.height>0))return;let n=[t.x-e,t.y-e,t.width+e*2,t.height+e*2];this.element.setAttribute(`viewBox`,n.map(hp).join(` `))}destroy(){this.resizeObserver?.disconnect(),this.layoutFrame&&typeof cancelAnimationFrame==`function`&&(cancelAnimationFrame(this.layoutFrame),this.layoutFrame=0),this.element.remove()}collectElements(){for(let e of Cf){let t=Array.from(this.element.querySelectorAll(`[data-gc-input="${e}"]`));t.length&&this.inputElements.set(e,t)}for(let e of[`lt`,`rt`]){let t=Array.from(this.element.querySelectorAll(`[data-gc-trigger="${e}"]`));t.length&&this.triggerElements.set(e,t)}for(let e of[`leftStick`,`rightStick`]){let t=Array.from(this.element.querySelectorAll(`[data-gc-stick="${e}"]`));t.length&&this.stickElements.set(e,t)}for(let e of Array.from(this.element.querySelectorAll(`[data-gc-callout]`))){let t=e.getAttribute(`data-gc-callout`);if(!t)continue;let n=dp[t];n&&this.calloutLayouts.push({id:t,side:n.side,box:e.querySelector(`[data-gc-box]`),keycap:e.querySelector(`[data-gc-keycap]`),keyText:e.querySelector(`[data-gc-key-text]`),actionText:e.querySelector(`[data-gc-action-text]`)})}}setInputActive(e,t){if(this.inputCache.get(e)!==t){this.inputCache.set(e,t);for(let n of this.inputElements.get(e)??[])n.classList.toggle(`is-active`,t)}}setTrigger(e,t){let n=this.triggerCache.get(e);if(n!==void 0&&Math.abs(n-t)<.002)return;this.triggerCache.set(e,t);let r=t<=0?`0`:hp(t);for(let t of this.triggerElements.get(e)??[])t.style.opacity=r}setStick(e,t){let n=Math.abs(t.dx)<.005?0:t.dx,r=Math.abs(t.dy)<.005?0:t.dy,i=`translate(${hp(n)} ${hp(r)})`;if(this.stickCache.get(e)!==i){this.stickCache.set(e,i);for(let t of this.stickElements.get(e)??[])t.setAttribute(`transform`,i)}}scheduleLayout(){this.layoutFrame||(typeof requestAnimationFrame==`function`?this.layoutFrame=requestAnimationFrame(()=>{this.layoutFrame=0,this.element.isConnected&&this.refreshLayout()}):this.refreshLayout())}},bp={forward:`KeyW`,back:`KeyS`,left:`KeyA`,right:`KeyD`,sprint:`ShiftLeft`,jump:`Space`,reload:`KeyR`,holster:`KeyH`,scan:`Tab`,camera:`KeyV`,shoulder:`KeyQ`,pause:`Escape`},xp=[`Backquote`,`F2`],Sp={fire:0,aim:2},Cp={jump:`a`,sprint:`l3`,fire:`rt`,aim:`lt`,reload:`x`,holster:`y`,scan:`rb`,camera:`view`,shoulder:`lb`,zoomIn:`dpadUp`,zoomOut:`dpadDown`,pause:`start`},wp=[{id:`fire`,label:`FIRE`,mode:`hold`,dragLook:!0,action:`FIRE`,hint:`TAP FOR A BURST. HOLD TO KEEP FIRING. DRAG WHILE HOLDING TO AIM.`},{id:`aim`,label:`AIM`,mode:`toggle`,action:`AIM DOWN SIGHTS`,hint:`TAP TO TOGGLE. LOOK SLOWS WHILE AIMING.`},{id:`jump`,label:`JUMP`,mode:`hold`,action:`JUMP`,hint:`TAP TO JUMP.`},{id:`reload`,label:`RLD`,action:`RELOAD`,hint:`TAP TO CYCLE A FRESH MAGAZINE.`},{id:`scan`,label:`SCAN`,mode:`toggle`,action:`TARGETING`,hint:`TAP TO TOGGLE TARGET ACQUISITION.`},{id:`holster`,label:`HOLST`,action:`HOLSTER / DRAW`,hint:`TAP TO STOW OR DRAW THE AUTO-9.`},{id:`camera`,label:`CAM`,action:`CAMERA MODE`,hint:`TAP TO SWITCH FIRST / THIRD PERSON.`},{id:`pause`,label:`PAUSE`,action:`PAUSE`,hint:`OPENS THIS TERMINAL.`}],Tp={magnitude:.92,forward:.75},Ep=[{action:`MOVE`,icon:`(•)`,hint:`PLACE YOUR LEFT THUMB ANYWHERE ON THE LEFT SIDE. THE STICK APPEARS UNDER IT.`},{action:`SPRINT`,icon:`▲`,hint:`PUSH THE STICK TO ITS TOP EDGE.`},{action:`LOOK`,icon:`◀ ▶`,hint:`DRAG ANYWHERE ON THE RIGHT SIDE. SEVERAL FINGERS CAN LOOK AT ONCE.`}],em=typeof matchMedia==`function`&&matchMedia(`(pointer: coarse)`).matches?`touch`:`keyboard`;function tm(e){em=e}function nm(){return em}var rm={Space:`SPACE`,ShiftLeft:`SHIFT`,ShiftRight:`SHIFT`,ControlLeft:`CTRL`,AltLeft:`ALT`,Escape:`ESC`,Tab:`TAB`,Backquote:"`",Enter:`ENTER`};function im(e){return rm[e]?rm[e]:/^Key[A-Z]$/.test(e)?e.slice(3):/^Digit\d$/.test(e)?e.slice(5):e.replace(/^Arrow/,``).toUpperCase()}function am(e){let t=[{group:`LOCOMOTION`,action:`MOVE`,keys:[bp.forward,bp.left,bp.back,bp.right].map(im)},{group:`LOCOMOTION`,action:`SPRINT`,keys:[im(bp.sprint)],note:`HOLD`},{group:`LOCOMOTION`,action:`JUMP`,keys:[im(bp.jump)]},{group:`COMBAT`,action:`FIRE`,keys:[om(Sp.fire)],note:`BURST`},{group:`COMBAT`,action:`AIM DOWN SIGHTS`,keys:[om(Sp.aim)],note:`HOLD`},{group:`COMBAT`,action:`RELOAD`,keys:[im(bp.reload)]},{group:`COMBAT`,action:`HOLSTER / DRAW`,keys:[im(bp.holster)]},{group:`VISION`,action:`LOOK`,keys:[`MOUSE`]},{group:`VISION`,action:`TARGETING`,keys:[im(bp.scan)],note:`TOGGLE`},{group:`VISION`,action:`CAMERA MODE`,keys:[im(bp.camera)]},{group:`VISION`,action:`SWAP SHOULDER`,keys:[im(bp.shoulder)],note:`3RD PERSON`},{group:`VISION`,action:`CAMERA DISTANCE`,keys:[`WHEEL`],note:`3RD PERSON`},{group:`SYSTEM`,action:`PAUSE / TERMINAL`,keys:[im(bp.pause)]}];return e&&t.push({group:`SYSTEM`,action:`LIVE DEBUG MENU`,keys:xp.map(im),note:`DEV`}),t}function om(e){return e===0?`LMB`:e===2?`RMB`:`MOUSE ${e+1}`}var sm={jump:`JUMP`,sprint:`SPRINT`,fire:`FIRE`,aim:`AIM`,reload:`RELOAD`,holster:`HOLSTER`,scan:`TARGETING`,camera:`CAMERA`,shoulder:`SHOULDER`,zoomIn:`CAM DIST`,zoomOut:`CAM DIST`,pause:`PAUSE`};function cm(){let e={leftStick:`MOVE`,rightStick:`LOOK`,b:`BACK (MENU)`};for(let t of Object.keys(Cp)){let n=lm(Cp[t]);n&&(e[n]=sm[t])}return e}function lm(e){if(e.startsWith(`dpad`))return`dpad`;if(e!==`guide`&&e!==`r3`)return e}var um={sensitivity:100,invertY:!1,padLookSpeed:100,padRumble:!0,volume:100,servoVolume:100,hudOverlay:!0,hudScale:100,hudMargin:100,tracerEnabled:!0,tracerFrequency:3,tracerLength:2.4,tracerThickness:4,tracerOpacity:85,viewTuning:!1,slideOverride:!1,liveDebugMenu:!0,modelViewer:!1},dm=`robocop.terminal.settings.v1`;function fm(){let e={...um};try{let t=JSON.parse(localStorage.getItem(dm)??`{}`);for(let n of Object.keys(e))typeof t[n]==typeof e[n]&&(e[n]=t[n])}catch{}return e}function pm(e){try{localStorage.setItem(dm,JSON.stringify(e))}catch{}}var mm=90,hm=260,gm=[{id:`keyboard`,label:`KEYBOARD / MOUSE`},{id:`controller`,label:`CONTROLLER`},{id:`touch`,label:`TOUCH`}],_m=[`LOCOMOTION`,`COMBAT`,`VISION`,`SYSTEM`],vm={width:844,height:390};function Q(e,t,n){let r=document.createElement(e);return r.className=t,n!==void 0&&(r.textContent=n),r}function ym(e){return(e.id.split(`(`)[0]?.trim()||`GAMEPAD`).toUpperCase().slice(0,32)}function bm(){if(typeof navigator.getGamepads!=`function`)return null;for(let e of navigator.getGamepads())if(e&&e.connected)return e;return null}var xm=class{handlers;root=document.querySelector(`#menu`);status=document.querySelector(`#status`);section=document.querySelector(`#terminal-section`);optionsEl=document.querySelector(`#menu-options`);hintEl=document.querySelector(`#terminal-hint`);promptEl=document.querySelector(`#terminal-prompt-text`);initEl=document.querySelector(`#terminal-init`);screen=`hidden`;settings=fm();options=[];optionButtons=[];selectedIndex=0;initTimer;rebootTimer;rebootRequested=!1;previousButtons=[];padViewer;inputTab=`keyboard`;inputTabButtons=[];inputPanel;padStatusEl;padStatusKey=``;touchDemoObserver;previousStickX=0;previousStickY=0;constructor(e){this.handlers=e,window.addEventListener(`keydown`,e=>this.onKeyDown(e)),this.root.addEventListener(`click`,()=>{this.screen===`terminated`&&this.requestReboot()})}isActive(){return this.screen!==`hidden`}updateSettings(e){this.settings={...this.settings,...e},this.refreshSettingValues(),this.emitSettings()}emitSettings(){pm(this.settings),this.handlers.onSettingsChange({...this.settings})}showDebugMenu(){}mouseNavigation(e){this.screen!==`hidden`&&e!==`forward`&&this.screen!==`loading`&&this.screen!==`notice`&&(this.screen===`terminated`?this.requestReboot():this.screen===`initializing`?(this.hide(),this.handlers.onResume()):this.back())}showLoading(e){this.clearTimers(),this.rebootRequested=!1,this.screen=`loading`,this.root.hidden=!1,this.root.classList.remove(`initializing`),this.status.textContent=e,this.showReadout(`SYSTEM BOOT // COLD START`,[`INITIALIZING CYBERNETIC LINK ...`],`OCP SECURE BOOT`,`PLEASE STAND BY`)}showReady(){this.clearTimers(),this.rebootRequested=!1,this.root.hidden=!1,this.root.classList.remove(`initializing`),this.status.textContent=`Ready`,this.renderMain()}showError(e){this.clearTimers(),this.rebootRequested=!1,this.screen=`error`,this.root.hidden=!1,this.root.classList.remove(`initializing`),this.status.textContent=e,this.setOptions([{id:`reboot`,label:`REBOOT SYSTEM`,kind:`action`,action:()=>this.requestReboot()}],`ESC / ENTER: REBOOT`,`OPERATOR INTERVENTION REQUIRED`,[`SYSTEM FAULT // MODEL LINK FAILURE`,`RC-01 CORE ISOLATED FROM DISPLAY BUFFER`]),this.section.hidden=!1,this.section.textContent=`SYSTEM FAULT // BOOT FAILURE`}showPause(){this.clearTimers(),this.rebootRequested=!1,this.root.hidden=!1,this.screen=`initializing`,this.root.classList.add(`initializing`),this.status.textContent=`SUSPENDED`,this.initEl.replaceChildren(),[`OCP CYBERNETIC SYSTEMS // UNIT RC-01`,`AUTHENTICATING OPERATOR ............ OK`,`FREEZING MOTOR CONTROL ............. OK`,`MOUNTING SUSPENDED SYSTEM STATE ....`,`OPERATOR INTERFACE READY`].forEach((e,t)=>{let n=document.createElement(`div`);n.className=`terminal-init-line`,n.style.setProperty(`--delay`,`${t*6}ms`),n.textContent=e,this.initEl.append(n)}),this.initTimer=window.setTimeout(()=>{this.initTimer=void 0,this.screen===`initializing`&&(this.root.classList.remove(`initializing`),this.renderMain())},mm)}hide(){this.clearTimers(),this.screen=`hidden`,this.resetScreenLayout(),this.root.hidden=!0,this.root.classList.remove(`initializing`),this.previousButtons=[],this.previousStickX=0,this.previousStickY=0}update(){if(this.screen===`hidden`){this.previousButtons=[],this.previousStickX=0,this.previousStickY=0;return}if(this.screen===`initializing`||this.screen===`loading`||this.screen===`notice`||typeof navigator.getGamepads!=`function`)return;let e;for(let t of navigator.getGamepads())if(t&&t.connected){e=t;break}if(this.screen===`input`&&this.inputTab===`controller`&&(this.padViewer?.update(e),this.updatePadStatus(e??null)),!e){this.previousButtons=[],this.previousStickX=0,this.previousStickY=0;return}let t=t=>{let n=e.buttons[t];return!!n&&(n.pressed||n.value>.5)};if(this.previousButtons.length===0){this.previousButtons=e.buttons.map((e,n)=>t(n)),this.previousStickX=Math.abs(e.axes[0]??0)>.6?Math.sign(e.axes[0]??0):0,this.previousStickY=Math.abs(e.axes[1]??0)>.6?Math.sign(e.axes[1]??0):0;return}let n=e=>t(e)&&!this.previousButtons[e];if(this.screen===`terminated`){(n(0)||n(9))&&this.requestReboot(),this.previousButtons=e.buttons.map((e,n)=>t(n));return}let r=e.axes[0]??0,i=e.axes[1]??0,a=Math.abs(r)>.6?Math.sign(r):0,o=Math.abs(i)>.6?Math.sign(i):0;(n(12)||o<0&&this.previousStickY===0)&&this.moveSelection(-1),(n(13)||o>0&&this.previousStickY===0)&&this.moveSelection(1),(n(14)||a<0&&this.previousStickX===0)&&this.adjustSelection(-1),(n(15)||a>0&&this.previousStickX===0)&&this.adjustSelection(1),this.screen===`input`&&(n(4)&&this.cycleInputTab(-1),n(5)&&this.cycleInputTab(1)),n(0)&&this.activateSelection(),n(1)&&this.back(),n(9)&&this.screen===`main`&&this.closePause(),this.previousButtons=e.buttons.map((e,n)=>t(n)),this.previousStickX=a,this.previousStickY=o}clearTimers(){this.initTimer!==void 0&&(window.clearTimeout(this.initTimer),this.initTimer=void 0),this.rebootTimer!==void 0&&(window.clearTimeout(this.rebootTimer),this.rebootTimer=void 0)}requestReboot(){this.rebootRequested||(this.rebootRequested=!0,this.handlers.onReboot())}resetScreenLayout(){this.root.dataset.screen=this.screen,this.touchDemoObserver?.disconnect(),this.touchDemoObserver=void 0,this.inputPanel=void 0,this.padStatusEl=void 0,this.inputTabButtons=[]}showReadout(e,t,n,r){this.resetScreenLayout(),this.section.hidden=!1,this.section.textContent=e,this.options=[],this.optionButtons=[],this.optionsEl.replaceChildren();for(let e of t){let t=document.createElement(`div`);t.className=`terminal-readout`,t.textContent=e,this.optionsEl.append(t)}this.hintEl.textContent=n,this.promptEl.textContent=r}renderMain(){this.screen=`main`,this.section.hidden=!0,this.section.textContent=``,this.setOptions([{id:`resume`,label:`RESUME OPERATION`,kind:`action`,action:()=>this.handlers.onResume()},{id:`settings`,label:`SYSTEM SETTINGS`,kind:`action`,action:()=>this.renderSettings()},{id:`input`,label:`INPUT CONFIGURATION`,kind:`action`,action:()=>this.renderInput()},{id:`restart`,label:`RESTART DIRECTIVE`,kind:`action`,action:()=>this.restart()},{id:`terminate`,label:`TERMINATE SESSION`,kind:`action`,action:()=>this.terminate()}],`ESC: RESUME // UP/DOWN: NAVIGATE // ENTER: SELECT`,`AWAITING OPERATOR INPUT`)}renderDebug(){this.screen=`debug`,this.section.hidden=!1,this.section.textContent=`DEBUG // DEVELOPMENT BUILD`,this.setOptions([{id:`viewTuning`,label:`FIRST PERSON VIEW TUNING`,kind:`setting`,value:this.settingValue(`viewTuning`)},{id:`liveDebugMenu`,label:`LIVE DEBUG MENU (~)`,kind:`setting`,value:this.settingValue(`liveDebugMenu`)},{id:`modelViewer`,label:`MODEL VIEW MODE (360)`,kind:`setting`,value:this.settingValue(`modelViewer`)},{id:`servoEditor`,label:`SERVO AUDIO EDITOR`,kind:`action`,action:()=>{this.hide(),this.handlers.onOpenServoEditor?.()}},{id:`tracers`,label:`TRACER DEBUG`,kind:`action`,action:()=>this.renderTracers()},{id:`slideOverride`,label:`SLIDE OVERRIDE`,kind:`setting`,value:this.settingValue(`slideOverride`)},{id:`damage`,label:`SIMULATE DAMAGE`,kind:`action`,action:()=>this.handlers.onDebugDamage?.()},{id:`back`,label:`RETURN TO DIRECTIVE MENU`,kind:`action`,action:()=>this.renderMain()}],`ESC: RESUME // BACKSPACE: BACK // LEFT/RIGHT: TOGGLE // ENTER: SELECT`,`DEVELOPMENT OVERRIDES ENABLED`)}renderSettings(){this.screen=`settings`,this.section.hidden=!1,this.section.textContent=`SYSTEM SETTINGS // PARAMETER CONFIG`,this.setOptions([{id:`sensitivity`,label:`MOUSE SENSITIVITY`,kind:`setting`,value:`${this.settings.sensitivity}%`},{id:`invertY`,label:`INVERT Y AXIS`,kind:`setting`,value:this.settings.invertY?`ON`:`OFF`},{id:`padLookSpeed`,label:`CONTROLLER LOOK SPEED`,kind:`setting`,value:this.settingValue(`padLookSpeed`)},{id:`padRumble`,label:`CONTROLLER RUMBLE`,kind:`setting`,value:this.settingValue(`padRumble`)},{id:`volume`,label:`AUDIO OUTPUT`,kind:`setting`,value:`${this.settings.volume}%`},{id:`servoVolume`,label:`SERVO AUDIO`,kind:`setting`,value:`${this.settings.servoVolume}%`},{id:`hudOverlay`,label:`HUD OVERLAY`,kind:`setting`,value:this.settings.hudOverlay?`ONLINE`:`OFFLINE`,group:`HUD`},{id:`hudScale`,label:`HUD SIZE`,kind:`setting`,value:this.settingValue(`hudScale`)},{id:`hudMargin`,label:`HUD MARGIN`,kind:`setting`,value:this.settingValue(`hudMargin`)},{id:`reset`,label:`RESET TO DEFAULTS`,kind:`action`,group:`SYSTEM`,action:()=>{this.settings={...um},this.emitSettings(),this.renderSettings()}},{id:`back`,label:`RETURN TO DIRECTIVE MENU`,kind:`action`,action:()=>this.renderMain()}],`ESC: RESUME // BACKSPACE: BACK // UP/DOWN: NAVIGATE // LEFT/RIGHT: ADJUST // ENTER: SELECT`,`MODIFY PARAMETERS`)}renderTracers(){this.screen=`tracers`,this.section.hidden=!1,this.section.textContent=`TRACER DEBUG // VFX PARAMETERS`,this.setOptions([{id:`tracerEnabled`,label:`BULLET TRACERS`,kind:`setting`,value:this.settingValue(`tracerEnabled`)},{id:`tracerFrequency`,label:`TRACER FREQUENCY`,kind:`setting`,value:this.settingValue(`tracerFrequency`)},{id:`tracerLength`,label:`TRACER LENGTH`,kind:`setting`,value:this.settingValue(`tracerLength`)},{id:`tracerThickness`,label:`TRACER THICKNESS`,kind:`setting`,value:this.settingValue(`tracerThickness`)},{id:`tracerOpacity`,label:`TRACER OPACITY`,kind:`setting`,value:this.settingValue(`tracerOpacity`)},{id:`back`,label:`RETURN TO DEBUG MENU`,kind:`action`,action:()=>this.renderDebug()}],`ESC: RESUME // BACKSPACE: BACK // UP/DOWN: NAVIGATE // LEFT/RIGHT: ADJUST`,`ADJUST TRACER VFX`)}renderInput(){this.screen=`input`,this.section.hidden=!1,this.section.textContent=`INPUT CONFIGURATION // CONTROL MATRIX`,this.inputTab=nm(),this.setOptions([{id:`back`,label:`RETURN TO DIRECTIVE MENU`,kind:`action`,action:()=>this.renderMain()}],`LEFT/RIGHT · LB/RB: SWITCH TAB // UP/DOWN: SCROLL // ENTER: RETURN // ESC: RESUME`,`VIEWING CONTROL MATRIX`);let e=Q(`div`,`ic-tabs`);e.setAttribute(`role`,`tablist`),this.inputTabButtons=gm.map(({id:t,label:n})=>{let r=Q(`button`,`ic-tab`,n);return r.type=`button`,r.id=`ic-tab-${t}`,r.dataset.tab=t,r.setAttribute(`role`,`tab`),r.setAttribute(`aria-controls`,`ic-panel`),r.addEventListener(`click`,e=>{e.preventDefault(),e.stopPropagation(),this.setInputTab(t)}),e.append(r),r});let t=Q(`div`,`ic-panel`);t.id=`ic-panel`,t.setAttribute(`role`,`tabpanel`),this.inputPanel=t;let n=Q(`div`,`input-config`);n.append(e,t),this.optionsEl.prepend(n),this.renderInputTab()}setInputTab(e){this.screen===`input`&&(this.inputTab=e,this.renderInputTab())}cycleInputTab(e){let t=gm[(gm.findIndex(({id:e})=>e===this.inputTab)+e+gm.length)%gm.length];t&&this.setInputTab(t.id)}scrollInputPanel(e){this.inputPanel?.scrollBy({top:e*this.inputPanel.clientHeight*.4,behavior:`smooth`})}renderInputTab(){let e=this.inputPanel;if(e){for(let e of this.inputTabButtons){let t=e.dataset.tab===this.inputTab;e.classList.toggle(`is-selected`,t),e.setAttribute(`aria-selected`,String(t)),e.tabIndex=t?0:-1}e.setAttribute(`aria-labelledby`,`ic-tab-${this.inputTab}`),e.dataset.tab=this.inputTab,this.touchDemoObserver?.disconnect(),this.touchDemoObserver=void 0,this.padStatusEl=void 0,e.replaceChildren(),e.scrollTop=0,this.inputTab===`keyboard`?this.renderKeyboardTab(e):this.inputTab===`controller`?this.renderControllerTab(e):this.renderTouchTab(e)}}renderKeyboardTab(e){let t=am(!1),n=Q(`div`,`ic-groups`);for(let e of _m){let r=Q(`section`,`ic-group`);r.append(Q(`h3`,`ic-group-title`,e));for(let n of t.filter(t=>t.group===e)){let e=Q(`div`,`ic-row`),t=Q(`span`,`ic-action`,n.action);n.note&&t.append(Q(`span`,`ic-note`,n.note));let i=Q(`span`,`ic-keys`);for(let e of n.keys)i.append(Q(`kbd`,`ic-key`,e));e.append(t,i),r.append(e)}n.append(r)}e.append(n)}renderControllerTab(e){let t=bm();this.padStatusEl=Q(`div`,`ic-status`),this.padStatusKey=``,this.updatePadStatus(t),this.padViewer??=new yp({labels:cm(),className:`terminal-pad`,ariaLabel:`Controller layout`,fitContent:!0});let n=Q(`div`,`ic-pad-stage`);n.append(this.padViewer.element),e.append(this.padStatusEl,n,Q(`p`,`ic-footnote`,`SHOULDER (LB) AND CAM DIST (D-PAD UP/DOWN) APPLY IN THIRD PERSON. B RETURNS IN MENUS.`)),this.padViewer.update(t),this.padViewer.refreshLayout()}updatePadStatus(e){if(!this.padStatusEl)return;let t=e?`on:${e.id}`:`off`;t!==this.padStatusKey&&(this.padStatusKey=t,this.padStatusEl.classList.toggle(`is-linked`,!!e),this.padStatusEl.replaceChildren(Q(`span`,`ic-status-label`,`CONTROLLER`),Q(`span`,`ic-status-value`,e?`LINKED // ${ym(e)}`:`NOT DETECTED // CONNECT AND PRESS ANY BUTTON`)))}renderTouchTab(e){let t=Q(`div`,`ic-touch-frame`);t.setAttribute(`role`,`img`),t.setAttribute(`aria-label`,`Mobile control layout`);let n=Q(`div`,`touch-layout ic-touch-stage`);n.style.width=`${vm.width}px`,n.style.height=`${vm.height}px`;let r=Q(`div`,`ic-touch-zone is-move`);r.append(Q(`span`,`ic-touch-zone-label`,`MOVE ZONE`));let i=Q(`div`,`ic-touch-zone is-look`);i.append(Q(`span`,`ic-touch-zone-label`,`DRAG TO LOOK`));let a=Q(`div`,`gc-touch-stick is-active`),o=Q(`div`,`gc-touch-thumb`);a.append(o,Q(`span`,`ic-touch-callout is-stick`,`LEFT THUMB: MOVE
PUSH TO EDGE: SPRINT`));let s=Q(`div`,`gc-touch-buttons`);for(let e of wp){let t=Q(`div`,`gc-touch-btn`,e.label);t.dataset.touch=e.id,s.append(t)}n.append(r,i,a,s),t.append(n);let c=()=>{let e=t.clientWidth/vm.width;e>0&&(n.style.transform=`scale(${e})`)};this.touchDemoObserver=new ResizeObserver(c),this.touchDemoObserver.observe(t);let l=Q(`div`,`ic-touch-legend`),u=Q(`section`,`ic-group`);u.append(Q(`h3`,`ic-group-title`,`GESTURES`));for(let e of Ep)u.append(this.touchLegendRow(Q(`span`,`ic-touch-icon is-gesture`,e.icon),e.action,e.hint));let d=Q(`section`,`ic-group`);d.append(Q(`h3`,`ic-group-title`,`BUTTONS`));for(let e of wp){let t=Q(`span`,`touch-layout ic-touch-icon`),n=Q(`span`,`gc-touch-btn`,e.label);n.dataset.touch=e.id,t.append(n),d.append(this.touchLegendRow(t,e.action,e.hint))}l.append(u,d),e.append(t,l),c()}touchLegendRow(e,t,n){let r=Q(`div`,`ic-touch-row`),i=Q(`div`,`ic-touch-text`);return i.append(Q(`span`,`ic-action`,t),Q(`span`,`ic-touch-hint`,n)),r.append(e,i),r}setOptions(e,t,n,r=[]){this.resetScreenLayout(),this.options=e,this.optionButtons=[],this.selectedIndex=0,this.optionsEl.replaceChildren();for(let e of r){let t=document.createElement(`div`);t.className=`terminal-readout`,t.textContent=e,this.optionsEl.append(t)}e.forEach((e,t)=>{if(e.group){let t=document.createElement(`div`);t.className=`terminal-separator`,t.setAttribute(`role`,`separator`),t.textContent=e.group,this.optionsEl.append(t)}let n=document.createElement(`button`);n.type=`button`,n.className=`terminal-option`,n.setAttribute(`role`,`menuitem`),n.dataset.option=e.id;let r=document.createElement(`span`);if(r.className=`opt-label`,r.textContent=e.label,n.append(r),e.value!==void 0){let t=document.createElement(`span`);t.className=`opt-value`,t.textContent=e.value,n.append(t)}n.addEventListener(`mouseenter`,()=>this.select(t)),n.addEventListener(`mousemove`,()=>this.select(t)),n.addEventListener(`click`,e=>{e.preventDefault(),e.stopPropagation(),this.select(t),this.activateSelection()}),this.optionButtons.push(n),this.optionsEl.append(n)}),e.length===0&&(this.optionButtons=[]),this.hintEl.textContent=t,this.promptEl.textContent=n,this.updateSelection()}settingValue(e){switch(e){case`sensitivity`:return`${this.settings.sensitivity}%`;case`invertY`:return this.settings.invertY?`ON`:`OFF`;case`padLookSpeed`:return`${this.settings.padLookSpeed}%`;case`padRumble`:return this.settings.padRumble?`ON`:`OFF`;case`volume`:return`${this.settings.volume}%`;case`servoVolume`:return`${this.settings.servoVolume}%`;case`hudOverlay`:return this.settings.hudOverlay?`ONLINE`:`OFFLINE`;case`hudScale`:return`${this.settings.hudScale}%`;case`hudMargin`:return`${this.settings.hudMargin}%`;case`tracerEnabled`:return this.settings.tracerEnabled?`ON`:`OFF`;case`tracerFrequency`:return`EVERY ${this.settings.tracerFrequency}`;case`tracerLength`:return`${this.settings.tracerLength.toFixed(1)}M`;case`tracerThickness`:return`${this.settings.tracerThickness}MM`;case`tracerOpacity`:return`${this.settings.tracerOpacity}%`;case`viewTuning`:return this.settings.viewTuning?`ON`:`OFF`;case`slideOverride`:return this.settings.slideOverride?`ON`:`OFF`;case`liveDebugMenu`:return this.settings.liveDebugMenu?`ON`:`OFF`;case`modelViewer`:return this.settings.modelViewer?`ON`:`OFF`;default:return``}}adjustSetting(e,t){if(t!==0){switch(e){case`sensitivity`:this.settings.sensitivity=Math.max(50,Math.min(200,this.settings.sensitivity+t*25));break;case`invertY`:this.settings.invertY=!this.settings.invertY;break;case`padLookSpeed`:this.settings.padLookSpeed=Math.max(50,Math.min(200,this.settings.padLookSpeed+t*25));break;case`padRumble`:this.settings.padRumble=!this.settings.padRumble;break;case`volume`:this.settings.volume=Math.max(0,Math.min(100,this.settings.volume+t*10));break;case`servoVolume`:this.settings.servoVolume=Math.max(0,Math.min(100,this.settings.servoVolume+t*10));break;case`hudOverlay`:this.settings.hudOverlay=!this.settings.hudOverlay;break;case`hudScale`:this.settings.hudScale=Math.max(60,Math.min(160,this.settings.hudScale+t*10));break;case`hudMargin`:this.settings.hudMargin=Math.max(0,Math.min(300,this.settings.hudMargin+t*25));break;case`tracerEnabled`:this.settings.tracerEnabled=!this.settings.tracerEnabled;break;case`tracerFrequency`:this.settings.tracerFrequency=Math.max(1,Math.min(6,this.settings.tracerFrequency+t));break;case`tracerLength`:this.settings.tracerLength=Math.round(Math.max(.4,Math.min(4,this.settings.tracerLength+t*.2))*10)/10;break;case`tracerThickness`:this.settings.tracerThickness=Math.max(1,Math.min(10,this.settings.tracerThickness+t));break;case`tracerOpacity`:this.settings.tracerOpacity=Math.max(10,Math.min(100,this.settings.tracerOpacity+t*5));break;case`viewTuning`:this.settings.viewTuning=!this.settings.viewTuning;break;case`slideOverride`:this.settings.slideOverride=!this.settings.slideOverride;break;case`liveDebugMenu`:this.settings.liveDebugMenu=!this.settings.liveDebugMenu;break;case`modelViewer`:this.settings.modelViewer=!this.settings.modelViewer;break;default:return}this.refreshSettingValues(),this.emitSettings()}}refreshSettingValues(){for(let e of this.options)e.kind===`setting`&&(e.value=this.settingValue(e.id));this.optionButtons.forEach((e,t)=>{let n=this.options[t];if(!n||n.kind!==`setting`)return;let r=e.querySelector(`.opt-value`);r&&(r.textContent=n.value??``)})}select(e){if(!this.options.length)return;let t=Math.max(0,Math.min(this.options.length-1,e));t!==this.selectedIndex&&(this.selectedIndex=t,this.updateSelection())}moveSelection(e){if(this.screen===`input`){this.scrollInputPanel(e);return}if(!this.options.length)return;let t=this.options.length;this.selectedIndex=(this.selectedIndex+e+t)%t,this.updateSelection()}updateSelection(){this.optionButtons.forEach((e,t)=>{let n=t===this.selectedIndex;e.classList.toggle(`selected`,n),e.setAttribute(`aria-selected`,String(n)),n&&e.scrollIntoView({block:`nearest`})})}activateSelection(){let e=this.options[this.selectedIndex];e&&(e.kind===`setting`?this.adjustSetting(e.id,1):e.action?.())}adjustSelection(e){if(this.screen===`input`){this.cycleInputTab(e);return}let t=this.options[this.selectedIndex];t&&t.kind===`setting`&&this.adjustSetting(t.id,e)}closePause(){this.screen===`main`||this.screen===`settings`||this.screen===`debug`||this.screen===`tracers`||this.screen===`input`?(this.hide(),this.handlers.onResume()):this.screen===`error`&&this.requestReboot()}back(){this.screen===`tracers`?this.renderDebug():this.screen===`debug`||this.screen===`settings`||this.screen===`input`?this.renderMain():this.screen===`main`?this.closePause():this.screen===`error`&&this.requestReboot()}restart(){this.clearTimers(),this.screen=`notice`,this.status.textContent=`RESTARTING`,this.showReadout(`RESTART DIRECTIVE // SYSTEM REBOOT`,[`FLUSHING SUSPENDED STATE ......... OK`,`REINITIALIZING RC-01 CORE ........`,`REBOOTING OPERATOR INTERFACE ......`],`STAND BY`,`EXECUTING COLD RESTART`),this.rebootTimer=window.setTimeout(()=>{this.rebootTimer=void 0,this.requestReboot()},hm)}terminate(){this.clearTimers(),this.screen=`terminated`,this.status.textContent=`TERMINATED`,this.section.hidden=!1,this.section.textContent=`SESSION TERMINATED // OPERATOR LINK CLOSED`,this.resetScreenLayout(),this.options=[],this.optionButtons=[],this.optionsEl.replaceChildren();for(let e of[`NEURAL LINK DISCONNECTED .......... OFFLINE`,`MOTOR CONTROL ..................... OFFLINE`,`DIRECTIVE PRIME ................... SUSPENDED`,``,`PRESS ANY KEY OR CLICK TO REBOOT RC-01`]){let t=document.createElement(`div`);t.className=`terminal-readout`,t.textContent=e,this.optionsEl.append(t)}this.hintEl.textContent=`ANY INPUT: REBOOT`,this.promptEl.textContent=`SYSTEM HALTED`}onKeyDown(e){if(this.screen!==`hidden`){if(e.stopImmediatePropagation(),this.screen===`terminated`)e.preventDefault(),this.requestReboot();else if(this.screen!==`notice`&&this.screen!==`loading`){if(this.screen===`initializing`)e.code===`Escape`&&(e.preventDefault(),this.hide(),this.handlers.onResume());else switch(e.code){case`ArrowUp`:case`KeyW`:e.preventDefault(),this.moveSelection(-1);break;case`ArrowDown`:case`KeyS`:e.preventDefault(),this.moveSelection(1);break;case`ArrowLeft`:case`KeyA`:e.preventDefault(),this.adjustSelection(-1);break;case`ArrowRight`:case`KeyD`:e.preventDefault(),this.adjustSelection(1);break;case`Enter`:case`NumpadEnter`:case`Space`:e.preventDefault(),this.activateSelection();break;case`Escape`:e.preventDefault(),this.closePause();break;case`Backspace`:e.preventDefault(),this.back()}}}}};new Int32Array(new Float64Array(1).buffer);function Sm(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function Cm(e){let t=new Map,n=new Map,r=e.clone();return wm(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function wm(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)wm(e.children[r],t.children[r],n)}var Tm=class extends yn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new ih(e)}),this.register(function(e){return new ah(e)}),this.register(function(e){return new oh(e)}),this.register(function(e){return new hh(e)}),this.register(function(e){return new gh(e)}),this.register(function(e){return new _h(e)}),this.register(function(e){return new ch(e)}),this.register(function(e){return new lh(e)}),this.register(function(e){return new uh(e)}),this.register(function(e){return new dh(e)}),this.register(function(e){return new rh(e)}),this.register(function(e){return new fh(e)}),this.register(function(e){return new sh(e)}),this.register(function(e){return new mh(e)}),this.register(function(e){return new ph(e)}),this.register(function(e){return new th(e)}),this.register(function(e){return new vh(e,$.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new vh(e,$.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new yh(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=st.extractUrlBase(e);a=st.resolveURL(t,this.path)}else a=st.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new h(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===bh){try{a[$.KHR_BINARY_GLTF]=new Ch(e)}catch(e){r&&r(e);return}i=JSON.parse(a[$.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new Sg(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case $.KHR_MATERIALS_UNLIT:a[t]=new nh;break;case $.KHR_DRACO_MESH_COMPRESSION:a[t]=new wh(i,this.dracoLoader);break;case $.KHR_TEXTURE_TRANSFORM:a[t]=new Th;break;case $.KHR_MESH_QUANTIZATION:a[t]=new Eh;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function Em(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function eh(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var $={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},th=class{constructor(e){this.parser=e,this.name=$.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new G(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],it);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new vt(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new M(s),o.distance=c;break;case`spot`:o=new x(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),mg(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},nh=class{constructor(){this.name=$.KHR_MATERIALS_UNLIT}getMaterialType(){return et}extendParams(e,t,n){let r=[];e.color=new G(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],it),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,ee))}return Promise.all(r)}},rh=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=eh(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},ih=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return eh(this.parser,e,this.name)===null?null:rt}extendMaterialParams(e,t){let n=eh(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new tt(e,e)}return Promise.all(r)}},ah=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return eh(this.parser,e,this.name)===null?null:rt}extendMaterialParams(e,t){let n=eh(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},oh=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_DISPERSION}getMaterialType(e){return eh(this.parser,e,this.name)===null?null:rt}extendMaterialParams(e,t){let n=eh(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},sh=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return eh(this.parser,e,this.name)===null?null:rt}extendMaterialParams(e,t){let n=eh(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},ch=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_SHEEN}getMaterialType(e){return eh(this.parser,e,this.name)===null?null:rt}extendMaterialParams(e,t){let n=eh(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new G(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],it)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,ee)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},lh=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return eh(this.parser,e,this.name)===null?null:rt}extendMaterialParams(e,t){let n=eh(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},uh=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_VOLUME}getMaterialType(e){return eh(this.parser,e,this.name)===null?null:rt}extendMaterialParams(e,t){let n=eh(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new G().setRGB(i[0],i[1],i[2],it),Promise.all(r)}},dh=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_IOR}getMaterialType(e){return eh(this.parser,e,this.name)===null?null:rt}extendMaterialParams(e,t){let n=eh(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},fh=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_SPECULAR}getMaterialType(e){return eh(this.parser,e,this.name)===null?null:rt}extendMaterialParams(e,t){let n=eh(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new G().setRGB(i[0],i[1],i[2],it),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,ee)),Promise.all(r)}},ph=class{constructor(e){this.parser=e,this.name=$.EXT_MATERIALS_BUMP}getMaterialType(e){return eh(this.parser,e,this.name)===null?null:rt}extendMaterialParams(e,t){let n=eh(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},mh=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return eh(this.parser,e,this.name)===null?null:rt}extendMaterialParams(e,t){let n=eh(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},hh=class{constructor(e){this.parser=e,this.name=$.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},gh=class{constructor(e){this.parser=e,this.name=$.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},_h=class{constructor(e){this.parser=e,this.name=$.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},vh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},yh=class{constructor(e){this.name=$.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==rg.TRIANGLES&&e.mode!==rg.TRIANGLE_STRIP&&e.mode!==rg.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new mt,n=new J,a=new w,s=new J(1,1,1),c=new D(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new v(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new at,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new v(t.array,t.itemSize,t.normalized))}d.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},bh=`glTF`,xh=12,Sh={JSON:0x4e4f534a,BIN:5130562},Ch=class{constructor(e){this.name=$.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,xh),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==bh)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-xh,i=new DataView(e,xh),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===Sh.JSON){let r=new Uint8Array(e,xh+a,t);this.content=n.decode(r)}else if(r===Sh.BIN){let n=xh+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},wh=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=$.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=cg[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=cg[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=ig[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,it,n)})})}},Th=class{constructor(){this.name=$.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Eh=class{constructor(){this.name=$.KHR_MESH_QUANTIZATION}},eg=class extends ye{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},tg=new w,ng=class extends eg{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return tg.fromArray(i).normalize().toArray(i),i}},rg={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ig={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ag={9728:c,9729:V,9984:fe,9985:mn,9986:wn,9987:an},og={33071:ft,33648:de,10497:u},sg={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},cg={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},lg={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},ug={CUBICSPLINE:void 0,LINEAR:F,STEP:Ce},dg={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function fg(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new tr({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function pg(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function mg(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function hg(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function gg(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function _g(e){let t,n=e.extensions&&e.extensions[$.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+vg(n.attributes):e.indices+`:`+vg(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+vg(e.targets[n]);return t}function vg(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function yg(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function bg(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var xg=new mt,Sg=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Em,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||n&&r<17||i&&a<98?(this.textureLoader=new cn(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new ge(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new h(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return pg(i,a,r),mg(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[$.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(st.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=sg[r.type],t=ig[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new _n(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=sg[r.type],o=ig[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new T(f,u/s),t.cache.add(n,c)),p=new xe(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new _n(f,a,d);if(r.sparse!==void 0){let t=sg.SCALAR,n=ig[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new _n(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=ag[n.magFilter]||1006,t.minFilter=ag[n.minFilter]||1008,t.wrapS=og[n.wrapS]||1e3,t.wrapT=og[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new O(e);t.needsUpdate=!0,n(t)}),t.load(st.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){return c===!0&&o.revokeObjectURL(s),mg(e,a),e.userData.mimeType=a.mimeType||bg(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[$.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[$.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[$.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new oe,ut.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new nn,ut.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return tr}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[$.KHR_MATERIALS_UNLIT]){let e=r[$.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new G(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],it),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,ee)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||dg.OPAQUE;if(l===dg.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===dg.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==et&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new tt(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==et&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==et){let e=i.emissiveFactor;o.emissive=new G().setRGB(e[0],e[1],e[2],it)}return i.emissiveTexture!==void 0&&a!==et&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,ee)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),mg(n,i),t.associations.set(n,{materials:e}),i.extensions&&pg(r,n,i),n})}createUniqueName(e){let t=_.sanitizeNodeName(e||``);if(this.nodeNamesUsed.has(t)){let e=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,e),t+`_`+e}return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[$.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return wg(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=_g(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[$.KHR_DRACO_MESH_COMPRESSION]?i(o):wg(new at,o,t),o.mode===rg.TRIANGLE_STRIP?e=e.then(e=>Sm(e,1)):o.mode===rg.TRIANGLE_FAN&&(e=e.then(e=>Sm(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?fg(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===rg.TRIANGLES||u.mode===rg.TRIANGLE_STRIP||u.mode===rg.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new ar(l,f):new K(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===rg.LINES)d=new _t(l,f);else if(u.mode===rg.LINE_STRIP)d=new gn(l,f);else if(u.mode===rg.LINE_LOOP)d=new dn(l,f);else if(u.mode===rg.POINTS)d=new te(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&gg(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),mg(d,i),u.extensions&&pg(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&pg(r,c[0],i),c[0];let l=new R;i.extensions&&pg(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new xt(Y.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new re(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),mg(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new mt;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new ce(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new en(i,void 0,l);return mg(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,xg)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new J().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new fn:t.length>1?new R:t.length===1?t[0]:new d)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),mg(o,i),i.extensions&&pg(n,o,i),i.matrix!==void 0){let e=new mt;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new R;n.name&&(i.name=r.createUniqueName(n.name)),mg(i,n),n.extensions&&pg(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(Cm(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof ut||e instanceof O)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(lg[i.path]===lg.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),lg[i.path]){case lg.weights:c=m;break;case lg.rotation:c=A;break;case lg.translation:case lg.scale:c=W;break;default:c=n.itemSize===1?m:W}let u=r.interpolation===void 0?F:ug[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+lg[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=yg(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof A?ng:eg)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Cg(e,t,n){let r=t.attributes,a=new U;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,i=e.max;if(t!==void 0&&i!==void 0){if(a.set(new J(t[0],t[1],t[2]),new J(i[0],i[1],i[2])),e.normalized){let t=yg(ig[e.componentType]);a.min.multiplyScalar(t),a.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let o=t.targets;if(o!==void 0){let e=new J,t=new J;for(let r=0,i=o.length;r<i;r++){let i=o[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=yg(ig[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}a.expandByVector(e)}e.boundingBox=a;let s=new i;a.getCenter(s.center),s.radius=a.min.distanceTo(a.max)/2,e.boundingSphere=s}function wg(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=cg[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return Te.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Te.workingColorSpace}" not supported.`),mg(e,t),Cg(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:hg(e,t.targets,n)})}var Tg=0x46546c67;function Eg(e){let t=e.extensionsUsed??[],n=e.images??[];return{meshopt:t.includes(`EXT_meshopt_compression`),ktx2:t.includes(`KHR_texture_basisu`)||n.some(e=>e.mimeType===`image/ktx2`),webp:t.includes(`EXT_texture_webp`)||n.some(e=>e.mimeType===`image/webp`),draco:t.includes(`KHR_draco_mesh_compression`),extensionsUsed:t}}function e_(e){if(typeof e==`string`)return Eg(JSON.parse(e));let t=new Uint8Array(e);if(t.byteLength>=12&&new DataView(e).getUint32(0,!0)===Tg){let n=new DataView(e).getUint32(12,!0),r=new TextDecoder().decode(t.subarray(20,20+n));return Eg(JSON.parse(r))}return Eg(JSON.parse(new TextDecoder().decode(t)))}var t_=`modulepreload`,n_=function(e){return`/games/robocop/`+e},r_={},i_={},a_=function(e){return e.pathname.endsWith(`.css`)},o_=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},s_=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=n_(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=a_(i);return o_(r_,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?i_[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:t_,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete i_[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(i_[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},c_=class{#e;#t;#n;#r=new Tm;#i=null;#a=null;#o=null;#s=null;#c=null;#l=Promise.resolve();constructor(e){this.#e=e.renderer,this.#t=e.dracoDecoderPath,this.#n=e.ktx2TranscoderPath}async loadGltf(e){let t=this.#l.then(()=>this.#u(e));return this.#l=t.then(()=>void 0,()=>void 0),await t}async#u(e){let t=await fetch(e);if(!t.ok)throw Error(`Failed to load ${e}: ${t.status}`);let n=await t.arrayBuffer(),r=e_(n);r.draco&&await this.#d(),r.meshopt&&await this.#f(),r.ktx2&&await this.#p();let i=e.slice(0,e.lastIndexOf(`/`)+1);return await this.#r.parseAsync(n,i)}dispose(){this.#a?.dispose(),this.#a=null,this.#i=null,this.#c?.dispose(),this.#c=null,this.#s=null,this.#o=null,this.#r.setDRACOLoader(null),this.#r.setKTX2Loader(null),this.#r.setMeshoptDecoder(null)}async#d(){this.#i??=(async()=>{if(!this.#t)throw Error(`Draco assets need AssetLoader dracoDecoderPath pointing at the Draco decoder files.`);let{DRACOLoader:e}=await s_(async()=>{let{DRACOLoader:e}=await import(`./DRACOLoader-RB3DMMCq.js`);return{DRACOLoader:e}},__vite__mapDeps([0,1])),t=new e().setDecoderPath(this.#t);this.#a=t,this.#r.setDRACOLoader(t)})(),await this.#i}async#f(){this.#o??=(async()=>{let{MeshoptDecoder:e}=await s_(async()=>{let{MeshoptDecoder:e}=await import(`./meshopt_decoder.module-CdCkxjyB.js`);return{MeshoptDecoder:e}},[]);await e.ready,this.#r.setMeshoptDecoder(e)})(),await this.#o}async#p(){this.#s??=(async()=>{if(!this.#n)throw Error(`KTX2 assets need AssetLoader ktx2TranscoderPath pointing at the Basis transcoder files.`);let{KTX2Loader:e}=await s_(async()=>{let{KTX2Loader:e}=await import(`./KTX2Loader-BgJSRBcg.js`);return{KTX2Loader:e}},__vite__mapDeps([2,1])),t=new e().setTranscoderPath(this.#n).detectSupport(this.#e);this.#c=t,this.#r.setKTX2Loader(t)})(),await this.#s}};function l_(e,t=e=>e){let{index:n,attributes:r}=e.geometry,{position:i,skinIndex:a,skinWeight:o}=r;if(!i||!n||!a||!o)throw Error(`Expected indexed skinned geometry`);let s=new Uint32Array(i.count),c=new Map;function l(e){for(;s[e]!==e;)s[e]=s[s[e]],e=s[e];return e}for(let e=0;e<i.count;e++){let t=[i.getX(e),i.getY(e),i.getZ(e)].join();s[e]=c.get(t)??e,c.set(t,e)}for(let e=0;e<n.count;e+=3){let t=l(n.getX(e));s[l(n.getX(e+1))]=t,s[l(n.getX(e+2))]=t}let u=new Map,d=e.skeleton.bones.map((e,n)=>t(n));for(let e=0;e<i.count;e++){let t=l(e),n=u.get(t);n||u.set(t,n=new Map);for(let t=0;t<4;t++){let r=o.getComponent(e,t);if(!r)continue;let i=d[a.getComponent(e,t)];n.set(i,(n.get(i)??0)+r)}}let f=new Uint32Array(i.count);for(let[e,t]of u){let n=0;for(let[r,i]of t)i>n&&(f[e]=r,n=i)}for(let e=0;e<i.count;e++)a.setXYZW(e,f[l(e)],0,0,0),o.setXYZW(e,1,0,0,0);a.needsUpdate=o.needsUpdate=!0}var u_=.95,d_=J,f_=w,p_=new d_(1,0,0),m_=new d_(0,1,0),h_=new d_(0,0,1);function g_(e){e.traverse(e=>{if(!(e instanceof ar))return;let t=e.skeleton.bones,{skinIndex:n,skinWeight:r}=e.geometry.attributes,i=t.map(e=>/^(hand|thumb|index|middle|ring|pinky)_/.test(e.name)),a=[];for(let e=0;e<n.count;e++)if([0,1,2,3].some(t=>r.getComponent(e,t)>0&&i[n.getComponent(e,t)])){a.push(e);for(let t=0;t<4;t++)a.push(n.getComponent(e,t),r.getComponent(e,t))}l_(e,e=>{let n=t[e];return n.name.startsWith(`lowerarm_twist_`)?e:n.name.includes(`_twist_`)?t.indexOf(n.parent):e});for(let e=0;e<a.length;e+=9)for(let t=0;t<4;t++)n.setComponent(a[e],t,a[e+1+t*2]),r.setComponent(a[e],t,a[e+2+t*2])})}function __(e,t,n){e.updateMatrixWorld(!0);function r(t){return e.getObjectByName(t)}function i(e){let t=r(e),n=t.parent.getWorldQuaternion(new f_).invert(),i=t.getWorldQuaternion(new f_);return e=>{t.quaternion.copy(n).multiply(e).multiply(i)}}function a(e){return r(e).getWorldPosition(new d_)}function o(e,t,n){let r=a(t).sub(a(e)).normalize(),i=a(n).sub(a(t)).normalize(),o=r.clone().cross(i).normalize(),s=r.angleTo(i);return(e,t)=>{let n=e.clone().cross(t).normalize(),i=new f_().setFromUnitVectors(r,e.normalize()),a=o.clone().applyQuaternion(i),c=Math.atan2(a.clone().cross(n).dot(e),a.dot(n));i.premultiply(new f_().setFromAxisAngle(e,c));let l=new f_().setFromAxisAngle(o,e.angleTo(t)-s);return{upper:i,flex:l,lower:i.clone().multiply(l)}}}let s=o(`upperarm_r_020`,`lowerarm_r_021`,`hand_r_022`),c=o(`upperarm_l_045`,`lowerarm_l_046`,`hand_l_047`),l=i(`lowerarm_twist_01_r_042`),u=a(`hand_r_022`).sub(a(`lowerarm_r_021`)).normalize(),d=i(`upperarm_r_020`),f=i(`lowerarm_r_021`),p=i(`hand_r_022`),m=i(`spine_01_014`),{upper:h,lower:g,flex:_}=s(new d_(-.39,-1.07,1),new d_(-.13,.23,1)),v=s(new d_(-.2,-.23,.58),new d_(-.08,.53,1.87)),y=new f_,b=new f_,x=new f_,S=r(`hand_r_022`),C=a(`middle_01_r_031`).sub(a(S.name)).normalize(),w=a(`index_01_r_027`).sub(a(`middle_01_r_031`)).cross(C).normalize(),T=new f_().setFromRotationMatrix(new mt().makeBasis(w,C.clone().cross(w),C)).invert(),{upper:E,flex:D}=s(new d_(-.25,-.85,.54),new d_(.78,.48,.5)),{upper:O,flex:k,lower:A}=s(new d_(-.42,-1,-.16),new d_(-.08,-1,.18)),j=A.clone().invert().multiply(new f_().setFromAxisAngle(p_,Math.PI/2)).multiply(T);f(_),p(g.clone().invert().clone().multiply(T)),d(h);let M=new R;S.add(M),M.quaternion.copy(S.getWorldQuaternion(new f_).invert()),M.scale.setScalar(1/S.getWorldScale(new d_).x),M.position.set(.023,.049,.089).multiplyScalar(M.scale.x).applyQuaternion(M.quaternion),M.rotateY(Math.PI),M.add(t);let N=[];S.traverse(e=>{/^(thumb|middle|ring|pinky|index)_/.test(e.name)&&N.push({node:e,open:e.quaternion.clone(),closed:new f_})});let ee=r(`pinky_metacarpal_r_038`);ee.rotateOnAxis(p_.clone().applyQuaternion(ee.getWorldQuaternion(new f_).invert()),-.13);let te=new Map;S.traverse(e=>te.set(e.name.replace(/_r_\d+$/,``),e));function ne(e,t,n,r,i){let a=te.get(e),o=te.get(t),s=new d_(n,r,i).normalize().applyQuaternion(M.getWorldQuaternion(new f_)),c=o.getWorldPosition(new d_).sub(a.getWorldPosition(new d_)).normalize(),l=a.getWorldQuaternion(new f_).invert();a.quaternion.multiply(new f_().setFromUnitVectors(c.applyQuaternion(l),s.applyQuaternion(l)))}for(let e of[`middle`,`ring`,`pinky`]){ne(e+`_01`,e+`_02`,-1,.04,-.23),ne(e+`_02`,e+`_03`,.05,.04,1);let t=te.get(e+`_03`);t.rotateOnAxis(new d_(0,1,0).applyQuaternion(t.getWorldQuaternion(new f_).invert()),.88)}ne(`index_01`,`index_02`,-.16,-.02,-1),ne(`index_02`,`index_03`,-1,-.18,.25),ne(`thumb_01`,`thumb_02`,-.8,-.23,-1),ne(`thumb_02`,`thumb_03`,-.12,-.14,-1);for(let e of N)e.closed.copy(e.node.quaternion);let P=i(`upperarm_l_045`),re=i(`lowerarm_l_046`),{upper:ie,flex:ae}=c(new d_(.19,-1,-.16),new d_(.02,-1,.42)),{upper:oe,flex:F}=c(new d_(.05,-.82,.62),new d_(-.82,.26,.48)),se=[{thigh:i(`thigh_l_02`),knee:i(`calf_l_03`),foot:i(`foot_l_04`),sign:1},{thigh:i(`thigh_r_08`),knee:i(`calf_r_09`),foot:i(`foot_r_010`),sign:-1}],ce=r(`pelvis_01`),le=ce.position.clone(),ue=new d_(0,1,0).applyQuaternion(ce.parent.getWorldQuaternion(new f_).invert()).divideScalar(ce.parent.getWorldScale(new d_).x),I=new f_,de=new f_,L=0,fe=0,pe=0,me=0,he=0;return(e,t,r,i,a,o,s,c,g,S=0,C=0)=>{let w=Math.hypot(t,r),A=Y.smoothstep(w,u_,6),M=Math.min(1,w/u_);i&&(me+=e*M*(Math.PI/.8+A*10),L=me%(2*Math.PI));let ee=i?1/Math.max(u_,w):0;fe=Y.damp(fe,t*ee,12,e),pe=Y.damp(pe,r*ee,12,e);let te=Math.hypot(fe,pe),ne=Math.floor((me+Math.PI/2)/Math.PI);ne!==he&&(he=ne,te>.05&&n?.());let R=Math.sin(L);ce.position.copy(le).addScaledVector(ue,-te*(.009+(.045+A*.03)*R**2));for(let e of se){let t=R*e.sign,n=Math.cos(L)*e.sign,r=n>0?t:Math.asin(t)*2/Math.PI,i=Math.max(0,n)*te,a=(.57+A*.36)*i+.055*te;I.setFromAxisAngle(h_,-r*pe*.32).multiply(de.setFromAxisAngle(p_,-r*fe*(.39+A*.23)-a*.54)),e.thigh(I),e.knee(de.setFromAxisAngle(p_,a)),e.foot(de.invert().multiply(I.invert()).multiply(I.setFromAxisAngle(p_,fe*(.105*r-.16*i))))}P(I.setFromAxisAngle(p_,R*fe*(.16+A*.1)).multiply(ie).slerp(oe,s.reach)),re(I.copy(ae).slerp(F,s.reach));let z=Y.smoothstep(g,.35,.61),ge=Y.smoothstep(g,.59,.7);for(let{node:e,open:t,closed:n}of N){let r=e.name.startsWith(`index`)?0:.72*Y.smoothstep(g,.06,.12)*(1-Y.smoothstep(g,.34,.42));e.quaternion.copy(n).slerp(t,r+ge)}l(I.setFromAxisAngle(u,-.42*s.tilt+.24*z));let _e=Y.smootherstep(C,0,1);y.copy(h).slerp(v.upper,_e),b.copy(_).slerp(v.flex,_e),x.multiplyQuaternions(y,b).invert(),f(I.copy(b).slerp(D,s.tilt).slerp(k,z));let ve=te*c/.49;p(I.copy(x).multiply(de.setFromAxisAngle(p_,-c*(1-te)*(1-s.tilt))).multiply(T).slerp(j,z)),d(I.setFromAxisAngle(p_,(1.13-R*fe*.16)*ve-a*(1-ve)-o).multiply(y).slerp(E,s.tilt).slerp(O,z).premultiply(de.setFromAxisAngle(p_,-ge*(.21+R*fe*.16)))),m(I.setFromAxisAngle(m_,S))}}function v_(e,t){e.updateMatrixWorld(!0);let n=t.matrixWorld.clone().invert(),r=new R;return e.traverse(e=>{if(!(e instanceof ar))return;let{index:t,attributes:i}=e.geometry;if(!t)return;let a=e.skeleton.bones.map(e=>/^(lowerarm(_twist_01)?|hand)_r_/.test(e.name)||/^(thumb|index|middle|ring|pinky)_.*_r_/.test(e.name)),o=new Map,s=[],c=[],l=[],u=n.clone().multiply(e.matrixWorld),d=new d_;for(let t=0;t<i.position.count;t++){let n=0;for(let e=0;e<4;e++)a[i.skinIndex.getComponent(t,e)]&&(n+=i.skinWeight.getComponent(t,e));n<.4||(e.getVertexPosition(t,d).applyMatrix4(u),o.set(t,s.length/3),s.push(d.x,d.y,d.z),c.push(i.uv.getX(t),i.uv.getY(t)))}if(!o.size)return;for(let e=0;e<t.count;e+=3){let n=o.get(t.getX(e)),r=o.get(t.getX(e+1)),i=o.get(t.getX(e+2));n!==void 0&&r!==void 0&&i!==void 0&&l.push(n,r,i)}if(!l.length)return;let f=new at;f.setAttribute(`position`,new S(s,3)),f.setAttribute(`uv`,new S(c,2)),f.setIndex(l),f.computeVertexNormals(),r.add(new K(f,e.material))}),r}var y_=class{renderer;#e=!1;#t=!1;#n=0;#r=null;constructor(e){this.renderer=new xl({canvas:e.canvas,antialias:e.antialias??!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,e.maxPixelRatio??2)),this.renderer.setSize(window.innerWidth,window.innerHeight),window.addEventListener(`resize`,this.#a)}start(e){this.#r=e,this.#e=!0,this.#n=performance.now(),this.renderer.setAnimationLoop(e=>this.#i(e))}pause(){this.#t=!0}resume(){this.#t=!1,this.#n=performance.now()}dispose(){this.#e=!1,this.renderer.setAnimationLoop(null),window.removeEventListener(`resize`,this.#a),this.renderer.dispose()}#i(e){if(!this.#e||!this.#r)return;let t=Math.min((e-this.#n)/1e3,.05);this.#n=e,this.#t||this.#r(t)}#a=()=>{this.renderer.setSize(window.innerWidth,window.innerHeight)}},b_={a:0,b:1,x:2,y:3,lb:4,rb:5,lt:6,rt:7,view:8,start:9,l3:10,r3:11,dpadUp:12,dpadDown:13,dpadLeft:14,dpadRight:15,guide:16},x_=Object.keys(b_),S_=.35;function C_(e,t,n){return Math.min(n,Math.max(t,e))}function w_(e){return typeof e==`number`&&Number.isFinite(e)?e:0}function T_(e,t,n,r,i=1){let a=Math.hypot(e,t);if(a<=n||a===0)return{x:0,y:0,magnitude:0};let o=C_((Math.min(a,r)-n)/Math.max(1e-4,r-n),0,1)**+i;return{x:e/a*o,y:t/a*o,magnitude:o}}var E_=class{config;move={x:0,y:0,magnitude:0};look={x:0,y:0,magnitude:0};lt=0;rt=0;active=!1;options;getPads;known=new Map;down=new Set;previous=new Set;current=null;preferred=null;onConnectEvent=e=>{let t=e.gamepad;t&&this.preferred===null&&(this.preferred=t.index)};constructor(e={}){this.config=e,this.options={deadzone:e.deadzone??.14,outerDeadzone:e.outerDeadzone??.96,lookCurve:e.lookCurve??1.7,moveCurve:e.moveCurve??1,triggerThreshold:e.triggerThreshold??.3},this.getPads=e.getGamepads??(()=>typeof navigator<`u`&&typeof navigator.getGamepads==`function`?navigator.getGamepads():[]),(e.eventTarget===void 0?typeof window<`u`?window:null:e.eventTarget)?.addEventListener(`gamepadconnected`,this.onConnectEvent)}get connected(){return this.current!==null}get pad(){return this.current?{index:this.current.index,id:this.current.id}:null}pressed(e){return this.down.has(e)}justPressed(e){return this.down.has(e)&&!this.previous.has(e)}justReleased(e){return!this.down.has(e)&&this.previous.has(e)}poll(){let e=Array.from(this.getPads()).filter(e=>!!e&&e.connected!==!1);this.syncConnections(e);for(let t of e)t.index!==this.preferred&&this.isActive(t)&&(this.preferred=t.index);this.current=e.find(e=>e.index===this.preferred)??e[0]??null,this.current&&(this.preferred=this.current.index),this.previous.clear();for(let e of this.down)this.previous.add(e);this.down.clear();let t=this.current;if(!t)return Object.assign(this.move,{x:0,y:0,magnitude:0}),Object.assign(this.look,{x:0,y:0,magnitude:0}),this.lt=this.rt=0,this.active=!1,!1;let n=this.options;Object.assign(this.move,T_(w_(t.axes[0]),w_(t.axes[1]),n.deadzone,n.outerDeadzone,n.moveCurve)),Object.assign(this.look,T_(w_(t.axes[2]),w_(t.axes[3]),n.deadzone,n.outerDeadzone,n.lookCurve)),this.lt=this.buttonValue(t,b_.lt),this.rt=this.buttonValue(t,b_.rt);for(let e of x_){let r=this.buttonValue(t,b_[e]);(e===`lt`||e===`rt`?r>=n.triggerThreshold:r>=.5||t.buttons[b_[e]]?.pressed)&&this.down.add(e)}return this.active=this.down.size>0||this.move.magnitude>0||this.look.magnitude>0,!0}vibrate(e,t=.6,n=.4){let r=this.current?.vibrationActuator;r&&typeof r.playEffect==`function`&&r.playEffect(`dual-rumble`,{duration:Math.max(0,e),strongMagnitude:C_(t,0,1),weakMagnitude:C_(n,0,1)}).catch(()=>void 0)}dispose(){(this.config.eventTarget===void 0?typeof window<`u`?window:null:this.config.eventTarget)?.removeEventListener(`gamepadconnected`,this.onConnectEvent)}buttonValue(e,t){let n=e.buttons[t];return n?C_(w_(n.value)||+!!n.pressed,0,1):0}isActive(e){return e.buttons.some(e=>e&&(e.pressed||w_(e.value)>S_))?!0:e.axes.some(e=>Math.abs(w_(e))>S_+this.options.deadzone)}syncConnections(e){let t=new Set;for(let n of e)t.add(n.index),this.known.has(n.index)||(this.known.set(n.index,n.id),this.config.onConnect?.({index:n.index,id:n.id}));for(let[e,n]of this.known)t.has(e)||(this.known.delete(e),this.preferred===e&&(this.preferred=null),this.config.onDisconnect?.({index:e,id:n}))}},e1=120,t1=250,n1=64,r1=6,i1=4,a1=class{#e=0;#t=-1/0;#n=new Float64Array(i1);#r=0;#i=0;#a=0;#o=0;armRecovery(e=performance.now()){this.#e=e+e1,this.#t=-1/0,this.#s()}filter(e,t,n=performance.now(),r=typeof window>`u`?1280:window.innerWidth,i=typeof window>`u`?720:window.innerHeight){let a=n-this.#t;if(this.#t=n,n<this.#e)return null;if(a>t1)return this.#s(),null;let o=Math.hypot(e,t);if(o===0||o>Math.max(r,i)*2)return null;if(this.#r>0&&a<=n1){let e=this.#a/this.#r;if(o>Math.max(180,Math.min(r,i)*.25)&&o>e*r1){if(this.#o===0)return this.#o=1,null;this.#s()}}return this.#o=0,this.#r<i1?(this.#n[this.#r++]=o,this.#a+=o):(this.#a+=o-this.#n[this.#i],this.#n[this.#i]=o,this.#i=(this.#i+1)%i1),{x:e,y:t}}#s(){this.#r=0,this.#i=0,this.#a=0,this.#o=0}},o1=new Set([3,4]);function s1(e){return typeof document<`u`&&document.pointerLockElement===e}function c1(e){return e.requestPointerLock?s1(e)?Promise.resolve(!0):new Promise(t=>{let n=!1,r,i=()=>{typeof document<`u`&&(document.removeEventListener(`pointerlockchange`,o),document.removeEventListener(`pointerlockerror`,s)),r!==void 0&&clearTimeout(r),r=void 0},a=e=>{n||(n=!0,i(),t(e))},o=()=>{s1(e)&&a(!0)},s=()=>a(!1);typeof document<`u`&&(document.addEventListener(`pointerlockchange`,o),document.addEventListener(`pointerlockerror`,s),r=setTimeout(()=>a(s1(e)),1200));let c=()=>{try{let t=e.requestPointerLock?.();t&&typeof t.then==`function`&&t.then(()=>{s1(e)&&a(!0)},()=>a(!1))}catch{a(!1)}};try{let t=e.requestPointerLock({unadjustedMovement:!0});t&&typeof t.then==`function`&&t.then(()=>{s1(e)&&a(!0)},e=>{e&&typeof e==`object`&&`name`in e&&e.name===`NotSupportedError`?c():a(!1)})}catch{c()}}):Promise.resolve(!1)}function l1(e,t,n,r=.08){let i=Math.hypot(e,t);if(n<=0||i===0)return{x:0,y:0,magnitude:0};let a=Math.min(1,i/n);if(a<=r)return{x:0,y:0,magnitude:0};let o=(a-r)/(1-r);return{x:e/i*o,y:t/i*o,magnitude:o}}var u1=class{modes;held=new Map;toggles=new Set;pending=new Set;frame=new Set;constructor(e){this.modes=e}down(e){this.held.set(e,(this.held.get(e)??0)+1),this.pending.add(e),this.modes.get(e)===`toggle`&&(this.toggles.has(e)?this.toggles.delete(e):this.toggles.add(e))}up(e){let t=(this.held.get(e)??0)-1;t>0?this.held.set(e,t):this.held.delete(e)}update(){this.frame=new Set(this.pending),this.pending.clear()}justPressed(e){return this.frame.has(e)}pressed(e){return this.held.has(e)}toggled(e){return this.toggles.has(e)}setToggled(e,t){t?this.toggles.add(e):this.toggles.delete(e)}reset(e=!1){this.held.clear(),this.pending.clear(),this.frame.clear(),e||this.toggles.clear()}},d1={root:`position:fixed;inset:0;pointer-events:none;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;`,look:`position:absolute;inset:0;pointer-events:auto;touch-action:none;`,move:`position:absolute;left:0;top:0;bottom:0;pointer-events:auto;touch-action:none;`,stick:`position:absolute;pointer-events:none;transform:translate(-50%,-50%);`,thumb:`position:absolute;left:50%;top:50%;pointer-events:none;`,buttons:`position:absolute;inset:0;pointer-events:none;`,button:`pointer-events:auto;touch-action:none;`},f1=class{root;move={x:0,y:0,magnitude:0};buttons;buttonEls=new Map;lookPointers=new Map;stick;thumb;events=new AbortController;radius;deadzone;enabled;movePointer=null;origin={x:0,y:0};lookX=0;lookY=0;constructor(e){this.radius=e.stickRadius??56,this.deadzone=e.stickDeadzone??.08,this.enabled=e.enabled??(()=>!0);let t=new Map(e.buttons.map(e=>[e.id,e.mode??`tap`]));this.buttons=new u1(t),this.root=document.createElement(`div`),this.root.className=`gc-touch${e.className?` ${e.className}`:``}`,this.root.style.cssText=d1.root,this.root.hidden=!0;let n=this.part(`gc-touch-look`,d1.look),r=this.part(`gc-touch-move`,`${d1.move}width:${(e.moveZoneWidth??.42)*100}%;`);this.stick=this.part(`gc-touch-stick`,d1.stick),this.thumb=this.part(`gc-touch-thumb`,d1.thumb),this.stick.append(this.thumb),r.append(this.stick);let i=this.part(`gc-touch-buttons`,d1.buttons);for(let t of e.buttons){let n=document.createElement(`button`);n.type=`button`,n.className=`gc-touch-btn`,n.dataset.touch=t.id,n.textContent=t.label,n.style.cssText=d1.button,i.append(n),this.buttonEls.set(t.id,n),this.bindButton(n,t,e.dragLookScale??.8)}this.root.append(n,r,i),(e.parent??document.body).append(this.root),this.bindMove(r),this.bindLook(n);let a=this.events.signal;window.addEventListener(`blur`,()=>this.reset(!0),{signal:a}),this.root.addEventListener(`touchmove`,e=>e.preventDefault(),{passive:!1,signal:a}),this.root.addEventListener(`contextmenu`,e=>e.preventDefault(),{signal:a})}get visible(){return!this.root.hidden}setVisible(e){this.root.hidden!==!e&&(this.root.hidden=!e,e||this.reset(!0))}update(){this.buttons.update();for(let[e,t]of this.buttonEls)t.classList.toggle(`is-active`,this.buttons.pressed(e)||this.buttons.toggled(e))}justPressed(e){return this.buttons.justPressed(e)}pressed(e){return this.buttons.pressed(e)}toggled(e){return this.buttons.toggled(e)}setToggled(e,t){this.buttons.setToggled(e,t)}consumeLook(){let e={dx:this.lookX,dy:this.lookY};return this.lookX=this.lookY=0,e}reset(e=!1){this.buttons.reset(e),this.lookPointers.clear(),this.lookX=this.lookY=0,this.endMove()}dispose(){this.events.abort(),this.root.remove()}part(e,t){let n=document.createElement(`div`);return n.className=e,n.style.cssText=t,n}accepts(e){return e.pointerType!==`mouse`&&this.enabled()}bindMove(e){let t=this.events.signal;e.addEventListener(`pointerdown`,t=>{if(!this.accepts(t)||this.movePointer!==null)return;t.preventDefault(),this.movePointer=t.pointerId,e.setPointerCapture?.(t.pointerId);let n=e.getBoundingClientRect();this.origin={x:t.clientX,y:t.clientY},this.stick.style.left=`${t.clientX-n.left}px`,this.stick.style.top=`${t.clientY-n.top}px`,this.stick.classList.add(`is-active`),this.setThumb(0,0)},{signal:t}),e.addEventListener(`pointermove`,e=>{if(e.pointerId!==this.movePointer)return;e.preventDefault();let t=e.clientX-this.origin.x,n=e.clientY-this.origin.y;Object.assign(this.move,l1(t,n,this.radius,this.deadzone));let r=Math.min(1,Math.hypot(t,n)/this.radius),i=Math.hypot(t,n)||1;this.setThumb(t/i*r*this.radius,n/i*r*this.radius)},{signal:t});let n=e=>{e.pointerId===this.movePointer&&this.endMove()};e.addEventListener(`pointerup`,n,{signal:t}),e.addEventListener(`pointercancel`,n,{signal:t}),e.addEventListener(`lostpointercapture`,n,{signal:t})}endMove(){this.movePointer=null,Object.assign(this.move,{x:0,y:0,magnitude:0}),this.stick.classList.remove(`is-active`),this.stick.style.left=``,this.stick.style.top=``,this.setThumb(0,0)}setThumb(e,t){this.thumb.style.transform=`translate(calc(-50% + ${e}px), calc(-50% + ${t}px))`}bindLook(e){let t=this.events.signal;e.addEventListener(`pointerdown`,t=>{this.accepts(t)&&(t.preventDefault(),e.setPointerCapture?.(t.pointerId),this.lookPointers.set(t.pointerId,{x:t.clientX,y:t.clientY,scale:1}))},{signal:t}),this.bindLookTracking(e)}bindLookTracking(e){let t=this.events.signal;e.addEventListener(`pointermove`,e=>{let t=this.lookPointers.get(e.pointerId);t&&(e.preventDefault(),this.lookX+=(e.clientX-t.x)*t.scale,this.lookY+=(e.clientY-t.y)*t.scale,t.x=e.clientX,t.y=e.clientY)},{signal:t});let n=e=>{let t=this.lookPointers.get(e.pointerId);t&&(this.lookPointers.delete(e.pointerId),t.button&&this.buttons.up(t.button))};e.addEventListener(`pointerup`,n,{signal:t}),e.addEventListener(`pointercancel`,n,{signal:t}),e.addEventListener(`lostpointercapture`,n,{signal:t})}bindButton(e,t,n){let r=this.events.signal;e.addEventListener(`pointerdown`,r=>{this.accepts(r)&&(r.preventDefault(),r.stopPropagation(),e.setPointerCapture?.(r.pointerId),this.buttons.down(t.id),this.lookPointers.set(r.pointerId,{x:r.clientX,y:r.clientY,scale:t.dragLook?n:0,button:t.id}))},{signal:r}),this.bindLookTracking(e)}},p1=1/120,m1=class{stiffness=0;decay=0;oscillates=!0;freq=1;impulse=0;xx=1;xv=0;vx=0;vv=1;configure(e,t){this.stiffness=e,this.decay=t/2;let n=e-this.decay*this.decay;Math.abs(n)<e*1e-4&&(n=e*1e-4),this.oscillates=n>0,this.freq=Math.sqrt(Math.abs(n));let r=this.freq,i=(this.oscillates?Math.atan2(r,this.decay):Math.atanh(r/this.decay))/r,a=this.oscillates?Math.sin(r*i):Math.sinh(r*i);this.impulse=r/(Math.exp(-this.decay*i)*a)}prepare(e){let t=this.freq,n=Math.exp(-this.decay*e),r=this.oscillates?Math.cos(t*e):Math.cosh(t*e),i=(this.oscillates?Math.sin(t*e):Math.sinh(t*e))/t;this.xx=n*(r+this.decay*i),this.xv=n*i,this.vx=-n*this.stiffness*i,this.vv=n*(r-this.decay*i)}},h1=class{x=0;v=0;target=0;#e;constructor(e){this.#e=e}kick(e){this.v+=e*this.#e.impulse}step(){let e=this.#e,t=this.x-this.target,n=this.v;this.x=this.target+e.xx*t+e.xv*n,this.v=e.vx*t+e.vv*n}reset(){this.x=0,this.v=0,this.target=0}},g1=class{aimPitch;aimYaw;roll;shakePitch;shakeYaw;weaponBack;weaponLift;weaponSide;weaponPitch;weaponYaw;weaponRoll;#e=new m1;#t=new m1;#n=new m1;#r;#i;#a=1/0;constructor(e){this.aimPitch=new h1(this.#e),this.aimYaw=new h1(this.#e),this.roll=new h1(this.#e),this.shakePitch=new h1(this.#t),this.shakeYaw=new h1(this.#t),this.weaponBack=new h1(this.#n),this.weaponLift=new h1(this.#n),this.weaponSide=new h1(this.#n),this.weaponPitch=new h1(this.#n),this.weaponYaw=new h1(this.#n),this.weaponRoll=new h1(this.#n),this.#r=[this.aimPitch,this.aimYaw,this.roll,this.shakePitch,this.shakeYaw,this.weaponBack,this.weaponLift,this.weaponSide,this.weaponPitch,this.weaponYaw,this.weaponRoll],this.#i=e.recoil,this.setWeapon(e)}setWeapon(e){let t=e.recoil;this.#i=t,this.#e.configure(t.stiffness,t.damping),this.#t.configure(t.shakeStiffness,t.shakeDamping),this.#n.configure(t.weapon.stiffness,t.weapon.damping)}fire(e){let t=this.#i,n=t.weapon,r=_1(1,t.adsMultiplier,e),i=_1(1,t.cosmeticAdsMultiplier,e),a=_1(1,n.adsMultiplier,e),o=Math.random()*2-1,s=Number.isFinite(t.maxVertical)?Math.max(0,1-this.aimPitch.target/t.maxVertical):1;this.aimPitch.target+=t.verticalKick*r*s;let c=this.aimYaw.target+(o*t.horizontalVariation+t.horizontalBias)*r;this.aimYaw.target=Math.max(-t.maxHorizontal,Math.min(t.maxHorizontal,c)),this.roll.kick(o*t.cameraRoll*i),this.shakePitch.kick((Math.random()*2-1)*t.shakeIntensity*i),this.shakeYaw.kick((Math.random()*2-1)*t.shakeIntensity*i),this.weaponBack.kick(n.back*a),this.weaponLift.kick(n.lift*a),this.weaponSide.kick(-o*n.side*a),this.weaponPitch.kick(n.pitch*a),this.weaponYaw.kick(o*n.yaw*a),this.weaponRoll.kick(o*n.roll*a),this.#a=0}jolt(e){this.shakePitch.kick(e)}absorbPitch(e){return v1(this.aimPitch,e)}absorbYaw(e){return v1(this.aimYaw,e)}limitPitch(e){let t=this.aimPitch;t.target>e&&(t.target=e),t.x>e&&(t.x=e,t.v>0&&(t.v=0))}update(e){if(e<=0)return;let t=Math.ceil(e/p1),n=e/t;this.#e.prepare(n),this.#t.prepare(n),this.#n.prepare(n);let r=this.#i;for(let e=0;e<t;e++){let e=Math.max(0,Math.min(n,r.recoveryDelay-this.#a));this.#a+=n;let t=r.recoverySpeed*(e*r.sustainedRecovery+(n-e)),i=Math.exp(-t/2);this.aimPitch.target*=i,this.aimYaw.target*=i;for(let e of this.#r)e.step();this.aimPitch.target*=i,this.aimYaw.target*=i}}reset(){for(let e of this.#r)e.reset();this.#a=1/0}};function _1(e,t,n){return e+(t-e)*n}function v1(e,t){if(t*e.x>=0)return t;let n=Math.sign(t)*Math.min(Math.abs(t),Math.abs(e.x));if(e.x+=n,e.target*t<0){let t=e.target+n;e.target=t*e.target>0?t:0}return t-n}function y1(e,t,n,r){return t+(e-t)*Math.exp(-n*r)}function b1(e,t,n,r=14){return y1(e,+!!t,r,n)}var x1=Math.PI*2,S1=new J,C1=new J;function w1(e,t,n){if(t<=0)return;S1.set(Math.cos(n),0,-Math.sin(n)),C1.crossVectors(S1,e).normalize();let r=Math.sqrt(Math.random())*Math.tan(t),i=Math.random()*x1;e.addScaledVector(S1,Math.cos(i)*r).addScaledVector(C1,Math.sin(i)*r).normalize()}function T1(e,t,n=!1){let r=null;for(let i=0;i<t.length;i++){let a=t[i];if(!a||a.length===0)continue;let o=e.intersectObjects(a,n)[0];o&&(!r||o.distance<=r.hit.distance)&&(r={hit:o,group:i})}return r}var E1=new J(0,0,1),e0=new J(0,0,1),t0=new J,n0=new w;function r0(e=64){let t=new Uint8Array(e*e*4),n=(e-1)/2;for(let r=0;r<e;r++)for(let i=0;i<e;i++){let a=(i-n)/(e/2),o=(r-n)/(e/2),s=Math.atan2(o,a),c=Math.hypot(a,o)+Math.sin(s*5)*.025+Math.sin(s*9+1.7)*.015,l=0,u=0,d=0,f=0;if(c<.28)l=4,u=3,d=3,f=1;else if(c<.5){let e=(c-.28)/.22,t=1-e;l=26+194*t,u=22+178*t,d=18+140*t,f=.95*(1-e*.45)}else if(c<.78){let e=(c-.5)/.28;l=18,u=15,d=12,f=.5*(1-e)*(1-e)}let p=(r*e+i)*4;t[p]=l,t[p+1]=u,t[p+2]=d,t[p+3]=Math.round(Math.max(0,Math.min(1,f))*255)}let r=new l(t,e,e,he);return r.colorSpace=ee,r.magFilter=V,r.minFilter=V,r.needsUpdate=!0,r}var i0=class{group=new R;geometry=new yt(1,1);texture;material;slots=[];size;offset;cursor=0;constructor(e={}){this.size=e.size??.06,this.offset=e.offset??.004;let t=Math.max(1,e.max??96);this.texture=r0(),this.material=new et({map:this.texture,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,side:2,toneMapped:!1}),this.group.name=`bullet-marks`;for(let e=0;e<t;e++){let e=new K(this.geometry,this.material);e.visible=!1,e.renderOrder=3,this.group.add(e),this.slots.push(e)}}add(e,t,n=this.size){let r=this.slots[this.cursor];this.cursor=(this.cursor+1)%this.slots.length,t0.copy(t),t0.lengthSq()<1e-8&&t0.set(0,1,0),t0.normalize(),r.position.copy(e).addScaledVector(t0,this.offset),r.quaternion.setFromUnitVectors(E1,t0),n0.setFromAxisAngle(e0,Math.random()*Math.PI*2),r.quaternion.multiply(n0);let i=n*(.82+Math.random()*.36);r.scale.set(i,i,1),r.visible=!0}clear(){for(let e of this.slots)e.visible=!1}},a0=new J(0,1,0),o0=new J,s0=new J,c0=new J,l0=new J;function u0(){let e=[{y:-.5,width:.18,shade:0},{y:-.12,width:.42,shade:.14},{y:.22,width:.74,shade:.48},{y:.5,width:1,shade:1}],t=[],n=[],r=[];for(let i of[0,1]){let a=t.length/3;for(let r of e)for(let e of[-1,1]){let a=r.width*e;i===0?t.push(a,r.y,0):t.push(0,r.y,a),n.push(+r.shade,.93*r.shade,.78*r.shade)}for(let t=0;t<e.length-1;t++){let e=a+t*2,n=e+1,i=e+2,o=e+3;r.push(e,n,i,n,o,i)}}let i=new at;return i.setAttribute(`position`,new S(t,3)),i.setAttribute(`color`,new S(n,3)),i.setIndex(r),i.computeBoundingSphere(),i}var d0=class{group=new R;light;geometry=u0();slots=[];length;thickness;opacity;speed;lightIntensity;cursor=0;serial=0;constructor(e={}){this.length=e.length??2.4,this.thickness=e.thickness??.002,this.opacity=e.opacity??.85,this.speed=e.speed??120,this.lightIntensity=e.lightIntensity??.55;let t=Math.max(1,e.max??24);this.group.name=`bullet-tracers`;for(let e=0;e<t;e++){let e=new et({vertexColors:!0,transparent:!0,opacity:0,blending:2,depthWrite:!1,side:2,toneMapped:!1}),t=new K(this.geometry,e);t.visible=!1,t.frustumCulled=!1,t.renderOrder=4,this.group.add(t),this.slots.push({mesh:t,material:e,origin:new J,direction:new J,distance:0,head:0,length:this.length,speed:this.speed,baseOpacity:this.opacity,remaining:0,age:0,active:!1,order:0})}this.light=new M(e.lightColor??0xffe7c4,0,3.2,2),this.light.name=`bullet-tracer-light`,this.light.castShadow=!1,this.group.add(this.light)}spawn(e,t,n={}){o0.subVectors(t,e);let r=o0.length();if(r<1e-4)return;o0.multiplyScalar(1/r);let i=this.slots[this.cursor];this.cursor=(this.cursor+1)%this.slots.length;let a=Math.max(.01,n.length??this.length),o=Math.max(1,n.speed??this.speed);i.origin.copy(e),i.direction.copy(o0),i.distance=r,i.length=a,i.speed=o,i.head=Math.min(a,r),i.baseOpacity=n.opacity??this.opacity,i.age=0,i.remaining=(r+a)/o,i.active=!0,i.order=++this.serial,i.material.opacity=i.baseOpacity,this.updateSlotVisual(i,n.thickness??this.thickness),c0.copy(i.origin).addScaledVector(i.direction,i.head),this.light.position.copy(c0),this.light.intensity=this.lightIntensity*i.baseOpacity}update(e){let t;for(let n of this.slots){if(!n.active)continue;n.age+=e,n.head+=n.speed*e;let r=Math.max(0,n.head-n.length),i=Math.min(n.distance,n.head);if(n.age>=n.remaining||r>=n.distance||i<=r){n.active=!1,n.mesh.visible=!1,n.material.opacity=0;continue}let a=Math.min(1,(n.remaining-n.age)/Math.min(n.remaining,.04));n.material.opacity=n.baseOpacity*Math.max(0,a);let o=n.material.userData.thickness;this.updateSlotVisual(n,o,r,i),(!t||n.order>t.order)&&(t=n)}if(t){let e=Math.min(t.distance,t.head);c0.copy(t.origin).addScaledVector(t.direction,e),this.light.position.copy(c0),this.light.intensity=this.lightIntensity*t.material.opacity}else this.light.intensity=0}clear(){for(let e of this.slots)e.active=!1,e.mesh.visible=!1,e.material.opacity=0,e.remaining=0,e.age=0;this.light.intensity=0}updateSlotVisual(e,t,n,r){let i=n??Math.max(0,e.head-e.length),a=r??Math.min(e.distance,e.head),o=a-i;o<=1e-6?e.mesh.visible=!1:(e.material.userData.thickness=t,s0.copy(e.origin).addScaledVector(e.direction,i),c0.copy(e.origin).addScaledVector(e.direction,a),e.mesh.position.addVectors(s0,c0).multiplyScalar(.5),l0.copy(e.direction),e.mesh.quaternion.setFromUnitVectors(a0,l0),e.mesh.scale.set(t,o,t),e.mesh.visible=!0)}},f0=new J,p0=new w,m0=class{group=new R;slots=[];radius;gravity;floor;bounce;lifetime;cursor=0;constructor(e={}){this.radius=e.radius??.006;let t=e.length??.028;this.gravity=e.gravity??9.81,this.floor=e.floor===void 0?0:e.floor,this.bounce=e.bounce??.35,this.lifetime=e.lifetime??4;let n=Math.max(1,e.max??32),r=new Sn(this.radius,this.radius*.92,t,8),i=new tr({color:e.color??0xc79a3c,metalness:.78,roughness:.3});this.group.name=`shell-casings`;for(let e=0;e<n;e++){let e=new K(r,i);e.visible=!1,e.castShadow=!1,this.group.add(e),this.slots.push({mesh:e,velocity:new J,spin:new J,age:0,active:!1})}}spawn(e,t,n){let r=this.slots[this.cursor];this.cursor=(this.cursor+1)%this.slots.length,r.active=!0,r.age=0,r.mesh.visible=!0,r.mesh.position.copy(e),r.velocity.copy(t),n?r.spin.copy(n):r.spin.set((Math.random()-.5)*36,(Math.random()-.5)*36,(Math.random()-.5)*36)}update(e){for(let t of this.slots){if(!t.active)continue;if(t.age+=e,t.age>=this.lifetime){t.active=!1,t.mesh.visible=!1;continue}if(t.velocity.y-=this.gravity*e,t.mesh.position.addScaledVector(t.velocity,e),this.floor!==null){let e=this.floor+this.radius;t.mesh.position.y<e&&(t.mesh.position.y=e,t.velocity.y<0&&(t.velocity.y=-t.velocity.y*this.bounce),t.velocity.x*=.62,t.velocity.z*=.62,t.spin.multiplyScalar(.6),Math.abs(t.velocity.y)<.14&&(t.velocity.y=0))}let n=t.spin.length();n>1e-4&&(f0.copy(t.spin).multiplyScalar(1/n),p0.setFromAxisAngle(f0,n*e),t.mesh.quaternion.premultiply(p0))}}clear(){for(let e of this.slots)e.active=!1,e.mesh.visible=!1,e.age=0}},h0=class{capacity;reserve;duration;rounds;remaining=0;constructor(e,t,n){if(this.capacity=e,this.reserve=t,this.duration=n,e<=0||n<=0||t<0)throw RangeError(`Invalid magazine settings`);this.rounds=e}get reloading(){return this.remaining>0}get progress(){return this.reloading?1-this.remaining/this.duration:0}reload(){return this.reloading||this.rounds===this.capacity||!this.reserve?!1:(this.remaining=this.duration,!0)}fire(){return this.reloading||!this.rounds?!1:(this.rounds--,!0)}update(e){if(!this.reloading||(this.remaining=Math.max(0,this.remaining-e),this.reloading))return;let t=Math.min(this.capacity-this.rounds,this.reserve);this.rounds+=t,this.reserve-=t}},g0=class{stowSeconds;drawSeconds;target=0;time=0;constructor(e,t){if(this.stowSeconds=e,this.drawSeconds=t,!(e>0&&t>0))throw RangeError(`Invalid holster duration`)}get progress(){return this.time}get ready(){return this.time===0&&this.target===0}get stored(){return this.time===1&&this.target===1}get moving(){return this.time!==this.target}toggle(){this.target=1-this.target}update(e){this.time=this.target?Math.min(1,this.time+e/this.stowSeconds):Math.max(0,this.time-e/this.drawSeconds)}},_0={...Tl,id:`auto9`,automatic:!1,fireInterval:.08,burst:3,burstDelay:.22},v0=document.querySelector(`#view`),y0=document.querySelector(`#play`),b0=document.querySelector(`#crosshair`),x0=document.querySelector(`#ammo`),S0=document.querySelector(`#debug-hint`),C0=document.querySelector(`#view-debug`),w0=[document.querySelector(`#view-pos-x`),document.querySelector(`#view-pos-y`),document.querySelector(`#view-pos-z`)],T0=[document.querySelector(`#view-rot-x`),document.querySelector(`#view-rot-y`),document.querySelector(`#view-rot-z`)],E0=new _f;v0.addEventListener(`contextmenu`,e=>e.preventDefault());var ev=new y_({canvas:v0,maxPixelRatio:1.5}),tv=new g;tv.background=new G(`#87a8c7`);var nv=new xt(75,innerWidth/innerHeight,.05,120);tv.add(new pe(`#dce9f5`,`#3a3d42`,.9));var rv=new vt(`#fff4dd`,.8);rv.position.set(-8,16,6),tv.add(rv);var iv=new K(new yt(40,40),new tr({color:`#6d7b62`}));iv.rotation.x=-Math.PI/2,tv.add(iv);var av=new i0({size:.1,max:120});tv.add(av.group);var ov=new d0({length:um.tracerLength,thickness:.002,opacity:um.tracerOpacity/100,speed:120,lightIntensity:.55,max:24});tv.add(ov.group);var sv=new m0({max:32,floor:0,lifetime:4});tv.add(sv.group);var cv=[],lv=[iv],uv=new B;nv.add(uv);var dv=new rn,fv={},pv=function(e,t,n){let r=new iu(ou,e),i=new Map,a=document.createElement(`div`);a.id=`target-scan`,a.innerHTML=`<i class="scan-x"></i><i class="scan-y"></i><div class="scan-radius"></div><div class="scan-callout"></div><div class="scan-hud" data-state="searching" data-active="false"><div class="scan-header"><span class="scan-title"><span class="scan-indicator"></span>SCANNING</span><span class="scan-system">SYS.04</span></div><div class="scan-waveform"><canvas id="scan-waveform"></canvas></div><div class="scan-footer"><span class="scan-status">SEARCHING...</span><span class="scan-hint">TAB / EXIT</span></div></div>`,document.body.append(a);let[o,s,c,l,u]=Array.from(a.children),d=`http://www.w3.org/2000/svg`,f=document.createElementNS(d,`svg`);f.setAttribute(`class`,`scan-leader`);let p=f.appendChild(document.createElementNS(d,`polyline`)),m=f.appendChild(document.createElementNS(d,`rect`));m.setAttribute(`width`,`4`),m.setAttribute(`height`,`4`),a.insertBefore(f,l);let h=document.createElement(`div`);h.className=`scan-brackets`,h.innerHTML=`<i></i><i></i><i></i><i></i>`,a.insertBefore(h,f),p.setAttribute(`pathLength`,`1`),l.innerHTML=`<div class="sc-head"></div><div class="sc-rule"></div>`+[`CLASS`,`TYPE`,`RANGE`,`THREAT`].map(e=>`<div class="sc-row sc-${e.toLowerCase()}"><span class="sc-k">${e}</span><span class="sc-v"></span></div>`).join(``);let g=l.querySelector(`.sc-head`),_=Array.from(l.querySelectorAll(`.sc-row`)),v=_.map(e=>e.querySelector(`.sc-v`)),y={unknown:`#e5c36b`,civilian:`#a5e99c`,hostile:`#e16b58`},b=new G(y.unknown);function x(e){a.dataset.cls=e,b.set(y[e])}let S=new U,C=new J,w={x0:0,y0:0,x1:0,y1:0,ready:!1},T=1,E=0,D,O=0,k=-1,A=!1,j=[-1,-1,-1,-1];function M(e,t){S.setFromObject(e.root);let n=1/0,r=1/0,i=-1/0,a=-1/0;for(let e=0;e<8;e++){if(C.set(e&1?S.max.x:S.min.x,e&2?S.max.y:S.min.y,e&4?S.max.z:S.min.z).project(t),C.z>1)return!1;let o=(C.x+1)*innerWidth/2,s=(1-C.y)*innerHeight/2;n=Math.min(n,o),i=Math.max(i,o),r=Math.min(r,s),a=Math.max(a,s)}let o=(n+i)/2,s=(r+a)/2,c=Math.max(16,(i-n)/2)+10,l=Math.max(16,(a-r)/2)+10;return{x0:o-c,y0:s-l,x1:o+c,y1:s+l}}function N(e){D=e,O=0,k=-1,A=!1,j.fill(-1);for(let e of v)e.textContent=``;_.forEach(e=>e.classList.remove(`on`)),g.textContent=``,l.classList.remove(`on`),p.style.strokeDashoffset=`1`,x(`unknown`),w.ready=!1}N();function ee(e,t,n=!1){j[e]<0&&(j[e]=0,_[e].classList.add(`on`));let r=Math.floor(j[e]*70),i=n&&r>=t.length?t:t.slice(0,r);v[e].textContent!==i&&(v[e].textContent=i)}function te(e,t,n,i){let a=!!n&&(t===`acquiring`||t===`locked`);a&&n!==D&&N(n),E=Y.damp(E,+!!a,a?18:7,e);let o=E>.01,s=E.toFixed(3);if(h.style.opacity=l.style.opacity=f.style.opacity=s,h.hidden=l.hidden=!o,f.style.display=o?``:`none`,!o){D&&N();return}if(!a||!n)return;O+=e,t===`locked`&&(k=k<0?0:k+e);for(let t=0;t<j.length;t++)j[t]>=0&&(j[t]+=e);let c=M(n,i);if(c&&(w.ready?(w.x0=Y.damp(w.x0,c.x0,18,e),w.y0=Y.damp(w.y0,c.y0,18,e),w.x1=Y.damp(w.x1,c.x1,18,e),w.y1=Y.damp(w.y1,c.y1,18,e)):(Object.assign(w,c),w.ready=!0)),!w.ready)return;h.style.transform=`translate(${Math.round(w.x0)}px, ${Math.round(w.y0)}px)`,h.style.width=Math.round(w.x1-w.x0)+`px`,h.style.height=Math.round(w.y1-w.y0)+`px`;let d=l.offsetWidth||200,_=l.offsetHeight||110;T>0&&w.x1+40+d>innerWidth-12?T=-1:T<0&&w.x0-40-d<12&&(T=1);let v=T>0?w.x1:w.x0,y=w.y0,b=v+T*12,S=Y.clamp(y-22,12,innerHeight-_-12),C=T>0?v+40:v-40-d,te=Y.clamp(y-12,S+10,S+_-10),ne=T>0?C:C+d;if(p.setAttribute(`points`,`${v},${y} ${b},${y-12} ${b},${te} ${ne},${te}`),m.setAttribute(`x`,String(v-2)),m.setAttribute(`y`,String(y-2)),p.style.strokeDashoffset=String(1-Y.clamp((O-.15)/.12,0,1)),m.style.opacity=O>=.15?`1`:`0`,l.style.transform=`translate(${Math.round(C)}px, ${Math.round(S)}px)`,l.dataset.side=T>0?`right`:`left`,O<.25)return;l.classList.add(`on`);let P=k>=0?`TARGET ACQUIRED`:`ANALYZING...`;if(g.textContent!==P&&(g.textContent=P),l.dataset.state=k>=0?`locked`:`analyzing`,O>=.5&&ee(2,r.distance.toFixed(1)+` M`,!0),k<0)return;let re=n.info;if(ee(0,re.classification??`UNKNOWN`),k>=.1&&ee(1,re.status??`UNKNOWN`),k>=.25&&(ee(3,re.threat??`UNKNOWN`),!A)){A=!0;let e=function(e){let t=e.info.threat?.toUpperCase();return t?t===`NONE`||t===`LOW`?`civilian`:`hostile`:`unknown`}(n);if(x(e),R(`target-locked`,0,1.38,.165),e===`hostile`)for(let e=0;e<3;e++)R(`target-locked`,.26+e*.16,1.7,.1);u.classList.remove(`flash`),u.offsetWidth,u.classList.add(`flash`)}}let ne=u.querySelector(`canvas`),P=ne.getContext(`2d`),re=u.querySelector(`.scan-status`),ie=`SEARCHING...`,ae=1,oe={searching:{waves:3.5,amp:.42,speed:3,detail:0},analyzing:{waves:11,amp:.78,speed:7.5,detail:1},locked:{waves:2,amp:.13,speed:1.6,detail:0}},F={...oe.searching},se=0,ce=1;function le(e,t){let n=oe[t];if(F.waves=Y.damp(F.waves,n.waves,4,e),F.amp=Y.damp(F.amp,n.amp,5,e),F.speed=Y.damp(F.speed,n.speed,4,e),F.detail=Y.damp(F.detail,n.detail,5,e),se+=F.speed*e,(ce+=e)<1/30)return;ce=0;let r=Math.min(2,devicePixelRatio||1),i=Math.round(ne.clientWidth*r),a=Math.round(ne.clientHeight*r);if(!i||!a)return;(ne.width!==i||ne.height!==a)&&(ne.width=i,ne.height=a),P.clearRect(0,0,i,a),P.lineWidth=1.75*r,P.lineJoin=`round`,P.strokeStyle=`#c8ffc4`,P.shadowColor=`#9aff99`,P.shadowBlur=4*r,P.beginPath();let o=a/2,s=Math.ceil(i/(2*r));for(let e=0;e<=s;e++){let t=e/s,n=Math.sin(2*Math.PI*F.waves*t-se)*(1-.15*F.detail),a=.55+.45*Math.sin(t*5-se*.35)**2,c=Math.sin(2*Math.PI*F.waves*1.9*t-se*1.7)*.22,l=o-(n*(1-F.detail+F.detail*a)+c*F.detail)*F.amp*(o-3*r);e?P.lineTo(t*i,l):P.moveTo(0,l)}P.stroke(),P.shadowBlur=0}let ue=new et({color:1245024,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,toneMapped:!1}),I=new au(ue),de,L=0;function fe(e){de!==e&&(de=e,L=0,I.setTarget(e?.root))}let pe=t.createGain();pe.connect(t.destination);let me=new Set;function he(){for(let e of me)e.stop();me.clear()}function R(e,r,i,a){let o=n[e];if(!o)return;let s=t.createBufferSource();s.buffer=o,s.playbackRate.value=i;let c=t.createGain(),l=t.currentTime+r;c.gain.setValueAtTime(0,l),c.gain.linearRampToValueAtTime(1,l+.004),c.gain.setValueAtTime(1,l+a-.018),c.gain.linearRampToValueAtTime(0,l+a),s.connect(c).connect(pe),me.add(s),s.onended=()=>{me.delete(s),s.disconnect(),c.disconnect()},s.start(l),s.stop(l+a)}let z=!1,ge=0,_e;function ve(e=!z){if(e!==z&&(z=e,he(),_e?.stop(),_e=void 0,z&&n.scanning)){_e=t.createBufferSource(),_e.buffer=n.scanning,_e.loop=!0,_e.connect(pe);let e=_e;e.onended=()=>e.disconnect(),_e.start()}}let ye=r.state,be=1;return{register(e,t,n=new J,a=e){e.userData.scan=t;let o=i.get(e);o&&r.targets.delete(o);let s=new ru(e,e.userData.scan,n,a);i.set(e,s),r.targets.add(s)},remove(e){let t=i.get(e);t&&r.targets.delete(t),i.delete(e),de===t&&fe()},override(){r.override(.18)},toggle:ve,get active(){return z},get locked(){return z&&r.state===`locked`},get hudState(){return z?r.state===`locked`?`locked`:r.state===`acquiring`?`analyzing`:`searching`:`off`},magnification(){return 1+(ou.zoom-1)*ge*ge*(3-2*ge)},update(e,t,i,a){i||ve(!1),r.update(e,t,innerWidth,innerHeight,z),ge=Y.damp(ge,+!!z,9,e),!z&&ge<.002&&(ge=0);let l=String(z);u.dataset.active!==l&&(u.dataset.active=l);let{state:d,current:f,screen:p,progress:m}=r,h=d===`acquiring`||d===`locked`;if(pe.gain.value=a*ou.volume,ye!==d&&(he(),d===`acquiring`&&R(`analyzing`,0,1,n.analyzing?.duration??0),ye=d),z){let t=d===`locked`?`locked`:d===`acquiring`?`analyzing`:`searching`,n=t===`locked`?`TARGET LOCKED`:t===`analyzing`?`ANALYZING...`:`SEARCHING...`;u.dataset.state!==t&&(u.dataset.state=t),ae=Y.damp(ae,+(n===ie),28,e),n!==ie&&ae<.05&&(re.textContent=ie=n),re.style.opacity=ae.toFixed(2),le(e,t)}if(h&&fe(f),L=Y.damp(L,h?ou.opacity:0,21,e),(!z||!h&&L<.01)&&fe(),ue.opacity=L,ue.color.lerp(b,1-Math.exp(-e*9)),c.hidden=!ou.showRadius,ou.showRadius&&(c.style.width=2*ou.radius+`px`),o.hidden=s.hidden=!h,te(e,z?d:`idle`,f,t),be=Y.damp(be,d===`locked`?.3:1,4,e),h&&f){let e=m*m*(3-2*m);o.style.transform=`translateX(`+Math.round(p.x*e)+`px)`,s.style.transform=`translateY(`+Math.round(p.y*e)+`px)`,o.style.width=s.style.height=ou.thickness+`px`,o.style.opacity=s.style.opacity=(ou.lineOpacity*be).toFixed(3)}return r.correction}}}(lv,uv.context,fv),mv=[[0,0],[.05,0],[.058,.008],[.058,.15],[.052,.188],[.034,.222],[.022,.244],[.022,.314],[.025,.322],[.025,.33],[0,.33]].map(([e,t])=>new tt(e,t)),hv=new e(mv,24),gv=new Sn(.0588,.0588,.075,24,1,!0),_v=new Sn(.026,.026,.024,16),vv=[new tr({color:`#2f6b3a`,roughness:.18,metalness:.15,transparent:!0,opacity:.82}),new tr({color:`#7a4a1a`,roughness:.2,metalness:.15,transparent:!0,opacity:.82})],yv=new tr({color:`#d8c7a0`,roughness:.75,side:2}),bv=new tr({color:`#b08a48`,roughness:.35,metalness:.65});function xv(e){let t=new R,n=new K(hv,e),r=new K(gv,yv);r.position.y=.085;let i=new K(_v,bv);return i.position.y=.338,t.add(n,r,i),t}var Sv=new WeakMap,Cv=[],wv=[new y(.024,0),new y(.017,0),new St(.035,.008,.022)];function Tv(){let e=uv.context,t=e.createBuffer(1,Math.floor(e.sampleRate*.42),e.sampleRate),n=t.getChannelData(0);for(let t=0;t<n.length;t++){let r=t/e.sampleRate;n[t]=(Math.random()*2-1)*Math.exp(-r/.06)}let r=e.createBufferSource();r.buffer=t;let i=e.createBiquadFilter();i.type=`highpass`,i.frequency.value=1600,i.Q.value=.9;let a=e.createGain();a.gain.value=.32*(x4.volume/100),r.connect(i).connect(a).connect(uv.getInput()),r.start()}function Ev(e,t){if(e.broken)return;e.broken=!0,pv.remove(e.group);let n=e.group.position.clone();e.group.removeFromParent();for(let t of e.parts){let e=lv.indexOf(t);e>=0&&lv.splice(e,1)}let r=new J,i=new J;for(let a=0;a<24;a++){let o=a>=20&&a<22,s=a>=22,c=o||s?wv[2]:wv[a%2],l=s?bv:o?yv:e.glass,u=new K(c,l),d=Math.random()*Math.PI*2,f=.03+Math.random()*.26;u.position.set(n.x+Math.cos(d)*(.01+Math.random()*.04),n.y+f,n.z+Math.sin(d)*(.01+Math.random()*.04)),u.rotation.set(Math.random()*6.28,Math.random()*6.28,Math.random()*6.28);let p=o||s?.7:.7+Math.random()*.7;u.scale.setScalar(p),r.set(Math.cos(d),0,Math.sin(d)),i.copy(r).multiplyScalar(.9+Math.random()*1.8).addScaledVector(t,.8+Math.random()*1.4),i.y+=.9+Math.random()*1.9,tv.add(u),Cv.push({mesh:u,velocity:i.clone(),spin:new J((Math.random()-.5)*14,(Math.random()-.5)*14,(Math.random()-.5)*14),center:e.crate,age:Math.random()*.04,life:3.6+Math.random()*1.2})}Tv()}function ey(e){for(let t=Cv.length-1;t>=0;t--){let n=Cv[t];if(n.age+=e,n.age>=n.life){tv.remove(n.mesh),Cv.splice(t,1);continue}n.velocity.y-=9.81*e,n.mesh.position.addScaledVector(n.velocity,e),n.mesh.rotation.x+=n.spin.x*e,n.mesh.rotation.y+=n.spin.y*e,n.mesh.rotation.z+=n.spin.z*e;let r=Math.abs(n.mesh.position.x-n.center.x)<.5&&Math.abs(n.mesh.position.z-n.center.z)<.5?1.012:.012;n.mesh.position.y<r&&(n.mesh.position.y=r,n.velocity.y<-.5?(n.velocity.y*=-.3,n.velocity.x*=.68,n.velocity.z*=.68,n.spin.multiplyScalar(.55)):(n.velocity.set(0,0,0),n.spin.set(0,0,0)));let i=n.life-n.age;if(i<.7){let e=Math.max(.001,i/.7);n.mesh.scale.setScalar(e)}}}for(let[e,{at:[t,n],bottle:r,glass:i}]of[{at:[-4,-6],bottle:[.22,.12],glass:0},{at:[3,-8],bottle:[-.18,-.2],glass:1},{at:[6,-3],bottle:[.15,-.18],glass:0},{at:[-7,2],bottle:[-.2,.18],glass:1}].entries()){let a=new K(new St(1,1,1),new tr({color:`#8a6a3c`}));a.position.set(t,.5,n),tv.add(a),cv.push(Sl(a)),lv.push(a),pv.register(a,{classification:`OBJECT`,status:`CARGO CRATE`,threat:`NONE`});let o=xv(vv[i]);o.position.set(t+r[0],1,n+r[1]),o.rotation.y=e*1.7,tv.add(o),pv.register(o,{classification:`OBJECT`,status:`GLASS BOTTLE`,threat:`NONE`},new J(0,.175,0));let s=[];o.traverse(e=>{if(e.isMesh){let t=e;lv.push(t),s.push(t)}});let c={group:o,parts:s,glass:vv[i],crate:new J(t,0,n),broken:!1};for(let e of s)Sv.set(e,c)}for(let{kind:e,at:[t,n]}of[{kind:`hostile`,at:[1,-11]},{kind:`civilian`,at:[-2.4,-12.5]}]){let r=pu(e);r.position.set(t,0,n),r.rotation.y=Math.atan2(0-t,8-n),tv.add(r),cv.push(new U().setFromCenterAndSize(new J(t,.9,n),new J(.6,1.8,.6))),r.traverse(e=>{e.isMesh&&lv.push(e)}),pv.register(r,{...su[e]},new J(0,1.3,0))}var ty=new tu({walkSpeed:u_,sprintSpeed:8,adsWalkScale:.5,jumpSpeed:4.65,gravity:9.81,eyeHeight:1.65,bound:19},new J(0,1.65,8)),ny=new R;nv.add(ny),tv.add(nv);var ry=new M(`#fff6e8`,1.6,1.4,1.4);ry.position.set(-.15,.08,-.1),nv.add(ry);var iy=.32,ay=.057;function oy(e){let t=[];e.traverse(n=>{n!==e&&(n.name===`Lamp`||n.isLight)&&t.push(n)});for(let e of t)e.removeFromParent()}function sy(e){let t=new J,n=new J(0,-1/0,0);return e.updateMatrixWorld(!0),e.traverse(e=>{let r=e;if(!r.isMesh)return;let i=r.geometry.getAttribute(`position`);for(let e=0;e<i.count;e++)t.fromBufferAttribute(i,e).applyMatrix4(r.matrixWorld),t.y>n.y&&n.copy(t)}),n}function cy(e){oy(e),e.rotation.y=-Math.PI/2,e.updateMatrixWorld(!0);let t=new U().setFromObject(e).getSize(new J);e.scale.setScalar(iy/t.z);let n=sy(e);e.position.set(-n.x,ay-n.y,-n.z)}var ly=new c_({renderer:ev.renderer,dracoDecoderPath:`/games/robocop/assets/draco/`}),uy=new R;tv.add(uy);var dy=!1,fy=!1,py=!1,my=0,hy=!1;async function gy(){let e=await ly.loadGltf(`/games/robocop/assets/models/auto9.glb`);cy(e.scene),ny.add(bu(e.scene))}async function _y(){return(await ly.loadGltf(`/games/robocop/assets/models/robocop.glb`)).scene}var vy,yy=3.65,by=yy,xy=1,Sy=1,Cy=yy,wy=new nu(cv,.16,12),Ty=new J,Ey=new J,e2=new J;function t2(e,t){if(nv.position.copy(ty.position),!dy)return;Sy=y1(Sy,xy,14,e),by=y1(by,yy,12,e);let n=Y.smootherstep(i4,0,1);Ty.copy(ty.position),Ty.y+=.02+.16*n-.66*t,Ty.addScaledVector(n6.set(1,0,0).applyAxisAngle(r6,n4),.25*t);let r=Math.min(1,nv.aspect/1.25);Ey.set(Sy*(1.05-.22*n)*r*(1-t),0,Y.lerp(Y.lerp(by,2.05,n),1.45,t)).applyQuaternion(nv.quaternion),Cy=wy.place(nv.position,Ty,Ey,e,0)}var n2=new g1(_0),r2=new Cn,i2=new d;i2.position.copy(wu);var a2=new d;a2.position.copy(wu);var o2=new d;o2.position.copy(Tu);var s2=new d;s2.position.copy(Tu);var c2=new J,l2=new J,u2=new J,d2=new q,f2=new J,p2=new J,m2=new J,h2=new J,g2=new J,_2=0,v2=!1,y2=new J,b2=new J,x2=new J(-.015,.03,0),S2=new J(0,.19,0);new Cn,new J,new J;var C2=new R;C2.name=`view-tuning-laser`,C2.visible=!1;var w2=new at;w2.setAttribute(`position`,new _n(new Float32Array(6),3));var T2=new gn(w2,new nn({color:0xff2020,transparent:!0,opacity:.9,depthTest:!1,depthWrite:!1,toneMapped:!1}));T2.frustumCulled=!1,T2.renderOrder=9;var E2=new K(new z(.015,10,8),new et({color:0xff3030,transparent:!0,opacity:.9,depthTest:!1,depthWrite:!1,toneMapped:!1}));E2.renderOrder=10,C2.add(T2,E2),tv.add(C2);var e4=new Set,t4=`auto9-fire_2`;for(let e of[`target-locked`,`scanning`,`analyzing`,t4,`auto9-fire_1`,`out-ammo-end`,`trigger-no-ammo`,`holster-mechanism`,`stomp`,`mag-out`,`mag-in`,`slide-pull-release`,`slide-release`,`slide-pull-lock`])dv.load(`/games/robocop/assets/audio/${e}.wav`,t=>{fv[e]=t});var n4=0,r4=0,i4=0,a4=!1,o4=0,s4=0,c4=0,l4=0,u4=new g0(2.55,1.65),d4,f4=new h0(48,192,td),p4,m4,h4=new af,g4=0,_4=!1,v4=!1,y4=!1;function b4(e){let t=fv[e];if(!t)return;let n=new ht(uv);n.setBuffer(t),n.setVolume(.5*(x4.volume/100)),n.play()}var x4=fm();function S4(){return x4.volume/100*(x4.servoVolume/100)*.65}var C4=new fr(uv.context,{outputGain:S4()}),w4=cr(),T4=new dr({procedural:C4},sr()),E4=new lr(T4);T4.usesEngine(`sample`)&&ur(uv.context,{outputGain:S4(),settings:w4}).then(e=>(T4.setEngine(`sample`,e),e)).catch(()=>void 0);async function e3(){}y2.toArray().forEach((e,t)=>{w0[t].textContent=`${e>=0?`+`:``}${e.toFixed(3)}`}),b2.toArray().forEach((e,t)=>{T0[t].textContent=`${e>=0?`+`:``}${e.toFixed(3)}`});function t3(){m4&&(n3.hide(),fy=!0,my=performance.now()+200,document.body.classList.add(`playing`),b0.hidden=!1,uv.context.resume(),matchMedia(`(pointer: coarse)`).matches||c1(v0))}var n3=new xm({onResume:t3,onReboot:()=>window.location.reload(),onSettingsChange:e=>{let t=e.slideOverride!==x4.slideOverride,n=e.modelViewer!==x4.modelViewer;if(x4=e,T4.setOutputGain(S4()),n&&(e.modelViewer?(d6=dy,l6=n4,u6=r4,c6=n4,dy=!0):dy=d6),t){let t=h4.override(e.slideOverride);t&&b4(t),E0.message(e.slideOverride?`SLIDE OVERRIDE // LOCKED BACK`:`SLIDE OVERRIDE // RELEASED`)}},onDebugDamage:()=>E0.takeDamage(20),onOpenServoEditor:()=>{e3()}});(function(e,t=window){let n=t=>{o1.has(t.button)&&(t.preventDefault(),t.stopImmediatePropagation(),e?.(t.button===3?`back`:`forward`))},r=e=>{o1.has(e.button)&&(e.preventDefault(),e.stopImmediatePropagation())};return t.addEventListener(`mousedown`,n,!0),t.addEventListener(`mouseup`,r,!0),t.addEventListener(`auxclick`,r,!0),()=>{t.removeEventListener(`mousedown`,n,!0),t.removeEventListener(`mouseup`,r,!0),t.removeEventListener(`auxclick`,r,!0)}})(e=>n3.mouseNavigation(e));function r3(){hy&&=!1,e4.clear(),fy=a4=!1,document.body.classList.remove(`playing`),b0.hidden=!0,x0.hidden=!0,E0.setVisible(!1),C0.hidden=!0,S0.hidden=!0,n3.showPause()}var i3=new a1;y0.addEventListener(`click`,t3),document.addEventListener(`pointerlockchange`,()=>{if(i3.armRecovery(),document.pointerLockElement===v0)py=!0,hy&&=!1,n3.hide(),fy=!0,document.body.classList.add(`playing`),b0.hidden=!1,E0.message(`LINK ESTABLISHED // SYSTEMS NOMINAL`);else{let e=py;py=!1,e&&!hy&&r3()}}),window.addEventListener(`focus`,()=>i3.armRecovery()),window.addEventListener(`keydown`,e=>{e.defaultPrevented||n3.isActive()||(hy?e.code===bp.pause&&(e.preventDefault(),hy&&(hy=!1,fy&&(document.body.classList.add(`playing`),my=performance.now()+200,uv.context.resume(),c1(v0)))):e.code===bp.scan&&fy?(e.preventDefault(),e.repeat||pv.toggle()):e.repeat||!fy||n3.isActive()||(e.code===bp.pause?document.pointerLockElement!==v0&&performance.now()>=my&&r3():(document.pointerLockElement!==v0&&(uv.context.resume(),c1(v0)),e4.add(e.code),e.code===bp.jump&&e.preventDefault(),e.code===bp.holster&&a3(),e.code===bp.reload&&o3(),e.code===bp.camera&&c3(),dy&&e.code===bp.shoulder&&(xy*=-1))))});function a3(){if(f4.reloading||l4)return;a4=!1;let e=u4.progress<.5;b4(`holster-mechanism`),u4.toggle(),E0.message(e?`WEAPON STOWED // HOLSTER LOCKED`:`WEAPON DEPLOYED // AUTO-9 READY`)}function o3(){u4.ready&&f4.reload()&&(l4=0,E0.message(`RELOAD CYCLE // MAGAZINE RELEASE`))}function s3(){u4.ready&&!f4.reloading&&(f4.rounds<=0?(b4(`trigger-no-ammo`),E0.message(`NO AMMUNITION // RELOAD REQUIRED`)):l4=_0.burst)}function c3(){x4.modelViewer||(dy=!dy)}var l3=3.4,u3=0,d3=0,f3=!1,p3=!1,m3=!1,h3=new Set,g3=[Cp.jump,Cp.aim,Cp.fire],_3=new E_({onConnect:e=>E0.message(`CONTROLLER LINKED // ${function(e){return(e.split(`(`)[0]?.trim()||`GAMEPAD`).toUpperCase().slice(0,28)}(e.id)}`),onDisconnect:()=>{E0.message(`CONTROLLER LINK LOST`),fy&&!n3.isActive()&&v3()}});function v3(){document.pointerLockElement===v0?document.exitPointerLock():r3()}function y3(e,t){if(u3=d3=0,p3=m3=!1,!_3.connected){f3=!1,h3.clear();return}if(t||!fy||hy||n3.isActive()){f3=!1;for(let e of g3)_3.pressed(e)&&h3.add(e);return}for(let e of h3)_3.pressed(e)||h3.delete(e);let n=e=>_3.pressed(e)&&!h3.has(e);if(_3.justPressed(Cp.pause)){v3();return}let r=_3.look;if(r.magnitude>0){let t=l3*(x4.padLookSpeed/100)*(1+(.55-1)*i4)/pv.magnification()*e,n=x4.invertY?-r.y:r.y;pv.override(),n4-=r.x*t,r4=Y.clamp(r4-n*t,-1.45,1.45)}u3=-_3.move.y,d3=_3.move.x,_3.justPressed(Cp.sprint)&&(f3=!f3),(_3.move.magnitude<.25||u3<=0)&&(f3=!1),p3=n(Cp.jump),m3=u4.ready&&n(Cp.aim),_3.justPressed(Cp.fire)&&s3(),_3.justPressed(Cp.reload)&&o3(),_3.justPressed(Cp.holster)&&a3(),_3.justPressed(Cp.scan)&&pv.toggle(),_3.justPressed(Cp.camera)&&c3(),dy&&(_3.justPressed(Cp.shoulder)&&(xy*=-1),_3.justPressed(Cp.zoomIn)&&(yy=Y.clamp(yy-.25,3,5)),_3.justPressed(Cp.zoomOut)&&(yy=Y.clamp(yy+.25,3,5)))}window.addEventListener(`wheel`,e=>{dy&&fy&&!n3.isActive()&&!hy&&(yy=Y.clamp(yy+Math.sign(e.deltaY)*.25,3,5))}),window.addEventListener(`keyup`,e=>e4.delete(e.code)),window.addEventListener(`mousedown`,e=>{!fy||n3.isActive()||hy||(document.pointerLockElement===v0?u4.ready&&(e.button===Sp.aim&&(a4=!0),e.button===Sp.fire&&s3()):e.target===v0&&(uv.context.resume(),c1(v0)))}),window.addEventListener(`mouseup`,e=>{e.button===Sp.aim&&(a4=!1)}),window.addEventListener(`mousemove`,e=>{if(!fy||n3.isActive()||hy)return;let t=i3.filter(e.movementX,e.movementY);if(!t)return;let n=.002*(x4.sensitivity/100)*(1+(.55-1)*i4)/pv.magnification(),r=x4.invertY?-t.y:t.y;(t.x||r)&&pv.override(),n4-=t.x*n,r4=Math.max(-1.45,Math.min(1.45,r4-r*n))});var b3=new f1({buttons:wp,enabled:()=>fy&&!hy&&!n3.isActive()});b3.root.id=`touch-controls`,b3.root.classList.add(`touch-layout`),function(e=window){let t={capture:!0,passive:!0};e.addEventListener(`keydown`,()=>tm(`keyboard`),t),e.addEventListener(`wheel`,()=>tm(`keyboard`),t),e.addEventListener(`pointerdown`,e=>{e.pointerType===`touch`||e.pointerType===`pen`?tm(`touch`):e.pointerType===`mouse`&&tm(`keyboard`)},t)}();var x3=matchMedia(`(pointer: coarse)`).matches,S3=0,C3=0,w3=!1,T3=!1,E3=!1;window.addEventListener(`pointerdown`,e=>{e.pointerType===`touch`?x3=!0:e.pointerType===`mouse`&&(x3=!1)},{capture:!0});function e6(e){let t=x3&&fy&&!hy&&!n3.isActive();if(document.body.classList.toggle(`touch-ui`,x3),b3.setVisible(t),b3.update(),S3=C3=0,w3=T3=E3=!1,!t||e)return;let{dx:n,dy:r}=b3.consumeLook();if(n||r){let e=3/Math.max(innerWidth,innerHeight)*x4.sensitivity/100*(1+(.55-1)*i4)/pv.magnification(),t=r*(x4.invertY?-1:1);pv.override(),n4-=n*e,r4=Y.clamp(r4-t*e,-1.45,1.45)}S3=-b3.move.y,C3=b3.move.x,w3=b3.move.magnitude>Tp.magnitude&&S3>Tp.forward,T3=b3.pressed(`jump`),(b3.justPressed(`fire`)||b3.pressed(`fire`)&&l4===0&&s4<=0&&f4.rounds>0)&&s3(),u4.ready||b3.setToggled(`aim`,!1),E3=b3.toggled(`aim`),b3.justPressed(`reload`)&&o3(),b3.justPressed(`holster`)&&a3(),b3.justPressed(`camera`)&&c3(),b3.justPressed(`scan`)&&pv.toggle(),b3.setToggled(`scan`,pv.active),b3.justPressed(`pause`)&&(b3.reset(!0),v3())}window.addEventListener(`resize`,()=>{nv.aspect=innerWidth/innerHeight,nv.updateProjectionMatrix()});var t6=new J(.13,-.04,-.51),n6=new J,r6=new J(0,1,0),i6=0,a6=0,o6=0,s6=0,c6=0,l6=0,u6=0,d6=!1,f6=Y.degToRad(60),p6={headSpeed:0,torsoSpeed:0,adsSpeed:0,armSpeed:0};ev.start(e=>{let t=n3.isActive();_3.poll(),_3.active&&tm(`controller`),n3.update(),y3(e,t),e6(t),u4.update(e);let n=u4.progress,r=Y.smoothstep,i=dy?r(n,0,.46)*(1-r(n,.79,1)):0,a=!dy&&n>=.46&&n<.995;if(f4.update(e),g4=f4.progress,y4&&!f4.reloading&&h4.locked&&!x4.slideOverride){let e=h4.trigger(`release`);e&&b4(e),E0.message(`SLIDE RELEASED // WEAPON READY`)}y4=f4.reloading,f4.reloading?(!_4&&g4>=.16&&(_4=!0,b4(`mag-out`),E0.message(`MAGAZINE EJECTED // INSERTING FRESH MAG`)),!v4&&g4>=.38&&(v4=!0,b4(`mag-in`),E0.message(`MAGAZINE SEATED // WEAPON READY`))):v4=_4=!1;let o=cd(g4),s=a4||m3||E3;i4=b1(i4,s&&!f4.reloading,e,14);let c=+!!e4.has(bp.forward)-!!e4.has(bp.back),l=+!!e4.has(bp.right)-!!e4.has(bp.left),u=Y.clamp(c+u3+S3,-1,1),d=Y.clamp(l+d3+C3,-1,1);ty.update(e,{forward:u,strafe:d,sprint:e4.has(bp.sprint)||f3||w3,jump:e4.has(bp.jump)||p3||T3,aiming:s,yaw:n4},cv),dy&&(r4=Y.clamp(r4,-1.12,.95));let f=n4+n2.aimYaw.x,p=r4+n2.aimPitch.x;nv.rotation.set(Y.lerp(p,-.18,i),f+1.1*i,n2.roll.x,`YXZ`),t2(e,i),uy.position.set(ty.position.x,ty.position.y-ty.settings.eyeHeight,ty.position.z);let m=Math.atan2(Math.sin(n4-c6),Math.cos(n4-c6));u>0&&(c6+=m*Math.min(1,e*2.5),m=Math.atan2(Math.sin(n4-c6),Math.cos(n4-c6))),Math.abs(m)>f6&&(c6=n4-Math.sign(m)*f6,m=Math.sign(m)*f6),uy.rotation.y=c6+Math.PI,m=Math.atan2(Math.sin(n4-c6),Math.cos(n4-c6)),uy.visible=a||dy&&Cy>.65||!1;{let{x:t,z:r}=ty.velocity;c4=0,vy?.(e,-t*Math.sin(n4)-r*Math.cos(n4),t*Math.cos(n4)-r*Math.sin(n4),ty.onGround,r4+n2.aimPitch.x,n2.weaponPitch.x,o,c4,n,m,dy?i4:0)}ny.visible=!dy&&n<.46,ry.visible=!dy&&!a;let h=!1;if(s4-=e,l4>0&&s4<=0&&!f4.reloading){if(!f4.fire())l4=0,b4(`trigger-no-ammo`),E0.message(`NO AMMUNITION // RELOAD REQUIRED`);else{if(--l4,nv.updateMatrixWorld(),function(e,t,n,r){let i=Math.cos(r);e.origin.copy(t),e.direction.set(-Math.sin(n)*i,Math.sin(r),-Math.cos(n)*i)}(r2.ray,nv.position,n4+n2.aimYaw.x,r4+n2.aimPitch.x),dy){let e=T1(r2,[lv]);e?e2.copy(e.hit.point):r2.ray.at(100,e2),r2.ray.origin.copy(ty.position),r2.ray.lookAt(e2)}w1(r2.ray.direction,pv.locked?0:function(e,t,n,r,i){let a=Math.min(n/Math.max(r,1e-4),1),o=e.hip+e.moving*a+i;return Math.min(o*(1+(e.adsMultiplier-1)*t),e.max)}(_0.spread,i4,ty.speed,u_,o4),n4+n2.aimYaw.x);let e=T1(r2,[lv]);if(e){e.hit.face?(e.hit.object.updateWorldMatrix(!0,!1),d2.getNormalMatrix(e.hit.object.matrixWorld),u2.copy(e.hit.face.normal).applyMatrix3(d2).normalize()):u2.copy(r2.ray.direction).negate();let t=Sv.get(e.hit.object);t?Ev(t,r2.ray.direction):av.add(e.hit.point,u2),l2.copy(e.hit.point)}else r2.ray.at(70,l2);h=!0,_2+=1;let t=Math.max(1,Math.round(x4.tracerFrequency));v2=x4.tracerEnabled&&_2%t===0,n2.fire(i4),h4.fire(f4.rounds===0),o4=function(e,t,n){return Math.min(e+(1+-.65*n)*t.perShot,t.max)}(o4,_0.spread,i4),b4(t4),x4.padRumble&&_3.connected&&_3.vibrate(70,.55,.3),f4.rounds===10&&E0.message(`LOW AMMUNITION // 10 ROUNDS REMAINING`),f4.rounds===0&&(b4(`out-ammo-end`),l4=0,E0.message(`MAGAZINE EMPTY // RELOAD REQUIRED`)),s4=l4>0?_0.fireInterval:_0.burstDelay}}n2.update(e),ov.update(e),ey(e),sv.update(e),o4=y1(o4,0,9,e);let g=dy?55-12*Y.smootherstep(i4,0,1):75+-25*i4;nv.fov=Y.radToDeg(2*Math.atan(Math.tan(Y.degToRad(g)/2)/pv.magnification())),nv.updateProjectionMatrix();let _=n4+n2.aimYaw.x,v=r4+n2.aimPitch.x;nv.rotation.set(Y.lerp(v,-.18,i),_+1.1*i,n2.roll.x,`YXZ`),ny.position.set(.16+i4*-.1534,-.105+i4*.051,-.36+i4*.02+n2.weaponBack.x),ny.position.x-=.035*o.tilt,ny.position.y+=.12*o.tilt+.012*o.seat,ny.position.z-=.045*o.tilt,ny.rotation.set(n2.weaponPitch.x+.32*o.tilt,-.16+i4*.16+.55*o.tilt,-.55*o.tilt,`YXZ`);let y=r(n,0,.1);if(ny.position.lerp(t6,y),ny.position.y-=.32*r(n,.36,.5),ny.rotation.y+=1.06*y,ny.rotation.x+=.42*y,!dy){let e=1-i4;ny.position.x+=x2.x*e,ny.position.y+=x2.y*e,ny.position.z+=x2.z*e,ny.rotation.x+=S2.x*e,ny.rotation.y+=S2.y*e,ny.rotation.z+=S2.z*e}if(C0.hidden=!0,S0.hidden=!0,C2.visible=!1,a&&(nv.position.set(1.01,-.53,.31).applyAxisAngle(r6,n4).add(ty.position),nv.rotation.set(-.39,n4+1.16,0,`YXZ`)),d4?.(n,h,e),h){let e=dy?a2:i2;e.updateWorldMatrix(!0,!1),e.getWorldPosition(c2),v2&&=(ov.spawn(c2,l2,{length:x4.tracerLength,thickness:x4.tracerThickness*5e-4,opacity:x4.tracerOpacity/100}),!1),m2.set(1,0,0).applyQuaternion(nv.quaternion),h2.set(0,1,0).applyQuaternion(nv.quaternion),g2.set(0,0,1).applyQuaternion(nv.quaternion);let t=dy?s2:o2;t.updateWorldMatrix(!0,!1),t.getWorldPosition(f2).addScaledVector(m2,.012),p2.copy(m2).multiplyScalar(1.6+Math.random()*.5).addScaledVector(h2,1.1+Math.random()*.5).addScaledVector(g2,.15+Math.random()*.3),sv.spawn(f2,p2)}p4?.(g4),h4.update(e),m4?.(h4.position),E0.update(e),E0.setVisible(fy&&!dy&&x4.hudOverlay),E0.setScale(x4.hudScale/100,x4.hudMargin/100),x0.hidden=!fy||!dy;let b=u4.stored?`STOWED`:f4.reloading?`RELOADING`:f4.rounds<=0?`EMPTY`:`READY`;E0.setAmmo(f4.rounds,f4.reserve,b,_0.burst>1?`BURST-${_0.burst}`:`AUTO`),E0.setScanState(pv.hudState),b0.classList.toggle(`ads`,!u4.ready||!dy&&i4>.85&&!pv.locked),b0.classList.toggle(`locked`,pv.locked),x0.textContent=u4.stored?`H - DRAW`:f4.reloading?`RELOADING`:`${f4.rounds} / ${f4.reserve}`,b0.style.transform=`translate(-50%, -50%) scale(${1-(dy?.32*i4:0)})`;{let t=Math.max(e,1e-4),n=n2.weaponPitch.x+c4*.35+o.tilt*.9+y*.5;if(fy&&!n3.isActive()){let e=n4-i6,r=r4-a6,i=Math.hypot(ty.velocity.x,ty.velocity.z)>.12;p6.headSpeed=Math.hypot(e,r)/t,p6.torsoSpeed=i||dy?Math.abs(e)/t:0,p6.adsSpeed=Math.abs(i4-o6)/t,p6.armSpeed=Math.abs(n-s6)/t}else p6.headSpeed=0,p6.torsoSpeed=0,p6.adsSpeed=0,p6.armSpeed=0;i6=n4,a6=r4,o6=i4,s6=n,E4.update(e,p6),T4.update(e)}let x=pv.update(e,nv,fy&&!hy&&!n3.isActive()&&u4.ready&&!0,x4.volume/100);n4+=x.x,r4=Y.clamp(r4+x.y,-1.45,1.45),ev.renderer.render(tv,nv)}),n3.showLoading(`Loading...`),y0.hidden=!0;try{let[,e]=await Promise.all([gy(),_y()]),t=ny.children[0].clone();vy=__(e,t,()=>b4(`stomp`));let n=v_(e,t.parent);g_(e),ny.add(n),p4=ld(ny,n,[ny.children[0],t]),m4=of([ny.children[0],t]);let r=xu(ny.children[0]),i=xu(t);r.add(i2,o2),i.add(a2,s2);let a=Cu(e,i);gu(e);let o=Eu(r),s=Eu(i);d4=(e,t,n)=>{r.rotation.x=i.rotation.x=4*Math.PI*Y.smoothstep(e,.085,.385),a(e),o(t&&!dy,n),s(t&&dy,n)},uy.add(e),n3.showReady()}catch(e){console.error(e),n3.showError(`Could not load the models`)}