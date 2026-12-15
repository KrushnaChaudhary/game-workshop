(()=>{"use strict";const qh=(()=>{/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const di={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Vi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},wn=0,On=1,Ln=2,ei=3,Ki=0,Tt=1,pi=2,Me=3,Ke=0,Ct=1,Ie=2,Ce=0,Se=1,cr=2,An=3,Dn=4,Gi=5,en=100,jt=101,rt=102,ri=103,Wr=104,Ri=200,yn=201,En=202,je=203,Le=204,Wn=205,K=206,pt=207,Ee=208,Ji=209,jn=210,ze=211,Xn=212,as=213,Un=214,xn=0,ke=1,Ui=2,$n=3,se=4,Zt=5,nt=6,V=7,Mn=0,Tn=1,ai=2,Bn=0,Us=1,vs=2,mi=3,bt=4,Gt=5,oe=6,Ut=7,$t="attached",be="detached",Ve=300,De=301,Je=302,gi=303,nn=304,oi=306,Kn=1e3,Cn=1001,ni=1002,hn=1003,Pn=1004,os=1004,qn=1005,Ue=1005,pe=1006,li=1007,Ni=1007,sn=1008,Yn=1008,Ht=1009,ls=1010,Pi=1011,Qi=1012,bi=1013,We=1014,xi=1015,Hi=1016,Fi=1017,Hs=1018,ci=1020,Pt=35902,ne=1021,me=1022,Nt=1023,Ge=1024,ie=1025,xe=1026,rn=1027,an=1028,zn=1029,$e=1030,_i=1031,wi=1032,Wi=1033,Ai=33776,Ws=33777,ji=33778,br=33779,Xr=35840,nr=35841,In=35842,ir=35843,ys=36196,vi=37492,wr=37496,cs=37808,xa=37809,sr=37810,Ar=37811,Er=37812,Ms=37813,Tr=37814,L=37815,et=37816,At=37817,St=37818,Qt=37819,Fe=37820,kn=37821,Ii=36492,Ei=36494,Oi=36495,un=36283,$i=36284,Xs=36285,hs=36286,us=2200,Ns=2201,fs=2202,rr=2300,Cr=2301,hr=2302,Xi=2400,Ss=2401,bs=2402,qi=2500,Uo=2501,No=0,qs=1,Yh=2,Fs=3200,Fo=3201,Zh=3202,ws=3203,Os=0,Rr=1,Ys="",Bi="srgb",Bs="srgb-linear",_a="display-p3",ur="display-p3-linear",zs="linear",Nn="srgb",Zs="rec709",va="p3",ya=0,ks=7680,ts=7681,qr=7682,Cd=7683,ac=34055,Kh=34056,Oo=5386,oc=512,Jh=513,As=514,io=515,lc=516,cc=517,hc=518,Yr=519,Bo=512,zo=513,ko=514,so=515,uc=516,Pr=517,Vo=518,fc=519,Ma=35044,x=35048,E=35040,D=35045,O=35049,F=35041,W=35046,Q=35050,yt=35042,mt="100",Xe="300 es",le=2e3,qe=2001;class _e{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Vn=1234567;const Jn=Math.PI/180,on=180/Math.PI;function Gn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ve[s&255]+ve[s>>8&255]+ve[s>>16&255]+ve[s>>24&255]+"-"+ve[t&255]+ve[t>>8&255]+"-"+ve[t>>16&15|64]+ve[t>>24&255]+"-"+ve[e&63|128]+ve[e>>8&255]+"-"+ve[e>>16&255]+ve[e>>24&255]+ve[n&255]+ve[n>>8&255]+ve[n>>16&255]+ve[n>>24&255]).toLowerCase()}function Ft(s,t,e){return Math.max(t,Math.min(e,s))}function Qn(s,t){return(s%t+t)%t}function es(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function ro(s,t,e){return s!==t?(e-s)/(t-s):0}function Ir(s,t,e){return(1-e)*s+e*t}function Sa(s,t,e,n){return Ir(s,t,1-Math.exp(-e*n))}function Es(s,t=1){return t-Math.abs(Qn(s,t*2)-t)}function Go(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function ba(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function dc(s,t){return s+Math.floor(Math.random()*(t-s+1))}function pc(s,t){return s+Math.random()*(t-s)}function mc(s){return s*(.5-Math.random())}function gc(s){s!==void 0&&(Vn=s);let t=Vn+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ho(s){return s*Jn}function xc(s){return s*on}function _c(s){return(s&s-1)===0&&s!==0}function wa(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Ks(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function vc(s,t,e,n,i){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),m=a((n-t)/2);switch(i){case"XYX":s.set(o*h,l*u,l*f,o*c);break;case"YZY":s.set(l*f,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*f,o*h,o*c);break;case"XZX":s.set(o*h,l*m,l*d,o*c);break;case"YXY":s.set(l*d,o*h,l*m,o*c);break;case"ZYZ":s.set(l*m,l*d,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Li(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Oe(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const i_={DEG2RAD:Jn,RAD2DEG:on,generateUUID:Gn,clamp:Ft,euclideanModulo:Qn,mapLinear:es,inverseLerp:ro,lerp:Ir,damp:Sa,pingpong:Es,smoothstep:Go,smootherstep:ba,randInt:dc,randFloat:pc,randFloatSpread:mc,seededRandom:gc,degToRad:Ho,radToDeg:xc,isPowerOfTwo:_c,ceilPowerOfTwo:wa,floorPowerOfTwo:Ks,setQuaternionFromProperEuler:vc,normalize:Oe,denormalize:Li};class ct{constructor(t=0,e=0){ct.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ft(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class He{constructor(t,e,n,i,r,a,o,l,c){He.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],_=i[0],g=i[3],p=i[6],M=i[1],v=i[4],S=i[7],N=i[2],T=i[5],C=i[8];return r[0]=a*_+o*M+l*N,r[3]=a*g+o*v+l*T,r[6]=a*p+o*S+l*C,r[1]=c*_+h*M+u*N,r[4]=c*g+h*v+u*T,r[7]=c*p+h*S+u*C,r[2]=f*_+d*M+m*N,r[5]=f*g+d*v+m*T,r[8]=f*p+d*S+m*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,m=e*u+n*f+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=u*_,t[1]=(i*c-h*n)*_,t[2]=(o*n-i*a)*_,t[3]=f*_,t[4]=(h*e-i*l)*_,t[5]=(i*r-o*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(yc.makeScale(t,e)),this}rotate(t){return this.premultiply(yc.makeRotation(-t)),this}translate(t,e){return this.premultiply(yc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const yc=new He;function Qh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}const Rd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function Aa(s,t){return new Rd[s](t)}function ao(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Pd(){const s=ao("canvas");return s.style.display="block",s}const jh={};function Wo(s){s in jh||(jh[s]=!0,console.warn(s))}function Id(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Ld(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Dd(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const $h=new He().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),tu=new He().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),oo={[Bs]:{transfer:zs,primaries:Zs,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s,fromReference:s=>s},[Bi]:{transfer:Nn,primaries:Zs,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[ur]:{transfer:zs,primaries:va,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.applyMatrix3(tu),fromReference:s=>s.applyMatrix3($h)},[_a]:{transfer:Nn,primaries:va,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.convertSRGBToLinear().applyMatrix3(tu),fromReference:s=>s.applyMatrix3($h).convertLinearToSRGB()}},Ud=new Set([Bs,ur]),_n={enabled:!0,_workingColorSpace:Bs,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!Ud.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;const n=oo[t].toReference,i=oo[e].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return oo[s].primaries},getTransfer:function(s){return s===Ys?zs:oo[s].transfer},getLuminanceCoefficients:function(s,t=this._workingColorSpace){return s.fromArray(oo[t].luminanceCoefficients)}};function Ea(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Mc(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Ta;class Nd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ta===void 0&&(Ta=ao("canvas")),Ta.width=t.width,Ta.height=t.height;const n=Ta.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ta}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ao("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Ea(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ea(e[n]/255)*255):e[n]=Ea(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Fd=0;class Ca{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=Gn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Sc(i[a].image)):r.push(Sc(i[a]))}else r=Sc(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Sc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Nd.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Od=0;class hi extends _e{constructor(t=hi.DEFAULT_IMAGE,e=hi.DEFAULT_MAPPING,n=Cn,i=Cn,r=pe,a=sn,o=Nt,l=Ht,c=hi.DEFAULT_ANISOTROPY,h=Ys){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=Gn(),this.name="",this.source=new Ca(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ve)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Kn:t.x=t.x-Math.floor(t.x);break;case Cn:t.x=t.x<0?0:1;break;case ni:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Kn:t.y=t.y-Math.floor(t.y);break;case Cn:t.y=t.y<0?0:1;break;case ni:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}hi.DEFAULT_IMAGE=null,hi.DEFAULT_MAPPING=Ve,hi.DEFAULT_ANISOTROPY=1;class fn{constructor(t=0,e=0,n=0,i=1){fn.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(c+1)/2,S=(d+1)/2,N=(p+1)/2,T=(h+f)/4,C=(u+_)/4,U=(m+g)/4;return v>S&&v>N?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=T/n,r=C/n):S>N?S<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(S),n=T/i,r=U/i):N<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(N),n=C/r,i=U/r),this.set(n,i,r,e),this}let M=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(u-_)/M,this.z=(f-h)/M,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Bd extends _e{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new fn(0,0,t,e),this.scissorTest=!1,this.viewport=new fn(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new hi(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Ca(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Js extends Bd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class bc extends hi{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=hn,this.minFilter=hn,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class s_ extends Js{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new bc(null,t,e,n),this.texture.isRenderTargetTexture=!0}}class eu extends hi{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=hn,this.minFilter=hn,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class r_ extends Js{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new eu(null,t,e,n),this.texture.isRenderTargetTexture=!0}}class ds{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const f=r[a+0],d=r[a+1],m=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=_;return}if(u!==_||l!==f||c!==d||h!==m){let g=1-o;const p=l*f+c*d+h*m+u*_,M=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){const N=Math.sqrt(v),T=Math.atan2(N,p*M);g=Math.sin(g*T)/N,o=Math.sin(o*T)/N}const S=o*M;if(l=l*g+f*S,c=c*g+d*S,h=h*g+m*S,u=u*g+_*S,g===1-o){const N=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=N,c*=N,h*=N,u*=N}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-o*d,t[e+2]=c*m+h*d+o*f-l*u,t[e+3]=h*m-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),f=l(n/2),d=l(i/2),m=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-i)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ft(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,n=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nu.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return wc.copy(this).projectOnVector(t),this.sub(wc)}reflect(t){return this.sub(wc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ft(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const wc=new P,nu=new ds;class ps{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Qs.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Qs.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Qs.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Qs):Qs.fromBufferAttribute(r,a),Qs.applyMatrix4(t.matrixWorld),this.expandByPoint(Qs);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xo.copy(n.boundingBox)),Xo.applyMatrix4(t.matrixWorld),this.union(Xo)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Qs),Qs.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(lo),qo.subVectors(this.max,lo),Ra.subVectors(t.a,lo),Pa.subVectors(t.b,lo),Ia.subVectors(t.c,lo),Lr.subVectors(Pa,Ra),Dr.subVectors(Ia,Pa),Zr.subVectors(Ra,Ia);let e=[0,-Lr.z,Lr.y,0,-Dr.z,Dr.y,0,-Zr.z,Zr.y,Lr.z,0,-Lr.x,Dr.z,0,-Dr.x,Zr.z,0,-Zr.x,-Lr.y,Lr.x,0,-Dr.y,Dr.x,0,-Zr.y,Zr.x,0];return!Ac(e,Ra,Pa,Ia,qo)||(e=[1,0,0,0,1,0,0,0,1],!Ac(e,Ra,Pa,Ia,qo))?!1:(Yo.crossVectors(Lr,Dr),e=[Yo.x,Yo.y,Yo.z],Ac(e,Ra,Pa,Ia,qo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qs).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qs).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const fr=[new P,new P,new P,new P,new P,new P,new P,new P],Qs=new P,Xo=new ps,Ra=new P,Pa=new P,Ia=new P,Lr=new P,Dr=new P,Zr=new P,lo=new P,qo=new P,Yo=new P,Kr=new P;function Ac(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Kr.fromArray(s,r);const o=i.x*Math.abs(Kr.x)+i.y*Math.abs(Kr.y)+i.z*Math.abs(Kr.z),l=t.dot(Kr),c=e.dot(Kr),h=n.dot(Kr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const zd=new ps,co=new P,Ec=new P;class ns{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):zd.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;co.subVectors(t,this.center);const e=co.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(co,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ec.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(co.copy(t.center).add(Ec)),this.expandByPoint(co.copy(t.center).sub(Ec))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const dr=new P,Tc=new P,Zo=new P,Ur=new P,Cc=new P,Ko=new P,Rc=new P;class ho{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,dr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=dr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(dr.copy(this.origin).addScaledVector(this.direction,e),dr.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Tc.copy(t).add(e).multiplyScalar(.5),Zo.copy(e).sub(t).normalize(),Ur.copy(this.origin).sub(Tc);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Zo),o=Ur.dot(this.direction),l=-Ur.dot(Zo),c=Ur.lengthSq(),h=Math.abs(1-a*a);let u,f,d,m;if(h>0)if(u=a*l-o,f=a*o-l,m=r*h,u>=0)if(f>=-m)if(f<=m){const _=1/h;u*=_,f*=_,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Tc).addScaledVector(Zo,f),d}intersectSphere(t,e){dr.subVectors(t.center,this.origin);const n=dr.dot(this.direction),i=dr.dot(dr)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,dr)!==null}intersectTriangle(t,e,n,i,r){Cc.subVectors(e,t),Ko.subVectors(n,t),Rc.crossVectors(Cc,Ko);let a=this.direction.dot(Rc),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ur.subVectors(this.origin,t);const l=o*this.direction.dot(Ko.crossVectors(Ur,Ko));if(l<0)return null;const c=o*this.direction.dot(Cc.cross(Ur));if(c<0||l+c>a)return null;const h=-o*Ur.dot(Rc);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ge{constructor(t,e,n,i,r,a,o,l,c,h,u,f,d,m,_,g){ge.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,u,f,d,m,_,g)}set(t,e,n,i,r,a,o,l,c,h,u,f,d,m,_,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ge().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/La.setFromMatrixColumn(t,0).length(),r=1/La.setFromMatrixColumn(t,1).length(),a=1/La.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*h,d=a*u,m=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-_*c,e[9]=-o*l,e[2]=_-f*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,m=c*h,_=c*u;e[0]=f+_*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-m,e[6]=_+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,m=c*h,_=c*u;e[0]=f-_*o,e[4]=-a*u,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*h,e[9]=_-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*h,d=a*u,m=o*h,_=o*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,d=a*c,m=o*l,_=o*c;e[0]=l*h,e[4]=_-f*u,e[8]=m*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-_*u}else if(t.order==="XZY"){const f=a*l,d=a*c,m=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=a*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=o*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(kd,t,Vd)}lookAt(t,e,n){const i=this.elements;return Ts.subVectors(t,e),Ts.lengthSq()===0&&(Ts.z=1),Ts.normalize(),Nr.crossVectors(n,Ts),Nr.lengthSq()===0&&(Math.abs(n.z)===1?Ts.x+=1e-4:Ts.z+=1e-4,Ts.normalize(),Nr.crossVectors(n,Ts)),Nr.normalize(),Jo.crossVectors(Ts,Nr),i[0]=Nr.x,i[4]=Jo.x,i[8]=Ts.x,i[1]=Nr.y,i[5]=Jo.y,i[9]=Ts.y,i[2]=Nr.z,i[6]=Jo.z,i[10]=Ts.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],_=n[6],g=n[10],p=n[14],M=n[3],v=n[7],S=n[11],N=n[15],T=i[0],C=i[4],U=i[8],j=i[12],y=i[1],w=i[5],J=i[9],Y=i[13],tt=i[2],dt=i[6],q=i[10],xt=i[14],st=i[3],Bt=i[7],Vt=i[11],Wt=i[15];return r[0]=a*T+o*y+l*tt+c*st,r[4]=a*C+o*w+l*dt+c*Bt,r[8]=a*U+o*J+l*q+c*Vt,r[12]=a*j+o*Y+l*xt+c*Wt,r[1]=h*T+u*y+f*tt+d*st,r[5]=h*C+u*w+f*dt+d*Bt,r[9]=h*U+u*J+f*q+d*Vt,r[13]=h*j+u*Y+f*xt+d*Wt,r[2]=m*T+_*y+g*tt+p*st,r[6]=m*C+_*w+g*dt+p*Bt,r[10]=m*U+_*J+g*q+p*Vt,r[14]=m*j+_*Y+g*xt+p*Wt,r[3]=M*T+v*y+S*tt+N*st,r[7]=M*C+v*w+S*dt+N*Bt,r[11]=M*U+v*J+S*q+N*Vt,r[15]=M*j+v*Y+S*xt+N*Wt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+r*l*u-i*c*u-r*o*f+n*c*f+i*o*d-n*l*d)+_*(+e*l*d-e*c*f+r*a*f-i*a*d+i*c*h-r*l*h)+g*(+e*c*u-e*o*d-r*a*u+n*a*d+r*o*h-n*c*h)+p*(-i*o*h-e*l*u+e*o*f+i*a*u-n*a*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],_=t[13],g=t[14],p=t[15],M=u*g*c-_*f*c+_*l*d-o*g*d-u*l*p+o*f*p,v=m*f*c-h*g*c-m*l*d+a*g*d+h*l*p-a*f*p,S=h*_*c-m*u*c+m*o*d-a*_*d-h*o*p+a*u*p,N=m*u*l-h*_*l-m*o*f+a*_*f+h*o*g-a*u*g,T=e*M+n*v+i*S+r*N;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/T;return t[0]=M*C,t[1]=(_*f*r-u*g*r-_*i*d+n*g*d+u*i*p-n*f*p)*C,t[2]=(o*g*r-_*l*r+_*i*c-n*g*c-o*i*p+n*l*p)*C,t[3]=(u*l*r-o*f*r-u*i*c+n*f*c+o*i*d-n*l*d)*C,t[4]=v*C,t[5]=(h*g*r-m*f*r+m*i*d-e*g*d-h*i*p+e*f*p)*C,t[6]=(m*l*r-a*g*r-m*i*c+e*g*c+a*i*p-e*l*p)*C,t[7]=(a*f*r-h*l*r+h*i*c-e*f*c-a*i*d+e*l*d)*C,t[8]=S*C,t[9]=(m*u*r-h*_*r-m*n*d+e*_*d+h*n*p-e*u*p)*C,t[10]=(a*_*r-m*o*r+m*n*c-e*_*c-a*n*p+e*o*p)*C,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*d-e*o*d)*C,t[12]=N*C,t[13]=(h*_*i-m*u*i+m*n*f-e*_*f-h*n*g+e*u*g)*C,t[14]=(m*o*i-a*_*i-m*n*l+e*_*l+a*n*g-e*o*g)*C,t[15]=(a*u*i-h*o*i+h*n*l-e*u*l-a*n*f+e*o*f)*C,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,m=r*u,_=a*h,g=a*u,p=o*u,M=l*c,v=l*h,S=l*u,N=n.x,T=n.y,C=n.z;return i[0]=(1-(_+p))*N,i[1]=(d+S)*N,i[2]=(m-v)*N,i[3]=0,i[4]=(d-S)*T,i[5]=(1-(f+p))*T,i[6]=(g+M)*T,i[7]=0,i[8]=(m+v)*C,i[9]=(g-M)*C,i[10]=(1-(f+_))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=La.set(i[0],i[1],i[2]).length();const a=La.set(i[4],i[5],i[6]).length(),o=La.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],js.copy(this);const c=1/r,h=1/a,u=1/o;return js.elements[0]*=c,js.elements[1]*=c,js.elements[2]*=c,js.elements[4]*=h,js.elements[5]*=h,js.elements[6]*=h,js.elements[8]*=u,js.elements[9]*=u,js.elements[10]*=u,e.setFromRotationMatrix(js),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=le){const l=this.elements,c=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i);let d,m;if(o===le)d=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===qe)d=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=le){const l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(a-r),f=(e+t)*c,d=(n+i)*h;let m,_;if(o===le)m=(a+r)*u,_=-2*u;else if(o===qe)m=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=_,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const La=new P,js=new ge,kd=new P(0,0,0),Vd=new P(1,1,1),Nr=new P,Jo=new P,Ts=new P,iu=new ge,su=new ds;class Cs{constructor(t=0,e=0,n=0,i=Cs.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ft(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ft(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return iu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(iu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return su.setFromEuler(this),this.setFromQuaternion(su,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Cs.DEFAULT_ORDER="XYZ";class Pc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Gd=0;const ru=new P,Da=new ds,pr=new ge,Qo=new P,uo=new P,Hd=new P,Wd=new ds,au=new P(1,0,0),ou=new P(0,1,0),lu=new P(0,0,1),cu={type:"added"},Xd={type:"removed"},Ua={type:"childadded",child:null},Ic={type:"childremoved",child:null};class dn extends _e{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=Gn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=dn.DEFAULT_UP.clone();const t=new P,e=new Cs,n=new ds,i=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ge},normalMatrix:{value:new He}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=dn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Da.setFromAxisAngle(t,e),this.quaternion.multiply(Da),this}rotateOnWorldAxis(t,e){return Da.setFromAxisAngle(t,e),this.quaternion.premultiply(Da),this}rotateX(t){return this.rotateOnAxis(au,t)}rotateY(t){return this.rotateOnAxis(ou,t)}rotateZ(t){return this.rotateOnAxis(lu,t)}translateOnAxis(t,e){return ru.copy(t).applyQuaternion(this.quaternion),this.position.add(ru.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(au,t)}translateY(t){return this.translateOnAxis(ou,t)}translateZ(t){return this.translateOnAxis(lu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(pr.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qo.copy(t):Qo.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),uo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pr.lookAt(uo,Qo,this.up):pr.lookAt(Qo,uo,this.up),this.quaternion.setFromRotationMatrix(pr),i&&(pr.extractRotation(i.matrixWorld),Da.setFromRotationMatrix(pr),this.quaternion.premultiply(Da.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(cu),Ua.child=t,this.dispatchEvent(Ua),Ua.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xd),Ic.child=t,this.dispatchEvent(Ic),Ic.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),pr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),pr.multiply(t.parent.matrixWorld)),t.applyMatrix4(pr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(cu),Ua.child=t,this.dispatchEvent(Ua),Ua.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,t,Hd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,Wd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}dn.DEFAULT_UP=new P(0,1,0),dn.DEFAULT_MATRIX_AUTO_UPDATE=!0,dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const $s=new P,mr=new P,Lc=new P,gr=new P,Na=new P,Fa=new P,hu=new P,Dc=new P,Uc=new P,Nc=new P,Fc=new fn,Oc=new fn,Bc=new fn;class Rs{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),$s.subVectors(t,e),i.cross($s);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){$s.subVectors(i,e),mr.subVectors(n,e),Lc.subVectors(t,e);const a=$s.dot($s),o=$s.dot(mr),l=$s.dot(Lc),c=mr.dot(mr),h=mr.dot(Lc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-o*h)*f,m=(a*h-o*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,gr)===null?!1:gr.x>=0&&gr.y>=0&&gr.x+gr.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,gr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gr.x),l.addScaledVector(a,gr.y),l.addScaledVector(o,gr.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Fc.setScalar(0),Oc.setScalar(0),Bc.setScalar(0),Fc.fromBufferAttribute(t,e),Oc.fromBufferAttribute(t,n),Bc.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Fc,r.x),a.addScaledVector(Oc,r.y),a.addScaledVector(Bc,r.z),a}static isFrontFacing(t,e,n,i){return $s.subVectors(n,e),mr.subVectors(t,e),$s.cross(mr).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $s.subVectors(this.c,this.b),mr.subVectors(this.a,this.b),$s.cross(mr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(.3333333333333333)}getNormal(t){return Rs.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Rs.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return Rs.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return Rs.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Rs.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;Na.subVectors(i,n),Fa.subVectors(r,n),Dc.subVectors(t,n);const l=Na.dot(Dc),c=Fa.dot(Dc);if(l<=0&&c<=0)return e.copy(n);Uc.subVectors(t,i);const h=Na.dot(Uc),u=Fa.dot(Uc);if(h>=0&&u<=h)return e.copy(i);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Na,a);Nc.subVectors(t,r);const d=Na.dot(Nc),m=Fa.dot(Nc);if(m>=0&&d<=m)return e.copy(r);const _=d*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Fa,o);const g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return hu.subVectors(r,i),o=(u-h)/(u-h+(d-m)),e.copy(i).addScaledVector(hu,o);const p=1/(g+_+f);return a=_*p,o=f*p,e.copy(n).addScaledVector(Na,a).addScaledVector(Fa,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const uu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fr={h:0,s:0,l:0},jo={h:0,s:0,l:0};function zc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<.16666666666666666?s+(t-s)*6*e:e<.5?t:e<.6666666666666666?s+(t-s)*6*(.6666666666666666-e):s}class Ot{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Bi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_n.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=_n.workingColorSpace){return this.r=t,this.g=e,this.b=n,_n.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=_n.workingColorSpace){if(t=Qn(t,1),e=Ft(e,0,1),n=Ft(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=zc(a,r,t+.3333333333333333),this.g=zc(a,r,t),this.b=zc(a,r,t-.3333333333333333)}return _n.toWorkingColorSpace(this,i),this}setStyle(t,e=Bi){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Bi){const n=uu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ea(t.r),this.g=Ea(t.g),this.b=Ea(t.b),this}copyLinearToSRGB(t){return this.r=Mc(t.r),this.g=Mc(t.g),this.b=Mc(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Bi){return _n.fromWorkingColorSpace(Yi.copy(this),t),Math.round(Ft(Yi.r*255,0,255))*65536+Math.round(Ft(Yi.g*255,0,255))*256+Math.round(Ft(Yi.b*255,0,255))}getHexString(t=Bi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_n.workingColorSpace){_n.fromWorkingColorSpace(Yi.copy(this),e);const n=Yi.r,i=Yi.g,r=Yi.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=_n.workingColorSpace){return _n.fromWorkingColorSpace(Yi.copy(this),e),t.r=Yi.r,t.g=Yi.g,t.b=Yi.b,t}getStyle(t=Bi){_n.fromWorkingColorSpace(Yi.copy(this),t);const e=Yi.r,n=Yi.g,i=Yi.b;return t!==Bi?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Fr),this.setHSL(Fr.h+t,Fr.s+e,Fr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Fr),t.getHSL(jo);const n=Ir(Fr.h,jo.h,e),i=Ir(Fr.s,jo.s,e),r=Ir(Fr.l,jo.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Yi=new Ot;Ot.NAMES=uu;let qd=0;class is extends _e{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=Gn(),this.name="",this.type="Material",this.blending=Se,this.side=Ke,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Le,this.blendDst=Wn,this.blendEquation=en,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=$n,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yr,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ks,this.stencilZFail=ks,this.stencilZPass=ks,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Se&&(n.blending=this.blending),this.side!==Ke&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Le&&(n.blendSrc=this.blendSrc),this.blendDst!==Wn&&(n.blendDst=this.blendDst),this.blendEquation!==en&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==$n&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yr&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ks&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ks&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ks&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Or extends is{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cs,this.combine=Mn,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const xr=Yd();function Yd(){const s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}const r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}function ms(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=Ft(s,-65504,65504),xr.floatView[0]=s;const t=xr.uint32View[0],e=t>>23&511;return xr.baseTable[e]+((t&8388607)>>xr.shiftTable[e])}function fo(s){const t=s>>10;return xr.uint32View[0]=xr.mantissaTable[xr.offsetTable[t]+(s&1023)]+xr.exponentTable[t],xr.floatView[0]}const a_={toHalfFloat:ms,fromHalfFloat:fo},yi=new P,$o=new ct;class Fn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ma,this.updateRanges=[],this.gpuType=xi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)$o.fromBufferAttribute(this,e),$o.applyMatrix3(t),this.setXY(e,$o.x,$o.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)yi.fromBufferAttribute(this,e),yi.applyMatrix3(t),this.setXYZ(e,yi.x,yi.y,yi.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)yi.fromBufferAttribute(this,e),yi.applyMatrix4(t),this.setXYZ(e,yi.x,yi.y,yi.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)yi.fromBufferAttribute(this,e),yi.applyNormalMatrix(t),this.setXYZ(e,yi.x,yi.y,yi.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)yi.fromBufferAttribute(this,e),yi.transformDirection(t),this.setXYZ(e,yi.x,yi.y,yi.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Li(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Oe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Li(e,this.array)),e}setX(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Li(e,this.array)),e}setY(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Li(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Li(e,this.array)),e}setW(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),i=Oe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),i=Oe(i,this.array),r=Oe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ma&&(t.usage=this.usage),t}}class o_ extends Fn{constructor(t,e,n){super(new Int8Array(t),e,n)}}class l_ extends Fn{constructor(t,e,n){super(new Uint8Array(t),e,n)}}class c_ extends Fn{constructor(t,e,n){super(new Uint8ClampedArray(t),e,n)}}class h_ extends Fn{constructor(t,e,n){super(new Int16Array(t),e,n)}}class fu extends Fn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class u_ extends Fn{constructor(t,e,n){super(new Int32Array(t),e,n)}}class du extends Fn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class f_ extends Fn{constructor(t,e,n){super(new Uint16Array(t),e,n),this.isFloat16BufferAttribute=!0}getX(t){let e=fo(this.array[t*this.itemSize]);return this.normalized&&(e=Li(e,this.array)),e}setX(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize]=ms(e),this}getY(t){let e=fo(this.array[t*this.itemSize+1]);return this.normalized&&(e=Li(e,this.array)),e}setY(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+1]=ms(e),this}getZ(t){let e=fo(this.array[t*this.itemSize+2]);return this.normalized&&(e=Li(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+2]=ms(e),this}getW(t){let e=fo(this.array[t*this.itemSize+3]);return this.normalized&&(e=Li(e,this.array)),e}setW(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+3]=ms(e),this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array)),this.array[t+0]=ms(e),this.array[t+1]=ms(n),this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),i=Oe(i,this.array)),this.array[t+0]=ms(e),this.array[t+1]=ms(n),this.array[t+2]=ms(i),this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),i=Oe(i,this.array),r=Oe(r,this.array)),this.array[t+0]=ms(e),this.array[t+1]=ms(n),this.array[t+2]=ms(i),this.array[t+3]=ms(r),this}}class re extends Fn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Zd=0;const Vs=new ge,kc=new dn,Oa=new P,Ps=new ps,po=new ps,Di=new P;class Ye extends _e{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=Gn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qh(t)?du:fu)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new He().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Vs.makeRotationFromQuaternion(t),this.applyMatrix4(Vs),this}rotateX(t){return Vs.makeRotationX(t),this.applyMatrix4(Vs),this}rotateY(t){return Vs.makeRotationY(t),this.applyMatrix4(Vs),this}rotateZ(t){return Vs.makeRotationZ(t),this.applyMatrix4(Vs),this}translate(t,e,n){return Vs.makeTranslation(t,e,n),this.applyMatrix4(Vs),this}scale(t,e,n){return Vs.makeScale(t,e,n),this.applyMatrix4(Vs),this}lookAt(t){return kc.lookAt(t),kc.updateMatrix(),this.applyMatrix4(kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oa).negate(),this.translate(Oa.x,Oa.y,Oa.z),this}setFromPoints(t){const e=[];for(let n=0,i=t.length;n<i;n++){const r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new re(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ps);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];Ps.setFromBufferAttribute(r),this.morphTargetsRelative?(Di.addVectors(this.boundingBox.min,Ps.min),this.boundingBox.expandByPoint(Di),Di.addVectors(this.boundingBox.max,Ps.max),this.boundingBox.expandByPoint(Di)):(this.boundingBox.expandByPoint(Ps.min),this.boundingBox.expandByPoint(Ps.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ns);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const n=this.boundingSphere.center;if(Ps.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];po.setFromBufferAttribute(o),this.morphTargetsRelative?(Di.addVectors(Ps.min,po.min),Ps.expandByPoint(Di),Di.addVectors(Ps.max,po.max),Ps.expandByPoint(Di)):(Ps.expandByPoint(po.min),Ps.expandByPoint(po.max))}Ps.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Di.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Di));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Di.fromBufferAttribute(o,c),l&&(Oa.fromBufferAttribute(t,c),Di.add(Oa)),i=Math.max(i,n.distanceToSquared(Di))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Fn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let U=0;U<n.count;U++)o[U]=new P,l[U]=new P;const c=new P,h=new P,u=new P,f=new ct,d=new ct,m=new ct,_=new P,g=new P;function p(U,j,y){c.fromBufferAttribute(n,U),h.fromBufferAttribute(n,j),u.fromBufferAttribute(n,y),f.fromBufferAttribute(r,U),d.fromBufferAttribute(r,j),m.fromBufferAttribute(r,y),h.sub(c),u.sub(c),d.sub(f),m.sub(f);const w=1/(d.x*m.y-m.x*d.y);isFinite(w)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(w),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(w),o[U].add(_),o[j].add(_),o[y].add(_),l[U].add(g),l[j].add(g),l[y].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let U=0,j=M.length;U<j;++U){const y=M[U],w=y.start,J=y.count;for(let Y=w,tt=w+J;Y<tt;Y+=3)p(t.getX(Y+0),t.getX(Y+1),t.getX(Y+2))}const v=new P,S=new P,N=new P,T=new P;function C(U){N.fromBufferAttribute(i,U),T.copy(N);const j=o[U];v.copy(j),v.sub(N.multiplyScalar(N.dot(j))).normalize(),S.crossVectors(T,j);const w=S.dot(l[U])<0?-1:1;a.setXYZW(U,v.x,v.y,v.z,w)}for(let U=0,j=M.length;U<j;++U){const y=M[U],w=y.start,J=y.count;for(let Y=w,tt=w+J;Y<tt;Y+=3)C(t.getX(Y+0)),C(t.getX(Y+1)),C(t.getX(Y+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Fn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let f=0,d=t.count;f<d;f+=3){const m=t.getX(f+0),_=t.getX(f+1),g=t.getX(f+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Di.fromBufferAttribute(t,e),Di.normalize(),t.setXYZ(e,Di.x,Di.y,Di.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let d=0,m=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new Fn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ye,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const pu=new ge,Jr=new ho,tl=new ns,mu=new P,el=new P,nl=new P,il=new P,Vc=new P,sl=new P,gu=new P,rl=new P;class Mi extends dn{constructor(t=new Ye,e=new Or){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(r&&o){sl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(Vc.fromBufferAttribute(u,t),a?sl.addScaledVector(Vc,h):sl.addScaledVector(Vc.sub(e),h))}e.add(sl)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),tl.copy(n.boundingSphere),tl.applyMatrix4(r),Jr.copy(t.ray).recast(t.near),!(tl.containsPoint(Jr.origin)===!1&&(Jr.intersectSphere(tl,mu)===null||Jr.origin.distanceToSquared(mu)>(t.far-t.near)**2))&&(pu.copy(r).invert(),Jr.copy(t.ray).applyMatrix4(pu),!(n.boundingBox!==null&&Jr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Jr)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=f.length;m<_;m++){const g=f[m],p=a[g.materialIndex],M=Math.max(g.start,d.start),v=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let S=M,N=v;S<N;S+=3){const T=o.getX(S),C=o.getX(S+1),U=o.getX(S+2);i=al(this,p,t,n,c,h,u,T,C,U),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){const M=o.getX(g),v=o.getX(g+1),S=o.getX(g+2);i=al(this,a,t,n,c,h,u,M,v,S),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=f.length;m<_;m++){const g=f[m],p=a[g.materialIndex],M=Math.max(g.start,d.start),v=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let S=M,N=v;S<N;S+=3){const T=S,C=S+1,U=S+2;i=al(this,p,t,n,c,h,u,T,C,U),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){const M=g,v=g+1,S=g+2;i=al(this,a,t,n,c,h,u,M,v,S),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function Kd(s,t,e,n,i,r,a,o){let l;if(t.side===Ct?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===Ke,o),l===null)return null;rl.copy(o),rl.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(rl);return c<e.near||c>e.far?null:{distance:c,point:rl.clone(),object:s}}function al(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,el),s.getVertexPosition(l,nl),s.getVertexPosition(c,il);const h=Kd(s,t,e,n,el,nl,il,gu);if(h){const u=new P;Rs.getBarycoord(gu,el,nl,il,u),i&&(h.uv=Rs.getInterpolatedAttribute(i,o,l,c,u,new ct)),r&&(h.uv1=Rs.getInterpolatedAttribute(r,o,l,c,u,new ct)),a&&(h.normal=Rs.getInterpolatedAttribute(a,o,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new P,materialIndex:0};Rs.getNormal(el,nl,il,f.normal),h.face=f,h.barycoord=u}return h}class Qr extends Ye{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let f=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,i,a,2),m("x","z","y",1,-1,t,n,-e,i,a,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(u,2));function m(_,g,p,M,v,S,N,T,C,U,j){const y=S/C,w=N/U,J=S/2,Y=N/2,tt=T/2,dt=C+1,q=U+1;let xt=0,st=0;const Bt=new P;for(let Vt=0;Vt<q;Vt++){const Wt=Vt*w-Y;for(let tn=0;tn<dt;tn++){const gn=tn*y-J;Bt[_]=gn*M,Bt[g]=Wt*v,Bt[p]=tt,c.push(Bt.x,Bt.y,Bt.z),Bt[_]=0,Bt[g]=0,Bt[p]=T>0?1:-1,h.push(Bt.x,Bt.y,Bt.z),u.push(tn/C),u.push(1-Vt/U),xt+=1}}for(let Vt=0;Vt<U;Vt++)for(let Wt=0;Wt<C;Wt++){const tn=f+Wt+dt*Vt,gn=f+Wt+dt*(Vt+1),at=f+(Wt+1)+dt*(Vt+1),_t=f+(Wt+1)+dt*Vt;l.push(tn,gn,_t),l.push(gn,at,_t),st+=6}o.addGroup(d,st,j),d+=st,f+=xt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qr(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ba(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function ss(s){const t={};for(let e=0;e<s.length;e++){const n=Ba(s[e]);for(const i in n)t[i]=n[i]}return t}function Jd(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function xu(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_n.workingColorSpace}const Qd={clone:Ba,merge:ss};var jd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$d=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class tr extends is{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jd,this.fragmentShader=$d,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ba(t.uniforms),this.uniformsGroups=Jd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Gc extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=le}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Br=new P,_u=new ct,vu=new ct;class zi extends Gc{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=on*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Jn*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return on*2*Math.atan(Math.tan(Jn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Br.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Br.x,Br.y).multiplyScalar(-t/Br.z),Br.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Br.x,Br.y).multiplyScalar(-t/Br.z)}getViewSize(t,e){return this.getViewBounds(t,_u,vu),e.subVectors(vu,_u)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Jn*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const za=-90,ka=1;class tp extends dn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new zi(za,ka,t,e);i.layers=this.layers,this.add(i);const r=new zi(za,ka,t,e);r.layers=this.layers,this.add(r);const a=new zi(za,ka,t,e);a.layers=this.layers,this.add(a);const o=new zi(za,ka,t,e);o.layers=this.layers,this.add(o);const l=new zi(za,ka,t,e);l.layers=this.layers,this.add(l);const c=new zi(za,ka,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===le)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===qe)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class ol extends hi{constructor(t,e,n,i,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:De,super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ep extends Js{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ol(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:pe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Qr(5,5,5),r=new tr({name:"CubemapFromEquirect",uniforms:Ba(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ct,blending:Ce});r.uniforms.tEquirect.value=e;const a=new Mi(i,r),o=e.minFilter;return e.minFilter===sn&&(e.minFilter=pe),new tp(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}const Hc=new P,np=new P,ip=new He;class jr{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Hc.subVectors(n,e).cross(np.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Hc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||ip.getNormalMatrix(t),i=this.coplanarPoint(Hc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const $r=new ns,ll=new P;class cl{constructor(t=new jr,e=new jr,n=new jr,i=new jr,r=new jr,a=new jr){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=le){const n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],f=i[7],d=i[8],m=i[9],_=i[10],g=i[11],p=i[12],M=i[13],v=i[14],S=i[15];if(n[0].setComponents(l-r,f-c,g-d,S-p).normalize(),n[1].setComponents(l+r,f+c,g+d,S+p).normalize(),n[2].setComponents(l+a,f+h,g+m,S+M).normalize(),n[3].setComponents(l-a,f-h,g-m,S-M).normalize(),n[4].setComponents(l-o,f-u,g-_,S-v).normalize(),e===le)n[5].setComponents(l+o,f+u,g+_,S+v).normalize();else if(e===qe)n[5].setComponents(o,u,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$r.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$r.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($r)}intersectsSprite(t){return $r.center.set(0,0,0),$r.radius=.7071067811865476,$r.applyMatrix4(t.matrixWorld),this.intersectsSphere($r)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(ll.x=i.normal.x>0?t.max.x:t.min.x,ll.y=i.normal.y>0?t.max.y:t.min.y,ll.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ll)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function yu(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function sp(s){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){const m=u[f],_=u[d];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){const _=u[d];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}class Va extends Ye{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,f=e/l,d=[],m=[],_=[],g=[];for(let p=0;p<h;p++){const M=p*f-a;for(let v=0;v<c;v++){const S=v*u-r;m.push(S,-M,0),_.push(0,0,1),g.push(v/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){const v=M+c*p,S=M+c*(p+1),N=M+1+c*(p+1),T=M+1+c*p;d.push(v,S,T),d.push(S,N,T)}this.setIndex(d),this.setAttribute("position",new re(m,3)),this.setAttribute("normal",new re(_,3)),this.setAttribute("uv",new re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Va(t.width,t.height,t.widthSegments,t.heightSegments)}}var rp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ap=`#ifdef USE_ALPHAHASH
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
#endif`,op=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,up=`#ifdef USE_AOMAP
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
#endif`,fp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dp=`#ifdef USE_BATCHING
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
#endif`,pp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_p=`#ifdef USE_IRIDESCENCE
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
#endif`,vp=`#ifdef USE_BUMPMAP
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
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ap=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ep=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Tp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Cp=`#define PI 3.141592653589793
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
} // validated`,Rp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Pp=`vec3 transformedNormal = objectNormal;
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
#endif`,Ip=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Up=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Np="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fp=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Op=`#ifdef USE_ENVMAP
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
#endif`,Bp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zp=`#ifdef USE_ENVMAP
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
#endif`,kp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vp=`#ifdef USE_ENVMAP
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
#endif`,Gp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qp=`#ifdef USE_GRADIENTMAP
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
}`,Yp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jp=`uniform bool receiveShadow;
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
#endif`,Qp=`#ifdef USE_ENVMAP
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
#endif`,jp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nm=`PhysicalMaterial material;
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
#endif`,im=`struct PhysicalMaterial {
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
}`,sm=`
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
#endif`,rm=`#if defined( RE_IndirectDiffuse )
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
#endif`,am=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,om=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,um=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pm=`#if defined( USE_POINTS_UV )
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
#endif`,mm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_m=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ym=`#ifdef USE_MORPHTARGETS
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
#endif`,Mm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Em=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Tm=`#ifdef USE_NORMALMAP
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
#endif`,Cm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Im=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Um=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Om=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,Vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hm=`float getShadowMask() {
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
}`,Wm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xm=`#ifdef USE_SKINNING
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
#endif`,qm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ym=`#ifdef USE_SKINNING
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
#endif`,Zm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Km=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jm=`#ifdef USE_TRANSMISSION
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
#endif`,$m=`#ifdef USE_TRANSMISSION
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
#endif`,t0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ze={alphahash_fragment:rp,alphahash_pars_fragment:ap,alphamap_fragment:op,alphamap_pars_fragment:lp,alphatest_fragment:cp,alphatest_pars_fragment:hp,aomap_fragment:up,aomap_pars_fragment:fp,batching_pars_vertex:dp,batching_vertex:pp,begin_vertex:mp,beginnormal_vertex:gp,bsdfs:xp,iridescence_fragment:_p,bumpmap_pars_fragment:vp,clipping_planes_fragment:yp,clipping_planes_pars_fragment:Mp,clipping_planes_pars_vertex:Sp,clipping_planes_vertex:bp,color_fragment:wp,color_pars_fragment:Ap,color_pars_vertex:Ep,color_vertex:Tp,common:Cp,cube_uv_reflection_fragment:Rp,defaultnormal_vertex:Pp,displacementmap_pars_vertex:Ip,displacementmap_vertex:Lp,emissivemap_fragment:Dp,emissivemap_pars_fragment:Up,colorspace_fragment:Np,colorspace_pars_fragment:Fp,envmap_fragment:Op,envmap_common_pars_fragment:Bp,envmap_pars_fragment:zp,envmap_pars_vertex:kp,envmap_physical_pars_fragment:Qp,envmap_vertex:Vp,fog_vertex:Gp,fog_pars_vertex:Hp,fog_fragment:Wp,fog_pars_fragment:Xp,gradientmap_pars_fragment:qp,lightmap_pars_fragment:Yp,lights_lambert_fragment:Zp,lights_lambert_pars_fragment:Kp,lights_pars_begin:Jp,lights_toon_fragment:jp,lights_toon_pars_fragment:$p,lights_phong_fragment:tm,lights_phong_pars_fragment:em,lights_physical_fragment:nm,lights_physical_pars_fragment:im,lights_fragment_begin:sm,lights_fragment_maps:rm,lights_fragment_end:am,logdepthbuf_fragment:om,logdepthbuf_pars_fragment:lm,logdepthbuf_pars_vertex:cm,logdepthbuf_vertex:hm,map_fragment:um,map_pars_fragment:fm,map_particle_fragment:dm,map_particle_pars_fragment:pm,metalnessmap_fragment:mm,metalnessmap_pars_fragment:gm,morphinstance_vertex:xm,morphcolor_vertex:_m,morphnormal_vertex:vm,morphtarget_pars_vertex:ym,morphtarget_vertex:Mm,normal_fragment_begin:Sm,normal_fragment_maps:bm,normal_pars_fragment:wm,normal_pars_vertex:Am,normal_vertex:Em,normalmap_pars_fragment:Tm,clearcoat_normal_fragment_begin:Cm,clearcoat_normal_fragment_maps:Rm,clearcoat_pars_fragment:Pm,iridescence_pars_fragment:Im,opaque_fragment:Lm,packing:Dm,premultiplied_alpha_fragment:Um,project_vertex:Nm,dithering_fragment:Fm,dithering_pars_fragment:Om,roughnessmap_fragment:Bm,roughnessmap_pars_fragment:zm,shadowmap_pars_fragment:km,shadowmap_pars_vertex:Vm,shadowmap_vertex:Gm,shadowmask_pars_fragment:Hm,skinbase_vertex:Wm,skinning_pars_vertex:Xm,skinning_vertex:qm,skinnormal_vertex:Ym,specularmap_fragment:Zm,specularmap_pars_fragment:Km,tonemapping_fragment:Jm,tonemapping_pars_fragment:Qm,transmission_fragment:jm,transmission_pars_fragment:$m,uv_pars_fragment:t0,uv_pars_vertex:e0,uv_vertex:n0,worldpos_vertex:i0,background_vert:`varying vec2 vUv;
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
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
}`},It={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},ar={basic:{uniforms:ss([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:ss([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:ss([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:ss([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:ss([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:ss([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:ss([It.points,It.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:ss([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:ss([It.common,It.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:ss([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:ss([It.sprite,It.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:ss([It.common,It.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:ss([It.lights,It.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};ar.physical={uniforms:ss([ar.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};const hl={r:0,b:0,g:0},ta=new Cs,s0=new ge;function r0(s,t,e,n,i,r,a){const o=new Ot(0);let l=r===!0?0:1,c,h,u=null,f=0,d=null;function m(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function _(M){let v=!1;const S=m(M);S===null?p(o,l):S&&S.isColor&&(p(S,1),v=!0);const N=s.xr.getEnvironmentBlendMode();N==="additive"?n.buffers.color.setClear(0,0,0,1,a):N==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(M,v){const S=m(v);S&&(S.isCubeTexture||S.mapping===oi)?(h===void 0&&(h=new Mi(new Qr(1,1,1),new tr({name:"BackgroundCubeMaterial",uniforms:Ba(ar.backgroundCube.uniforms),vertexShader:ar.backgroundCube.vertexShader,fragmentShader:ar.backgroundCube.fragmentShader,side:Ct,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(N,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ta.copy(v.backgroundRotation),ta.x*=-1,ta.y*=-1,ta.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ta.y*=-1,ta.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(s0.makeRotationFromEuler(ta)),h.material.toneMapped=_n.getTransfer(S.colorSpace)!==Nn,(u!==S||f!==S.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=S,f=S.version,d=s.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Mi(new Va(2,2),new tr({name:"BackgroundMaterial",uniforms:Ba(ar.background.uniforms),vertexShader:ar.background.vertexShader,fragmentShader:ar.background.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=_n.getTransfer(S.colorSpace)!==Nn,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=S,f=S.version,d=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,v){M.getRGB(hl,xu(s)),n.buffers.color.setClear(hl.r,hl.g,hl.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(M,v=1){o.set(M),l=v,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(o,l)},render:_,addToRenderList:g}}function a0(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,a=!1;function o(y,w,J,Y,tt){let dt=!1;const q=u(Y,J,w);r!==q&&(r=q,c(r.object)),dt=d(y,Y,J,tt),dt&&m(y,Y,J,tt),tt!==null&&t.update(tt,s.ELEMENT_ARRAY_BUFFER),(dt||a)&&(a=!1,S(y,w,J,Y),tt!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(tt).buffer))}function l(){return s.createVertexArray()}function c(y){return s.bindVertexArray(y)}function h(y){return s.deleteVertexArray(y)}function u(y,w,J){const Y=J.wireframe===!0;let tt=n[y.id];tt===void 0&&(tt={},n[y.id]=tt);let dt=tt[w.id];dt===void 0&&(dt={},tt[w.id]=dt);let q=dt[Y];return q===void 0&&(q=f(l()),dt[Y]=q),q}function f(y){const w=[],J=[],Y=[];for(let tt=0;tt<e;tt++)w[tt]=0,J[tt]=0,Y[tt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:J,attributeDivisors:Y,object:y,attributes:{},index:null}}function d(y,w,J,Y){const tt=r.attributes,dt=w.attributes;let q=0;const xt=J.getAttributes();for(const st in xt)if(xt[st].location>=0){const Vt=tt[st];let Wt=dt[st];if(Wt===void 0&&(st==="instanceMatrix"&&y.instanceMatrix&&(Wt=y.instanceMatrix),st==="instanceColor"&&y.instanceColor&&(Wt=y.instanceColor)),Vt===void 0||Vt.attribute!==Wt||Wt&&Vt.data!==Wt.data)return!0;q++}return r.attributesNum!==q||r.index!==Y}function m(y,w,J,Y){const tt={},dt=w.attributes;let q=0;const xt=J.getAttributes();for(const st in xt)if(xt[st].location>=0){let Vt=dt[st];Vt===void 0&&(st==="instanceMatrix"&&y.instanceMatrix&&(Vt=y.instanceMatrix),st==="instanceColor"&&y.instanceColor&&(Vt=y.instanceColor));const Wt={};Wt.attribute=Vt,Vt&&Vt.data&&(Wt.data=Vt.data),tt[st]=Wt,q++}r.attributes=tt,r.attributesNum=q,r.index=Y}function _(){const y=r.newAttributes;for(let w=0,J=y.length;w<J;w++)y[w]=0}function g(y){p(y,0)}function p(y,w){const J=r.newAttributes,Y=r.enabledAttributes,tt=r.attributeDivisors;J[y]=1,Y[y]===0&&(s.enableVertexAttribArray(y),Y[y]=1),tt[y]!==w&&(s.vertexAttribDivisor(y,w),tt[y]=w)}function M(){const y=r.newAttributes,w=r.enabledAttributes;for(let J=0,Y=w.length;J<Y;J++)w[J]!==y[J]&&(s.disableVertexAttribArray(J),w[J]=0)}function v(y,w,J,Y,tt,dt,q){q===!0?s.vertexAttribIPointer(y,w,J,tt,dt):s.vertexAttribPointer(y,w,J,Y,tt,dt)}function S(y,w,J,Y){_();const tt=Y.attributes,dt=J.getAttributes(),q=w.defaultAttributeValues;for(const xt in dt){const st=dt[xt];if(st.location>=0){let Bt=tt[xt];if(Bt===void 0&&(xt==="instanceMatrix"&&y.instanceMatrix&&(Bt=y.instanceMatrix),xt==="instanceColor"&&y.instanceColor&&(Bt=y.instanceColor)),Bt!==void 0){const Vt=Bt.normalized,Wt=Bt.itemSize,tn=t.get(Bt);if(tn===void 0)continue;const gn=tn.buffer,at=tn.type,_t=tn.bytesPerElement,te=at===s.INT||at===s.UNSIGNED_INT||Bt.gpuType===bi;if(Bt.isInterleavedBufferAttribute){const Dt=Bt.data,we=Dt.stride,ye=Bt.offset;if(Dt.isInstancedInterleavedBuffer){for(let Ne=0;Ne<st.locationSize;Ne++)p(st.location+Ne,Dt.meshPerAttribute);y.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=Dt.meshPerAttribute*Dt.count)}else for(let Ne=0;Ne<st.locationSize;Ne++)g(st.location+Ne);s.bindBuffer(s.ARRAY_BUFFER,gn);for(let Ne=0;Ne<st.locationSize;Ne++)v(st.location+Ne,Wt/st.locationSize,at,Vt,we*_t,(ye+Wt/st.locationSize*Ne)*_t,te)}else{if(Bt.isInstancedBufferAttribute){for(let Dt=0;Dt<st.locationSize;Dt++)p(st.location+Dt,Bt.meshPerAttribute);y.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=Bt.meshPerAttribute*Bt.count)}else for(let Dt=0;Dt<st.locationSize;Dt++)g(st.location+Dt);s.bindBuffer(s.ARRAY_BUFFER,gn);for(let Dt=0;Dt<st.locationSize;Dt++)v(st.location+Dt,Wt/st.locationSize,at,Vt,Wt*_t,Wt/st.locationSize*Dt*_t,te)}}else if(q!==void 0){const Vt=q[xt];if(Vt!==void 0)switch(Vt.length){case 2:s.vertexAttrib2fv(st.location,Vt);break;case 3:s.vertexAttrib3fv(st.location,Vt);break;case 4:s.vertexAttrib4fv(st.location,Vt);break;default:s.vertexAttrib1fv(st.location,Vt)}}}}M()}function N(){U();for(const y in n){const w=n[y];for(const J in w){const Y=w[J];for(const tt in Y)h(Y[tt].object),delete Y[tt];delete w[J]}delete n[y]}}function T(y){if(n[y.id]===void 0)return;const w=n[y.id];for(const J in w){const Y=w[J];for(const tt in Y)h(Y[tt].object),delete Y[tt];delete w[J]}delete n[y.id]}function C(y){for(const w in n){const J=n[w];if(J[y.id]===void 0)continue;const Y=J[y.id];for(const tt in Y)h(Y[tt].object),delete Y[tt];delete J[y.id]}}function U(){j(),a=!0,r!==i&&(r=i,c(r.object))}function j(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:U,resetDefaultState:j,dispose:N,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:g,disableUnusedAttributes:M}}function o0(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)a(c[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let m=0;for(let _=0;_<u;_++)m+=h[_];for(let _=0;_<f.length;_++)e.update(m,n,f[_])}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function l0(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(C){return!(C!==Nt&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const U=C===Hi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Ht&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==xi&&!U)}function l(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(f===!0){const C=t.get("EXT_clip_control");C.clipControlEXT(C.LOWER_LEFT_EXT,C.ZERO_TO_ONE_EXT)}const d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),S=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),N=m>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:S,vertexTextures:N,maxSamples:T}}function c0(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new jr,o=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!i||m===null||m.length===0||r&&!g)r?h(null):c();else{const M=r?0:n,v=M*4;let S=p.clippingState||null;l.value=S,S=h(m,f,v,d);for(let N=0;N!==v;++N)S[N]=e[N];p.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){const _=u!==null?u.length:0;let g=null;if(_!==0){if(g=l.value,m!==!0||g===null){const p=d+_*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,S=d;v!==_;++v,S+=4)a.copy(u[v]).applyMatrix4(M,o),a.normal.toArray(g,S),g[S+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function h0(s){let t=new WeakMap;function e(a,o){return o===gi?a.mapping=De:o===nn&&(a.mapping=Je),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===gi||o===nn)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new ep(l.height);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Wc extends Gc{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Ga=4,Mu=[.125,.215,.35,.446,.526,.582],ea=20,Xc=new Wc,Su=new Ot;let qc=null,Yc=0,Zc=0,Kc=!1;const na=(1+Math.sqrt(5))/2,Ha=1/na,bu=[new P(-na,Ha,0),new P(na,Ha,0),new P(-Ha,0,na),new P(Ha,0,na),new P(0,na,-Ha),new P(0,na,Ha),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)];class wu{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){qc=this._renderer.getRenderTarget(),Yc=this._renderer.getActiveCubeFace(),Zc=this._renderer.getActiveMipmapLevel(),Kc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Eu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(qc,Yc,Zc),this._renderer.xr.enabled=Kc,t.scissorTest=!1,ul(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===De||t.mapping===Je?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),qc=this._renderer.getRenderTarget(),Yc=this._renderer.getActiveCubeFace(),Zc=this._renderer.getActiveMipmapLevel(),Kc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:pe,minFilter:pe,generateMipmaps:!1,type:Hi,format:Nt,colorSpace:Bs,depthBuffer:!1},i=Au(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Au(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=u0(r)),this._blurMaterial=f0(r,t,e)}return i}_compileMaterial(t){const e=new Mi(this._lodPlanes[0],t);this._renderer.compile(e,Xc)}_sceneToCubeUV(t,e,n,i){const o=new zi(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Su),h.toneMapping=Bn,h.autoClear=!1;const d=new Or({name:"PMREM.Background",side:Ct,depthWrite:!1,depthTest:!1}),m=new Mi(new Qr,d);let _=!1;const g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,_=!0):(d.color.copy(Su),_=!0);for(let p=0;p<6;p++){const M=p%3;M===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):M===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const v=this._cubeSize;ul(i,M*v,p>2?v:0,v,v),h.setRenderTarget(i),_&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===De||t.mapping===Je;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Eu());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new Mi(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;ul(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Xc)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=bu[(i-r-1)%bu.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Mi(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ea-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):ea;g>ea&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ea}`);const p=[];let M=0;for(let C=0;C<ea;++C){const U=C/_,j=Math.exp(-U*U/2);p.push(j),C===0?M+=j:C<g&&(M+=2*j)}for(let C=0;C<p.length;C++)p[C]=p[C]/M;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:v}=this;f.dTheta.value=m,f.mipInt.value=v-n;const S=this._sizeLods[i],N=3*S*(i>v-Ga?i-v+Ga:0),T=4*(this._cubeSize-S);ul(e,N,T,3*S,2*S),l.setRenderTarget(e),l.render(u,Xc)}}function u0(s){const t=[],e=[],n=[];let i=s;const r=s-Ga+1+Mu.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);e.push(o);let l=1/o;a>s-Ga?l=Mu[a-s+Ga-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,_=3,g=2,p=1,M=new Float32Array(_*m*d),v=new Float32Array(g*m*d),S=new Float32Array(p*m*d);for(let T=0;T<d;T++){const C=T%3*2/3-1,U=T>2?0:-1,j=[C,U,0,C+2/3,U,0,C+2/3,U+1,0,C,U,0,C+2/3,U+1,0,C,U+1,0];M.set(j,_*m*T),v.set(f,g*m*T);const y=[T,T,T,T,T,T];S.set(y,p*m*T)}const N=new Ye;N.setAttribute("position",new Fn(M,_)),N.setAttribute("uv",new Fn(v,g)),N.setAttribute("faceIndex",new Fn(S,p)),t.push(N),i>Ga&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Au(s,t,e){const n=new Js(s,t,e);return n.texture.mapping=oi,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ul(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function f0(s,t,e){const n=new Float32Array(ea),i=new P(0,1,0);return new tr({name:"SphericalGaussianBlur",defines:{n:ea,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Jc(),fragmentShader:`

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
		`,blending:Ce,depthTest:!1,depthWrite:!1})}function Eu(){return new tr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jc(),fragmentShader:`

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
		`,blending:Ce,depthTest:!1,depthWrite:!1})}function Tu(){return new tr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ce,depthTest:!1,depthWrite:!1})}function Jc(){return`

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
	`}function d0(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===gi||l===nn,h=l===De||l===Je;if(c||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new wu(s)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return c&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new wu(s)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function p0(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Wo("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function m0(s,t,e,n){const i={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const m in f.attributes)t.remove(f.attributes[m]);for(const m in f.morphAttributes){const _=f.morphAttributes[m];for(let g=0,p=_.length;g<p;g++)t.remove(_[g])}f.removeEventListener("dispose",a),delete i[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const m in f)t.update(f[m],s.ARRAY_BUFFER);const d=u.morphAttributes;for(const m in d){const _=d[m];for(let g=0,p=_.length;g<p;g++)t.update(_[g],s.ARRAY_BUFFER)}}function c(u){const f=[],d=u.index,m=u.attributes.position;let _=0;if(d!==null){const M=d.array;_=d.version;for(let v=0,S=M.length;v<S;v+=3){const N=M[v+0],T=M[v+1],C=M[v+2];f.push(N,T,T,C,C,N)}}else if(m!==void 0){const M=m.array;_=m.version;for(let v=0,S=M.length/3-1;v<S;v+=3){const N=v+0,T=v+1,C=v+2;f.push(N,T,T,C,C,N)}}else return;const g=new(Qh(f)?du:fu)(f,1);g.version=_;const p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function g0(s,t,e){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){s.drawElements(n,d,r,f*a),e.update(d,n,1)}function c(f,d,m){m!==0&&(s.drawElementsInstanced(n,d,r,f*a,m),e.update(d,n,m))}function h(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function u(f,d,m,_){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,m);let p=0;for(let M=0;M<m;M++)p+=d[M];for(let M=0;M<_.length;M++)e.update(p,n,_[M])}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function x0(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function _0(s,t,e){const n=new WeakMap,i=new fn;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let j=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",j)};f!==void 0&&f.texture.dispose();const d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let v=0;d===!0&&(v=1),m===!0&&(v=2),_===!0&&(v=3);let S=o.attributes.position.count*v,N=1;S>t.maxTextureSize&&(N=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);const T=new Float32Array(S*N*4*u),C=new bc(T,S,N,u);C.type=xi,C.needsUpdate=!0;const U=v*4;for(let y=0;y<u;y++){const w=g[y],J=p[y],Y=M[y],tt=S*N*4*y;for(let dt=0;dt<w.count;dt++){const q=dt*U;d===!0&&(i.fromBufferAttribute(w,dt),T[tt+q+0]=i.x,T[tt+q+1]=i.y,T[tt+q+2]=i.z,T[tt+q+3]=0),m===!0&&(i.fromBufferAttribute(J,dt),T[tt+q+4]=i.x,T[tt+q+5]=i.y,T[tt+q+6]=i.z,T[tt+q+7]=0),_===!0&&(i.fromBufferAttribute(Y,dt),T[tt+q+8]=i.x,T[tt+q+9]=i.y,T[tt+q+10]=i.z,T[tt+q+11]=Y.itemSize===4?i.w:1)}}f={count:u,texture:C,size:new ct(S,N)},n.set(o,f),o.addEventListener("dispose",j)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];const m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function v0(s,t,e,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function a(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class Cu extends hi{constructor(t,e,n,i,r,a,o,l,c,h=xe){if(h!==xe&&h!==rn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===xe&&(n=We),n===void 0&&h===rn&&(n=ci),super(null,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:hn,this.minFilter=l!==void 0?l:hn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Ru=new hi,Pu=new Cu(1,1),Iu=new bc,Lu=new eu,Du=new ol,Uu=[],Nu=[],Fu=new Float32Array(16),Ou=new Float32Array(9),Bu=new Float32Array(4);function Wa(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=Uu[i];if(r===void 0&&(r=new Float32Array(i),Uu[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ti(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ci(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function fl(s,t){let e=Nu[t];e===void 0&&(e=new Int32Array(t),Nu[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function y0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function M0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ti(e,t))return;s.uniform2fv(this.addr,t),Ci(e,t)}}function S0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ti(e,t))return;s.uniform3fv(this.addr,t),Ci(e,t)}}function b0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ti(e,t))return;s.uniform4fv(this.addr,t),Ci(e,t)}}function w0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ti(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ci(e,t)}else{if(Ti(e,n))return;Bu.set(n),s.uniformMatrix2fv(this.addr,!1,Bu),Ci(e,n)}}function A0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ti(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ci(e,t)}else{if(Ti(e,n))return;Ou.set(n),s.uniformMatrix3fv(this.addr,!1,Ou),Ci(e,n)}}function E0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ti(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ci(e,t)}else{if(Ti(e,n))return;Fu.set(n),s.uniformMatrix4fv(this.addr,!1,Fu),Ci(e,n)}}function T0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function C0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ti(e,t))return;s.uniform2iv(this.addr,t),Ci(e,t)}}function R0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ti(e,t))return;s.uniform3iv(this.addr,t),Ci(e,t)}}function P0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ti(e,t))return;s.uniform4iv(this.addr,t),Ci(e,t)}}function I0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function L0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ti(e,t))return;s.uniform2uiv(this.addr,t),Ci(e,t)}}function D0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ti(e,t))return;s.uniform3uiv(this.addr,t),Ci(e,t)}}function U0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ti(e,t))return;s.uniform4uiv(this.addr,t),Ci(e,t)}}function N0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Pu.compareFunction=so,r=Pu):r=Ru,e.setTexture2D(t||r,i)}function F0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Lu,i)}function O0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Du,i)}function B0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Iu,i)}function z0(s){switch(s){case 5126:return y0;case 35664:return M0;case 35665:return S0;case 35666:return b0;case 35674:return w0;case 35675:return A0;case 35676:return E0;case 5124:case 35670:return T0;case 35667:case 35671:return C0;case 35668:case 35672:return R0;case 35669:case 35673:return P0;case 5125:return I0;case 36294:return L0;case 36295:return D0;case 36296:return U0;case 35678:case 36198:case 36298:case 36306:case 35682:return N0;case 35679:case 36299:case 36307:return F0;case 35680:case 36300:case 36308:case 36293:return O0;case 36289:case 36303:case 36311:case 36292:return B0}}function k0(s,t){s.uniform1fv(this.addr,t)}function V0(s,t){const e=Wa(t,this.size,2);s.uniform2fv(this.addr,e)}function G0(s,t){const e=Wa(t,this.size,3);s.uniform3fv(this.addr,e)}function H0(s,t){const e=Wa(t,this.size,4);s.uniform4fv(this.addr,e)}function W0(s,t){const e=Wa(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function X0(s,t){const e=Wa(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function q0(s,t){const e=Wa(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Y0(s,t){s.uniform1iv(this.addr,t)}function Z0(s,t){s.uniform2iv(this.addr,t)}function K0(s,t){s.uniform3iv(this.addr,t)}function J0(s,t){s.uniform4iv(this.addr,t)}function Q0(s,t){s.uniform1uiv(this.addr,t)}function j0(s,t){s.uniform2uiv(this.addr,t)}function $0(s,t){s.uniform3uiv(this.addr,t)}function tg(s,t){s.uniform4uiv(this.addr,t)}function eg(s,t,e){const n=this.cache,i=t.length,r=fl(e,i);Ti(n,r)||(s.uniform1iv(this.addr,r),Ci(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||Ru,r[a])}function ng(s,t,e){const n=this.cache,i=t.length,r=fl(e,i);Ti(n,r)||(s.uniform1iv(this.addr,r),Ci(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Lu,r[a])}function ig(s,t,e){const n=this.cache,i=t.length,r=fl(e,i);Ti(n,r)||(s.uniform1iv(this.addr,r),Ci(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||Du,r[a])}function sg(s,t,e){const n=this.cache,i=t.length,r=fl(e,i);Ti(n,r)||(s.uniform1iv(this.addr,r),Ci(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Iu,r[a])}function rg(s){switch(s){case 5126:return k0;case 35664:return V0;case 35665:return G0;case 35666:return H0;case 35674:return W0;case 35675:return X0;case 35676:return q0;case 5124:case 35670:return Y0;case 35667:case 35671:return Z0;case 35668:case 35672:return K0;case 35669:case 35673:return J0;case 5125:return Q0;case 36294:return j0;case 36295:return $0;case 36296:return tg;case 35678:case 36198:case 36298:case 36306:case 35682:return eg;case 35679:case 36299:case 36307:return ng;case 35680:case 36300:case 36308:case 36293:return ig;case 36289:case 36303:case 36311:case 36292:return sg}}class ag{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=z0(e.type)}}class og{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=rg(e.type)}}class lg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const Qc=/(\w+)(\])?(\[|\.)?/g;function zu(s,t){s.seq.push(t),s.map[t.id]=t}function cg(s,t,e){const n=s.name,i=n.length;for(Qc.lastIndex=0;;){const r=Qc.exec(n),a=Qc.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){zu(e,c===void 0?new ag(o,s,t):new og(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new lg(o),zu(e,u)),e=u}}}class dl{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);cg(r,a,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function ku(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const hg=37297;let ug=0;function fg(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function dg(s){const t=_n.getPrimaries(_n.workingColorSpace),e=_n.getPrimaries(s);let n;switch(t===e?n="":t===va&&e===Zs?n="LinearDisplayP3ToLinearSRGB":t===Zs&&e===va&&(n="LinearSRGBToLinearDisplayP3"),s){case Bs:case ur:return[n,"LinearTransferOETF"];case Bi:case _a:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function Vu(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+fg(s.getShaderSource(t),a)}else return i}function pg(s,t){const e=dg(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function mg(s,t){let e;switch(t){case Us:e="Linear";break;case vs:e="Reinhard";break;case mi:e="Cineon";break;case bt:e="ACESFilmic";break;case oe:e="AgX";break;case Ut:e="Neutral";break;case Gt:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const pl=new P;function gg(){_n.getLuminanceCoefficients(pl);const s=pl.x.toFixed(4),t=pl.y.toFixed(4),e=pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mo).join(`
`)}function _g(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function vg(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function mo(s){return s!==""}function Gu(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Hu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const yg=/^[ \t]*#include +<([\w\d./]+)>/gm;function jc(s){return s.replace(yg,Sg)}const Mg=new Map;function Sg(s,t){let e=Ze[t];if(e===void 0){const n=Mg.get(t);if(n!==void 0)e=Ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return jc(e)}const bg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wu(s){return s.replace(bg,wg)}function wg(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Xu(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Ag(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Tt?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===pi?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Me&&(t="SHADOWMAP_TYPE_VSM"),t}function Eg(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case De:case Je:t="ENVMAP_TYPE_CUBE";break;case oi:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Tg(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Je:t="ENVMAP_MODE_REFRACTION";break}return t}function Cg(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Mn:t="ENVMAP_BLENDING_MULTIPLY";break;case Tn:t="ENVMAP_BLENDING_MIX";break;case ai:t="ENVMAP_BLENDING_ADD";break}return t}function Rg(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Pg(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Ag(e),c=Eg(e),h=Tg(e),u=Cg(e),f=Rg(e),d=xg(e),m=_g(r),_=i.createProgram();let g,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(mo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(mo).join(`
`),p.length>0&&(p+=`
`)):(g=[Xu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mo).join(`
`),p=[Xu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bn?"#define TONE_MAPPING":"",e.toneMapping!==Bn?Ze.tonemapping_pars_fragment:"",e.toneMapping!==Bn?mg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,pg("linearToOutputTexel",e.outputColorSpace),gg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(mo).join(`
`)),a=jc(a),a=Gu(a,e),a=Hu(a,e),o=jc(o),o=Gu(o,e),o=Hu(o,e),a=Wu(a),o=Wu(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Xe?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xe?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=M+g+a,S=M+p+o,N=ku(i,i.VERTEX_SHADER,v),T=ku(i,i.FRAGMENT_SHADER,S);i.attachShader(_,N),i.attachShader(_,T),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function C(w){if(s.debug.checkShaderErrors){const J=i.getProgramInfoLog(_).trim(),Y=i.getShaderInfoLog(N).trim(),tt=i.getShaderInfoLog(T).trim();let dt=!0,q=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(dt=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,N,T);else{const xt=Vu(i,N,"vertex"),st=Vu(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+J+`
`+xt+`
`+st)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(Y===""||tt==="")&&(q=!1);q&&(w.diagnostics={runnable:dt,programLog:J,vertexShader:{log:Y,prefix:g},fragmentShader:{log:tt,prefix:p}})}i.deleteShader(N),i.deleteShader(T),U=new dl(i,_),j=vg(i,_)}let U;this.getUniforms=function(){return U===void 0&&C(this),U};let j;this.getAttributes=function(){return j===void 0&&C(this),j};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(_,hg)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ug++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=N,this.fragmentShader=T,this}let Ig=0;class Lg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Dg(t),e.set(t,n)),n}}class Dg{constructor(t){this.id=Ig++,this.code=t,this.usedTimes=0}}function Ug(s,t,e,n,i,r,a){const o=new Pc,l=new Lg,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.reverseDepthBuffer,d=i.vertexTextures;let m=i.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return c.add(y),y===0?"uv":`uv${y}`}function p(y,w,J,Y,tt){const dt=Y.fog,q=tt.geometry,xt=y.isMeshStandardMaterial?Y.environment:null,st=(y.isMeshStandardMaterial?e:t).get(y.envMap||xt),Bt=st&&st.mapping===oi?st.image.height:null,Vt=_[y.type];y.precision!==null&&(m=i.getMaxPrecision(y.precision),m!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",m,"instead."));const Wt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,tn=Wt!==void 0?Wt.length:0;let gn=0;q.morphAttributes.position!==void 0&&(gn=1),q.morphAttributes.normal!==void 0&&(gn=2),q.morphAttributes.color!==void 0&&(gn=3);let at,_t,te,Dt;if(Vt){const _s=ar[Vt];at=_s.vertexShader,_t=_s.fragmentShader}else at=y.vertexShader,_t=y.fragmentShader,l.update(y),te=l.getVertexShaderID(y),Dt=l.getFragmentShaderID(y);const we=s.getRenderTarget(),ye=tt.isInstancedMesh===!0,Ne=tt.isBatchedMesh===!0,Qe=!!y.map,ht=!!y.matcap,I=!!st,Et=!!y.aoMap,wt=!!y.lightMap,gt=!!y.bumpMap,Rt=!!y.normalMap,fe=!!y.displacementMap,Xt=!!y.emissiveMap,R=!!y.metalnessMap,b=!!y.roughnessMap,H=y.anisotropy>0,ot=y.clearcoat>0,ut=y.dispersion>0,lt=y.iridescence>0,ce=y.sheen>0,Lt=y.transmission>0,Kt=H&&!!y.anisotropyMap,ln=ot&&!!y.clearcoatMap,vt=ot&&!!y.clearcoatNormalMap,Jt=ot&&!!y.clearcoatRoughnessMap,Re=lt&&!!y.iridescenceMap,Pe=lt&&!!y.iridescenceThicknessMap,ee=ce&&!!y.sheenColorMap,cn=ce&&!!y.sheenRoughnessMap,Be=!!y.specularMap,Hn=!!y.specularColorMap,B=!!y.specularIntensityMap,qt=Lt&&!!y.transmissionMap,it=Lt&&!!y.thicknessMap,ft=!!y.gradientMap,zt=!!y.alphaMap,Yt=y.alphaTest>0,pn=!!y.alphaHash,Si=!!y.extensions;let xs=Bn;y.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(xs=s.toneMapping);const vn={shaderID:Vt,shaderType:y.type,shaderName:y.name,vertexShader:at,fragmentShader:_t,defines:y.defines,customVertexShaderID:te,customFragmentShaderID:Dt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:m,batching:Ne,batchingColor:Ne&&tt._colorsTexture!==null,instancing:ye,instancingColor:ye&&tt.instanceColor!==null,instancingMorph:ye&&tt.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:we===null?s.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:Bs,alphaToCoverage:!!y.alphaToCoverage,map:Qe,matcap:ht,envMap:I,envMapMode:I&&st.mapping,envMapCubeUVHeight:Bt,aoMap:Et,lightMap:wt,bumpMap:gt,normalMap:Rt,displacementMap:d&&fe,emissiveMap:Xt,normalMapObjectSpace:Rt&&y.normalMapType===Rr,normalMapTangentSpace:Rt&&y.normalMapType===Os,metalnessMap:R,roughnessMap:b,anisotropy:H,anisotropyMap:Kt,clearcoat:ot,clearcoatMap:ln,clearcoatNormalMap:vt,clearcoatRoughnessMap:Jt,dispersion:ut,iridescence:lt,iridescenceMap:Re,iridescenceThicknessMap:Pe,sheen:ce,sheenColorMap:ee,sheenRoughnessMap:cn,specularMap:Be,specularColorMap:Hn,specularIntensityMap:B,transmission:Lt,transmissionMap:qt,thicknessMap:it,gradientMap:ft,opaque:y.transparent===!1&&y.blending===Se&&y.alphaToCoverage===!1,alphaMap:zt,alphaTest:Yt,alphaHash:pn,combine:y.combine,mapUv:Qe&&g(y.map.channel),aoMapUv:Et&&g(y.aoMap.channel),lightMapUv:wt&&g(y.lightMap.channel),bumpMapUv:gt&&g(y.bumpMap.channel),normalMapUv:Rt&&g(y.normalMap.channel),displacementMapUv:fe&&g(y.displacementMap.channel),emissiveMapUv:Xt&&g(y.emissiveMap.channel),metalnessMapUv:R&&g(y.metalnessMap.channel),roughnessMapUv:b&&g(y.roughnessMap.channel),anisotropyMapUv:Kt&&g(y.anisotropyMap.channel),clearcoatMapUv:ln&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:vt&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Jt&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:ee&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:cn&&g(y.sheenRoughnessMap.channel),specularMapUv:Be&&g(y.specularMap.channel),specularColorMapUv:Hn&&g(y.specularColorMap.channel),specularIntensityMapUv:B&&g(y.specularIntensityMap.channel),transmissionMapUv:qt&&g(y.transmissionMap.channel),thicknessMapUv:it&&g(y.thicknessMap.channel),alphaMapUv:zt&&g(y.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Rt||H),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:tt.isPoints===!0&&!!q.attributes.uv&&(Qe||zt),fog:!!dt,useFog:y.fog===!0,fogExp2:!!dt&&dt.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:f,skinning:tt.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:tn,morphTextureStride:gn,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&J.length>0,shadowMapType:s.shadowMap.type,toneMapping:xs,decodeVideoTexture:Qe&&y.map.isVideoTexture===!0&&_n.getTransfer(y.map.colorSpace)===Nn,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ie,flipSided:y.side===Ct,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Si&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Si&&y.extensions.multiDraw===!0||Ne)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return vn.vertexUv1s=c.has(1),vn.vertexUv2s=c.has(2),vn.vertexUv3s=c.has(3),c.clear(),vn}function M(y){const w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(const J in y.defines)w.push(J),w.push(y.defines[J]);return y.isRawShaderMaterial===!1&&(v(w,y),S(w,y),w.push(s.outputColorSpace)),w.push(y.customProgramCacheKey),w.join()}function v(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapCubeUVHeight),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.morphAttributeCount),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbes),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function S(y,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reverseDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.alphaToCoverage&&o.enable(20),y.push(o.mask)}function N(y){const w=_[y.type];let J;if(w){const Y=ar[w];J=Qd.clone(Y.uniforms)}else J=y.uniforms;return J}function T(y,w){let J;for(let Y=0,tt=h.length;Y<tt;Y++){const dt=h[Y];if(dt.cacheKey===w){J=dt,++J.usedTimes;break}}return J===void 0&&(J=new Pg(s,w,y,r),h.push(J)),J}function C(y){if(--y.usedTimes===0){const w=h.indexOf(y);h[w]=h[h.length-1],h.pop(),y.destroy()}}function U(y){l.remove(y)}function j(){l.dispose()}return{getParameters:p,getProgramCacheKey:M,getUniforms:N,acquireProgram:T,releaseProgram:C,releaseShaderCache:U,programs:h,dispose:j}}function Ng(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Fg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function qu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Yu(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u,f,d,m,_,g){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:_,group:g},s[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=_,p.group=g),t++,p}function o(u,f,d,m,_,g){const p=a(u,f,d,m,_,g);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):e.push(p)}function l(u,f,d,m,_,g){const p=a(u,f,d,m,_,g);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||Fg),n.length>1&&n.sort(f||qu),i.length>1&&i.sort(f||qu)}function h(){for(let u=t,f=s.length;u<f;u++){const d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function Og(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new Yu,s.set(n,[a])):i>=r.length?(a=new Yu,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Bg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Ot};break;case"SpotLight":e={position:new P,direction:new P,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new P,halfWidth:new P,halfHeight:new P};break}return s[t.id]=e,e}}}function zg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let kg=0;function Vg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Gg(s){const t=new Bg,e=zg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);const i=new P,r=new ge,a=new ge;function o(c){let h=0,u=0,f=0;for(let j=0;j<9;j++)n.probe[j].set(0,0,0);let d=0,m=0,_=0,g=0,p=0,M=0,v=0,S=0,N=0,T=0,C=0;c.sort(Vg);for(let j=0,y=c.length;j<y;j++){const w=c[j],J=w.color,Y=w.intensity,tt=w.distance,dt=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=J.r*Y,u+=J.g*Y,f+=J.b*Y;else if(w.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(w.sh.coefficients[q],Y);C++}else if(w.isDirectionalLight){const q=t.get(w);if(q.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const xt=w.shadow,st=e.get(w);st.shadowIntensity=xt.intensity,st.shadowBias=xt.bias,st.shadowNormalBias=xt.normalBias,st.shadowRadius=xt.radius,st.shadowMapSize=xt.mapSize,n.directionalShadow[d]=st,n.directionalShadowMap[d]=dt,n.directionalShadowMatrix[d]=w.shadow.matrix,M++}n.directional[d]=q,d++}else if(w.isSpotLight){const q=t.get(w);q.position.setFromMatrixPosition(w.matrixWorld),q.color.copy(J).multiplyScalar(Y),q.distance=tt,q.coneCos=Math.cos(w.angle),q.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),q.decay=w.decay,n.spot[_]=q;const xt=w.shadow;if(w.map&&(n.spotLightMap[N]=w.map,N++,xt.updateMatrices(w),w.castShadow&&T++),n.spotLightMatrix[_]=xt.matrix,w.castShadow){const st=e.get(w);st.shadowIntensity=xt.intensity,st.shadowBias=xt.bias,st.shadowNormalBias=xt.normalBias,st.shadowRadius=xt.radius,st.shadowMapSize=xt.mapSize,n.spotShadow[_]=st,n.spotShadowMap[_]=dt,S++}_++}else if(w.isRectAreaLight){const q=t.get(w);q.color.copy(J).multiplyScalar(Y),q.halfWidth.set(w.width*.5,0,0),q.halfHeight.set(0,w.height*.5,0),n.rectArea[g]=q,g++}else if(w.isPointLight){const q=t.get(w);if(q.color.copy(w.color).multiplyScalar(w.intensity),q.distance=w.distance,q.decay=w.decay,w.castShadow){const xt=w.shadow,st=e.get(w);st.shadowIntensity=xt.intensity,st.shadowBias=xt.bias,st.shadowNormalBias=xt.normalBias,st.shadowRadius=xt.radius,st.shadowMapSize=xt.mapSize,st.shadowCameraNear=xt.camera.near,st.shadowCameraFar=xt.camera.far,n.pointShadow[m]=st,n.pointShadowMap[m]=dt,n.pointShadowMatrix[m]=w.shadow.matrix,v++}n.point[m]=q,m++}else if(w.isHemisphereLight){const q=t.get(w);q.skyColor.copy(w.color).multiplyScalar(Y),q.groundColor.copy(w.groundColor).multiplyScalar(Y),n.hemi[p]=q,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=It.LTC_FLOAT_1,n.rectAreaLTC2=It.LTC_FLOAT_2):(n.rectAreaLTC1=It.LTC_HALF_1,n.rectAreaLTC2=It.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const U=n.hash;(U.directionalLength!==d||U.pointLength!==m||U.spotLength!==_||U.rectAreaLength!==g||U.hemiLength!==p||U.numDirectionalShadows!==M||U.numPointShadows!==v||U.numSpotShadows!==S||U.numSpotMaps!==N||U.numLightProbes!==C)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=S+N-T,n.spotLightMap.length=N,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,U.directionalLength=d,U.pointLength=m,U.spotLength=_,U.rectAreaLength=g,U.hemiLength=p,U.numDirectionalShadows=M,U.numPointShadows=v,U.numSpotShadows=S,U.numSpotMaps=N,U.numLightProbes=C,n.version=kg++)}function l(c,h){let u=0,f=0,d=0,m=0,_=0;const g=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const v=c[p];if(v.isDirectionalLight){const S=n.directional[u];S.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(g),u++}else if(v.isSpotLight){const S=n.spot[d];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(g),d++}else if(v.isRectAreaLight){const S=n.rectArea[m];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),m++}else if(v.isPointLight){const S=n.point[f];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){const S=n.hemi[_];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(g),_++}}}return{setup:o,setupView:l,state:n}}function Zu(s){const t=new Gg(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Hg(s){let t=new WeakMap;function e(i,r=0){const a=t.get(i);let o;return a===void 0?(o=new Zu(s),t.set(i,[o])):r>=a.length?(o=new Zu(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class Ku extends is{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fs,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Ju extends is{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Wg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xg=`uniform sampler2D shadow_pass;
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
}`;function qg(s,t,e){let n=new cl;const i=new ct,r=new ct,a=new fn,o=new Ku({depthPacking:Fo}),l=new Ju,c={},h=e.maxTextureSize,u={[Ke]:Ct,[Ct]:Ke,[Ie]:Ie},f=new tr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:Wg,fragmentShader:Xg}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new Ye;m.setAttribute("position",new Fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Mi(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tt;let p=this.type;this.render=function(T,C,U){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;const j=s.getRenderTarget(),y=s.getActiveCubeFace(),w=s.getActiveMipmapLevel(),J=s.state;J.setBlending(Ce),J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);const Y=p!==Me&&this.type===Me,tt=p===Me&&this.type!==Me;for(let dt=0,q=T.length;dt<q;dt++){const xt=T[dt],st=xt.shadow;if(st===void 0){console.warn("THREE.WebGLShadowMap:",xt,"has no shadow.");continue}if(st.autoUpdate===!1&&st.needsUpdate===!1)continue;i.copy(st.mapSize);const Bt=st.getFrameExtents();if(i.multiply(Bt),r.copy(st.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/Bt.x),i.x=r.x*Bt.x,st.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/Bt.y),i.y=r.y*Bt.y,st.mapSize.y=r.y)),st.map===null||Y===!0||tt===!0){const Wt=this.type!==Me?{minFilter:hn,magFilter:hn}:{};st.map!==null&&st.map.dispose(),st.map=new Js(i.x,i.y,Wt),st.map.texture.name=xt.name+".shadowMap",st.camera.updateProjectionMatrix()}s.setRenderTarget(st.map),s.clear();const Vt=st.getViewportCount();for(let Wt=0;Wt<Vt;Wt++){const tn=st.getViewport(Wt);a.set(r.x*tn.x,r.y*tn.y,r.x*tn.z,r.y*tn.w),J.viewport(a),st.updateMatrices(xt,Wt),n=st.getFrustum(),S(C,U,st.camera,xt,this.type)}st.isPointLightShadow!==!0&&this.type===Me&&M(st,U),st.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(j,y,w)};function M(T,C){const U=t.update(_);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Js(i.x,i.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(C,null,U,f,_,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(C,null,U,d,_,null)}function v(T,C,U,j){let y=null;const w=U.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(w!==void 0)y=w;else if(y=U.isPointLight===!0?l:o,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const J=y.uuid,Y=C.uuid;let tt=c[J];tt===void 0&&(tt={},c[J]=tt);let dt=tt[Y];dt===void 0&&(dt=y.clone(),tt[Y]=dt,C.addEventListener("dispose",N)),y=dt}if(y.visible=C.visible,y.wireframe=C.wireframe,j===Me?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:u[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,U.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const J=s.properties.get(y);J.light=U}return y}function S(T,C,U,j,y){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===Me)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,T.matrixWorld);const Y=t.update(T),tt=T.material;if(Array.isArray(tt)){const dt=Y.groups;for(let q=0,xt=dt.length;q<xt;q++){const st=dt[q],Bt=tt[st.materialIndex];if(Bt&&Bt.visible){const Vt=v(T,Bt,j,y);T.onBeforeShadow(s,T,C,U,Y,Vt,st),s.renderBufferDirect(U,null,Y,Vt,T,st),T.onAfterShadow(s,T,C,U,Y,Vt,st)}}}else if(tt.visible){const dt=v(T,tt,j,y);T.onBeforeShadow(s,T,C,U,Y,dt,null),s.renderBufferDirect(U,null,Y,dt,T,null),T.onAfterShadow(s,T,C,U,Y,dt,null)}}const J=T.children;for(let Y=0,tt=J.length;Y<tt;Y++)S(J[Y],C,U,j,y)}function N(T){T.target.removeEventListener("dispose",N);for(const U in c){const j=c[U],y=T.target.uuid;y in j&&(j[y].dispose(),delete j[y])}}}const Yg={[xn]:ke,[Ui]:nt,[se]:V,[$n]:Zt,[ke]:xn,[nt]:Ui,[V]:se,[Zt]:$n};function Zg(s){function t(){let B=!1;const qt=new fn;let it=null;const ft=new fn(0,0,0,0);return{setMask:function(zt){it!==zt&&!B&&(s.colorMask(zt,zt,zt,zt),it=zt)},setLocked:function(zt){B=zt},setClear:function(zt,Yt,pn,Si,xs){xs===!0&&(zt*=Si,Yt*=Si,pn*=Si),qt.set(zt,Yt,pn,Si),ft.equals(qt)===!1&&(s.clearColor(zt,Yt,pn,Si),ft.copy(qt))},reset:function(){B=!1,it=null,ft.set(-1,0,0,0)}}}function e(){let B=!1,qt=!1,it=null,ft=null,zt=null;return{setReversed:function(Yt){qt=Yt},setTest:function(Yt){Yt?te(s.DEPTH_TEST):Dt(s.DEPTH_TEST)},setMask:function(Yt){it!==Yt&&!B&&(s.depthMask(Yt),it=Yt)},setFunc:function(Yt){if(qt&&(Yt=Yg[Yt]),ft!==Yt){switch(Yt){case xn:s.depthFunc(s.NEVER);break;case ke:s.depthFunc(s.ALWAYS);break;case Ui:s.depthFunc(s.LESS);break;case $n:s.depthFunc(s.LEQUAL);break;case se:s.depthFunc(s.EQUAL);break;case Zt:s.depthFunc(s.GEQUAL);break;case nt:s.depthFunc(s.GREATER);break;case V:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ft=Yt}},setLocked:function(Yt){B=Yt},setClear:function(Yt){zt!==Yt&&(s.clearDepth(Yt),zt=Yt)},reset:function(){B=!1,it=null,ft=null,zt=null}}}function n(){let B=!1,qt=null,it=null,ft=null,zt=null,Yt=null,pn=null,Si=null,xs=null;return{setTest:function(vn){B||(vn?te(s.STENCIL_TEST):Dt(s.STENCIL_TEST))},setMask:function(vn){qt!==vn&&!B&&(s.stencilMask(vn),qt=vn)},setFunc:function(vn,_s,Sr){(it!==vn||ft!==_s||zt!==Sr)&&(s.stencilFunc(vn,_s,Sr),it=vn,ft=_s,zt=Sr)},setOp:function(vn,_s,Sr){(Yt!==vn||pn!==_s||Si!==Sr)&&(s.stencilOp(vn,_s,Sr),Yt=vn,pn=_s,Si=Sr)},setLocked:function(vn){B=vn},setClear:function(vn){xs!==vn&&(s.clearStencil(vn),xs=vn)},reset:function(){B=!1,qt=null,it=null,ft=null,zt=null,Yt=null,pn=null,Si=null,xs=null}}}const i=new t,r=new e,a=new n,o=new WeakMap,l=new WeakMap;let c={},h={},u=new WeakMap,f=[],d=null,m=!1,_=null,g=null,p=null,M=null,v=null,S=null,N=null,T=new Ot(0,0,0),C=0,U=!1,j=null,y=null,w=null,J=null,Y=null;const tt=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let dt=!1,q=0;const xt=s.getParameter(s.VERSION);xt.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(xt)[1]),dt=q>=1):xt.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(xt)[1]),dt=q>=2);let st=null,Bt={};const Vt=s.getParameter(s.SCISSOR_BOX),Wt=s.getParameter(s.VIEWPORT),tn=new fn().fromArray(Vt),gn=new fn().fromArray(Wt);function at(B,qt,it,ft){const zt=new Uint8Array(4),Yt=s.createTexture();s.bindTexture(B,Yt),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let pn=0;pn<it;pn++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D(qt,0,s.RGBA,1,1,ft,0,s.RGBA,s.UNSIGNED_BYTE,zt):s.texImage2D(qt+pn,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,zt);return Yt}const _t={};_t[s.TEXTURE_2D]=at(s.TEXTURE_2D,s.TEXTURE_2D,1),_t[s.TEXTURE_CUBE_MAP]=at(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[s.TEXTURE_2D_ARRAY]=at(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),_t[s.TEXTURE_3D]=at(s.TEXTURE_3D,s.TEXTURE_3D,1,1),i.setClear(0,0,0,1),r.setClear(1),a.setClear(0),te(s.DEPTH_TEST),r.setFunc($n),wt(!1),gt(On),te(s.CULL_FACE),I(Ce);function te(B){c[B]!==!0&&(s.enable(B),c[B]=!0)}function Dt(B){c[B]!==!1&&(s.disable(B),c[B]=!1)}function we(B,qt){return h[B]!==qt?(s.bindFramebuffer(B,qt),h[B]=qt,B===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=qt),B===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=qt),!0):!1}function ye(B,qt){let it=f,ft=!1;if(B){it=u.get(qt),it===void 0&&(it=[],u.set(qt,it));const zt=B.textures;if(it.length!==zt.length||it[0]!==s.COLOR_ATTACHMENT0){for(let Yt=0,pn=zt.length;Yt<pn;Yt++)it[Yt]=s.COLOR_ATTACHMENT0+Yt;it.length=zt.length,ft=!0}}else it[0]!==s.BACK&&(it[0]=s.BACK,ft=!0);ft&&s.drawBuffers(it)}function Ne(B){return d!==B?(s.useProgram(B),d=B,!0):!1}const Qe={[en]:s.FUNC_ADD,[jt]:s.FUNC_SUBTRACT,[rt]:s.FUNC_REVERSE_SUBTRACT};Qe[ri]=s.MIN,Qe[Wr]=s.MAX;const ht={[Ri]:s.ZERO,[yn]:s.ONE,[En]:s.SRC_COLOR,[Le]:s.SRC_ALPHA,[jn]:s.SRC_ALPHA_SATURATE,[Ee]:s.DST_COLOR,[K]:s.DST_ALPHA,[je]:s.ONE_MINUS_SRC_COLOR,[Wn]:s.ONE_MINUS_SRC_ALPHA,[Ji]:s.ONE_MINUS_DST_COLOR,[pt]:s.ONE_MINUS_DST_ALPHA,[ze]:s.CONSTANT_COLOR,[Xn]:s.ONE_MINUS_CONSTANT_COLOR,[as]:s.CONSTANT_ALPHA,[Un]:s.ONE_MINUS_CONSTANT_ALPHA};function I(B,qt,it,ft,zt,Yt,pn,Si,xs,vn){if(B===Ce){m===!0&&(Dt(s.BLEND),m=!1);return}if(m===!1&&(te(s.BLEND),m=!0),B!==Gi){if(B!==_||vn!==U){if((g!==en||v!==en)&&(s.blendEquation(s.FUNC_ADD),g=en,v=en),vn)switch(B){case Se:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case cr:s.blendFunc(s.ONE,s.ONE);break;case An:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Dn:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Se:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case cr:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case An:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Dn:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}p=null,M=null,S=null,N=null,T.set(0,0,0),C=0,_=B,U=vn}return}zt=zt||qt,Yt=Yt||it,pn=pn||ft,(qt!==g||zt!==v)&&(s.blendEquationSeparate(Qe[qt],Qe[zt]),g=qt,v=zt),(it!==p||ft!==M||Yt!==S||pn!==N)&&(s.blendFuncSeparate(ht[it],ht[ft],ht[Yt],ht[pn]),p=it,M=ft,S=Yt,N=pn),(Si.equals(T)===!1||xs!==C)&&(s.blendColor(Si.r,Si.g,Si.b,xs),T.copy(Si),C=xs),_=B,U=!1}function Et(B,qt){B.side===Ie?Dt(s.CULL_FACE):te(s.CULL_FACE);let it=B.side===Ct;qt&&(it=!it),wt(it),B.blending===Se&&B.transparent===!1?I(Ce):I(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),r.setFunc(B.depthFunc),r.setTest(B.depthTest),r.setMask(B.depthWrite),i.setMask(B.colorWrite);const ft=B.stencilWrite;a.setTest(ft),ft&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),fe(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?te(s.SAMPLE_ALPHA_TO_COVERAGE):Dt(s.SAMPLE_ALPHA_TO_COVERAGE)}function wt(B){j!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),j=B)}function gt(B){B!==wn?(te(s.CULL_FACE),B!==y&&(B===On?s.cullFace(s.BACK):B===Ln?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Dt(s.CULL_FACE),y=B}function Rt(B){B!==w&&(dt&&s.lineWidth(B),w=B)}function fe(B,qt,it){B?(te(s.POLYGON_OFFSET_FILL),(J!==qt||Y!==it)&&(s.polygonOffset(qt,it),J=qt,Y=it)):Dt(s.POLYGON_OFFSET_FILL)}function Xt(B){B?te(s.SCISSOR_TEST):Dt(s.SCISSOR_TEST)}function R(B){B===void 0&&(B=s.TEXTURE0+tt-1),st!==B&&(s.activeTexture(B),st=B)}function b(B,qt,it){it===void 0&&(st===null?it=s.TEXTURE0+tt-1:it=st);let ft=Bt[it];ft===void 0&&(ft={type:void 0,texture:void 0},Bt[it]=ft),(ft.type!==B||ft.texture!==qt)&&(st!==it&&(s.activeTexture(it),st=it),s.bindTexture(B,qt||_t[B]),ft.type=B,ft.texture=qt)}function H(){const B=Bt[st];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function ot(){try{s.compressedTexImage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ut(){try{s.compressedTexImage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function lt(){try{s.texSubImage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ce(){try{s.texSubImage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Lt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Kt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ln(){try{s.texStorage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function vt(){try{s.texStorage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Jt(){try{s.texImage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Re(){try{s.texImage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Pe(B){tn.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),tn.copy(B))}function ee(B){gn.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),gn.copy(B))}function cn(B,qt){let it=l.get(qt);it===void 0&&(it=new WeakMap,l.set(qt,it));let ft=it.get(B);ft===void 0&&(ft=s.getUniformBlockIndex(qt,B.name),it.set(B,ft))}function Be(B,qt){const ft=l.get(qt).get(B);o.get(qt)!==ft&&(s.uniformBlockBinding(qt,ft,B.__bindingPointIndex),o.set(qt,ft))}function Hn(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),c={},st=null,Bt={},h={},u=new WeakMap,f=[],d=null,m=!1,_=null,g=null,p=null,M=null,v=null,S=null,N=null,T=new Ot(0,0,0),C=0,U=!1,j=null,y=null,w=null,J=null,Y=null,tn.set(0,0,s.canvas.width,s.canvas.height),gn.set(0,0,s.canvas.width,s.canvas.height),i.reset(),r.reset(),a.reset()}return{buffers:{color:i,depth:r,stencil:a},enable:te,disable:Dt,bindFramebuffer:we,drawBuffers:ye,useProgram:Ne,setBlending:I,setMaterial:Et,setFlipSided:wt,setCullFace:gt,setLineWidth:Rt,setPolygonOffset:fe,setScissorTest:Xt,activeTexture:R,bindTexture:b,unbindTexture:H,compressedTexImage2D:ot,compressedTexImage3D:ut,texImage2D:Jt,texImage3D:Re,updateUBOMapping:cn,uniformBlockBinding:Be,texStorage2D:ln,texStorage3D:vt,texSubImage2D:lt,texSubImage3D:ce,compressedTexSubImage2D:Lt,compressedTexSubImage3D:Kt,scissor:Pe,viewport:ee,reset:Hn}}function Kg(s,t){const e=s.image&&s.image.width?s.image.width/s.image.height:1;return e>t?(s.repeat.x=1,s.repeat.y=e/t,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2):(s.repeat.x=t/e,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0),s}function Jg(s,t){const e=s.image&&s.image.width?s.image.width/s.image.height:1;return e>t?(s.repeat.x=t/e,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0):(s.repeat.x=1,s.repeat.y=e/t,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2),s}function Qg(s){return s.repeat.x=1,s.repeat.y=1,s.offset.x=0,s.offset.y=0,s}function $c(s,t,e,n){const i=jg(n);switch(e){case ne:return s*t;case Ge:return s*t;case ie:return s*t*2;case an:return s*t/i.components*i.byteLength;case zn:return s*t/i.components*i.byteLength;case $e:return s*t*2/i.components*i.byteLength;case _i:return s*t*2/i.components*i.byteLength;case me:return s*t*3/i.components*i.byteLength;case Nt:return s*t*4/i.components*i.byteLength;case Wi:return s*t*4/i.components*i.byteLength;case Ai:case Ws:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ji:case br:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case nr:case ir:return Math.max(s,16)*Math.max(t,8)/4;case Xr:case In:return Math.max(s,8)*Math.max(t,8)/2;case ys:case vi:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case wr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case cs:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case xa:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case sr:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ar:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Er:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Ms:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Tr:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case L:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case et:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case At:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case St:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Qt:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Fe:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case kn:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ii:case Ei:case Oi:return Math.ceil(s/4)*Math.ceil(t/4)*16;case un:case $i:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Xs:case hs:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function jg(s){switch(s){case Ht:case ls:return{byteLength:1,components:1};case Qi:case Pi:case Hi:return{byteLength:2,components:1};case Fi:case Hs:return{byteLength:2,components:4};case We:case bi:case xi:return{byteLength:4,components:1};case Pt:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}const Y_={contain:Kg,cover:Jg,fill:Qg,getByteLength:$c};function $g(s,t,e,n,i,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,b){return d?new OffscreenCanvas(R,b):ao("canvas")}function _(R,b,H){let ot=1;const ut=Xt(R);if((ut.width>H||ut.height>H)&&(ot=H/Math.max(ut.width,ut.height)),ot<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const lt=Math.floor(ot*ut.width),ce=Math.floor(ot*ut.height);u===void 0&&(u=m(lt,ce));const Lt=b?m(lt,ce):u;return Lt.width=lt,Lt.height=ce,Lt.getContext("2d").drawImage(R,0,0,lt,ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+lt+"x"+ce+")."),Lt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),R;return R}function g(R){return R.generateMipmaps&&R.minFilter!==hn&&R.minFilter!==pe}function p(R){s.generateMipmap(R)}function M(R,b,H,ot,ut=!1){if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let lt=b;if(b===s.RED&&(H===s.FLOAT&&(lt=s.R32F),H===s.HALF_FLOAT&&(lt=s.R16F),H===s.UNSIGNED_BYTE&&(lt=s.R8)),b===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(lt=s.R8UI),H===s.UNSIGNED_SHORT&&(lt=s.R16UI),H===s.UNSIGNED_INT&&(lt=s.R32UI),H===s.BYTE&&(lt=s.R8I),H===s.SHORT&&(lt=s.R16I),H===s.INT&&(lt=s.R32I)),b===s.RG&&(H===s.FLOAT&&(lt=s.RG32F),H===s.HALF_FLOAT&&(lt=s.RG16F),H===s.UNSIGNED_BYTE&&(lt=s.RG8)),b===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(lt=s.RG8UI),H===s.UNSIGNED_SHORT&&(lt=s.RG16UI),H===s.UNSIGNED_INT&&(lt=s.RG32UI),H===s.BYTE&&(lt=s.RG8I),H===s.SHORT&&(lt=s.RG16I),H===s.INT&&(lt=s.RG32I)),b===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(lt=s.RGB8UI),H===s.UNSIGNED_SHORT&&(lt=s.RGB16UI),H===s.UNSIGNED_INT&&(lt=s.RGB32UI),H===s.BYTE&&(lt=s.RGB8I),H===s.SHORT&&(lt=s.RGB16I),H===s.INT&&(lt=s.RGB32I)),b===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(lt=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(lt=s.RGBA16UI),H===s.UNSIGNED_INT&&(lt=s.RGBA32UI),H===s.BYTE&&(lt=s.RGBA8I),H===s.SHORT&&(lt=s.RGBA16I),H===s.INT&&(lt=s.RGBA32I)),b===s.RGB&&H===s.UNSIGNED_INT_5_9_9_9_REV&&(lt=s.RGB9_E5),b===s.RGBA){const ce=ut?zs:_n.getTransfer(ot);H===s.FLOAT&&(lt=s.RGBA32F),H===s.HALF_FLOAT&&(lt=s.RGBA16F),H===s.UNSIGNED_BYTE&&(lt=ce===Nn?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT_4_4_4_4&&(lt=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(lt=s.RGB5_A1)}return(lt===s.R16F||lt===s.R32F||lt===s.RG16F||lt===s.RG32F||lt===s.RGBA16F||lt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function v(R,b){let H;return R?b===null||b===We||b===ci?H=s.DEPTH24_STENCIL8:b===xi?H=s.DEPTH32F_STENCIL8:b===Qi&&(H=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===We||b===ci?H=s.DEPTH_COMPONENT24:b===xi?H=s.DEPTH_COMPONENT32F:b===Qi&&(H=s.DEPTH_COMPONENT16),H}function S(R,b){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==hn&&R.minFilter!==pe?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function N(R){const b=R.target;b.removeEventListener("dispose",N),C(b),b.isVideoTexture&&h.delete(b)}function T(R){const b=R.target;b.removeEventListener("dispose",T),j(b)}function C(R){const b=n.get(R);if(b.__webglInit===void 0)return;const H=R.source,ot=f.get(H);if(ot){const ut=ot[b.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&U(R),Object.keys(ot).length===0&&f.delete(H)}n.remove(R)}function U(R){const b=n.get(R);s.deleteTexture(b.__webglTexture);const H=R.source,ot=f.get(H);delete ot[b.__cacheKey],a.memory.textures--}function j(R){const b=n.get(R);if(R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(b.__webglFramebuffer[ot]))for(let ut=0;ut<b.__webglFramebuffer[ot].length;ut++)s.deleteFramebuffer(b.__webglFramebuffer[ot][ut]);else s.deleteFramebuffer(b.__webglFramebuffer[ot]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[ot])}else{if(Array.isArray(b.__webglFramebuffer))for(let ot=0;ot<b.__webglFramebuffer.length;ot++)s.deleteFramebuffer(b.__webglFramebuffer[ot]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ot=0;ot<b.__webglColorRenderbuffer.length;ot++)b.__webglColorRenderbuffer[ot]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[ot]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const H=R.textures;for(let ot=0,ut=H.length;ot<ut;ot++){const lt=n.get(H[ot]);lt.__webglTexture&&(s.deleteTexture(lt.__webglTexture),a.memory.textures--),n.remove(H[ot])}n.remove(R)}let y=0;function w(){y=0}function J(){const R=y;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),y+=1,R}function Y(R){const b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function tt(R,b){const H=n.get(R);if(R.isVideoTexture&&Rt(R),R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){const ot=R.image;if(ot===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{gn(H,R,b);return}}e.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+b)}function dt(R,b){const H=n.get(R);if(R.version>0&&H.__version!==R.version){gn(H,R,b);return}e.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+b)}function q(R,b){const H=n.get(R);if(R.version>0&&H.__version!==R.version){gn(H,R,b);return}e.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+b)}function xt(R,b){const H=n.get(R);if(R.version>0&&H.__version!==R.version){at(H,R,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+b)}const st={[Kn]:s.REPEAT,[Cn]:s.CLAMP_TO_EDGE,[ni]:s.MIRRORED_REPEAT},Bt={[hn]:s.NEAREST,[Pn]:s.NEAREST_MIPMAP_NEAREST,[qn]:s.NEAREST_MIPMAP_LINEAR,[pe]:s.LINEAR,[li]:s.LINEAR_MIPMAP_NEAREST,[sn]:s.LINEAR_MIPMAP_LINEAR},Vt={[Bo]:s.NEVER,[fc]:s.ALWAYS,[zo]:s.LESS,[so]:s.LEQUAL,[ko]:s.EQUAL,[Vo]:s.GEQUAL,[uc]:s.GREATER,[Pr]:s.NOTEQUAL};function Wt(R,b){if(b.type===xi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===pe||b.magFilter===li||b.magFilter===qn||b.magFilter===sn||b.minFilter===pe||b.minFilter===li||b.minFilter===qn||b.minFilter===sn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,st[b.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,st[b.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,st[b.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,Bt[b.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,Bt[b.minFilter]),b.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,Vt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===hn||b.minFilter!==qn&&b.minFilter!==sn||b.type===xi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function tn(R,b){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",N));const ot=b.source;let ut=f.get(ot);ut===void 0&&(ut={},f.set(ot,ut));const lt=Y(b);if(lt!==R.__cacheKey){ut[lt]===void 0&&(ut[lt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,H=!0),ut[lt].usedTimes++;const ce=ut[R.__cacheKey];ce!==void 0&&(ut[R.__cacheKey].usedTimes--,ce.usedTimes===0&&U(b)),R.__cacheKey=lt,R.__webglTexture=ut[lt].texture}return H}function gn(R,b,H){let ot=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ot=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ot=s.TEXTURE_3D);const ut=tn(R,b),lt=b.source;e.bindTexture(ot,R.__webglTexture,s.TEXTURE0+H);const ce=n.get(lt);if(lt.version!==ce.__version||ut===!0){e.activeTexture(s.TEXTURE0+H);const Lt=_n.getPrimaries(_n.workingColorSpace),Kt=b.colorSpace===Ys?null:_n.getPrimaries(b.colorSpace),ln=b.colorSpace===Ys||Lt===Kt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ln);let vt=_(b.image,!1,i.maxTextureSize);vt=fe(b,vt);const Jt=r.convert(b.format,b.colorSpace),Re=r.convert(b.type);let Pe=M(b.internalFormat,Jt,Re,b.colorSpace,b.isVideoTexture);Wt(ot,b);let ee;const cn=b.mipmaps,Be=b.isVideoTexture!==!0,Hn=ce.__version===void 0||ut===!0,B=lt.dataReady,qt=S(b,vt);if(b.isDepthTexture)Pe=v(b.format===rn,b.type),Hn&&(Be?e.texStorage2D(s.TEXTURE_2D,1,Pe,vt.width,vt.height):e.texImage2D(s.TEXTURE_2D,0,Pe,vt.width,vt.height,0,Jt,Re,null));else if(b.isDataTexture)if(cn.length>0){Be&&Hn&&e.texStorage2D(s.TEXTURE_2D,qt,Pe,cn[0].width,cn[0].height);for(let it=0,ft=cn.length;it<ft;it++)ee=cn[it],Be?B&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,ee.width,ee.height,Jt,Re,ee.data):e.texImage2D(s.TEXTURE_2D,it,Pe,ee.width,ee.height,0,Jt,Re,ee.data);b.generateMipmaps=!1}else Be?(Hn&&e.texStorage2D(s.TEXTURE_2D,qt,Pe,vt.width,vt.height),B&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,vt.width,vt.height,Jt,Re,vt.data)):e.texImage2D(s.TEXTURE_2D,0,Pe,vt.width,vt.height,0,Jt,Re,vt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Be&&Hn&&e.texStorage3D(s.TEXTURE_2D_ARRAY,qt,Pe,cn[0].width,cn[0].height,vt.depth);for(let it=0,ft=cn.length;it<ft;it++)if(ee=cn[it],b.format!==Nt)if(Jt!==null)if(Be){if(B)if(b.layerUpdates.size>0){const zt=$c(ee.width,ee.height,b.format,b.type);for(const Yt of b.layerUpdates){const pn=ee.data.subarray(Yt*zt/ee.data.BYTES_PER_ELEMENT,(Yt+1)*zt/ee.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,Yt,ee.width,ee.height,1,Jt,pn,0,0)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,0,ee.width,ee.height,vt.depth,Jt,ee.data,0,0)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,it,Pe,ee.width,ee.height,vt.depth,0,ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Be?B&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,0,ee.width,ee.height,vt.depth,Jt,Re,ee.data):e.texImage3D(s.TEXTURE_2D_ARRAY,it,Pe,ee.width,ee.height,vt.depth,0,Jt,Re,ee.data)}else{Be&&Hn&&e.texStorage2D(s.TEXTURE_2D,qt,Pe,cn[0].width,cn[0].height);for(let it=0,ft=cn.length;it<ft;it++)ee=cn[it],b.format!==Nt?Jt!==null?Be?B&&e.compressedTexSubImage2D(s.TEXTURE_2D,it,0,0,ee.width,ee.height,Jt,ee.data):e.compressedTexImage2D(s.TEXTURE_2D,it,Pe,ee.width,ee.height,0,ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Be?B&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,ee.width,ee.height,Jt,Re,ee.data):e.texImage2D(s.TEXTURE_2D,it,Pe,ee.width,ee.height,0,Jt,Re,ee.data)}else if(b.isDataArrayTexture)if(Be){if(Hn&&e.texStorage3D(s.TEXTURE_2D_ARRAY,qt,Pe,vt.width,vt.height,vt.depth),B)if(b.layerUpdates.size>0){const it=$c(vt.width,vt.height,b.format,b.type);for(const ft of b.layerUpdates){const zt=vt.data.subarray(ft*it/vt.data.BYTES_PER_ELEMENT,(ft+1)*it/vt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ft,vt.width,vt.height,1,Jt,Re,zt)}b.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,vt.width,vt.height,vt.depth,Jt,Re,vt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Pe,vt.width,vt.height,vt.depth,0,Jt,Re,vt.data);else if(b.isData3DTexture)Be?(Hn&&e.texStorage3D(s.TEXTURE_3D,qt,Pe,vt.width,vt.height,vt.depth),B&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,vt.width,vt.height,vt.depth,Jt,Re,vt.data)):e.texImage3D(s.TEXTURE_3D,0,Pe,vt.width,vt.height,vt.depth,0,Jt,Re,vt.data);else if(b.isFramebufferTexture){if(Hn)if(Be)e.texStorage2D(s.TEXTURE_2D,qt,Pe,vt.width,vt.height);else{let it=vt.width,ft=vt.height;for(let zt=0;zt<qt;zt++)e.texImage2D(s.TEXTURE_2D,zt,Pe,it,ft,0,Jt,Re,null),it>>=1,ft>>=1}}else if(cn.length>0){if(Be&&Hn){const it=Xt(cn[0]);e.texStorage2D(s.TEXTURE_2D,qt,Pe,it.width,it.height)}for(let it=0,ft=cn.length;it<ft;it++)ee=cn[it],Be?B&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,Jt,Re,ee):e.texImage2D(s.TEXTURE_2D,it,Pe,Jt,Re,ee);b.generateMipmaps=!1}else if(Be){if(Hn){const it=Xt(vt);e.texStorage2D(s.TEXTURE_2D,qt,Pe,it.width,it.height)}B&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Jt,Re,vt)}else e.texImage2D(s.TEXTURE_2D,0,Pe,Jt,Re,vt);g(b)&&p(ot),ce.__version=lt.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function at(R,b,H){if(b.image.length!==6)return;const ot=tn(R,b),ut=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+H);const lt=n.get(ut);if(ut.version!==lt.__version||ot===!0){e.activeTexture(s.TEXTURE0+H);const ce=_n.getPrimaries(_n.workingColorSpace),Lt=b.colorSpace===Ys?null:_n.getPrimaries(b.colorSpace),Kt=b.colorSpace===Ys||ce===Lt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);const ln=b.isCompressedTexture||b.image[0].isCompressedTexture,vt=b.image[0]&&b.image[0].isDataTexture,Jt=[];for(let ft=0;ft<6;ft++)!ln&&!vt?Jt[ft]=_(b.image[ft],!0,i.maxCubemapSize):Jt[ft]=vt?b.image[ft].image:b.image[ft],Jt[ft]=fe(b,Jt[ft]);const Re=Jt[0],Pe=r.convert(b.format,b.colorSpace),ee=r.convert(b.type),cn=M(b.internalFormat,Pe,ee,b.colorSpace),Be=b.isVideoTexture!==!0,Hn=lt.__version===void 0||ot===!0,B=ut.dataReady;let qt=S(b,Re);Wt(s.TEXTURE_CUBE_MAP,b);let it;if(ln){Be&&Hn&&e.texStorage2D(s.TEXTURE_CUBE_MAP,qt,cn,Re.width,Re.height);for(let ft=0;ft<6;ft++){it=Jt[ft].mipmaps;for(let zt=0;zt<it.length;zt++){const Yt=it[zt];b.format!==Nt?Pe!==null?Be?B&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,zt,0,0,Yt.width,Yt.height,Pe,Yt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,zt,cn,Yt.width,Yt.height,0,Yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?B&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,zt,0,0,Yt.width,Yt.height,Pe,ee,Yt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,zt,cn,Yt.width,Yt.height,0,Pe,ee,Yt.data)}}}else{if(it=b.mipmaps,Be&&Hn){it.length>0&&qt++;const ft=Xt(Jt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,qt,cn,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(vt){Be?B&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,Jt[ft].width,Jt[ft].height,Pe,ee,Jt[ft].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,cn,Jt[ft].width,Jt[ft].height,0,Pe,ee,Jt[ft].data);for(let zt=0;zt<it.length;zt++){const pn=it[zt].image[ft].image;Be?B&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,zt+1,0,0,pn.width,pn.height,Pe,ee,pn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,zt+1,cn,pn.width,pn.height,0,Pe,ee,pn.data)}}else{Be?B&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,Pe,ee,Jt[ft]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,cn,Pe,ee,Jt[ft]);for(let zt=0;zt<it.length;zt++){const Yt=it[zt];Be?B&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,zt+1,0,0,Pe,ee,Yt.image[ft]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,zt+1,cn,Pe,ee,Yt.image[ft])}}}g(b)&&p(s.TEXTURE_CUBE_MAP),lt.__version=ut.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function _t(R,b,H,ot,ut,lt){const ce=r.convert(H.format,H.colorSpace),Lt=r.convert(H.type),Kt=M(H.internalFormat,ce,Lt,H.colorSpace);if(!n.get(b).__hasExternalTextures){const vt=Math.max(1,b.width>>lt),Jt=Math.max(1,b.height>>lt);ut===s.TEXTURE_3D||ut===s.TEXTURE_2D_ARRAY?e.texImage3D(ut,lt,Kt,vt,Jt,b.depth,0,ce,Lt,null):e.texImage2D(ut,lt,Kt,vt,Jt,0,ce,Lt,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),gt(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ot,ut,n.get(H).__webglTexture,0,wt(b)):(ut===s.TEXTURE_2D||ut>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ot,ut,n.get(H).__webglTexture,lt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function te(R,b,H){if(s.bindRenderbuffer(s.RENDERBUFFER,R),b.depthBuffer){const ot=b.depthTexture,ut=ot&&ot.isDepthTexture?ot.type:null,lt=v(b.stencilBuffer,ut),ce=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Lt=wt(b);gt(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Lt,lt,b.width,b.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,Lt,lt,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,lt,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ce,s.RENDERBUFFER,R)}else{const ot=b.textures;for(let ut=0;ut<ot.length;ut++){const lt=ot[ut],ce=r.convert(lt.format,lt.colorSpace),Lt=r.convert(lt.type),Kt=M(lt.internalFormat,ce,Lt,lt.colorSpace),ln=wt(b);H&&gt(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ln,Kt,b.width,b.height):gt(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ln,Kt,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,Kt,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Dt(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),tt(b.depthTexture,0);const ot=n.get(b.depthTexture).__webglTexture,ut=wt(b);if(b.depthTexture.format===xe)gt(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ot,0,ut):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ot,0);else if(b.depthTexture.format===rn)gt(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ot,0,ut):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function we(R){const b=n.get(R),H=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){const ot=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ot){const ut=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ot.removeEventListener("dispose",ut)};ot.addEventListener("dispose",ut),b.__depthDisposeCallback=ut}b.__boundDepthTexture=ot}if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Dt(b.__webglFramebuffer,R)}else if(H){b.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[ot]),b.__webglDepthbuffer[ot]===void 0)b.__webglDepthbuffer[ot]=s.createRenderbuffer(),te(b.__webglDepthbuffer[ot],R,!1);else{const ut=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=b.__webglDepthbuffer[ot];s.bindRenderbuffer(s.RENDERBUFFER,lt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ut,s.RENDERBUFFER,lt)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),te(b.__webglDepthbuffer,R,!1);else{const ot=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ut),s.framebufferRenderbuffer(s.FRAMEBUFFER,ot,s.RENDERBUFFER,ut)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ye(R,b,H){const ot=n.get(R);b!==void 0&&_t(ot.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&we(R)}function Ne(R){const b=R.texture,H=n.get(R),ot=n.get(b);R.addEventListener("dispose",T);const ut=R.textures,lt=R.isWebGLCubeRenderTarget===!0,ce=ut.length>1;if(ce||(ot.__webglTexture===void 0&&(ot.__webglTexture=s.createTexture()),ot.__version=b.version,a.memory.textures++),lt){H.__webglFramebuffer=[];for(let Lt=0;Lt<6;Lt++)if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer[Lt]=[];for(let Kt=0;Kt<b.mipmaps.length;Kt++)H.__webglFramebuffer[Lt][Kt]=s.createFramebuffer()}else H.__webglFramebuffer[Lt]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer=[];for(let Lt=0;Lt<b.mipmaps.length;Lt++)H.__webglFramebuffer[Lt]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(ce)for(let Lt=0,Kt=ut.length;Lt<Kt;Lt++){const ln=n.get(ut[Lt]);ln.__webglTexture===void 0&&(ln.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&gt(R)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Lt=0;Lt<ut.length;Lt++){const Kt=ut[Lt];H.__webglColorRenderbuffer[Lt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[Lt]);const ln=r.convert(Kt.format,Kt.colorSpace),vt=r.convert(Kt.type),Jt=M(Kt.internalFormat,ln,vt,Kt.colorSpace,R.isXRRenderTarget===!0),Re=wt(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,Re,Jt,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Lt,s.RENDERBUFFER,H.__webglColorRenderbuffer[Lt])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),te(H.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(lt){e.bindTexture(s.TEXTURE_CUBE_MAP,ot.__webglTexture),Wt(s.TEXTURE_CUBE_MAP,b);for(let Lt=0;Lt<6;Lt++)if(b.mipmaps&&b.mipmaps.length>0)for(let Kt=0;Kt<b.mipmaps.length;Kt++)_t(H.__webglFramebuffer[Lt][Kt],R,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Kt);else _t(H.__webglFramebuffer[Lt],R,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0);g(b)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ce){for(let Lt=0,Kt=ut.length;Lt<Kt;Lt++){const ln=ut[Lt],vt=n.get(ln);e.bindTexture(s.TEXTURE_2D,vt.__webglTexture),Wt(s.TEXTURE_2D,ln),_t(H.__webglFramebuffer,R,ln,s.COLOR_ATTACHMENT0+Lt,s.TEXTURE_2D,0),g(ln)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let Lt=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Lt=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Lt,ot.__webglTexture),Wt(Lt,b),b.mipmaps&&b.mipmaps.length>0)for(let Kt=0;Kt<b.mipmaps.length;Kt++)_t(H.__webglFramebuffer[Kt],R,b,s.COLOR_ATTACHMENT0,Lt,Kt);else _t(H.__webglFramebuffer,R,b,s.COLOR_ATTACHMENT0,Lt,0);g(b)&&p(Lt),e.unbindTexture()}R.depthBuffer&&we(R)}function Qe(R){const b=R.textures;for(let H=0,ot=b.length;H<ot;H++){const ut=b[H];if(g(ut)){const lt=R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,ce=n.get(ut).__webglTexture;e.bindTexture(lt,ce),p(lt),e.unbindTexture()}}}const ht=[],I=[];function Et(R){if(R.samples>0){if(gt(R)===!1){const b=R.textures,H=R.width,ot=R.height;let ut=s.COLOR_BUFFER_BIT;const lt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ce=n.get(R),Lt=b.length>1;if(Lt)for(let Kt=0;Kt<b.length;Kt++)e.bindFramebuffer(s.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Kt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ce.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Kt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let Kt=0;Kt<b.length;Kt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ut|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ut|=s.STENCIL_BUFFER_BIT)),Lt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ce.__webglColorRenderbuffer[Kt]);const ln=n.get(b[Kt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ln,0)}s.blitFramebuffer(0,0,H,ot,0,0,H,ot,ut,s.NEAREST),l===!0&&(ht.length=0,I.length=0,ht.push(s.COLOR_ATTACHMENT0+Kt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ht.push(lt),I.push(lt),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,I)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ht))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Lt)for(let Kt=0;Kt<b.length;Kt++){e.bindFramebuffer(s.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Kt,s.RENDERBUFFER,ce.__webglColorRenderbuffer[Kt]);const ln=n.get(b[Kt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ce.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Kt,s.TEXTURE_2D,ln,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const b=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function wt(R){return Math.min(i.maxSamples,R.samples)}function gt(R){const b=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Rt(R){const b=a.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function fe(R,b){const H=R.colorSpace,ot=R.format,ut=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==Bs&&H!==Ys&&(_n.getTransfer(H)===Nn?(ot!==Nt||ut!==Ht)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),b}function Xt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=J,this.resetTextureUnits=w,this.setTexture2D=tt,this.setTexture2DArray=dt,this.setTexture3D=q,this.setTextureCube=xt,this.rebindTextures=ye,this.setupRenderTarget=Ne,this.updateRenderTargetMipmap=Qe,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=gt}function t1(s,t){function e(n,i=Ys){let r;const a=_n.getTransfer(i);if(n===Ht)return s.UNSIGNED_BYTE;if(n===Fi)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Hs)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Pt)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===ls)return s.BYTE;if(n===Pi)return s.SHORT;if(n===Qi)return s.UNSIGNED_SHORT;if(n===bi)return s.INT;if(n===We)return s.UNSIGNED_INT;if(n===xi)return s.FLOAT;if(n===Hi)return s.HALF_FLOAT;if(n===ne)return s.ALPHA;if(n===me)return s.RGB;if(n===Nt)return s.RGBA;if(n===Ge)return s.LUMINANCE;if(n===ie)return s.LUMINANCE_ALPHA;if(n===xe)return s.DEPTH_COMPONENT;if(n===rn)return s.DEPTH_STENCIL;if(n===an)return s.RED;if(n===zn)return s.RED_INTEGER;if(n===$e)return s.RG;if(n===_i)return s.RG_INTEGER;if(n===Wi)return s.RGBA_INTEGER;if(n===Ai||n===Ws||n===ji||n===br)if(a===Nn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ai)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ws)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ji)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ai)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ws)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ji)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xr||n===nr||n===In||n===ir)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===In)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ir)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ys||n===vi||n===wr)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ys||n===vi)return a===Nn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wr)return a===Nn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===cs||n===xa||n===sr||n===Ar||n===Er||n===Ms||n===Tr||n===L||n===et||n===At||n===St||n===Qt||n===Fe||n===kn)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===cs)return a===Nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xa)return a===Nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sr)return a===Nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ar)return a===Nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Er)return a===Nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ms)return a===Nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Tr)return a===Nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===L)return a===Nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===et)return a===Nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===At)return a===Nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===St)return a===Nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Qt)return a===Nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fe)return a===Nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kn)return a===Nn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ii||n===Ei||n===Oi)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ii)return a===Nn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ei)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Oi)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===un||n===$i||n===Xs||n===hs)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ii)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$i)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xs)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hs)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ci?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}class e1 extends zi{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Xa extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const n1={type:"move"};class th{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xa,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xa,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xa,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,n),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(n1)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Xa;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const i1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,s1=`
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

}`;class r1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new hi,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new tr({vertexShader:i1,fragmentShader:s1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Mi(new Va(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class a1 extends _e{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null;const _=new r1,g=e.getContextAttributes();let p=null,M=null;const v=[],S=[],N=new ct;let T=null;const C=new zi;C.layers.enable(1),C.viewport=new fn;const U=new zi;U.layers.enable(2),U.viewport=new fn;const j=[C,U],y=new e1;y.layers.enable(1),y.layers.enable(2);let w=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(at){let _t=v[at];return _t===void 0&&(_t=new th,v[at]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(at){let _t=v[at];return _t===void 0&&(_t=new th,v[at]=_t),_t.getGripSpace()},this.getHand=function(at){let _t=v[at];return _t===void 0&&(_t=new th,v[at]=_t),_t.getHandSpace()};function Y(at){const _t=S.indexOf(at.inputSource);if(_t===-1)return;const te=v[_t];te!==void 0&&(te.update(at.inputSource,at.frame,c||a),te.dispatchEvent({type:at.type,data:at.inputSource}))}function tt(){i.removeEventListener("select",Y),i.removeEventListener("selectstart",Y),i.removeEventListener("selectend",Y),i.removeEventListener("squeeze",Y),i.removeEventListener("squeezestart",Y),i.removeEventListener("squeezeend",Y),i.removeEventListener("end",tt),i.removeEventListener("inputsourceschange",dt);for(let at=0;at<v.length;at++){const _t=S[at];_t!==null&&(S[at]=null,v[at].disconnect(_t))}w=null,J=null,_.reset(),t.setRenderTarget(p),d=null,f=null,u=null,i=null,M=null,gn.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(at){r=at,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(at){o=at,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(at){c=at},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(at){if(i=at,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",Y),i.addEventListener("selectstart",Y),i.addEventListener("selectend",Y),i.addEventListener("squeeze",Y),i.addEventListener("squeezestart",Y),i.addEventListener("squeezeend",Y),i.addEventListener("end",tt),i.addEventListener("inputsourceschange",dt),g.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(N),i.renderState.layers===void 0){const _t={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,_t),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Js(d.framebufferWidth,d.framebufferHeight,{format:Nt,type:Ht,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let _t=null,te=null,Dt=null;g.depth&&(Dt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=g.stencil?rn:xe,te=g.stencil?ci:We);const we={colorFormat:e.RGBA8,depthFormat:Dt,scaleFactor:r};u=new XRWebGLBinding(i,e),f=u.createProjectionLayer(we),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Js(f.textureWidth,f.textureHeight,{format:Nt,type:Ht,depthTexture:new Cu(f.textureWidth,f.textureHeight,te,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),gn.setContext(i),gn.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function dt(at){for(let _t=0;_t<at.removed.length;_t++){const te=at.removed[_t],Dt=S.indexOf(te);Dt>=0&&(S[Dt]=null,v[Dt].disconnect(te))}for(let _t=0;_t<at.added.length;_t++){const te=at.added[_t];let Dt=S.indexOf(te);if(Dt===-1){for(let ye=0;ye<v.length;ye++)if(ye>=S.length){S.push(te),Dt=ye;break}else if(S[ye]===null){S[ye]=te,Dt=ye;break}if(Dt===-1)break}const we=v[Dt];we&&we.connect(te)}}const q=new P,xt=new P;function st(at,_t,te){q.setFromMatrixPosition(_t.matrixWorld),xt.setFromMatrixPosition(te.matrixWorld);const Dt=q.distanceTo(xt),we=_t.projectionMatrix.elements,ye=te.projectionMatrix.elements,Ne=we[14]/(we[10]-1),Qe=we[14]/(we[10]+1),ht=(we[9]+1)/we[5],I=(we[9]-1)/we[5],Et=(we[8]-1)/we[0],wt=(ye[8]+1)/ye[0],gt=Ne*Et,Rt=Ne*wt,fe=Dt/(-Et+wt),Xt=fe*-Et;if(_t.matrixWorld.decompose(at.position,at.quaternion,at.scale),at.translateX(Xt),at.translateZ(fe),at.matrixWorld.compose(at.position,at.quaternion,at.scale),at.matrixWorldInverse.copy(at.matrixWorld).invert(),we[10]===-1)at.projectionMatrix.copy(_t.projectionMatrix),at.projectionMatrixInverse.copy(_t.projectionMatrixInverse);else{const R=Ne+fe,b=Qe+fe,H=gt-Xt,ot=Rt+(Dt-Xt),ut=ht*Qe/b*R,lt=I*Qe/b*R;at.projectionMatrix.makePerspective(H,ot,ut,lt,R,b),at.projectionMatrixInverse.copy(at.projectionMatrix).invert()}}function Bt(at,_t){_t===null?at.matrixWorld.copy(at.matrix):at.matrixWorld.multiplyMatrices(_t.matrixWorld,at.matrix),at.matrixWorldInverse.copy(at.matrixWorld).invert()}this.updateCamera=function(at){if(i===null)return;let _t=at.near,te=at.far;_.texture!==null&&(_.depthNear>0&&(_t=_.depthNear),_.depthFar>0&&(te=_.depthFar)),y.near=U.near=C.near=_t,y.far=U.far=C.far=te,(w!==y.near||J!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),w=y.near,J=y.far);const Dt=at.parent,we=y.cameras;Bt(y,Dt);for(let ye=0;ye<we.length;ye++)Bt(we[ye],Dt);we.length===2?st(y,C,U):y.projectionMatrix.copy(C.projectionMatrix),Vt(at,y,Dt)};function Vt(at,_t,te){te===null?at.matrix.copy(_t.matrixWorld):(at.matrix.copy(te.matrixWorld),at.matrix.invert(),at.matrix.multiply(_t.matrixWorld)),at.matrix.decompose(at.position,at.quaternion,at.scale),at.updateMatrixWorld(!0),at.projectionMatrix.copy(_t.projectionMatrix),at.projectionMatrixInverse.copy(_t.projectionMatrixInverse),at.isPerspectiveCamera&&(at.fov=on*2*Math.atan(1/at.projectionMatrix.elements[5]),at.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(at){l=at,f!==null&&(f.fixedFoveation=at),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=at)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let Wt=null;function tn(at,_t){if(h=_t.getViewerPose(c||a),m=_t,h!==null){const te=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Dt=!1;te.length!==y.cameras.length&&(y.cameras.length=0,Dt=!0);for(let ye=0;ye<te.length;ye++){const Ne=te[ye];let Qe=null;if(d!==null)Qe=d.getViewport(Ne);else{const I=u.getViewSubImage(f,Ne);Qe=I.viewport,ye===0&&(t.setRenderTargetTextures(M,I.colorTexture,f.ignoreDepthValues?void 0:I.depthStencilTexture),t.setRenderTarget(M))}let ht=j[ye];ht===void 0&&(ht=new zi,ht.layers.enable(ye),ht.viewport=new fn,j[ye]=ht),ht.matrix.fromArray(Ne.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(Ne.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(Qe.x,Qe.y,Qe.width,Qe.height),ye===0&&(y.matrix.copy(ht.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),Dt===!0&&y.cameras.push(ht)}const we=i.enabledFeatures;if(we&&we.includes("depth-sensing")){const ye=u.getDepthInformation(te[0]);ye&&ye.isValid&&ye.texture&&_.init(t,ye,i.renderState)}}for(let te=0;te<v.length;te++){const Dt=S[te],we=v[te];Dt!==null&&we!==void 0&&we.update(Dt,_t,c||a)}Wt&&Wt(at,_t),_t.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_t}),m=null}const gn=new yu;gn.setAnimationLoop(tn),this.setAnimationLoop=function(at){Wt=at},this.dispose=function(){}}}const ia=new Cs,o1=new ge;function l1(s,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,xu(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,M,v,S){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,S)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,M,v):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ct&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ct&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const M=t.get(p),v=M.envMap,S=M.envMapRotation;v&&(g.envMap.value=v,ia.copy(S),ia.x*=-1,ia.y*=-1,ia.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ia.y*=-1,ia.z*=-1),g.envMapRotation.value.setFromMatrix4(o1.makeRotationFromEuler(ia)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,M,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=v*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,M){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ct&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const M=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function c1(s,t,e,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,v){const S=v.program;n.uniformBlockBinding(M,S)}function c(M,v){let S=i[M.id];S===void 0&&(m(M),S=h(M),i[M.id]=S,M.addEventListener("dispose",g));const N=v.program;n.updateUBOMapping(M,N);const T=t.render.frame;r[M.id]!==T&&(f(M),r[M.id]=T)}function h(M){const v=u();M.__bindingPointIndex=v;const S=s.createBuffer(),N=M.__size,T=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,N,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,S),S}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const v=i[M.id],S=M.uniforms,N=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let T=0,C=S.length;T<C;T++){const U=Array.isArray(S[T])?S[T]:[S[T]];for(let j=0,y=U.length;j<y;j++){const w=U[j];if(d(w,T,j,N)===!0){const J=w.__offset,Y=Array.isArray(w.value)?w.value:[w.value];let tt=0;for(let dt=0;dt<Y.length;dt++){const q=Y[dt],xt=_(q);typeof q=="number"||typeof q=="boolean"?(w.__data[0]=q,s.bufferSubData(s.UNIFORM_BUFFER,J+tt,w.__data)):q.isMatrix3?(w.__data[0]=q.elements[0],w.__data[1]=q.elements[1],w.__data[2]=q.elements[2],w.__data[3]=0,w.__data[4]=q.elements[3],w.__data[5]=q.elements[4],w.__data[6]=q.elements[5],w.__data[7]=0,w.__data[8]=q.elements[6],w.__data[9]=q.elements[7],w.__data[10]=q.elements[8],w.__data[11]=0):(q.toArray(w.__data,tt),tt+=xt.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,J,w.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(M,v,S,N){const T=M.value,C=v+"_"+S;if(N[C]===void 0)return typeof T=="number"||typeof T=="boolean"?N[C]=T:N[C]=T.clone(),!0;{const U=N[C];if(typeof T=="number"||typeof T=="boolean"){if(U!==T)return N[C]=T,!0}else if(U.equals(T)===!1)return U.copy(T),!0}return!1}function m(M){const v=M.uniforms;let S=0;const N=16;for(let C=0,U=v.length;C<U;C++){const j=Array.isArray(v[C])?v[C]:[v[C]];for(let y=0,w=j.length;y<w;y++){const J=j[y],Y=Array.isArray(J.value)?J.value:[J.value];for(let tt=0,dt=Y.length;tt<dt;tt++){const q=Y[tt],xt=_(q),st=S%N,Bt=st%xt.boundary,Vt=st+Bt;S+=Bt,Vt!==0&&N-Vt<xt.storage&&(S+=N-Vt),J.__data=new Float32Array(xt.storage/Float32Array.BYTES_PER_ELEMENT),J.__offset=S,S+=xt.storage}}}const T=S%N;return T>0&&(S+=N-T),M.__size=S,M.__cache={},this}function _(M){const v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function g(M){const v=M.target;v.removeEventListener("dispose",g);const S=a.indexOf(v.__bindingPointIndex);a.splice(S,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function p(){for(const M in i)s.deleteBuffer(i[M]);a=[],i={},r={}}return{bind:l,update:c,dispose:p}}class h1{constructor(t={}){const{canvas:e=Pd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const d=new Uint32Array(4),m=new Int32Array(4);let _=null,g=null;const p=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Bi,this.toneMapping=Bn,this.toneMappingExposure=1;const v=this;let S=!1,N=0,T=0,C=null,U=-1,j=null;const y=new fn,w=new fn;let J=null;const Y=new Ot(0);let tt=0,dt=e.width,q=e.height,xt=1,st=null,Bt=null;const Vt=new fn(0,0,dt,q),Wt=new fn(0,0,dt,q);let tn=!1;const gn=new cl;let at=!1,_t=!1;const te=new ge,Dt=new ge,we=new P,ye=new fn,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Qe=!1;function ht(){return C===null?xt:1}let I=n;function Et(A,k){return e.getContext(A,k)}try{const A={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r169"),e.addEventListener("webglcontextlost",ft,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",Yt,!1),I===null){const k="webgl2";if(I=Et(k,A),I===null)throw Et(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let wt,gt,Rt,fe,Xt,R,b,H,ot,ut,lt,ce,Lt,Kt,ln,vt,Jt,Re,Pe,ee,cn,Be,Hn,B;function qt(){wt=new p0(I),wt.init(),Be=new t1(I,wt),gt=new l0(I,wt,t,Be),Rt=new Zg(I),gt.reverseDepthBuffer&&Rt.buffers.depth.setReversed(!0),fe=new x0(I),Xt=new Ng,R=new $g(I,wt,Rt,Xt,gt,Be,fe),b=new h0(v),H=new d0(v),ot=new sp(I),Hn=new a0(I,ot),ut=new m0(I,ot,fe,Hn),lt=new v0(I,ut,ot,fe),Pe=new _0(I,gt,R),vt=new c0(Xt),ce=new Ug(v,b,H,wt,gt,Hn,vt),Lt=new l1(v,Xt),Kt=new Og,ln=new Hg(wt),Re=new r0(v,b,H,Rt,lt,f,l),Jt=new qg(v,lt,gt),B=new c1(I,fe,gt,Rt),ee=new o0(I,wt,fe),cn=new g0(I,wt,fe),fe.programs=ce.programs,v.capabilities=gt,v.extensions=wt,v.properties=Xt,v.renderLists=Kt,v.shadowMap=Jt,v.state=Rt,v.info=fe}qt();const it=new a1(v,I);this.xr=it,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const A=wt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=wt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(A){A!==void 0&&(xt=A,this.setSize(dt,q,!1))},this.getSize=function(A){return A.set(dt,q)},this.setSize=function(A,k,X=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}dt=A,q=k,e.width=Math.floor(A*xt),e.height=Math.floor(k*xt),X===!0&&(e.style.width=A+"px",e.style.height=k+"px"),this.setViewport(0,0,A,k)},this.getDrawingBufferSize=function(A){return A.set(dt*xt,q*xt).floor()},this.setDrawingBufferSize=function(A,k,X){dt=A,q=k,xt=X,e.width=Math.floor(A*X),e.height=Math.floor(k*X),this.setViewport(0,0,A,k)},this.getCurrentViewport=function(A){return A.copy(y)},this.getViewport=function(A){return A.copy(Vt)},this.setViewport=function(A,k,X,Z){A.isVector4?Vt.set(A.x,A.y,A.z,A.w):Vt.set(A,k,X,Z),Rt.viewport(y.copy(Vt).multiplyScalar(xt).round())},this.getScissor=function(A){return A.copy(Wt)},this.setScissor=function(A,k,X,Z){A.isVector4?Wt.set(A.x,A.y,A.z,A.w):Wt.set(A,k,X,Z),Rt.scissor(w.copy(Wt).multiplyScalar(xt).round())},this.getScissorTest=function(){return tn},this.setScissorTest=function(A){Rt.setScissorTest(tn=A)},this.setOpaqueSort=function(A){st=A},this.setTransparentSort=function(A){Bt=A},this.getClearColor=function(A){return A.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor.apply(Re,arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha.apply(Re,arguments)},this.clear=function(A=!0,k=!0,X=!0){let Z=0;if(A){let G=!1;if(C!==null){const Mt=C.texture.format;G=Mt===Wi||Mt===_i||Mt===zn}if(G){const Mt=C.texture.type,kt=Mt===Ht||Mt===We||Mt===Qi||Mt===ci||Mt===Fi||Mt===Hs,ae=Re.getClearColor(),he=Re.getClearAlpha(),Ae=ae.r,Te=ae.g,ue=ae.b;kt?(d[0]=Ae,d[1]=Te,d[2]=ue,d[3]=he,I.clearBufferuiv(I.COLOR,0,d)):(m[0]=Ae,m[1]=Te,m[2]=ue,m[3]=he,I.clearBufferiv(I.COLOR,0,m))}else Z|=I.COLOR_BUFFER_BIT}k&&(Z|=I.DEPTH_BUFFER_BIT,I.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),X&&(Z|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ft,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",Yt,!1),Kt.dispose(),ln.dispose(),Xt.dispose(),b.dispose(),H.dispose(),lt.dispose(),Hn.dispose(),B.dispose(),ce.dispose(),it.dispose(),it.removeEventListener("sessionstart",xd),it.removeEventListener("sessionend",_d),ga.stop()};function ft(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function zt(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const A=fe.autoReset,k=Jt.enabled,X=Jt.autoUpdate,Z=Jt.needsUpdate,G=Jt.type;qt(),fe.autoReset=A,Jt.enabled=k,Jt.autoUpdate=X,Jt.needsUpdate=Z,Jt.type=G}function Yt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function pn(A){const k=A.target;k.removeEventListener("dispose",pn),Si(k)}function Si(A){xs(A),Xt.remove(A)}function xs(A){const k=Xt.get(A).programs;k!==void 0&&(k.forEach(function(X){ce.releaseProgram(X)}),A.isShaderMaterial&&ce.releaseShaderCache(A))}this.renderBufferDirect=function(A,k,X,Z,G,Mt){k===null&&(k=Ne);const kt=G.isMesh&&G.matrixWorld.determinant()<0,ae=$x(A,k,X,Z,G);Rt.setMaterial(Z,kt);let he=X.index,Ae=1;if(Z.wireframe===!0){if(he=ut.getWireframeAttribute(X),he===void 0)return;Ae=2}const Te=X.drawRange,ue=X.attributes.position;let Rn=Te.start*Ae,Zn=(Te.start+Te.count)*Ae;Mt!==null&&(Rn=Math.max(Rn,Mt.start*Ae),Zn=Math.min(Zn,(Mt.start+Mt.count)*Ae)),he!==null?(Rn=Math.max(Rn,0),Zn=Math.min(Zn,he.count)):ue!=null&&(Rn=Math.max(Rn,0),Zn=Math.min(Zn,ue.count));const si=Zn-Rn;if(si<0||si===1/0)return;Hn.setup(G,Z,ae,X,he);let Ls,Sn=ee;if(he!==null&&(Ls=ot.get(he),Sn=cn,Sn.setIndex(Ls)),G.isMesh)Z.wireframe===!0?(Rt.setLineWidth(Z.wireframeLinewidth*ht()),Sn.setMode(I.LINES)):Sn.setMode(I.TRIANGLES);else if(G.isLine){let de=Z.linewidth;de===void 0&&(de=1),Rt.setLineWidth(de*ht()),G.isLineSegments?Sn.setMode(I.LINES):G.isLineLoop?Sn.setMode(I.LINE_LOOP):Sn.setMode(I.LINE_STRIP)}else G.isPoints?Sn.setMode(I.POINTS):G.isSprite&&Sn.setMode(I.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Sn.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(wt.get("WEBGL_multi_draw"))Sn.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const de=G._multiDrawStarts,ki=G._multiDrawCounts,bn=G._multiDrawCount,er=he?ot.get(he).bytesPerElement:1,no=Xt.get(Z).currentProgram.getUniforms();for(let Ds=0;Ds<bn;Ds++)no.setValue(I,"_gl_DrawID",Ds),Sn.render(de[Ds]/er,ki[Ds])}else if(G.isInstancedMesh)Sn.renderInstances(Rn,si,G.count);else if(X.isInstancedBufferGeometry){const de=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,ki=Math.min(X.instanceCount,de);Sn.renderInstances(Rn,si,ki)}else Sn.render(Rn,si)};function vn(A,k,X){A.transparent===!0&&A.side===Ie&&A.forceSinglePass===!1?(A.side=Ct,A.needsUpdate=!0,rc(A,k,X),A.side=Ke,A.needsUpdate=!0,rc(A,k,X),A.side=Ie):rc(A,k,X)}this.compile=function(A,k,X=null){X===null&&(X=A),g=ln.get(X),g.init(k),M.push(g),X.traverseVisible(function(G){G.isLight&&G.layers.test(k.layers)&&(g.pushLight(G),G.castShadow&&g.pushShadow(G))}),A!==X&&A.traverseVisible(function(G){G.isLight&&G.layers.test(k.layers)&&(g.pushLight(G),G.castShadow&&g.pushShadow(G))}),g.setupLights();const Z=new Set;return A.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const Mt=G.material;if(Mt)if(Array.isArray(Mt))for(let kt=0;kt<Mt.length;kt++){const ae=Mt[kt];vn(ae,X,G),Z.add(ae)}else vn(Mt,X,G),Z.add(Mt)}),M.pop(),g=null,Z},this.compileAsync=function(A,k,X=null){const Z=this.compile(A,k,X);return new Promise(G=>{function Mt(){if(Z.forEach(function(kt){Xt.get(kt).currentProgram.isReady()&&Z.delete(kt)}),Z.size===0){G(A);return}setTimeout(Mt,10)}wt.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let _s=null;function Sr(A){_s&&_s(A)}function xd(){ga.stop()}function _d(){ga.start()}const ga=new yu;ga.setAnimationLoop(Sr),typeof self<"u"&&ga.setContext(self),this.setAnimationLoop=function(A){_s=A,it.setAnimationLoop(A),A===null?ga.stop():ga.start()},it.addEventListener("sessionstart",xd),it.addEventListener("sessionend",_d),this.render=function(A,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(k),k=it.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,k,C),g=ln.get(A,M.length),g.init(k),M.push(g),Dt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),gn.setFromProjectionMatrix(Dt),_t=this.localClippingEnabled,at=vt.init(this.clippingPlanes,_t),_=Kt.get(A,p.length),_.init(),p.push(_),it.enabled===!0&&it.isPresenting===!0){const Mt=v.xr.getDepthSensingMesh();Mt!==null&&Gh(Mt,k,-1/0,v.sortObjects)}Gh(A,k,0,v.sortObjects),_.finish(),v.sortObjects===!0&&_.sort(st,Bt),Qe=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Qe&&Re.addToRenderList(_,A),this.info.render.frame++,at===!0&&vt.beginShadows();const X=g.state.shadowsArray;Jt.render(X,A,k),at===!0&&vt.endShadows(),this.info.autoReset===!0&&this.info.reset();const Z=_.opaque,G=_.transmissive;if(g.setupLights(),k.isArrayCamera){const Mt=k.cameras;if(G.length>0)for(let kt=0,ae=Mt.length;kt<ae;kt++){const he=Mt[kt];yd(Z,G,A,he)}Qe&&Re.render(A);for(let kt=0,ae=Mt.length;kt<ae;kt++){const he=Mt[kt];vd(_,A,he,he.viewport)}}else G.length>0&&yd(Z,G,A,k),Qe&&Re.render(A),vd(_,A,k);C!==null&&(R.updateMultisampleRenderTarget(C),R.updateRenderTargetMipmap(C)),A.isScene===!0&&A.onAfterRender(v,A,k),Hn.resetDefaultState(),U=-1,j=null,M.pop(),M.length>0?(g=M[M.length-1],at===!0&&vt.setGlobalState(v.clippingPlanes,g.state.camera)):g=null,p.pop(),p.length>0?_=p[p.length-1]:_=null};function Gh(A,k,X,Z){if(A.visible===!1)return;if(A.layers.test(k.layers)){if(A.isGroup)X=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(k);else if(A.isLight)g.pushLight(A),A.castShadow&&g.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||gn.intersectsSprite(A)){Z&&ye.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Dt);const kt=lt.update(A),ae=A.material;ae.visible&&_.push(A,kt,ae,X,ye.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||gn.intersectsObject(A))){const kt=lt.update(A),ae=A.material;if(Z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ye.copy(A.boundingSphere.center)):(kt.boundingSphere===null&&kt.computeBoundingSphere(),ye.copy(kt.boundingSphere.center)),ye.applyMatrix4(A.matrixWorld).applyMatrix4(Dt)),Array.isArray(ae)){const he=kt.groups;for(let Ae=0,Te=he.length;Ae<Te;Ae++){const ue=he[Ae],Rn=ae[ue.materialIndex];Rn&&Rn.visible&&_.push(A,kt,Rn,X,ye.z,ue)}}else ae.visible&&_.push(A,kt,ae,X,ye.z,null)}}const Mt=A.children;for(let kt=0,ae=Mt.length;kt<ae;kt++)Gh(Mt[kt],k,X,Z)}function vd(A,k,X,Z){const G=A.opaque,Mt=A.transmissive,kt=A.transparent;g.setupLightsView(X),at===!0&&vt.setGlobalState(v.clippingPlanes,X),Z&&Rt.viewport(y.copy(Z)),G.length>0&&sc(G,k,X),Mt.length>0&&sc(Mt,k,X),kt.length>0&&sc(kt,k,X),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function yd(A,k,X,Z){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[Z.id]===void 0&&(g.state.transmissionRenderTarget[Z.id]=new Js(1,1,{generateMipmaps:!0,type:wt.has("EXT_color_buffer_half_float")||wt.has("EXT_color_buffer_float")?Hi:Ht,minFilter:sn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:_n.workingColorSpace}));const Mt=g.state.transmissionRenderTarget[Z.id],kt=Z.viewport||y;Mt.setSize(kt.z,kt.w);const ae=v.getRenderTarget();v.setRenderTarget(Mt),v.getClearColor(Y),tt=v.getClearAlpha(),tt<1&&v.setClearColor(16777215,.5),v.clear(),Qe&&Re.render(X);const he=v.toneMapping;v.toneMapping=Bn;const Ae=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),g.setupLightsView(Z),at===!0&&vt.setGlobalState(v.clippingPlanes,Z),sc(A,X,Z),R.updateMultisampleRenderTarget(Mt),R.updateRenderTargetMipmap(Mt),wt.has("WEBGL_multisampled_render_to_texture")===!1){let Te=!1;for(let ue=0,Rn=k.length;ue<Rn;ue++){const Zn=k[ue],si=Zn.object,Ls=Zn.geometry,Sn=Zn.material,de=Zn.group;if(Sn.side===Ie&&si.layers.test(Z.layers)){const ki=Sn.side;Sn.side=Ct,Sn.needsUpdate=!0,Md(si,X,Z,Ls,Sn,de),Sn.side=ki,Sn.needsUpdate=!0,Te=!0}}Te===!0&&(R.updateMultisampleRenderTarget(Mt),R.updateRenderTargetMipmap(Mt))}v.setRenderTarget(ae),v.setClearColor(Y,tt),Ae!==void 0&&(Z.viewport=Ae),v.toneMapping=he}function sc(A,k,X){const Z=k.isScene===!0?k.overrideMaterial:null;for(let G=0,Mt=A.length;G<Mt;G++){const kt=A[G],ae=kt.object,he=kt.geometry,Ae=Z===null?kt.material:Z,Te=kt.group;ae.layers.test(X.layers)&&Md(ae,k,X,he,Ae,Te)}}function Md(A,k,X,Z,G,Mt){A.onBeforeRender(v,k,X,Z,G,Mt),A.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),G.onBeforeRender(v,k,X,Z,A,Mt),G.transparent===!0&&G.side===Ie&&G.forceSinglePass===!1?(G.side=Ct,G.needsUpdate=!0,v.renderBufferDirect(X,k,Z,G,A,Mt),G.side=Ke,G.needsUpdate=!0,v.renderBufferDirect(X,k,Z,G,A,Mt),G.side=Ie):v.renderBufferDirect(X,k,Z,G,A,Mt),A.onAfterRender(v,k,X,Z,G,Mt)}function rc(A,k,X){k.isScene!==!0&&(k=Ne);const Z=Xt.get(A),G=g.state.lights,Mt=g.state.shadowsArray,kt=G.state.version,ae=ce.getParameters(A,G.state,Mt,k,X),he=ce.getProgramCacheKey(ae);let Ae=Z.programs;Z.environment=A.isMeshStandardMaterial?k.environment:null,Z.fog=k.fog,Z.envMap=(A.isMeshStandardMaterial?H:b).get(A.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&A.envMap===null?k.environmentRotation:A.envMapRotation,Ae===void 0&&(A.addEventListener("dispose",pn),Ae=new Map,Z.programs=Ae);let Te=Ae.get(he);if(Te!==void 0){if(Z.currentProgram===Te&&Z.lightsStateVersion===kt)return bd(A,ae),Te}else ae.uniforms=ce.getUniforms(A),A.onBeforeCompile(ae,v),Te=ce.acquireProgram(ae,he),Ae.set(he,Te),Z.uniforms=ae.uniforms;const ue=Z.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ue.clippingPlanes=vt.uniform),bd(A,ae),Z.needsLights=e_(A),Z.lightsStateVersion=kt,Z.needsLights&&(ue.ambientLightColor.value=G.state.ambient,ue.lightProbe.value=G.state.probe,ue.directionalLights.value=G.state.directional,ue.directionalLightShadows.value=G.state.directionalShadow,ue.spotLights.value=G.state.spot,ue.spotLightShadows.value=G.state.spotShadow,ue.rectAreaLights.value=G.state.rectArea,ue.ltc_1.value=G.state.rectAreaLTC1,ue.ltc_2.value=G.state.rectAreaLTC2,ue.pointLights.value=G.state.point,ue.pointLightShadows.value=G.state.pointShadow,ue.hemisphereLights.value=G.state.hemi,ue.directionalShadowMap.value=G.state.directionalShadowMap,ue.directionalShadowMatrix.value=G.state.directionalShadowMatrix,ue.spotShadowMap.value=G.state.spotShadowMap,ue.spotLightMatrix.value=G.state.spotLightMatrix,ue.spotLightMap.value=G.state.spotLightMap,ue.pointShadowMap.value=G.state.pointShadowMap,ue.pointShadowMatrix.value=G.state.pointShadowMatrix),Z.currentProgram=Te,Z.uniformsList=null,Te}function Sd(A){if(A.uniformsList===null){const k=A.currentProgram.getUniforms();A.uniformsList=dl.seqWithValue(k.seq,A.uniforms)}return A.uniformsList}function bd(A,k){const X=Xt.get(A);X.outputColorSpace=k.outputColorSpace,X.batching=k.batching,X.batchingColor=k.batchingColor,X.instancing=k.instancing,X.instancingColor=k.instancingColor,X.instancingMorph=k.instancingMorph,X.skinning=k.skinning,X.morphTargets=k.morphTargets,X.morphNormals=k.morphNormals,X.morphColors=k.morphColors,X.morphTargetsCount=k.morphTargetsCount,X.numClippingPlanes=k.numClippingPlanes,X.numIntersection=k.numClipIntersection,X.vertexAlphas=k.vertexAlphas,X.vertexTangents=k.vertexTangents,X.toneMapping=k.toneMapping}function $x(A,k,X,Z,G){k.isScene!==!0&&(k=Ne),R.resetTextureUnits();const Mt=k.fog,kt=Z.isMeshStandardMaterial?k.environment:null,ae=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Bs,he=(Z.isMeshStandardMaterial?H:b).get(Z.envMap||kt),Ae=Z.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Te=!!X.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),ue=!!X.morphAttributes.position,Rn=!!X.morphAttributes.normal,Zn=!!X.morphAttributes.color;let si=Bn;Z.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(si=v.toneMapping);const Ls=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Sn=Ls!==void 0?Ls.length:0,de=Xt.get(Z),ki=g.state.lights;if(at===!0&&(_t===!0||A!==j)){const Gs=A===j&&Z.id===U;vt.setState(Z,A,Gs)}let bn=!1;Z.version===de.__version?(de.needsLights&&de.lightsStateVersion!==ki.state.version||de.outputColorSpace!==ae||G.isBatchedMesh&&de.batching===!1||!G.isBatchedMesh&&de.batching===!0||G.isBatchedMesh&&de.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&de.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&de.instancing===!1||!G.isInstancedMesh&&de.instancing===!0||G.isSkinnedMesh&&de.skinning===!1||!G.isSkinnedMesh&&de.skinning===!0||G.isInstancedMesh&&de.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&de.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&de.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&de.instancingMorph===!1&&G.morphTexture!==null||de.envMap!==he||Z.fog===!0&&de.fog!==Mt||de.numClippingPlanes!==void 0&&(de.numClippingPlanes!==vt.numPlanes||de.numIntersection!==vt.numIntersection)||de.vertexAlphas!==Ae||de.vertexTangents!==Te||de.morphTargets!==ue||de.morphNormals!==Rn||de.morphColors!==Zn||de.toneMapping!==si||de.morphTargetsCount!==Sn)&&(bn=!0):(bn=!0,de.__version=Z.version);let er=de.currentProgram;bn===!0&&(er=rc(Z,k,G));let no=!1,Ds=!1,Hh=!1;const fi=er.getUniforms(),Hr=de.uniforms;if(Rt.useProgram(er.program)&&(no=!0,Ds=!0,Hh=!0),Z.id!==U&&(U=Z.id,Ds=!0),no||j!==A){gt.reverseDepthBuffer?(te.copy(A.projectionMatrix),Ld(te),Dd(te),fi.setValue(I,"projectionMatrix",te)):fi.setValue(I,"projectionMatrix",A.projectionMatrix),fi.setValue(I,"viewMatrix",A.matrixWorldInverse);const Gs=fi.map.cameraPosition;Gs!==void 0&&Gs.setValue(I,we.setFromMatrixPosition(A.matrixWorld)),gt.logarithmicDepthBuffer&&fi.setValue(I,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&fi.setValue(I,"isOrthographic",A.isOrthographicCamera===!0),j!==A&&(j=A,Ds=!0,Hh=!0)}if(G.isSkinnedMesh){fi.setOptional(I,G,"bindMatrix"),fi.setOptional(I,G,"bindMatrixInverse");const Gs=G.skeleton;Gs&&(Gs.boneTexture===null&&Gs.computeBoneTexture(),fi.setValue(I,"boneTexture",Gs.boneTexture,R))}G.isBatchedMesh&&(fi.setOptional(I,G,"batchingTexture"),fi.setValue(I,"batchingTexture",G._matricesTexture,R),fi.setOptional(I,G,"batchingIdTexture"),fi.setValue(I,"batchingIdTexture",G._indirectTexture,R),fi.setOptional(I,G,"batchingColorTexture"),G._colorsTexture!==null&&fi.setValue(I,"batchingColorTexture",G._colorsTexture,R));const Wh=X.morphAttributes;if((Wh.position!==void 0||Wh.normal!==void 0||Wh.color!==void 0)&&Pe.update(G,X,er),(Ds||de.receiveShadow!==G.receiveShadow)&&(de.receiveShadow=G.receiveShadow,fi.setValue(I,"receiveShadow",G.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Hr.envMap.value=he,Hr.flipEnvMap.value=he.isCubeTexture&&he.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&k.environment!==null&&(Hr.envMapIntensity.value=k.environmentIntensity),Ds&&(fi.setValue(I,"toneMappingExposure",v.toneMappingExposure),de.needsLights&&t_(Hr,Hh),Mt&&Z.fog===!0&&Lt.refreshFogUniforms(Hr,Mt),Lt.refreshMaterialUniforms(Hr,Z,xt,q,g.state.transmissionRenderTarget[A.id]),dl.upload(I,Sd(de),Hr,R)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(dl.upload(I,Sd(de),Hr,R),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&fi.setValue(I,"center",G.center),fi.setValue(I,"modelViewMatrix",G.modelViewMatrix),fi.setValue(I,"normalMatrix",G.normalMatrix),fi.setValue(I,"modelMatrix",G.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const Gs=Z.uniformsGroups;for(let Xh=0,n_=Gs.length;Xh<n_;Xh++){const wd=Gs[Xh];B.update(wd,er),B.bind(wd,er)}}return er}function t_(A,k){A.ambientLightColor.needsUpdate=k,A.lightProbe.needsUpdate=k,A.directionalLights.needsUpdate=k,A.directionalLightShadows.needsUpdate=k,A.pointLights.needsUpdate=k,A.pointLightShadows.needsUpdate=k,A.spotLights.needsUpdate=k,A.spotLightShadows.needsUpdate=k,A.rectAreaLights.needsUpdate=k,A.hemisphereLights.needsUpdate=k}function e_(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(A,k,X){Xt.get(A.texture).__webglTexture=k,Xt.get(A.depthTexture).__webglTexture=X;const Z=Xt.get(A);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=X===void 0,Z.__autoAllocateDepthBuffer||wt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,k){const X=Xt.get(A);X.__webglFramebuffer=k,X.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(A,k=0,X=0){C=A,N=k,T=X;let Z=!0,G=null,Mt=!1,kt=!1;if(A){const he=Xt.get(A);if(he.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(I.FRAMEBUFFER,null),Z=!1;else if(he.__webglFramebuffer===void 0)R.setupRenderTarget(A);else if(he.__hasExternalTextures)R.rebindTextures(A,Xt.get(A.texture).__webglTexture,Xt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const ue=A.depthTexture;if(he.__boundDepthTexture!==ue){if(ue!==null&&Xt.has(ue)&&(A.width!==ue.image.width||A.height!==ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(A)}}const Ae=A.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(kt=!0);const Te=Xt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Te[k])?G=Te[k][X]:G=Te[k],Mt=!0):A.samples>0&&R.useMultisampledRTT(A)===!1?G=Xt.get(A).__webglMultisampledFramebuffer:Array.isArray(Te)?G=Te[X]:G=Te,y.copy(A.viewport),w.copy(A.scissor),J=A.scissorTest}else y.copy(Vt).multiplyScalar(xt).floor(),w.copy(Wt).multiplyScalar(xt).floor(),J=tn;if(Rt.bindFramebuffer(I.FRAMEBUFFER,G)&&Z&&Rt.drawBuffers(A,G),Rt.viewport(y),Rt.scissor(w),Rt.setScissorTest(J),Mt){const he=Xt.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+k,he.__webglTexture,X)}else if(kt){const he=Xt.get(A.texture),Ae=k||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,he.__webglTexture,X||0,Ae)}U=-1},this.readRenderTargetPixels=function(A,k,X,Z,G,Mt,kt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ae=Xt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&kt!==void 0&&(ae=ae[kt]),ae){Rt.bindFramebuffer(I.FRAMEBUFFER,ae);try{const he=A.texture,Ae=he.format,Te=he.type;if(!gt.textureFormatReadable(Ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!gt.textureTypeReadable(Te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=A.width-Z&&X>=0&&X<=A.height-G&&I.readPixels(k,X,Z,G,Be.convert(Ae),Be.convert(Te),Mt)}finally{const he=C!==null?Xt.get(C).__webglFramebuffer:null;Rt.bindFramebuffer(I.FRAMEBUFFER,he)}}},this.readRenderTargetPixelsAsync=async function(A,k,X,Z,G,Mt,kt){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ae=Xt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&kt!==void 0&&(ae=ae[kt]),ae){const he=A.texture,Ae=he.format,Te=he.type;if(!gt.textureFormatReadable(Ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!gt.textureTypeReadable(Te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=A.width-Z&&X>=0&&X<=A.height-G){Rt.bindFramebuffer(I.FRAMEBUFFER,ae);const ue=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,ue),I.bufferData(I.PIXEL_PACK_BUFFER,Mt.byteLength,I.STREAM_READ),I.readPixels(k,X,Z,G,Be.convert(Ae),Be.convert(Te),0);const Rn=C!==null?Xt.get(C).__webglFramebuffer:null;Rt.bindFramebuffer(I.FRAMEBUFFER,Rn);const Zn=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Id(I,Zn,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,ue),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Mt),I.deleteBuffer(ue),I.deleteSync(Zn),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,k=null,X=0){A.isTexture!==!0&&(Wo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,A=arguments[1]);const Z=Math.pow(2,-X),G=Math.floor(A.image.width*Z),Mt=Math.floor(A.image.height*Z),kt=k!==null?k.x:0,ae=k!==null?k.y:0;R.setTexture2D(A,0),I.copyTexSubImage2D(I.TEXTURE_2D,X,0,0,kt,ae,G,Mt),Rt.unbindTexture()},this.copyTextureToTexture=function(A,k,X=null,Z=null,G=0){A.isTexture!==!0&&(Wo("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,A=arguments[1],k=arguments[2],G=arguments[3]||0,X=null);let Mt,kt,ae,he,Ae,Te;X!==null?(Mt=X.max.x-X.min.x,kt=X.max.y-X.min.y,ae=X.min.x,he=X.min.y):(Mt=A.image.width,kt=A.image.height,ae=0,he=0),Z!==null?(Ae=Z.x,Te=Z.y):(Ae=0,Te=0);const ue=Be.convert(k.format),Rn=Be.convert(k.type);R.setTexture2D(k,0),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,k.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,k.unpackAlignment);const Zn=I.getParameter(I.UNPACK_ROW_LENGTH),si=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Ls=I.getParameter(I.UNPACK_SKIP_PIXELS),Sn=I.getParameter(I.UNPACK_SKIP_ROWS),de=I.getParameter(I.UNPACK_SKIP_IMAGES),ki=A.isCompressedTexture?A.mipmaps[G]:A.image;I.pixelStorei(I.UNPACK_ROW_LENGTH,ki.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ki.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ae),I.pixelStorei(I.UNPACK_SKIP_ROWS,he),A.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,G,Ae,Te,Mt,kt,ue,Rn,ki.data):A.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,G,Ae,Te,ki.width,ki.height,ue,ki.data):I.texSubImage2D(I.TEXTURE_2D,G,Ae,Te,Mt,kt,ue,Rn,ki),I.pixelStorei(I.UNPACK_ROW_LENGTH,Zn),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,si),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ls),I.pixelStorei(I.UNPACK_SKIP_ROWS,Sn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,de),G===0&&k.generateMipmaps&&I.generateMipmap(I.TEXTURE_2D),Rt.unbindTexture()},this.copyTextureToTexture3D=function(A,k,X=null,Z=null,G=0){A.isTexture!==!0&&(Wo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,Z=arguments[1]||null,A=arguments[2],k=arguments[3],G=arguments[4]||0);let Mt,kt,ae,he,Ae,Te,ue,Rn,Zn;const si=A.isCompressedTexture?A.mipmaps[G]:A.image;X!==null?(Mt=X.max.x-X.min.x,kt=X.max.y-X.min.y,ae=X.max.z-X.min.z,he=X.min.x,Ae=X.min.y,Te=X.min.z):(Mt=si.width,kt=si.height,ae=si.depth,he=0,Ae=0,Te=0),Z!==null?(ue=Z.x,Rn=Z.y,Zn=Z.z):(ue=0,Rn=0,Zn=0);const Ls=Be.convert(k.format),Sn=Be.convert(k.type);let de;if(k.isData3DTexture)R.setTexture3D(k,0),de=I.TEXTURE_3D;else if(k.isDataArrayTexture||k.isCompressedArrayTexture)R.setTexture2DArray(k,0),de=I.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,k.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,k.unpackAlignment);const ki=I.getParameter(I.UNPACK_ROW_LENGTH),bn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),er=I.getParameter(I.UNPACK_SKIP_PIXELS),no=I.getParameter(I.UNPACK_SKIP_ROWS),Ds=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,si.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,si.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,he),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ae),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Te),A.isDataTexture||A.isData3DTexture?I.texSubImage3D(de,G,ue,Rn,Zn,Mt,kt,ae,Ls,Sn,si.data):k.isCompressedArrayTexture?I.compressedTexSubImage3D(de,G,ue,Rn,Zn,Mt,kt,ae,Ls,si.data):I.texSubImage3D(de,G,ue,Rn,Zn,Mt,kt,ae,Ls,Sn,si),I.pixelStorei(I.UNPACK_ROW_LENGTH,ki),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,bn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,er),I.pixelStorei(I.UNPACK_SKIP_ROWS,no),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ds),G===0&&k.generateMipmaps&&I.generateMipmap(de),Rt.unbindTexture()},this.initRenderTarget=function(A){Xt.get(A).__webglFramebuffer===void 0&&R.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?R.setTextureCube(A,0):A.isData3DTexture?R.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?R.setTexture2DArray(A,0):R.setTexture2D(A,0),Rt.unbindTexture()},this.resetState=function(){N=0,T=0,C=null,Rt.reset(),Hn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return le}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===_a?"display-p3":"srgb",e.unpackColorSpace=_n.workingColorSpace===ur?"display-p3":"srgb"}}class ml{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ot(t),this.density=e}clone(){return new ml(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class eh{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ot(t),this.near=e,this.far=n}clone(){return new eh(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Qu extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cs,this.environmentIntensity=1,this.environmentRotation=new Cs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class nh{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ma,this.updateRanges=[],this.version=0,this.uuid=Gn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const rs=new P;class qa{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)rs.fromBufferAttribute(this,e),rs.applyMatrix4(t),this.setXYZ(e,rs.x,rs.y,rs.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rs.fromBufferAttribute(this,e),rs.applyNormalMatrix(t),this.setXYZ(e,rs.x,rs.y,rs.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rs.fromBufferAttribute(this,e),rs.transformDirection(t),this.setXYZ(e,rs.x,rs.y,rs.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Li(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Oe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Li(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Li(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Li(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Li(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),i=Oe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),i=Oe(i,this.array),r=Oe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Fn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new qa(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ih extends is{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ya;const xo=new P,Za=new P,Ka=new P,Ja=new ct,_o=new ct,ju=new ge,gl=new P,vo=new P,xl=new P,$u=new ct,sh=new ct,tf=new ct;class ef extends dn{constructor(t=new ih){if(super(),this.isSprite=!0,this.type="Sprite",Ya===void 0){Ya=new Ye;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new nh(e,5);Ya.setIndex([0,1,2,0,2,3]),Ya.setAttribute("position",new qa(n,3,0,!1)),Ya.setAttribute("uv",new qa(n,2,3,!1))}this.geometry=Ya,this.material=t,this.center=new ct(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Za.setFromMatrixScale(this.matrixWorld),ju.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ka.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Za.multiplyScalar(-Ka.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const a=this.center;_l(gl.set(-.5,-.5,0),Ka,a,Za,i,r),_l(vo.set(.5,-.5,0),Ka,a,Za,i,r),_l(xl.set(.5,.5,0),Ka,a,Za,i,r),$u.set(0,0),sh.set(1,0),tf.set(1,1);let o=t.ray.intersectTriangle(gl,vo,xl,!1,xo);if(o===null&&(_l(vo.set(-.5,.5,0),Ka,a,Za,i,r),sh.set(0,1),o=t.ray.intersectTriangle(gl,xl,vo,!1,xo),o===null))return;const l=t.ray.origin.distanceTo(xo);l<t.near||l>t.far||e.push({distance:l,point:xo.clone(),uv:Rs.getInterpolation(xo,gl,vo,xl,$u,sh,tf,new ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function _l(s,t,e,n,i,r){Ja.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(_o.x=r*Ja.x-i*Ja.y,_o.y=i*Ja.x+r*Ja.y):_o.copy(Ja),s.copy(t),s.x+=_o.x,s.y+=_o.y,s.applyMatrix4(ju)}const vl=new P,nf=new P;class u1 extends dn{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);const e=t.levels;for(let n=0,i=e.length;n<i;n++){const r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,n=0){e=Math.abs(e);const i=this.levels;let r;for(r=0;r<i.length&&!(e<i[r].distance);r++);return i.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){const e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){const i=e.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){const e=this.levels;if(e.length>0){let n,i;for(n=1,i=e.length;n<i;n++){let r=e[n].distance;if(e[n].object.visible&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){vl.setFromMatrixPosition(this.matrixWorld);const i=t.ray.origin.distanceTo(vl);this.getObjectForDistance(i).raycast(t,e)}}update(t){const e=this.levels;if(e.length>1){vl.setFromMatrixPosition(t.matrixWorld),nf.setFromMatrixPosition(this.matrixWorld);const n=vl.distanceTo(nf)/t.zoom;e[0].object.visible=!0;let i,r;for(i=1,r=e.length;i<r;i++){let a=e[i].distance;if(e[i].object.visible&&(a-=a*e[i].hysteresis),n>=a)e[i-1].object.visible=!1,e[i].object.visible=!0;else break}for(this._currentLevel=i-1;i<r;i++)e[i].object.visible=!1}}toJSON(t){const e=super.toJSON(t);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];const n=this.levels;for(let i=0,r=n.length;i<r;i++){const a=n[i];e.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return e}}const sf=new P,rf=new fn,af=new fn,f1=new P,of=new ge,yl=new P,rh=new ns,lf=new ge,ah=new ho;class d1 extends Mi{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=$t,this.bindMatrix=new ge,this.bindMatrixInverse=new ge,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ps),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,yl),this.boundingBox.expandByPoint(yl)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ns),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,yl),this.boundingSphere.expandByPoint(yl)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rh.copy(this.boundingSphere),rh.applyMatrix4(i),t.ray.intersectsSphere(rh)!==!1&&(lf.copy(i).invert(),ah.copy(t.ray).applyMatrix4(lf),!(this.boundingBox!==null&&ah.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,ah)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new fn,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===$t?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===be?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;rf.fromBufferAttribute(i.attributes.skinIndex,t),af.fromBufferAttribute(i.attributes.skinWeight,t),sf.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){const a=af.getComponent(r);if(a!==0){const o=rf.getComponent(r);of.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(f1.copy(sf).applyMatrix4(of),a)}}return e.applyMatrix4(this.bindMatrixInverse)}}class cf extends dn{constructor(){super(),this.isBone=!0,this.type="Bone"}}class _r extends hi{constructor(t=null,e=1,n=1,i,r,a,o,l,c=hn,h=hn,u,f){super(null,a,o,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const hf=new ge,p1=new ge;class oh{constructor(t=[],e=[]){this.uuid=Gn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ge)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new ge;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=t.length;r<a;r++){const o=t[r]?t[r].matrixWorld:p1;hf.multiplyMatrices(o,e[r]),hf.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new oh(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new _r(e,t,t,Nt,xi);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const r=t.bones[n];let a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new cf),this.bones.push(a),this.boneInverses.push(new ge().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){const a=e[i];t.bones.push(a.uuid);const o=n[i];t.boneInverses.push(o.toArray())}return t}}class yo extends Fn{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Qa=new ge,uf=new ge,Ml=[],ff=new ps,m1=new ge,Mo=new Mi,So=new ns;class df extends Mi{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new yo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,m1)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ps),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Qa),ff.copy(t.boundingBox).applyMatrix4(Qa),this.boundingBox.union(ff)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ns),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Qa),So.copy(t.boundingSphere).applyMatrix4(Qa),this.boundingSphere.union(So)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Mo.geometry=this.geometry,Mo.material=this.material,Mo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),So.copy(this.boundingSphere),So.applyMatrix4(n),t.ray.intersectsSphere(So)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Qa),uf.multiplyMatrices(n,Qa),Mo.matrixWorld=uf,Mo.raycast(t,Ml);for(let a=0,o=Ml.length;a<o;a++){const l=Ml[a];l.instanceId=r,l.object=this,e.push(l)}Ml.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new yo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new _r(new Float32Array(i*this.count),i,this.count,an,xi));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}function g1(s,t){return s.z-t.z}function x1(s,t){return t.z-s.z}class _1{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n){const i=this.pool,r=this.list;this.index>=i.length&&i.push({start:-1,count:-1,z:-1,index:-1});const a=i[this.index];r.push(a),this.index++,a.start=t.start,a.count=t.count,a.z=e,a.index=n}reset(){this.list.length=0,this.index=0}}const zr=new ge,lh=new ge,v1=new ge,y1=new Ot(1,1,1),pf=new ge,ch=new cl,Sl=new ps,sa=new ns,bo=new P,mf=new P,M1=new P,hh=new _1,Zi=new Mi,bl=[];function S1(s,t,e=0){const n=t.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==t.array.constructor){const i=s.count;for(let r=0;r<i;r++)for(let a=0;a<n;a++)t.setComponent(r+e,a,s.getComponent(r,a))}else t.array.set(s.array,e*n);t.needsUpdate=!0}class b1 extends Mi{get maxInstanceCount(){return this._maxInstanceCount}constructor(t,e,n=e*2,i){super(new Ye,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._drawInfo=[],this._availableInstanceIds=[],this._drawRanges=[],this._reservedRanges=[],this._bounds=[],this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._geometryInitialized=!1,this._geometryCount=0,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawInstances=null,this._visibilityChanged=!0,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4),n=new _r(e,t,t,Nt,xi);this._matricesTexture=n}_initIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);const e=new Uint32Array(t*t),n=new _r(e,t,t,zn,We);this._indirectTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);const e=new Float32Array(t*t*4).fill(1),n=new _r(e,t,t,Nt,xi);n.colorSpace=_n.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){const e=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(const r in t.attributes){const a=t.getAttribute(r),{array:o,itemSize:l,normalized:c}=a,h=new o.constructor(n*l),u=new Fn(h,l,c);e.setAttribute(r,u)}if(t.getIndex()!==null){const r=n>65535?new Uint32Array(i):new Uint16Array(i);e.setIndex(new Fn(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){const e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('BatchedMesh: All geometries must consistently have "index".');for(const n in e.attributes){if(!t.hasAttribute(n))throw new Error(`BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);const i=t.getAttribute(n),r=e.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error("BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ps);const t=this.boundingBox,e=this._drawInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;const r=e[n].geometryIndex;this.getMatrixAt(n,zr),this.getBoundingBoxAt(r,Sl).applyMatrix4(zr),t.union(Sl)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ns);const t=this.boundingSphere,e=this._drawInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;const r=e[n].geometryIndex;this.getMatrixAt(n,zr),this.getBoundingSphereAt(r,sa).applyMatrix4(zr),t.union(sa)}}addInstance(t){if(this._drawInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("BatchedMesh: Maximum item count reached.");const n={visible:!0,active:!0,geometryIndex:t};let i=null;this._availableInstanceIds.length>0?(i=this._availableInstanceIds.pop(),this._drawInfo[i]=n):(i=this._drawInfo.length,this._drawInfo.push(n));const r=this._matricesTexture,a=r.image.data;v1.toArray(a,i*16),r.needsUpdate=!0;const o=this._colorsTexture;return o&&(y1.toArray(o.image.data,i*4),o.needsUpdate=!0),i}addGeometry(t,e=-1,n=-1){if(this._initializeGeometry(t),this._validateGeometry(t),this._drawInfo.length>=this._maxInstanceCount)throw new Error("BatchedMesh: Maximum item count reached.");const i={vertexStart:-1,vertexCount:-1,indexStart:-1,indexCount:-1};let r=null;const a=this._reservedRanges,o=this._drawRanges,l=this._bounds;this._geometryCount!==0&&(r=a[a.length-1]),e===-1?i.vertexCount=t.getAttribute("position").count:i.vertexCount=e,r===null?i.vertexStart=0:i.vertexStart=r.vertexStart+r.vertexCount;const c=t.getIndex(),h=c!==null;if(h&&(n===-1?i.indexCount=c.count:i.indexCount=n,r===null?i.indexStart=0:i.indexStart=r.indexStart+r.indexCount),i.indexStart!==-1&&i.indexStart+i.indexCount>this._maxIndexCount||i.vertexStart+i.vertexCount>this._maxVertexCount)throw new Error("BatchedMesh: Reserved space request exceeds the maximum buffer size.");const u=this._geometryCount;return this._geometryCount++,a.push(i),o.push({start:h?i.indexStart:i.vertexStart,count:-1}),l.push({boxInitialized:!1,box:new ps,sphereInitialized:!1,sphere:new ns}),this.setGeometryAt(u,t),u}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);const n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),a=e.getIndex(),o=this._reservedRanges[t];if(i&&a.count>o.indexCount||e.attributes.position.count>o.vertexCount)throw new Error("BatchedMesh: Reserved space not large enough for provided geometry.");const l=o.vertexStart,c=o.vertexCount;for(const d in n.attributes){const m=e.getAttribute(d),_=n.getAttribute(d);S1(m,_,l);const g=m.itemSize;for(let p=m.count,M=c;p<M;p++){const v=l+p;for(let S=0;S<g;S++)_.setComponent(v,S,0)}_.needsUpdate=!0,_.addUpdateRange(l*g,c*g)}if(i){const d=o.indexStart;for(let m=0;m<a.count;m++)r.setX(d+m,l+a.getX(m));for(let m=a.count,_=o.indexCount;m<_;m++)r.setX(d+m,l);r.needsUpdate=!0,r.addUpdateRange(d,o.indexCount)}const h=this._bounds[t];e.boundingBox!==null?(h.box.copy(e.boundingBox),h.boxInitialized=!0):h.boxInitialized=!1,e.boundingSphere!==null?(h.sphere.copy(e.boundingSphere),h.sphereInitialized=!0):h.sphereInitialized=!1;const u=this._drawRanges[t],f=e.getAttribute("position");return u.count=i?a.count:f.count,this._visibilityChanged=!0,t}deleteInstance(t){const e=this._drawInfo;return t>=e.length||e[t].active===!1?this:(e[t].active=!1,this._availableInstanceIds.push(t),this._visibilityChanged=!0,this)}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;const n=this._bounds[t],i=n.box,r=this.geometry;if(n.boxInitialized===!1){i.makeEmpty();const a=r.index,o=r.attributes.position,l=this._drawRanges[t];for(let c=l.start,h=l.start+l.count;c<h;c++){let u=c;a&&(u=a.getX(u)),i.expandByPoint(bo.fromBufferAttribute(o,u))}n.boxInitialized=!0}return e.copy(i),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;const n=this._bounds[t],i=n.sphere,r=this.geometry;if(n.sphereInitialized===!1){i.makeEmpty(),this.getBoundingBoxAt(t,Sl),Sl.getCenter(i.center);const a=r.index,o=r.attributes.position,l=this._drawRanges[t];let c=0;for(let h=l.start,u=l.start+l.count;h<u;h++){let f=h;a&&(f=a.getX(f)),bo.fromBufferAttribute(o,f),c=Math.max(c,i.center.distanceToSquared(bo))}i.radius=Math.sqrt(c),n.sphereInitialized=!0}return e.copy(i),e}setMatrixAt(t,e){const n=this._drawInfo,i=this._matricesTexture,r=this._matricesTexture.image.data;return t>=n.length||n[t].active===!1?this:(e.toArray(r,t*16),i.needsUpdate=!0,this)}getMatrixAt(t,e){const n=this._drawInfo,i=this._matricesTexture.image.data;return t>=n.length||n[t].active===!1?null:e.fromArray(i,t*16)}setColorAt(t,e){this._colorsTexture===null&&this._initColorsTexture();const n=this._colorsTexture,i=this._colorsTexture.image.data,r=this._drawInfo;return t>=r.length||r[t].active===!1?this:(e.toArray(i,t*4),n.needsUpdate=!0,this)}getColorAt(t,e){const n=this._colorsTexture.image.data,i=this._drawInfo;return t>=i.length||i[t].active===!1?null:e.fromArray(n,t*4)}setVisibleAt(t,e){const n=this._drawInfo;return t>=n.length||n[t].active===!1||n[t].visible===e?this:(n[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){const e=this._drawInfo;return t>=e.length||e[t].active===!1?!1:e[t].visible}setGeometryIdAt(t,e){const n=this._drawInfo;return t>=n.length||n[t].active===!1||e<0||e>=this._geometryCount?null:(n[t].geometryIndex=e,this)}getGeometryIdAt(t){const e=this._drawInfo;return t>=e.length||e[t].active===!1?-1:e[t].geometryIndex}getGeometryRangeAt(t,e={}){if(t<0||t>=this._geometryCount)return null;const n=this._drawRanges[t];return e.start=n.start,e.count=n.count,e}raycast(t,e){const n=this._drawInfo,i=this._drawRanges,r=this.matrixWorld,a=this.geometry;Zi.material=this.material,Zi.geometry.index=a.index,Zi.geometry.attributes=a.attributes,Zi.geometry.boundingBox===null&&(Zi.geometry.boundingBox=new ps),Zi.geometry.boundingSphere===null&&(Zi.geometry.boundingSphere=new ns);for(let o=0,l=n.length;o<l;o++){if(!n[o].visible||!n[o].active)continue;const c=n[o].geometryIndex,h=i[c];Zi.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(o,Zi.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,Zi.geometry.boundingBox),this.getBoundingSphereAt(c,Zi.geometry.boundingSphere),Zi.raycast(t,bl);for(let u=0,f=bl.length;u<f;u++){const d=bl[u];d.object=this,d.batchId=o,e.push(d)}bl.length=0}Zi.material=null,Zi.geometry.index=null,Zi.geometry.attributes={},Zi.geometry.setDrawRange(0,1/0)}copy(t){return super.copy(t),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this._drawRanges=t._drawRanges.map(e=>({...e})),this._reservedRanges=t._reservedRanges.map(e=>({...e})),this._drawInfo=t._drawInfo.map(e=>({...e})),this._bounds=t._bounds.map(e=>({boxInitialized:e.boxInitialized,box:e.box.clone(),sphereInitialized:e.sphereInitialized,sphere:e.sphere.clone()})),this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._geometryCount=t._geometryCount,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){return this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this}onBeforeRender(t,e,n,i,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;const a=i.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,l=this._drawInfo,c=this._multiDrawStarts,h=this._multiDrawCounts,u=this._drawRanges,f=this.perObjectFrustumCulled,d=this._indirectTexture,m=d.image.data;f&&(pf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),ch.setFromProjectionMatrix(pf,t.coordinateSystem));let _=0;if(this.sortObjects){lh.copy(this.matrixWorld).invert(),bo.setFromMatrixPosition(n.matrixWorld).applyMatrix4(lh),mf.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(lh);for(let M=0,v=l.length;M<v;M++)if(l[M].visible&&l[M].active){const S=l[M].geometryIndex;this.getMatrixAt(M,zr),this.getBoundingSphereAt(S,sa).applyMatrix4(zr);let N=!1;if(f&&(N=!ch.intersectsSphere(sa)),!N){const T=M1.subVectors(sa.center,bo).dot(mf);hh.push(u[S],T,M)}}const g=hh.list,p=this.customSort;p===null?g.sort(r.transparent?x1:g1):p.call(this,g,n);for(let M=0,v=g.length;M<v;M++){const S=g[M];c[_]=S.start*o,h[_]=S.count,m[_]=S.index,_++}hh.reset()}else for(let g=0,p=l.length;g<p;g++)if(l[g].visible&&l[g].active){const M=l[g].geometryIndex;let v=!1;if(f&&(this.getMatrixAt(g,zr),this.getBoundingSphereAt(M,sa).applyMatrix4(zr),v=!ch.intersectsSphere(sa)),!v){const S=u[M];c[_]=S.start*o,h[_]=S.count,m[_]=g,_++}}d.needsUpdate=!0,this._multiDrawCount=_,this._visibilityChanged=!1}onBeforeShadow(t,e,n,i,r,a){this.onBeforeRender(t,null,i,r,a)}}class gs extends is{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const wl=new P,Al=new P,gf=new ge,wo=new ho,El=new ns,uh=new P,xf=new P;class ra extends dn{constructor(t=new Ye,e=new gs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)wl.fromBufferAttribute(e,i-1),Al.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=wl.distanceTo(Al);t.setAttribute("lineDistance",new re(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),El.copy(n.boundingSphere),El.applyMatrix4(i),El.radius+=r,t.ray.intersectsSphere(El)===!1)return;gf.copy(i).invert(),wo.copy(t.ray).applyMatrix4(gf);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let _=d,g=m-1;_<g;_+=c){const p=h.getX(_),M=h.getX(_+1),v=Tl(this,t,wo,l,p,M);v&&e.push(v)}if(this.isLineLoop){const _=h.getX(m-1),g=h.getX(d),p=Tl(this,t,wo,l,_,g);p&&e.push(p)}}else{const d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let _=d,g=m-1;_<g;_+=c){const p=Tl(this,t,wo,l,_,_+1);p&&e.push(p)}if(this.isLineLoop){const _=Tl(this,t,wo,l,m-1,d);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Tl(s,t,e,n,i,r){const a=s.geometry.attributes.position;if(wl.fromBufferAttribute(a,i),Al.fromBufferAttribute(a,r),e.distanceSqToSegment(wl,Al,uh,xf)>n)return;uh.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(uh);if(!(l<t.near||l>t.far))return{distance:l,point:xf.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const _f=new P,vf=new P;class vr extends ra{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)_f.fromBufferAttribute(e,i),vf.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+_f.distanceTo(vf);t.setAttribute("lineDistance",new re(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class w1 extends ra{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class fh extends is{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const yf=new ge,dh=new ho,Cl=new ns,Rl=new P;class Mf extends dn{constructor(t=new Ye,e=new fh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cl.copy(n.boundingSphere),Cl.applyMatrix4(i),Cl.radius+=r,t.ray.intersectsSphere(Cl)===!1)return;yf.copy(i).invert(),dh.copy(t.ray).applyMatrix4(yf);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=f,_=d;m<_;m++){const g=c.getX(m);Rl.fromBufferAttribute(u,g),Sf(Rl,g,l,i,t,e,this)}}else{const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let m=f,_=d;m<_;m++)Rl.fromBufferAttribute(u,m),Sf(Rl,m,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Sf(s,t,e,n,i,r,a){const o=dh.distanceSqToPoint(s);if(o<e){const l=new P;dh.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class A1 extends hi{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:pe,this.magFilter=r!==void 0?r:pe,this.generateMipmaps=!1;const h=this;function u(){h.needsUpdate=!0,t.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in t&&t.requestVideoFrameCallback(u)}clone(){return new this.constructor(this.image).copy(this)}update(){const t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}}class Z_ extends hi{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=hn,this.minFilter=hn,this.generateMipmaps=!1,this.needsUpdate=!0}}class ph extends hi{constructor(t,e,n,i,r,a,o,l,c,h,u,f){super(null,a,o,l,c,h,i,r,u,f),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}}class K_ extends ph{constructor(t,e,n,i,r,a){super(t,e,n,r,a),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=Cn,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class J_ extends ph{constructor(t,e,n){super(void 0,t[0].width,t[0].height,e,n,De),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}}class E1 extends hi{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class or{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);const h=n[i],f=n[i+1]-h,d=(a-h)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new ct:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new P,i=[],r=[],a=[],o=new P,l=new ge;for(let d=0;d<=t;d++){const m=d/t;i[d]=this.getTangentAt(m,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(Ft(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(Ft(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],d*m)),a[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class mh extends or{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ct){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class T1 extends mh{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function gh(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,i(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+n*o}}}const Pl=new P,xh=new gh,_h=new gh,vh=new gh;class bf extends or{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new P){const n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(Pl.subVectors(i[0],i[1]).add(i[0]),c=Pl);const u=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Pl.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Pl),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),xh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,_,g),_h.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,_,g),vh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(xh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),_h.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),vh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(xh.calc(l),_h.calc(l),vh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new P().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function wf(s,t,e,n,i){const r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function C1(s,t){const e=1-s;return e*e*t}function R1(s,t){return 2*(1-s)*s*t}function P1(s,t){return s*s*t}function Ao(s,t,e,n){return C1(s,t)+R1(s,e)+P1(s,n)}function I1(s,t){const e=1-s;return e*e*e*t}function L1(s,t){const e=1-s;return 3*e*e*s*t}function D1(s,t){return 3*(1-s)*s*s*t}function U1(s,t){return s*s*s*t}function Eo(s,t,e,n,i){return I1(s,t)+L1(s,e)+D1(s,n)+U1(s,i)}class Af extends or{constructor(t=new ct,e=new ct,n=new ct,i=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ct){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Eo(t,i.x,r.x,a.x,o.x),Eo(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class N1 extends or{constructor(t=new P,e=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new P){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Eo(t,i.x,r.x,a.x,o.x),Eo(t,i.y,r.y,a.y,o.y),Eo(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ef extends or{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class F1 extends or{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Tf extends or{constructor(t=new ct,e=new ct,n=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ct){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Ao(t,i.x,r.x,a.x),Ao(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Cf extends or{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Ao(t,i.x,r.x,a.x),Ao(t,i.y,r.y,a.y),Ao(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class yh extends or{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){const n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(wf(o,l.x,c.x,h.x,u.x),wf(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new ct().fromArray(i))}return this}}var Il=Object.freeze({__proto__:null,ArcCurve:T1,CatmullRomCurve3:bf,CubicBezierCurve:Af,CubicBezierCurve3:N1,EllipseCurve:mh,LineCurve:Ef,LineCurve3:F1,QuadraticBezierCurve:Tf,QuadraticBezierCurve3:Cf,SplineCurve:yh});class O1 extends or{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Il[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Il[i.type]().fromJSON(i))}return this}}class To extends O1{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Ef(this.currentPoint.clone(),new ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new Tf(this.currentPoint.clone(),new ct(t,e),new ct(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){const o=new Af(this.currentPoint.clone(),new ct(t,e),new ct(n,i),new ct(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new yh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){const c=new mh(t,e,n,i,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Co extends Ye{constructor(t=[new ct(0,-.5),new ct(.5,0),new ct(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Ft(i,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/e,u=new P,f=new ct,d=new P,m=new P,_=new P;let g=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:g=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,d.x=p*1,d.y=-g,d.z=p*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:g=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(m)}for(let M=0;M<=e;M++){const v=n+M*h*i,S=Math.sin(v),N=Math.cos(v);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*S,u.y=t[T].y,u.z=t[T].x*N,a.push(u.x,u.y,u.z),f.x=M/e,f.y=T/(t.length-1),o.push(f.x,f.y);const C=l[3*T+0]*S,U=l[3*T+1],j=l[3*T+0]*N;c.push(C,U,j)}}for(let M=0;M<e;M++)for(let v=0;v<t.length-1;v++){const S=v+M*t.length,N=S,T=S+t.length,C=S+t.length+1,U=S+1;r.push(N,T,U),r.push(C,U,T)}this.setIndex(r),this.setAttribute("position",new re(a,3)),this.setAttribute("uv",new re(o,2)),this.setAttribute("normal",new re(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Co(t.points,t.segments,t.phiStart,t.phiLength)}}class Mh extends Co{constructor(t=1,e=1,n=4,i=8){const r=new To;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new Mh(t.radius,t.length,t.capSegments,t.radialSegments)}}class Ll extends Ye{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new P,h=new ct;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(o,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ll(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ja extends Ye{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],f=[],d=[];let m=0;const _=[],g=n/2;let p=0;M(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new re(u,3)),this.setAttribute("normal",new re(f,3)),this.setAttribute("uv",new re(d,2));function M(){const S=new P,N=new P;let T=0;const C=(e-t)/n;for(let U=0;U<=r;U++){const j=[],y=U/r,w=y*(e-t)+t;for(let J=0;J<=i;J++){const Y=J/i,tt=Y*l+o,dt=Math.sin(tt),q=Math.cos(tt);N.x=w*dt,N.y=-y*n+g,N.z=w*q,u.push(N.x,N.y,N.z),S.set(dt,C,q).normalize(),f.push(S.x,S.y,S.z),d.push(Y,1-y),j.push(m++)}_.push(j)}for(let U=0;U<i;U++)for(let j=0;j<r;j++){const y=_[j][U],w=_[j+1][U],J=_[j+1][U+1],Y=_[j][U+1];t>0&&(h.push(y,w,Y),T+=3),e>0&&(h.push(w,J,Y),T+=3)}c.addGroup(p,T,0),p+=T}function v(S){const N=m,T=new ct,C=new P;let U=0;const j=S===!0?t:e,y=S===!0?1:-1;for(let J=1;J<=i;J++)u.push(0,g*y,0),f.push(0,y,0),d.push(.5,.5),m++;const w=m;for(let J=0;J<=i;J++){const tt=J/i*l+o,dt=Math.cos(tt),q=Math.sin(tt);C.x=j*q,C.y=g*y,C.z=j*dt,u.push(C.x,C.y,C.z),f.push(0,y,0),T.x=dt*.5+.5,T.y=q*.5*y+.5,d.push(T.x,T.y),m++}for(let J=0;J<i;J++){const Y=N+J,tt=w+J;S===!0?h.push(tt,tt+1,Y):h.push(tt+1,tt,Y),U+=3}c.addGroup(p,U,S===!0?1:2),p+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ja(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Dl extends ja{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Dl(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class aa extends Ye{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(r.slice(),3)),this.setAttribute("uv",new re(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const v=new P,S=new P,N=new P;for(let T=0;T<e.length;T+=3)d(e[T+0],v),d(e[T+1],S),d(e[T+2],N),l(v,S,N,M)}function l(M,v,S,N){const T=N+1,C=[];for(let U=0;U<=T;U++){C[U]=[];const j=M.clone().lerp(S,U/T),y=v.clone().lerp(S,U/T),w=T-U;for(let J=0;J<=w;J++)J===0&&U===T?C[U][J]=j:C[U][J]=j.clone().lerp(y,J/w)}for(let U=0;U<T;U++)for(let j=0;j<2*(T-U)-1;j++){const y=Math.floor(j/2);j%2===0?(f(C[U][y+1]),f(C[U+1][y]),f(C[U][y])):(f(C[U][y+1]),f(C[U+1][y+1]),f(C[U+1][y]))}}function c(M){const v=new P;for(let S=0;S<r.length;S+=3)v.x=r[S+0],v.y=r[S+1],v.z=r[S+2],v.normalize().multiplyScalar(M),r[S+0]=v.x,r[S+1]=v.y,r[S+2]=v.z}function h(){const M=new P;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];const S=g(M)/2/Math.PI+.5,N=p(M)/Math.PI+.5;a.push(S,1-N)}m(),u()}function u(){for(let M=0;M<a.length;M+=6){const v=a[M+0],S=a[M+2],N=a[M+4],T=Math.max(v,S,N),C=Math.min(v,S,N);T>.9&&C<.1&&(v<.2&&(a[M+0]+=1),S<.2&&(a[M+2]+=1),N<.2&&(a[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function d(M,v){const S=M*3;v.x=t[S+0],v.y=t[S+1],v.z=t[S+2]}function m(){const M=new P,v=new P,S=new P,N=new P,T=new ct,C=new ct,U=new ct;for(let j=0,y=0;j<r.length;j+=9,y+=6){M.set(r[j+0],r[j+1],r[j+2]),v.set(r[j+3],r[j+4],r[j+5]),S.set(r[j+6],r[j+7],r[j+8]),T.set(a[y+0],a[y+1]),C.set(a[y+2],a[y+3]),U.set(a[y+4],a[y+5]),N.copy(M).add(v).add(S).divideScalar(3);const w=g(N);_(T,y+0,M,w),_(C,y+2,v,w),_(U,y+4,S,w)}}function _(M,v,S,N){N<0&&M.x===1&&(a[v]=M.x-1),S.x===0&&S.z===0&&(a[v]=N/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new aa(t.vertices,t.indices,t.radius,t.details)}}class Sh extends aa{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Sh(t.radius,t.detail)}}const Ul=new P,Nl=new P,bh=new P,Fl=new Rs;class B1 extends Ye{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const i=Math.pow(10,4),r=Math.cos(Jn*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f={},d=[];for(let m=0;m<l;m+=3){a?(c[0]=a.getX(m),c[1]=a.getX(m+1),c[2]=a.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);const{a:_,b:g,c:p}=Fl;if(_.fromBufferAttribute(o,c[0]),g.fromBufferAttribute(o,c[1]),p.fromBufferAttribute(o,c[2]),Fl.getNormal(bh),u[0]=`${Math.round(_.x*i)},${Math.round(_.y*i)},${Math.round(_.z*i)}`,u[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[2]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let M=0;M<3;M++){const v=(M+1)%3,S=u[M],N=u[v],T=Fl[h[M]],C=Fl[h[v]],U=`${S}_${N}`,j=`${N}_${S}`;j in f&&f[j]?(bh.dot(f[j].normal)<=r&&(d.push(T.x,T.y,T.z),d.push(C.x,C.y,C.z)),f[j]=null):U in f||(f[U]={index0:c[M],index1:c[v],normal:bh.clone()})}}for(const m in f)if(f[m]){const{index0:_,index1:g}=f[m];Ul.fromBufferAttribute(o,_),Nl.fromBufferAttribute(o,g),d.push(Ul.x,Ul.y,Ul.z),d.push(Nl.x,Nl.y,Nl.z)}this.setAttribute("position",new re(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class oa extends To{constructor(t){super(t),this.uuid=Gn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new To().fromJSON(i))}return this}}const z1={triangulate:function(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=Rf(s,0,i,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,f,d;if(n&&(r=W1(s,t,r,e)),s.length>80*e){o=c=s[0],l=h=s[1];for(let m=e;m<i;m+=e)u=s[m],f=s[m+1],u<o&&(o=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-o,h-l),d=d!==0?32767/d:0}return Ro(r,a,e,o,l,d,0),a}};function Rf(s,t,e,n,i){let r,a;if(i===ex(s,t,e,n)>0)for(r=t;r<e;r+=n)a=Lf(r,s[r],s[r+1],a);else for(r=e-n;r>=t;r-=n)a=Lf(r,s[r],s[r+1],a);return a&&Ol(a,a.next)&&(Io(a),a=a.next),a}function la(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Ol(e,e.next)||ti(e.prev,e,e.next)===0)){if(Io(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ro(s,t,e,n,i,r,a){if(!s)return;!a&&r&&K1(s,n,i,r);let o=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?V1(s,n,i,r):k1(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(c.i/e|0),Io(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=G1(la(s),t,e),Ro(s,t,e,n,i,r,2)):a===2&&H1(s,t,e,n,i,r):Ro(la(s),t,e,n,i,r,1);break}}}function k1(s){const t=s.prev,e=s,n=s.next;if(ti(t,e,n)>=0)return!1;const i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=i<r?i<a?i:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,f=i>r?i>a?i:a:r>a?r:a,d=o>l?o>c?o:c:l>c?l:c;let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&$a(i,o,r,l,a,c,m.x,m.y)&&ti(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function V1(s,t,e,n){const i=s.prev,r=s,a=s.next;if(ti(i,r,a)>=0)return!1;const o=i.x,l=r.x,c=a.x,h=i.y,u=r.y,f=a.y,d=o<l?o<c?o:c:l<c?l:c,m=h<u?h<f?h:f:u<f?u:f,_=o>l?o>c?o:c:l>c?l:c,g=h>u?h>f?h:f:u>f?u:f,p=wh(d,m,t,e,n),M=wh(_,g,t,e,n);let v=s.prevZ,S=s.nextZ;for(;v&&v.z>=p&&S&&S.z<=M;){if(v.x>=d&&v.x<=_&&v.y>=m&&v.y<=g&&v!==i&&v!==a&&$a(o,h,l,u,c,f,v.x,v.y)&&ti(v.prev,v,v.next)>=0||(v=v.prevZ,S.x>=d&&S.x<=_&&S.y>=m&&S.y<=g&&S!==i&&S!==a&&$a(o,h,l,u,c,f,S.x,S.y)&&ti(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=_&&v.y>=m&&v.y<=g&&v!==i&&v!==a&&$a(o,h,l,u,c,f,v.x,v.y)&&ti(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;S&&S.z<=M;){if(S.x>=d&&S.x<=_&&S.y>=m&&S.y<=g&&S!==i&&S!==a&&$a(o,h,l,u,c,f,S.x,S.y)&&ti(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function G1(s,t,e){let n=s;do{const i=n.prev,r=n.next.next;!Ol(i,r)&&Pf(i,n,n.next,r)&&Po(i,r)&&Po(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Io(n),Io(n.next),n=s=r),n=n.next}while(n!==s);return la(n)}function H1(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&j1(a,o)){let l=If(a,o);a=la(a,a.next),l=la(l,l.next),Ro(a,t,e,n,i,r,0),Ro(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function W1(s,t,e,n){const i=[];let r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=Rf(s,o,l,n,!1),c===c.next&&(c.steiner=!0),i.push(Q1(c));for(i.sort(X1),r=0;r<i.length;r++)e=q1(i[r],e);return e}function X1(s,t){return s.x-t.x}function q1(s,t){const e=Y1(s,t);if(!e)return t;const n=If(e,s);return la(n,n.next),la(e,e.next)}function Y1(s,t){let e=t,n=-1/0,i;const r=s.x,a=s.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const f=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,i=e.x<e.next.x?e:e.next,f===r))return i}e=e.next}while(e!==t);if(!i)return null;const o=i,l=i.x,c=i.y;let h=1/0,u;e=i;do r>=e.x&&e.x>=l&&r!==e.x&&$a(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),Po(e,s)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&Z1(i,e)))&&(i=e,h=u)),e=e.next;while(e!==o);return i}function Z1(s,t){return ti(s.prev,s,t.prev)<0&&ti(t.next,s,s.next)<0}function K1(s,t,e,n){let i=s;do i.z===0&&(i.z=wh(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,J1(i)}function J1(s){let t,e,n,i,r,a,o,l,c=1;do{for(e=s,s=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,o--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,c*=2}while(a>1);return s}function wh(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Q1(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function $a(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function j1(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!$1(s,t)&&(Po(s,t)&&Po(t,s)&&tx(s,t)&&(ti(s.prev,s,t.prev)||ti(s,t.prev,t))||Ol(s,t)&&ti(s.prev,s,s.next)>0&&ti(t.prev,t,t.next)>0)}function ti(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Ol(s,t){return s.x===t.x&&s.y===t.y}function Pf(s,t,e,n){const i=zl(ti(s,t,e)),r=zl(ti(s,t,n)),a=zl(ti(e,n,s)),o=zl(ti(e,n,t));return!!(i!==r&&a!==o||i===0&&Bl(s,e,t)||r===0&&Bl(s,n,t)||a===0&&Bl(e,s,n)||o===0&&Bl(e,t,n))}function Bl(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function zl(s){return s>0?1:s<0?-1:0}function $1(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Pf(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Po(s,t){return ti(s.prev,s,s.next)<0?ti(s,t,s.next)>=0&&ti(s,s.prev,t)>=0:ti(s,t,s.prev)<0||ti(s,s.next,t)<0}function tx(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function If(s,t){const e=new Ah(s.i,s.x,s.y),n=new Ah(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Lf(s,t,e,n){const i=new Ah(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Io(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Ah(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ex(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}class yr{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return yr.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];Df(t),Uf(n,t);let a=t.length;e.forEach(Df);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,Uf(n,e[l]);const o=z1.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Df(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Uf(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class kl extends Ye{constructor(t=new oa([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new re(i,3)),this.setAttribute("uv",new re(r,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:nx;let v,S=!1,N,T,C,U;p&&(v=p.getSpacedPoints(h),S=!0,f=!1,N=p.computeFrenetFrames(h,!1),T=new P,C=new P,U=new P),f||(g=0,d=0,m=0,_=0);const j=o.extractPoints(c);let y=j.shape;const w=j.holes;if(!yr.isClockWise(y)){y=y.reverse();for(let ht=0,I=w.length;ht<I;ht++){const Et=w[ht];yr.isClockWise(Et)&&(w[ht]=Et.reverse())}}const Y=yr.triangulateShape(y,w),tt=y;for(let ht=0,I=w.length;ht<I;ht++){const Et=w[ht];y=y.concat(Et)}function dt(ht,I,Et){return I||console.error("THREE.ExtrudeGeometry: vec does not exist"),ht.clone().addScaledVector(I,Et)}const q=y.length,xt=Y.length;function st(ht,I,Et){let wt,gt,Rt;const fe=ht.x-I.x,Xt=ht.y-I.y,R=Et.x-ht.x,b=Et.y-ht.y,H=fe*fe+Xt*Xt,ot=fe*b-Xt*R;if(Math.abs(ot)>Number.EPSILON){const ut=Math.sqrt(H),lt=Math.sqrt(R*R+b*b),ce=I.x-Xt/ut,Lt=I.y+fe/ut,Kt=Et.x-b/lt,ln=Et.y+R/lt,vt=((Kt-ce)*b-(ln-Lt)*R)/(fe*b-Xt*R);wt=ce+fe*vt-ht.x,gt=Lt+Xt*vt-ht.y;const Jt=wt*wt+gt*gt;if(Jt<=2)return new ct(wt,gt);Rt=Math.sqrt(Jt/2)}else{let ut=!1;fe>Number.EPSILON?R>Number.EPSILON&&(ut=!0):fe<-Number.EPSILON?R<-Number.EPSILON&&(ut=!0):Math.sign(Xt)===Math.sign(b)&&(ut=!0),ut?(wt=-Xt,gt=fe,Rt=Math.sqrt(H)):(wt=fe,gt=Xt,Rt=Math.sqrt(H/2))}return new ct(wt/Rt,gt/Rt)}const Bt=[];for(let ht=0,I=tt.length,Et=I-1,wt=ht+1;ht<I;ht++,Et++,wt++)Et===I&&(Et=0),wt===I&&(wt=0),Bt[ht]=st(tt[ht],tt[Et],tt[wt]);const Vt=[];let Wt,tn=Bt.concat();for(let ht=0,I=w.length;ht<I;ht++){const Et=w[ht];Wt=[];for(let wt=0,gt=Et.length,Rt=gt-1,fe=wt+1;wt<gt;wt++,Rt++,fe++)Rt===gt&&(Rt=0),fe===gt&&(fe=0),Wt[wt]=st(Et[wt],Et[Rt],Et[fe]);Vt.push(Wt),tn=tn.concat(Wt)}for(let ht=0;ht<g;ht++){const I=ht/g,Et=d*Math.cos(I*Math.PI/2),wt=m*Math.sin(I*Math.PI/2)+_;for(let gt=0,Rt=tt.length;gt<Rt;gt++){const fe=dt(tt[gt],Bt[gt],wt);Dt(fe.x,fe.y,-Et)}for(let gt=0,Rt=w.length;gt<Rt;gt++){const fe=w[gt];Wt=Vt[gt];for(let Xt=0,R=fe.length;Xt<R;Xt++){const b=dt(fe[Xt],Wt[Xt],wt);Dt(b.x,b.y,-Et)}}}const gn=m+_;for(let ht=0;ht<q;ht++){const I=f?dt(y[ht],tn[ht],gn):y[ht];S?(C.copy(N.normals[0]).multiplyScalar(I.x),T.copy(N.binormals[0]).multiplyScalar(I.y),U.copy(v[0]).add(C).add(T),Dt(U.x,U.y,U.z)):Dt(I.x,I.y,0)}for(let ht=1;ht<=h;ht++)for(let I=0;I<q;I++){const Et=f?dt(y[I],tn[I],gn):y[I];S?(C.copy(N.normals[ht]).multiplyScalar(Et.x),T.copy(N.binormals[ht]).multiplyScalar(Et.y),U.copy(v[ht]).add(C).add(T),Dt(U.x,U.y,U.z)):Dt(Et.x,Et.y,u/h*ht)}for(let ht=g-1;ht>=0;ht--){const I=ht/g,Et=d*Math.cos(I*Math.PI/2),wt=m*Math.sin(I*Math.PI/2)+_;for(let gt=0,Rt=tt.length;gt<Rt;gt++){const fe=dt(tt[gt],Bt[gt],wt);Dt(fe.x,fe.y,u+Et)}for(let gt=0,Rt=w.length;gt<Rt;gt++){const fe=w[gt];Wt=Vt[gt];for(let Xt=0,R=fe.length;Xt<R;Xt++){const b=dt(fe[Xt],Wt[Xt],wt);S?Dt(b.x,b.y+v[h-1].y,v[h-1].x+Et):Dt(b.x,b.y,u+Et)}}}at(),_t();function at(){const ht=i.length/3;if(f){let I=0,Et=q*I;for(let wt=0;wt<xt;wt++){const gt=Y[wt];we(gt[2]+Et,gt[1]+Et,gt[0]+Et)}I=h+g*2,Et=q*I;for(let wt=0;wt<xt;wt++){const gt=Y[wt];we(gt[0]+Et,gt[1]+Et,gt[2]+Et)}}else{for(let I=0;I<xt;I++){const Et=Y[I];we(Et[2],Et[1],Et[0])}for(let I=0;I<xt;I++){const Et=Y[I];we(Et[0]+q*h,Et[1]+q*h,Et[2]+q*h)}}n.addGroup(ht,i.length/3-ht,0)}function _t(){const ht=i.length/3;let I=0;te(tt,I),I+=tt.length;for(let Et=0,wt=w.length;Et<wt;Et++){const gt=w[Et];te(gt,I),I+=gt.length}n.addGroup(ht,i.length/3-ht,1)}function te(ht,I){let Et=ht.length;for(;--Et>=0;){const wt=Et;let gt=Et-1;gt<0&&(gt=ht.length-1);for(let Rt=0,fe=h+g*2;Rt<fe;Rt++){const Xt=q*Rt,R=q*(Rt+1),b=I+wt+Xt,H=I+gt+Xt,ot=I+gt+R,ut=I+wt+R;ye(b,H,ot,ut)}}}function Dt(ht,I,Et){l.push(ht),l.push(I),l.push(Et)}function we(ht,I,Et){Ne(ht),Ne(I),Ne(Et);const wt=i.length/3,gt=M.generateTopUV(n,i,wt-3,wt-2,wt-1);Qe(gt[0]),Qe(gt[1]),Qe(gt[2])}function ye(ht,I,Et,wt){Ne(ht),Ne(I),Ne(wt),Ne(I),Ne(Et),Ne(wt);const gt=i.length/3,Rt=M.generateSideWallUV(n,i,gt-6,gt-3,gt-2,gt-1);Qe(Rt[0]),Qe(Rt[1]),Qe(Rt[3]),Qe(Rt[1]),Qe(Rt[2]),Qe(Rt[3])}function Ne(ht){i.push(l[ht*3+0]),i.push(l[ht*3+1]),i.push(l[ht*3+2])}function Qe(ht){r.push(ht.x),r.push(ht.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return ix(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Il[i.type]().fromJSON(i)),new kl(n,t.options)}}const nx={generateTopUV:function(s,t,e,n,i){const r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new ct(r,a),new ct(o,l),new ct(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],m=t[i*3+2],_=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ct(a,1-l),new ct(c,1-u),new ct(f,1-m),new ct(_,1-p)]:[new ct(o,1-l),new ct(h,1-u),new ct(d,1-m),new ct(g,1-p)]}};function ix(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Eh extends aa{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Eh(t.radius,t.detail)}}class Vl extends aa{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Vl(t.radius,t.detail)}}class Th extends Ye{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],h=[];let u=t;const f=(e-t)/i,d=new P,m=new ct;for(let _=0;_<=i;_++){for(let g=0;g<=n;g++){const p=r+g/n*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}u+=f}for(let _=0;_<i;_++){const g=_*(n+1);for(let p=0;p<n;p++){const M=p+g,v=M,S=M+n+1,N=M+n+2,T=M+1;o.push(v,S,T),o.push(S,N,T)}}this.setIndex(o),this.setAttribute("position",new re(l,3)),this.setAttribute("normal",new re(c,3)),this.setAttribute("uv",new re(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Th(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Gl extends Ye{constructor(t=new oa([new ct(0,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],r=[],a=[];let o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new re(i,3)),this.setAttribute("normal",new re(r,3)),this.setAttribute("uv",new re(a,2));function c(h){const u=i.length/3,f=h.extractPoints(e);let d=f.shape;const m=f.holes;yr.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){const M=m[g];yr.isClockWise(M)===!0&&(m[g]=M.reverse())}const _=yr.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){const M=m[g];d=d.concat(M)}for(let g=0,p=d.length;g<p;g++){const M=d[g];i.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let g=0,p=_.length;g<p;g++){const M=_[g],v=M[0]+u,S=M[1]+u,N=M[2]+u;n.push(v,S,N),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return sx(e,t)}static fromJSON(t,e){const n=[];for(let i=0,r=t.shapes.length;i<r;i++){const a=e[t.shapes[i]];n.push(a)}return new Gl(n,t.curveSegments)}}function sx(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){const i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}class Lo extends Ye{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new P,f=new P,d=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){const M=[],v=p/n;let S=0;p===0&&a===0?S=.5/e:p===n&&l===Math.PI&&(S=-.5/e);for(let N=0;N<=e;N++){const T=N/e;u.x=-t*Math.cos(i+T*r)*Math.sin(a+v*o),u.y=t*Math.cos(a+v*o),u.z=t*Math.sin(i+T*r)*Math.sin(a+v*o),m.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),g.push(T+S,1-v),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){const v=h[p][M+1],S=h[p][M],N=h[p+1][M],T=h[p+1][M+1];(p!==0||a>0)&&d.push(v,S,T),(p!==n-1||l<Math.PI)&&d.push(S,N,T)}this.setIndex(d),this.setAttribute("position",new re(m,3)),this.setAttribute("normal",new re(_,3)),this.setAttribute("uv",new re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lo(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ch extends aa{constructor(t=1,e=0){const n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ch(t.radius,t.detail)}}class Hl extends Ye{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],l=[],c=[],h=new P,u=new P,f=new P;for(let d=0;d<=n;d++)for(let m=0;m<=i;m++){const _=m/i*r,g=d/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(_),u.y=(t+e*Math.cos(g))*Math.sin(_),u.z=e*Math.sin(g),o.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(m/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=i;m++){const _=(i+1)*d+m-1,g=(i+1)*(d-1)+m-1,p=(i+1)*(d-1)+m,M=(i+1)*d+m;a.push(_,g,M),a.push(g,p,M)}this.setIndex(a),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(l,3)),this.setAttribute("uv",new re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hl(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Rh extends Ye{constructor(t=1,e=.4,n=64,i=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:i,p:r,q:a},n=Math.floor(n),i=Math.floor(i);const o=[],l=[],c=[],h=[],u=new P,f=new P,d=new P,m=new P,_=new P,g=new P,p=new P;for(let v=0;v<=n;++v){const S=v/n*r*Math.PI*2;M(S,r,a,t,d),M(S+.01,r,a,t,m),g.subVectors(m,d),p.addVectors(m,d),_.crossVectors(g,p),p.crossVectors(_,g),_.normalize(),p.normalize();for(let N=0;N<=i;++N){const T=N/i*Math.PI*2,C=-e*Math.cos(T),U=e*Math.sin(T);u.x=d.x+(C*p.x+U*_.x),u.y=d.y+(C*p.y+U*_.y),u.z=d.z+(C*p.z+U*_.z),l.push(u.x,u.y,u.z),f.subVectors(u,d).normalize(),c.push(f.x,f.y,f.z),h.push(v/n),h.push(N/i)}}for(let v=1;v<=n;v++)for(let S=1;S<=i;S++){const N=(i+1)*(v-1)+(S-1),T=(i+1)*v+(S-1),C=(i+1)*v+S,U=(i+1)*(v-1)+S;o.push(N,T,U),o.push(T,C,U)}this.setIndex(o),this.setAttribute("position",new re(l,3)),this.setAttribute("normal",new re(c,3)),this.setAttribute("uv",new re(h,2));function M(v,S,N,T,C){const U=Math.cos(v),j=Math.sin(v),y=N/S*v,w=Math.cos(y);C.x=T*(2+w)*.5*U,C.y=T*(2+w)*j*.5,C.z=T*Math.sin(y)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rh(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}}class Wl extends Ye{constructor(t=new Cf(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new P,l=new P,c=new ct;let h=new P;const u=[],f=[],d=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new re(u,3)),this.setAttribute("normal",new re(f,3)),this.setAttribute("uv",new re(d,2));function _(){for(let v=0;v<e;v++)g(v);g(r===!1?e:0),M(),p()}function g(v){h=t.getPointAt(v/e,h);const S=a.normals[v],N=a.binormals[v];for(let T=0;T<=i;T++){const C=T/i*Math.PI*2,U=Math.sin(C),j=-Math.cos(C);l.x=j*S.x+U*N.x,l.y=j*S.y+U*N.y,l.z=j*S.z+U*N.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function p(){for(let v=1;v<=e;v++)for(let S=1;S<=i;S++){const N=(i+1)*(v-1)+(S-1),T=(i+1)*v+(S-1),C=(i+1)*v+S,U=(i+1)*(v-1)+S;m.push(N,T,U),m.push(T,C,U)}}function M(){for(let v=0;v<=e;v++)for(let S=0;S<=i;S++)c.x=v/e,c.y=S/i,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Wl(new Il[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class rx extends Ye{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){const e=[],n=new Set,i=new P,r=new P;if(t.index!==null){const a=t.attributes.position,o=t.index;let l=t.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){const u=l[c],f=u.start,d=u.count;for(let m=f,_=f+d;m<_;m+=3)for(let g=0;g<3;g++){const p=o.getX(m+g),M=o.getX(m+(g+1)%3);i.fromBufferAttribute(a,p),r.fromBufferAttribute(a,M),Nf(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}}else{const a=t.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){const h=3*o+c,u=3*o+(c+1)%3;i.fromBufferAttribute(a,h),r.fromBufferAttribute(a,u),Nf(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new re(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}function Nf(s,t,e){const n=`${s.x},${s.y},${s.z}-${t.x},${t.y},${t.z}`,i=`${t.x},${t.y},${t.z}-${s.x},${s.y},${s.z}`;return e.has(n)===!0||e.has(i)===!0?!1:(e.add(n),e.add(i),!0)}var Ff=Object.freeze({__proto__:null,BoxGeometry:Qr,CapsuleGeometry:Mh,CircleGeometry:Ll,ConeGeometry:Dl,CylinderGeometry:ja,DodecahedronGeometry:Sh,EdgesGeometry:B1,ExtrudeGeometry:kl,IcosahedronGeometry:Eh,LatheGeometry:Co,OctahedronGeometry:Vl,PlaneGeometry:Va,PolyhedronGeometry:aa,RingGeometry:Th,ShapeGeometry:Gl,SphereGeometry:Lo,TetrahedronGeometry:Ch,TorusGeometry:Hl,TorusKnotGeometry:Rh,TubeGeometry:Wl,WireframeGeometry:rx});class ax extends is{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ot(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}}class ox extends tr{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ph extends is{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Os,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Of extends Ph{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ct(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ft(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ot(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ot(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ot(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class lx extends is{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ot(16777215),this.specular=new Ot(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Os,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cs,this.combine=Mn,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class cx extends is{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ot(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Os,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}class hx extends is{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Os,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}}class ux extends is{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Os,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cs,this.combine=Mn,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class fx extends is{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Ot(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Os,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.flatShading=t.flatShading,this.fog=t.fog,this}}class dx extends gs{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}}function ca(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Bf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function zf(s){function t(i,r){return s[i]-s[r]}const e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function Ih(s,t,e){const n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){const o=e[r]*t;for(let l=0;l!==t;++l)i[a++]=s[o+l]}return i}function Lh(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(t.push(r.time),e.push.apply(e,a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(t.push(r.time),e.push(a)),r=s[i++];while(r!==void 0)}function px(s,t,e,n,i=30){const r=s.clone();r.name=t;const a=[];for(let l=0;l<r.tracks.length;++l){const c=r.tracks[l],h=c.getValueSize(),u=[],f=[];for(let d=0;d<c.times.length;++d){const m=c.times[d]*i;if(!(m<e||m>=n)){u.push(c.times[d]);for(let _=0;_<h;++_)f.push(c.values[d*h+_])}}u.length!==0&&(c.times=ca(u,c.times.constructor),c.values=ca(f,c.values.constructor),a.push(c))}r.tracks=a;let o=1/0;for(let l=0;l<r.tracks.length;++l)o>r.tracks[l].times[0]&&(o=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*o);return r.resetDuration(),r}function mx(s,t=0,e=s,n=30){n<=0&&(n=30);const i=e.tracks.length,r=t/n;for(let a=0;a<i;++a){const o=e.tracks[a],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;const c=s.tracks.find(function(p){return p.name===o.name&&p.ValueTypeName===l});if(c===void 0)continue;let h=0;const u=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=u/3);let f=0;const d=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(f=d/3);const m=o.times.length-1;let _;if(r<=o.times[0]){const p=h,M=u-h;_=o.values.slice(p,M)}else if(r>=o.times[m]){const p=m*u+h,M=p+u-h;_=o.values.slice(p,M)}else{const p=o.createInterpolant(),M=h,v=u-h;p.evaluate(r),_=p.resultBuffer.slice(M,v)}l==="quaternion"&&new ds().fromArray(_).normalize().conjugate().toArray(_);const g=c.times.length;for(let p=0;p<g;++p){const M=p*d+f;if(l==="quaternion")ds.multiplyQuaternionsFlat(c.values,M,_,0,c.values,M);else{const v=d-f*2;for(let S=0;S<v;++S)c.values[M+S]-=_[S]}}}return s.blendMode=Uo,s}const Q_={convertArray:ca,isTypedArray:Bf,getKeyframeOrder:zf,sortedArray:Ih,flattenJSON:Lh,subclip:px,makeClipAdditive:mx};class Xl{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],r=e[n-1];t:{e:{let a;n:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break e}a=e.length;break n}if(!(t>=r)){const o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break e}a=n,n=0;break n}break t}for(;n<a;){const o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class gx extends Xl{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xi,endingEnd:Xi}}intervalChanged_(t,e,n){const i=this.parameterPositions;let r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ss:r=t,o=2*e-n;break;case bs:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ss:a=t,l=2*n-e;break;case bs:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}const c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(i-e),_=m*m,g=_*m,p=-f*g+2*f*_-f*m,M=(1+f)*g+(-1.5-2*f)*_+(-.5+f)*m+1,v=(-1-d)*g+(1.5+d)*_+.5*m,S=d*g-d*_;for(let N=0;N!==o;++N)r[N]=p*a[h+N]+M*a[c+N]+v*a[l+N]+S*a[u+N];return r}}class kf extends Xl{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}}class xx extends Xl{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class lr{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ca(e,this.TimeBufferType),this.values=ca(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ca(t.times,Array),values:ca(t.values,Array)};const i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new xx(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new kf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new gx(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case rr:e=this.InterpolantFactoryMethodDiscrete;break;case Cr:e=this.InterpolantFactoryMethodLinear;break;case hr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rr;case this.InterpolantFactoryMethodLinear:return Cr;case this.InterpolantFactoryMethodSmooth:return hr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&Bf(i))for(let o=0,l=i.length;o!==l;++o){const c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===hr,r=t.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{const u=o*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){const _=e[u+m];if(_!==e[f+m]||_!==e[d+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];const u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}}lr.prototype.TimeBufferType=Float32Array,lr.prototype.ValueBufferType=Float32Array,lr.prototype.DefaultInterpolation=Cr;class to extends lr{constructor(t,e,n){super(t,e,n)}}to.prototype.ValueTypeName="bool",to.prototype.ValueBufferType=Array,to.prototype.DefaultInterpolation=rr,to.prototype.InterpolantFactoryMethodLinear=void 0,to.prototype.InterpolantFactoryMethodSmooth=void 0;class Vf extends lr{}Vf.prototype.ValueTypeName="color";class ql extends lr{}ql.prototype.ValueTypeName="number";class _x extends Xl{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e);let c=t*o;for(let h=c+o;c!==h;c+=4)ds.slerpFlat(r,0,a,c-o,a,c,l);return r}}class Yl extends lr{InterpolantFactoryMethodLinear(t){return new _x(this.times,this.values,this.getValueSize(),t)}}Yl.prototype.ValueTypeName="quaternion",Yl.prototype.InterpolantFactoryMethodSmooth=void 0;class eo extends lr{constructor(t,e,n){super(t,e,n)}}eo.prototype.ValueTypeName="string",eo.prototype.ValueBufferType=Array,eo.prototype.DefaultInterpolation=rr,eo.prototype.InterpolantFactoryMethodLinear=void 0,eo.prototype.InterpolantFactoryMethodSmooth=void 0;class Zl extends lr{}Zl.prototype.ValueTypeName="vector";class Kl{constructor(t="",e=-1,n=[],i=qi){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=Gn(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(yx(n[a]).scale(i));const r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,a=n.length;r!==a;++r)e.push(lr.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const r=e.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const h=zf(l);l=Ih(l,1,h),c=Ih(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new ql(".morphTargetInfluences["+e[o].name+"]",l,c).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=t.length;o<l;o++){const c=t[o],h=c.name.match(r);if(h&&h.length>1){const u=h[1];let f=i[u];f||(i[u]=f=[]),f.push(c)}}const a=[];for(const o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],e,n));return a}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,f,d,m,_){if(d.length!==0){const g=[],p=[];Lh(d,g,p,m),g.length!==0&&_.push(new u(f,g,p))}},i=[],r=t.name||"default",a=t.fps||30,o=t.blendMode;let l=t.length||-1;const c=t.hierarchy||[];for(let u=0;u<c.length;u++){const f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let _=0;_<f[m].morphTargets.length;_++)d[f[m].morphTargets[_]]=-1;for(const _ in d){const g=[],p=[];for(let M=0;M!==f[m].morphTargets.length;++M){const v=f[m];g.push(v.time),p.push(v.morphTarget===_?1:0)}i.push(new ql(".morphTargetInfluence["+_+"]",g,p))}l=d.length*a}else{const d=".bones["+e[u].name+"]";n(Zl,d+".position",f,"pos",i),n(Yl,d+".quaternion",f,"rot",i),n(Zl,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,l,i,o)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,i=t.length;n!==i;++n){const r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function vx(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ql;case"vector":case"vector2":case"vector3":case"vector4":return Zl;case"color":return Vf;case"quaternion":return Yl;case"bool":case"boolean":return to;case"string":return eo}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function yx(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=vx(s.type);if(s.times===void 0){const e=[],n=[];Lh(s.keys,e,n,"value"),s.times=e,s.values=n}return t.parse!==void 0?t.parse(s):new t(s.name,s.times,s.values,s.interpolation)}const kr={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Gf{constructor(t,e,n){const i=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}}const Mx=new Gf;class Is{constructor(t){this.manager=t!==void 0?t:Mx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Is.DEFAULT_MATERIAL_NAME="__DEFAULT";const Mr={};class Sx extends Error{constructor(t,e){super(t),this.response=e}}class Vr extends Is{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=kr.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(Mr[t]!==void 0){Mr[t].push({onLoad:e,onProgress:n,onError:i});return}Mr[t]=[],Mr[t].push({onLoad:e,onProgress:n,onError:i});const a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Mr[t],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0;let _=0;const g=new ReadableStream({start(p){M();function M(){u.read().then(({done:v,value:S})=>{if(v)p.close();else{_+=S.byteLength;const N=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:d});for(let T=0,C=h.length;T<C;T++){const U=h[T];U.onProgress&&U.onProgress(N)}p.enqueue(S),M()}},v=>{p.error(v)})}}});return new Response(g)}else throw new Sx(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o===void 0)return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(m=>d.decode(m))}}}).then(c=>{kr.add(t,c);const h=Mr[t];delete Mr[t];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{const h=Mr[t];if(h===void 0)throw this.manager.itemError(t),c;delete Mr[t];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class j_ extends Is{constructor(t){super(t)}load(t,e,n,i){const r=this,a=new Vr(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){i?i(l):console.error(l),r.manager.itemError(t)}},n,i)}parse(t){const e=[];for(let n=0;n<t.length;n++){const i=Kl.parse(t[n]);e.push(i)}return e}}class $_ extends Is{constructor(t){super(t)}load(t,e,n,i){const r=this,a=[],o=new ph,l=new Vr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function h(u){l.load(t[u],function(f){const d=r.parse(f,!0);a[u]={width:d.width,height:d.height,format:d.format,mipmaps:d.mipmaps},c+=1,c===6&&(d.mipmapCount===1&&(o.minFilter=pe),o.image=a,o.format=d.format,o.needsUpdate=!0,e&&e(o))},n,i)}if(Array.isArray(t))for(let u=0,f=t.length;u<f;++u)h(u);else l.load(t,function(u){const f=r.parse(u,!0);if(f.isCubemap){const d=f.mipmaps.length/f.mipmapCount;for(let m=0;m<d;m++){a[m]={mipmaps:[]};for(let _=0;_<f.mipmapCount;_++)a[m].mipmaps.push(f.mipmaps[m*f.mipmapCount+_]),a[m].format=f.format,a[m].width=f.width,a[m].height=f.height}o.image=a}else o.image.width=f.width,o.image.height=f.height,o.mipmaps=f.mipmaps;f.mipmapCount===1&&(o.minFilter=pe),o.format=f.format,o.needsUpdate=!0,e&&e(o)},n,i);return o}}class Jl extends Is{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=kr.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;const o=ao("img");function l(){h(),kr.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),i&&i(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}}class tv extends Is{constructor(t){super(t)}load(t,e,n,i){const r=new ol;r.colorSpace=Bi;const a=new Jl(this.manager);a.setCrossOrigin(this.crossOrigin),a.setPath(this.path);let o=0;function l(c){a.load(t[c],function(h){r.images[c]=h,o++,o===6&&(r.needsUpdate=!0,e&&e(r))},void 0,i)}for(let c=0;c<t.length;++c)l(c);return r}}class ev extends Is{constructor(t){super(t)}load(t,e,n,i){const r=this,a=new _r,o=new Vr(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(t,function(l){let c;try{c=r.parse(l)}catch(h){if(i!==void 0)i(h);else{console.error(h);return}}c.image!==void 0?a.image=c.image:c.data!==void 0&&(a.image.width=c.width,a.image.height=c.height,a.image.data=c.data),a.wrapS=c.wrapS!==void 0?c.wrapS:Cn,a.wrapT=c.wrapT!==void 0?c.wrapT:Cn,a.magFilter=c.magFilter!==void 0?c.magFilter:pe,a.minFilter=c.minFilter!==void 0?c.minFilter:pe,a.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(a.colorSpace=c.colorSpace),c.flipY!==void 0&&(a.flipY=c.flipY),c.format!==void 0&&(a.format=c.format),c.type!==void 0&&(a.type=c.type),c.mipmaps!==void 0&&(a.mipmaps=c.mipmaps,a.minFilter=sn),c.mipmapCount===1&&(a.minFilter=pe),c.generateMipmaps!==void 0&&(a.generateMipmaps=c.generateMipmaps),a.needsUpdate=!0,e&&e(a,c)},n,i),a}}class bx extends Is{constructor(t){super(t)}load(t,e,n,i){const r=new hi,a=new Jl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}}class ha extends dn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Hf extends ha{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Dh=new ge,Wf=new P,Xf=new P;class Uh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cl,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new fn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Wf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wf),Xf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xf),e.updateMatrixWorld(),Dh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Dh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class wx extends Uh{constructor(){super(new zi(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=on*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Ax extends ha{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new wx}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const qf=new ge,Do=new P,Nh=new P;class Ex extends Uh{constructor(){super(new zi(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ct(4,2),this._viewportCount=6,this._viewports=[new fn(2,1,1,1),new fn(0,1,1,1),new fn(3,1,1,1),new fn(1,1,1,1),new fn(3,0,1,1),new fn(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Do.setFromMatrixPosition(t.matrixWorld),n.position.copy(Do),Nh.copy(n.position),Nh.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Nh),n.updateMatrixWorld(),i.makeTranslation(-Do.x,-Do.y,-Do.z),qf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qf)}}class Yf extends ha{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Ex}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Tx extends Uh{constructor(){super(new Wc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Zf extends ha{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new Tx}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Cx extends ha{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class Rx extends ha{constructor(t,e,n=10,i=10){super(t,e),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(t){this.intensity=t/(this.width*this.height*Math.PI)}copy(t){return super.copy(t),this.width=t.width,this.height=t.height,this}toJSON(t){const e=super.toJSON(t);return e.object.width=this.width,e.object.height=this.height,e}}class Px{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let t=0;t<9;t++)this.coefficients.push(new P)}set(t){for(let e=0;e<9;e++)this.coefficients[e].copy(t[e]);return this}zero(){for(let t=0;t<9;t++)this.coefficients[t].set(0,0,0);return this}getAt(t,e){const n=t.x,i=t.y,r=t.z,a=this.coefficients;return e.copy(a[0]).multiplyScalar(.282095),e.addScaledVector(a[1],.488603*i),e.addScaledVector(a[2],.488603*r),e.addScaledVector(a[3],.488603*n),e.addScaledVector(a[4],1.092548*(n*i)),e.addScaledVector(a[5],1.092548*(i*r)),e.addScaledVector(a[6],.315392*(3*r*r-1)),e.addScaledVector(a[7],1.092548*(n*r)),e.addScaledVector(a[8],.546274*(n*n-i*i)),e}getIrradianceAt(t,e){const n=t.x,i=t.y,r=t.z,a=this.coefficients;return e.copy(a[0]).multiplyScalar(.886227),e.addScaledVector(a[1],1.023328*i),e.addScaledVector(a[2],1.023328*r),e.addScaledVector(a[3],1.023328*n),e.addScaledVector(a[4],.858086*n*i),e.addScaledVector(a[5],.858086*i*r),e.addScaledVector(a[6],.743125*r*r-.247708),e.addScaledVector(a[7],.858086*n*r),e.addScaledVector(a[8],.429043*(n*n-i*i)),e}add(t){for(let e=0;e<9;e++)this.coefficients[e].add(t.coefficients[e]);return this}addScaledSH(t,e){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(t.coefficients[n],e);return this}scale(t){for(let e=0;e<9;e++)this.coefficients[e].multiplyScalar(t);return this}lerp(t,e){for(let n=0;n<9;n++)this.coefficients[n].lerp(t.coefficients[n],e);return this}equals(t){for(let e=0;e<9;e++)if(!this.coefficients[e].equals(t.coefficients[e]))return!1;return!0}copy(t){return this.set(t.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(t,e=0){const n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(t,e+i*3);return this}toArray(t=[],e=0){const n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(t,e+i*3);return t}static getBasisAt(t,e){const n=t.x,i=t.y,r=t.z;e[0]=.282095,e[1]=.488603*i,e[2]=.488603*r,e[3]=.488603*n,e[4]=1.092548*n*i,e[5]=1.092548*i*r,e[6]=.315392*(3*r*r-1),e[7]=1.092548*n*r,e[8]=.546274*(n*n-i*i)}}class Ix extends ha{constructor(t=new Px,e=1){super(void 0,e),this.isLightProbe=!0,this.sh=t}copy(t){return super.copy(t),this.sh.copy(t.sh),this}fromJSON(t){return this.intensity=t.intensity,this.sh.fromArray(t.sh),this}toJSON(t){const e=super.toJSON(t);return e.object.sh=this.sh.toArray(),e}}class Fh extends Is{constructor(t){super(t),this.textures={}}load(t,e,n,i){const r=this,a=new Vr(r.manager);a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){i?i(l):console.error(l),r.manager.itemError(t)}},n,i)}parse(t){const e=this.textures;function n(r){return e[r]===void 0&&console.warn("THREE.MaterialLoader: Undefined texture",r),e[r]}const i=this.createMaterialFromType(t.type);if(t.uuid!==void 0&&(i.uuid=t.uuid),t.name!==void 0&&(i.name=t.name),t.color!==void 0&&i.color!==void 0&&i.color.setHex(t.color),t.roughness!==void 0&&(i.roughness=t.roughness),t.metalness!==void 0&&(i.metalness=t.metalness),t.sheen!==void 0&&(i.sheen=t.sheen),t.sheenColor!==void 0&&(i.sheenColor=new Ot().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(i.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&i.emissive!==void 0&&i.emissive.setHex(t.emissive),t.specular!==void 0&&i.specular!==void 0&&i.specular.setHex(t.specular),t.specularIntensity!==void 0&&(i.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&i.specularColor!==void 0&&i.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(i.shininess=t.shininess),t.clearcoat!==void 0&&(i.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(i.dispersion=t.dispersion),t.iridescence!==void 0&&(i.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(i.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(i.transmission=t.transmission),t.thickness!==void 0&&(i.thickness=t.thickness),t.attenuationDistance!==void 0&&(i.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&i.attenuationColor!==void 0&&i.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(i.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(i.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(i.fog=t.fog),t.flatShading!==void 0&&(i.flatShading=t.flatShading),t.blending!==void 0&&(i.blending=t.blending),t.combine!==void 0&&(i.combine=t.combine),t.side!==void 0&&(i.side=t.side),t.shadowSide!==void 0&&(i.shadowSide=t.shadowSide),t.opacity!==void 0&&(i.opacity=t.opacity),t.transparent!==void 0&&(i.transparent=t.transparent),t.alphaTest!==void 0&&(i.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(i.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(i.depthFunc=t.depthFunc),t.depthTest!==void 0&&(i.depthTest=t.depthTest),t.depthWrite!==void 0&&(i.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(i.colorWrite=t.colorWrite),t.blendSrc!==void 0&&(i.blendSrc=t.blendSrc),t.blendDst!==void 0&&(i.blendDst=t.blendDst),t.blendEquation!==void 0&&(i.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(i.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(i.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(i.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&i.blendColor!==void 0&&i.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(i.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(i.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(i.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(i.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(i.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(i.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(i.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(i.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(i.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(i.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(i.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(i.rotation=t.rotation),t.linewidth!==void 0&&(i.linewidth=t.linewidth),t.dashSize!==void 0&&(i.dashSize=t.dashSize),t.gapSize!==void 0&&(i.gapSize=t.gapSize),t.scale!==void 0&&(i.scale=t.scale),t.polygonOffset!==void 0&&(i.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(i.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(i.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(i.dithering=t.dithering),t.alphaToCoverage!==void 0&&(i.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(i.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(i.forceSinglePass=t.forceSinglePass),t.visible!==void 0&&(i.visible=t.visible),t.toneMapped!==void 0&&(i.toneMapped=t.toneMapped),t.userData!==void 0&&(i.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?i.vertexColors=t.vertexColors>0:i.vertexColors=t.vertexColors),t.uniforms!==void 0)for(const r in t.uniforms){const a=t.uniforms[r];switch(i.uniforms[r]={},a.type){case"t":i.uniforms[r].value=n(a.value);break;case"c":i.uniforms[r].value=new Ot().setHex(a.value);break;case"v2":i.uniforms[r].value=new ct().fromArray(a.value);break;case"v3":i.uniforms[r].value=new P().fromArray(a.value);break;case"v4":i.uniforms[r].value=new fn().fromArray(a.value);break;case"m3":i.uniforms[r].value=new He().fromArray(a.value);break;case"m4":i.uniforms[r].value=new ge().fromArray(a.value);break;default:i.uniforms[r].value=a.value}}if(t.defines!==void 0&&(i.defines=t.defines),t.vertexShader!==void 0&&(i.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(i.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(i.glslVersion=t.glslVersion),t.extensions!==void 0)for(const r in t.extensions)i.extensions[r]=t.extensions[r];if(t.lights!==void 0&&(i.lights=t.lights),t.clipping!==void 0&&(i.clipping=t.clipping),t.size!==void 0&&(i.size=t.size),t.sizeAttenuation!==void 0&&(i.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(i.map=n(t.map)),t.matcap!==void 0&&(i.matcap=n(t.matcap)),t.alphaMap!==void 0&&(i.alphaMap=n(t.alphaMap)),t.bumpMap!==void 0&&(i.bumpMap=n(t.bumpMap)),t.bumpScale!==void 0&&(i.bumpScale=t.bumpScale),t.normalMap!==void 0&&(i.normalMap=n(t.normalMap)),t.normalMapType!==void 0&&(i.normalMapType=t.normalMapType),t.normalScale!==void 0){let r=t.normalScale;Array.isArray(r)===!1&&(r=[r,r]),i.normalScale=new ct().fromArray(r)}return t.displacementMap!==void 0&&(i.displacementMap=n(t.displacementMap)),t.displacementScale!==void 0&&(i.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(i.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(i.roughnessMap=n(t.roughnessMap)),t.metalnessMap!==void 0&&(i.metalnessMap=n(t.metalnessMap)),t.emissiveMap!==void 0&&(i.emissiveMap=n(t.emissiveMap)),t.emissiveIntensity!==void 0&&(i.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(i.specularMap=n(t.specularMap)),t.specularIntensityMap!==void 0&&(i.specularIntensityMap=n(t.specularIntensityMap)),t.specularColorMap!==void 0&&(i.specularColorMap=n(t.specularColorMap)),t.envMap!==void 0&&(i.envMap=n(t.envMap)),t.envMapRotation!==void 0&&i.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(i.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(i.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(i.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(i.lightMap=n(t.lightMap)),t.lightMapIntensity!==void 0&&(i.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(i.aoMap=n(t.aoMap)),t.aoMapIntensity!==void 0&&(i.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(i.gradientMap=n(t.gradientMap)),t.clearcoatMap!==void 0&&(i.clearcoatMap=n(t.clearcoatMap)),t.clearcoatRoughnessMap!==void 0&&(i.clearcoatRoughnessMap=n(t.clearcoatRoughnessMap)),t.clearcoatNormalMap!==void 0&&(i.clearcoatNormalMap=n(t.clearcoatNormalMap)),t.clearcoatNormalScale!==void 0&&(i.clearcoatNormalScale=new ct().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(i.iridescenceMap=n(t.iridescenceMap)),t.iridescenceThicknessMap!==void 0&&(i.iridescenceThicknessMap=n(t.iridescenceThicknessMap)),t.transmissionMap!==void 0&&(i.transmissionMap=n(t.transmissionMap)),t.thicknessMap!==void 0&&(i.thicknessMap=n(t.thicknessMap)),t.anisotropyMap!==void 0&&(i.anisotropyMap=n(t.anisotropyMap)),t.sheenColorMap!==void 0&&(i.sheenColorMap=n(t.sheenColorMap)),t.sheenRoughnessMap!==void 0&&(i.sheenRoughnessMap=n(t.sheenRoughnessMap)),i}setTextures(t){return this.textures=t,this}createMaterialFromType(t){return Fh.createMaterialFromType(t)}static createMaterialFromType(t){const e={ShadowMaterial:ax,SpriteMaterial:ih,RawShaderMaterial:ox,ShaderMaterial:tr,PointsMaterial:fh,MeshPhysicalMaterial:Of,MeshStandardMaterial:Ph,MeshPhongMaterial:lx,MeshToonMaterial:cx,MeshNormalMaterial:hx,MeshLambertMaterial:ux,MeshDepthMaterial:Ku,MeshDistanceMaterial:Ju,MeshBasicMaterial:Or,MeshMatcapMaterial:fx,LineDashedMaterial:dx,LineBasicMaterial:gs,Material:is};return new e[t]}}class Kf{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class Lx extends Ye{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class Dx extends Is{constructor(t){super(t)}load(t,e,n,i){const r=this,a=new Vr(r.manager);a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){i?i(l):console.error(l),r.manager.itemError(t)}},n,i)}parse(t){const e={},n={};function i(d,m){if(e[m]!==void 0)return e[m];const g=d.interleavedBuffers[m],p=r(d,g.buffer),M=Aa(g.type,p),v=new nh(M,g.stride);return v.uuid=g.uuid,e[m]=v,v}function r(d,m){if(n[m]!==void 0)return n[m];const g=d.arrayBuffers[m],p=new Uint32Array(g).buffer;return n[m]=p,p}const a=t.isInstancedBufferGeometry?new Lx:new Ye,o=t.data.index;if(o!==void 0){const d=Aa(o.type,o.array);a.setIndex(new Fn(d,1))}const l=t.data.attributes;for(const d in l){const m=l[d];let _;if(m.isInterleavedBufferAttribute){const g=i(t.data,m.data);_=new qa(g,m.itemSize,m.offset,m.normalized)}else{const g=Aa(m.type,m.array),p=m.isInstancedBufferAttribute?yo:Fn;_=new p(g,m.itemSize,m.normalized)}m.name!==void 0&&(_.name=m.name),m.usage!==void 0&&_.setUsage(m.usage),a.setAttribute(d,_)}const c=t.data.morphAttributes;if(c)for(const d in c){const m=c[d],_=[];for(let g=0,p=m.length;g<p;g++){const M=m[g];let v;if(M.isInterleavedBufferAttribute){const S=i(t.data,M.data);v=new qa(S,M.itemSize,M.offset,M.normalized)}else{const S=Aa(M.type,M.array);v=new Fn(S,M.itemSize,M.normalized)}M.name!==void 0&&(v.name=M.name),_.push(v)}a.morphAttributes[d]=_}t.data.morphTargetsRelative&&(a.morphTargetsRelative=!0);const u=t.data.groups||t.data.drawcalls||t.data.offsets;if(u!==void 0)for(let d=0,m=u.length;d!==m;++d){const _=u[d];a.addGroup(_.start,_.count,_.materialIndex)}const f=t.data.boundingSphere;if(f!==void 0){const d=new P;f.center!==void 0&&d.fromArray(f.center),a.boundingSphere=new ns(d,f.radius)}return t.name&&(a.name=t.name),t.userData&&(a.userData=t.userData),a}}class nv extends Is{constructor(t){super(t)}load(t,e,n,i){const r=this,a=this.path===""?Kf.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||a;const o=new Vr(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(l){let c=null;try{c=JSON.parse(l)}catch(u){i!==void 0&&i(u),console.error("THREE:ObjectLoader: Can't parse "+t+".",u.message);return}const h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+t)),console.error("THREE.ObjectLoader: Can't load "+t);return}r.parse(c,e)},n,i)}async loadAsync(t,e){const n=this,i=this.path===""?Kf.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||i;const r=new Vr(this.manager);r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);const a=await r.loadAsync(t,e),o=JSON.parse(a),l=o.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+t);return await n.parseAsync(o)}parse(t,e){const n=this.parseAnimations(t.animations),i=this.parseShapes(t.shapes),r=this.parseGeometries(t.geometries,i),a=this.parseImages(t.images,function(){e!==void 0&&e(c)}),o=this.parseTextures(t.textures,a),l=this.parseMaterials(t.materials,o),c=this.parseObject(t.object,r,l,o,n),h=this.parseSkeletons(t.skeletons,c);if(this.bindSkeletons(c,h),this.bindLightTargets(c),e!==void 0){let u=!1;for(const f in a)if(a[f].data instanceof HTMLImageElement){u=!0;break}u===!1&&e(c)}return c}async parseAsync(t){const e=this.parseAnimations(t.animations),n=this.parseShapes(t.shapes),i=this.parseGeometries(t.geometries,n),r=await this.parseImagesAsync(t.images),a=this.parseTextures(t.textures,r),o=this.parseMaterials(t.materials,a),l=this.parseObject(t.object,i,o,a,e),c=this.parseSkeletons(t.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}parseShapes(t){const e={};if(t!==void 0)for(let n=0,i=t.length;n<i;n++){const r=new oa().fromJSON(t[n]);e[r.uuid]=r}return e}parseSkeletons(t,e){const n={},i={};if(e.traverse(function(r){r.isBone&&(i[r.uuid]=r)}),t!==void 0)for(let r=0,a=t.length;r<a;r++){const o=new oh().fromJSON(t[r],i);n[o.uuid]=o}return n}parseGeometries(t,e){const n={};if(t!==void 0){const i=new Dx;for(let r=0,a=t.length;r<a;r++){let o;const l=t[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":o=i.parse(l);break;default:l.type in Ff?o=Ff[l.type].fromJSON(l,e):console.warn(`THREE.ObjectLoader: Unsupported geometry type "${l.type}"`)}o.uuid=l.uuid,l.name!==void 0&&(o.name=l.name),l.userData!==void 0&&(o.userData=l.userData),n[l.uuid]=o}}return n}parseMaterials(t,e){const n={},i={};if(t!==void 0){const r=new Fh;r.setTextures(e);for(let a=0,o=t.length;a<o;a++){const l=t[a];n[l.uuid]===void 0&&(n[l.uuid]=r.parse(l)),i[l.uuid]=n[l.uuid]}}return i}parseAnimations(t){const e={};if(t!==void 0)for(let n=0;n<t.length;n++){const i=t[n],r=Kl.parse(i);e[r.uuid]=r}return e}parseImages(t,e){const n=this,i={};let r;function a(l){return n.manager.itemStart(l),r.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function o(l){if(typeof l=="string"){const c=l,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return a(h)}else return l.data?{data:Aa(l.type,l.data),width:l.width,height:l.height}:null}if(t!==void 0&&t.length>0){const l=new Gf(e);r=new Jl(l),r.setCrossOrigin(this.crossOrigin);for(let c=0,h=t.length;c<h;c++){const u=t[c],f=u.url;if(Array.isArray(f)){const d=[];for(let m=0,_=f.length;m<_;m++){const g=f[m],p=o(g);p!==null&&(p instanceof HTMLImageElement?d.push(p):d.push(new _r(p.data,p.width,p.height)))}i[u.uuid]=new Ca(d)}else{const d=o(u.url);i[u.uuid]=new Ca(d)}}}return i}async parseImagesAsync(t){const e=this,n={};let i;async function r(a){if(typeof a=="string"){const o=a,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(o)?o:e.resourcePath+o;return await i.loadAsync(l)}else return a.data?{data:Aa(a.type,a.data),width:a.width,height:a.height}:null}if(t!==void 0&&t.length>0){i=new Jl(this.manager),i.setCrossOrigin(this.crossOrigin);for(let a=0,o=t.length;a<o;a++){const l=t[a],c=l.url;if(Array.isArray(c)){const h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u],m=await r(d);m!==null&&(m instanceof HTMLImageElement?h.push(m):h.push(new _r(m.data,m.width,m.height)))}n[l.uuid]=new Ca(h)}else{const h=await r(l.url);n[l.uuid]=new Ca(h)}}}return n}parseTextures(t,e){function n(r,a){return typeof r=="number"?r:(console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",r),a[r])}const i={};if(t!==void 0)for(let r=0,a=t.length;r<a;r++){const o=t[r];o.image===void 0&&console.warn('THREE.ObjectLoader: No "image" specified for',o.uuid),e[o.image]===void 0&&console.warn("THREE.ObjectLoader: Undefined image",o.image);const l=e[o.image],c=l.data;let h;Array.isArray(c)?(h=new ol,c.length===6&&(h.needsUpdate=!0)):(c&&c.data?h=new _r:h=new hi,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=o.uuid,o.name!==void 0&&(h.name=o.name),o.mapping!==void 0&&(h.mapping=n(o.mapping,Ux)),o.channel!==void 0&&(h.channel=o.channel),o.offset!==void 0&&h.offset.fromArray(o.offset),o.repeat!==void 0&&h.repeat.fromArray(o.repeat),o.center!==void 0&&h.center.fromArray(o.center),o.rotation!==void 0&&(h.rotation=o.rotation),o.wrap!==void 0&&(h.wrapS=n(o.wrap[0],Jf),h.wrapT=n(o.wrap[1],Jf)),o.format!==void 0&&(h.format=o.format),o.internalFormat!==void 0&&(h.internalFormat=o.internalFormat),o.type!==void 0&&(h.type=o.type),o.colorSpace!==void 0&&(h.colorSpace=o.colorSpace),o.minFilter!==void 0&&(h.minFilter=n(o.minFilter,Qf)),o.magFilter!==void 0&&(h.magFilter=n(o.magFilter,Qf)),o.anisotropy!==void 0&&(h.anisotropy=o.anisotropy),o.flipY!==void 0&&(h.flipY=o.flipY),o.generateMipmaps!==void 0&&(h.generateMipmaps=o.generateMipmaps),o.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=o.premultiplyAlpha),o.unpackAlignment!==void 0&&(h.unpackAlignment=o.unpackAlignment),o.compareFunction!==void 0&&(h.compareFunction=o.compareFunction),o.userData!==void 0&&(h.userData=o.userData),i[o.uuid]=h}return i}parseObject(t,e,n,i,r){let a;function o(f){return e[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined geometry",f),e[f]}function l(f){if(f!==void 0){if(Array.isArray(f)){const d=[];for(let m=0,_=f.length;m<_;m++){const g=f[m];n[g]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",g),d.push(n[g])}return d}return n[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",f),n[f]}}function c(f){return i[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined texture",f),i[f]}let h,u;switch(t.type){case"Scene":a=new Qu,t.background!==void 0&&(Number.isInteger(t.background)?a.background=new Ot(t.background):a.background=c(t.background)),t.environment!==void 0&&(a.environment=c(t.environment)),t.fog!==void 0&&(t.fog.type==="Fog"?a.fog=new eh(t.fog.color,t.fog.near,t.fog.far):t.fog.type==="FogExp2"&&(a.fog=new ml(t.fog.color,t.fog.density)),t.fog.name!==""&&(a.fog.name=t.fog.name)),t.backgroundBlurriness!==void 0&&(a.backgroundBlurriness=t.backgroundBlurriness),t.backgroundIntensity!==void 0&&(a.backgroundIntensity=t.backgroundIntensity),t.backgroundRotation!==void 0&&a.backgroundRotation.fromArray(t.backgroundRotation),t.environmentIntensity!==void 0&&(a.environmentIntensity=t.environmentIntensity),t.environmentRotation!==void 0&&a.environmentRotation.fromArray(t.environmentRotation);break;case"PerspectiveCamera":a=new zi(t.fov,t.aspect,t.near,t.far),t.focus!==void 0&&(a.focus=t.focus),t.zoom!==void 0&&(a.zoom=t.zoom),t.filmGauge!==void 0&&(a.filmGauge=t.filmGauge),t.filmOffset!==void 0&&(a.filmOffset=t.filmOffset),t.view!==void 0&&(a.view=Object.assign({},t.view));break;case"OrthographicCamera":a=new Wc(t.left,t.right,t.top,t.bottom,t.near,t.far),t.zoom!==void 0&&(a.zoom=t.zoom),t.view!==void 0&&(a.view=Object.assign({},t.view));break;case"AmbientLight":a=new Cx(t.color,t.intensity);break;case"DirectionalLight":a=new Zf(t.color,t.intensity),a.target=t.target||"";break;case"PointLight":a=new Yf(t.color,t.intensity,t.distance,t.decay);break;case"RectAreaLight":a=new Rx(t.color,t.intensity,t.width,t.height);break;case"SpotLight":a=new Ax(t.color,t.intensity,t.distance,t.angle,t.penumbra,t.decay),a.target=t.target||"";break;case"HemisphereLight":a=new Hf(t.color,t.groundColor,t.intensity);break;case"LightProbe":a=new Ix().fromJSON(t);break;case"SkinnedMesh":h=o(t.geometry),u=l(t.material),a=new d1(h,u),t.bindMode!==void 0&&(a.bindMode=t.bindMode),t.bindMatrix!==void 0&&a.bindMatrix.fromArray(t.bindMatrix),t.skeleton!==void 0&&(a.skeleton=t.skeleton);break;case"Mesh":h=o(t.geometry),u=l(t.material),a=new Mi(h,u);break;case"InstancedMesh":h=o(t.geometry),u=l(t.material);const f=t.count,d=t.instanceMatrix,m=t.instanceColor;a=new df(h,u,f),a.instanceMatrix=new yo(new Float32Array(d.array),16),m!==void 0&&(a.instanceColor=new yo(new Float32Array(m.array),m.itemSize));break;case"BatchedMesh":h=o(t.geometry),u=l(t.material),a=new b1(t.maxInstanceCount,t.maxVertexCount,t.maxIndexCount,u),a.geometry=h,a.perObjectFrustumCulled=t.perObjectFrustumCulled,a.sortObjects=t.sortObjects,a._drawRanges=t.drawRanges,a._reservedRanges=t.reservedRanges,a._visibility=t.visibility,a._active=t.active,a._bounds=t.bounds.map(_=>{const g=new ps;g.min.fromArray(_.boxMin),g.max.fromArray(_.boxMax);const p=new ns;return p.radius=_.sphereRadius,p.center.fromArray(_.sphereCenter),{boxInitialized:_.boxInitialized,box:g,sphereInitialized:_.sphereInitialized,sphere:p}}),a._maxInstanceCount=t.maxInstanceCount,a._maxVertexCount=t.maxVertexCount,a._maxIndexCount=t.maxIndexCount,a._geometryInitialized=t.geometryInitialized,a._geometryCount=t.geometryCount,a._matricesTexture=c(t.matricesTexture.uuid),t.colorsTexture!==void 0&&(a._colorsTexture=c(t.colorsTexture.uuid));break;case"LOD":a=new u1;break;case"Line":a=new ra(o(t.geometry),l(t.material));break;case"LineLoop":a=new w1(o(t.geometry),l(t.material));break;case"LineSegments":a=new vr(o(t.geometry),l(t.material));break;case"PointCloud":case"Points":a=new Mf(o(t.geometry),l(t.material));break;case"Sprite":a=new ef(l(t.material));break;case"Group":a=new Xa;break;case"Bone":a=new cf;break;default:a=new dn}if(a.uuid=t.uuid,t.name!==void 0&&(a.name=t.name),t.matrix!==void 0?(a.matrix.fromArray(t.matrix),t.matrixAutoUpdate!==void 0&&(a.matrixAutoUpdate=t.matrixAutoUpdate),a.matrixAutoUpdate&&a.matrix.decompose(a.position,a.quaternion,a.scale)):(t.position!==void 0&&a.position.fromArray(t.position),t.rotation!==void 0&&a.rotation.fromArray(t.rotation),t.quaternion!==void 0&&a.quaternion.fromArray(t.quaternion),t.scale!==void 0&&a.scale.fromArray(t.scale)),t.up!==void 0&&a.up.fromArray(t.up),t.castShadow!==void 0&&(a.castShadow=t.castShadow),t.receiveShadow!==void 0&&(a.receiveShadow=t.receiveShadow),t.shadow&&(t.shadow.intensity!==void 0&&(a.shadow.intensity=t.shadow.intensity),t.shadow.bias!==void 0&&(a.shadow.bias=t.shadow.bias),t.shadow.normalBias!==void 0&&(a.shadow.normalBias=t.shadow.normalBias),t.shadow.radius!==void 0&&(a.shadow.radius=t.shadow.radius),t.shadow.mapSize!==void 0&&a.shadow.mapSize.fromArray(t.shadow.mapSize),t.shadow.camera!==void 0&&(a.shadow.camera=this.parseObject(t.shadow.camera))),t.visible!==void 0&&(a.visible=t.visible),t.frustumCulled!==void 0&&(a.frustumCulled=t.frustumCulled),t.renderOrder!==void 0&&(a.renderOrder=t.renderOrder),t.userData!==void 0&&(a.userData=t.userData),t.layers!==void 0&&(a.layers.mask=t.layers),t.children!==void 0){const f=t.children;for(let d=0;d<f.length;d++)a.add(this.parseObject(f[d],e,n,i,r))}if(t.animations!==void 0){const f=t.animations;for(let d=0;d<f.length;d++){const m=f[d];a.animations.push(r[m])}}if(t.type==="LOD"){t.autoUpdate!==void 0&&(a.autoUpdate=t.autoUpdate);const f=t.levels;for(let d=0;d<f.length;d++){const m=f[d],_=a.getObjectByProperty("uuid",m.object);_!==void 0&&a.addLevel(_,m.distance,m.hysteresis)}}return a}bindSkeletons(t,e){Object.keys(e).length!==0&&t.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){const i=e[n.skeleton];i===void 0?console.warn("THREE.ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(t){t.traverse(function(e){if(e.isDirectionalLight||e.isSpotLight){const n=e.target,i=t.getObjectByProperty("uuid",n);i!==void 0?e.target=i:e.target=new dn}})}}const Ux={UVMapping:Ve,CubeReflectionMapping:De,CubeRefractionMapping:Je,EquirectangularReflectionMapping:gi,EquirectangularRefractionMapping:nn,CubeUVReflectionMapping:oi},Jf={RepeatWrapping:Kn,ClampToEdgeWrapping:Cn,MirroredRepeatWrapping:ni},Qf={NearestFilter:hn,NearestMipmapNearestFilter:Pn,NearestMipmapLinearFilter:qn,LinearFilter:pe,LinearMipmapNearestFilter:li,LinearMipmapLinearFilter:sn};class iv extends Is{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=kr.get(t);if(a!==void 0){if(r.manager.itemStart(t),a.then){a.then(c=>{e&&e(c),r.manager.itemEnd(t)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;const l=fetch(t,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return kr.add(t,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){i&&i(c),kr.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)});kr.add(t,l),r.manager.itemStart(t)}}let Ql;class jf{static getContext(){return Ql===void 0&&(Ql=new(window.AudioContext||window.webkitAudioContext)),Ql}static setContext(t){Ql=t}}class sv extends Is{constructor(t){super(t)}load(t,e,n,i){const r=this,a=new Vr(this.manager);a.setResponseType("arraybuffer"),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(l){try{const c=l.slice(0);jf.getContext().decodeAudioData(c,function(u){e(u)}).catch(o)}catch(c){o(c)}},n,i);function o(l){i?i(l):console.error(l),r.manager.itemError(t)}}}const $f=new ge,td=new ge,ua=new ge;class rv{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new zi,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new zi,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(t){const e=this._cache;if(e.focus!==t.focus||e.fov!==t.fov||e.aspect!==t.aspect*this.aspect||e.near!==t.near||e.far!==t.far||e.zoom!==t.zoom||e.eyeSep!==this.eyeSep){e.focus=t.focus,e.fov=t.fov,e.aspect=t.aspect*this.aspect,e.near=t.near,e.far=t.far,e.zoom=t.zoom,e.eyeSep=this.eyeSep,ua.copy(t.projectionMatrix);const i=e.eyeSep/2,r=i*e.near/e.focus,a=e.near*Math.tan(Jn*e.fov*.5)/e.zoom;let o,l;td.elements[12]=-i,$f.elements[12]=i,o=-a*e.aspect+r,l=a*e.aspect+r,ua.elements[0]=2*e.near/(l-o),ua.elements[8]=(l+o)/(l-o),this.cameraL.projectionMatrix.copy(ua),o=-a*e.aspect-r,l=a*e.aspect-r,ua.elements[0]=2*e.near/(l-o),ua.elements[8]=(l+o)/(l-o),this.cameraR.projectionMatrix.copy(ua)}this.cameraL.matrixWorld.copy(t.matrixWorld).multiply(td),this.cameraR.matrixWorld.copy(t.matrixWorld).multiply($f)}}class Nx{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=ed(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=ed();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function ed(){return performance.now()}const fa=new P,nd=new ds,Fx=new P,da=new P;class av extends dn{constructor(){super(),this.type="AudioListener",this.context=jf.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new Nx}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(t){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=t,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}updateMatrixWorld(t){super.updateMatrixWorld(t);const e=this.context.listener,n=this.up;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(fa,nd,Fx),da.set(0,0,-1).applyQuaternion(nd),e.positionX){const i=this.context.currentTime+this.timeDelta;e.positionX.linearRampToValueAtTime(fa.x,i),e.positionY.linearRampToValueAtTime(fa.y,i),e.positionZ.linearRampToValueAtTime(fa.z,i),e.forwardX.linearRampToValueAtTime(da.x,i),e.forwardY.linearRampToValueAtTime(da.y,i),e.forwardZ.linearRampToValueAtTime(da.z,i),e.upX.linearRampToValueAtTime(n.x,i),e.upY.linearRampToValueAtTime(n.y,i),e.upZ.linearRampToValueAtTime(n.z,i)}else e.setPosition(fa.x,fa.y,fa.z),e.setOrientation(da.x,da.y,da.z,n.x,n.y,n.z)}}class Ox extends dn{constructor(t){super(),this.type="Audio",this.listener=t,this.context=t.context,this.gain=this.context.createGain(),this.gain.connect(t.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(t){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=t,this.connect(),this}setMediaElementSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(t),this.connect(),this}setMediaStreamSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(t),this.connect(),this}setBuffer(t){return this.buffer=t,this.sourceType="buffer",this.autoplay&&this.play(),this}play(t=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+t;const e=this.context.createBufferSource();return e.buffer=this.buffer,e.loop=this.loop,e.loopStart=this.loopStart,e.loopEnd=this.loopEnd,e.onended=this.onEnded.bind(this),e.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=e,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(t=0){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+t),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].connect(this.filters[t]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].disconnect(this.filters[t]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(t){return t||(t=[]),this._connected===!0?(this.disconnect(),this.filters=t.slice(),this.connect()):this.filters=t.slice(),this}setDetune(t){return this.detune=t,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(t){return this.setFilters(t?[t]:[])}setPlaybackRate(t){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=t,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(t){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.loop=t,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(t){return this.loopStart=t,this}setLoopEnd(t){return this.loopEnd=t,this}getVolume(){return this.gain.gain.value}setVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}}const pa=new P,id=new ds,Bx=new P,ma=new P;class ov extends Ox{constructor(t){super(t),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){super.connect(),this.panner.connect(this.gain)}disconnect(){super.disconnect(),this.panner.disconnect(this.gain)}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(t){return this.panner.refDistance=t,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(t){return this.panner.rolloffFactor=t,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(t){return this.panner.distanceModel=t,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(t){return this.panner.maxDistance=t,this}setDirectionalCone(t,e,n){return this.panner.coneInnerAngle=t,this.panner.coneOuterAngle=e,this.panner.coneOuterGain=n,this}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(pa,id,Bx),ma.set(0,0,1).applyQuaternion(id);const e=this.panner;if(e.positionX){const n=this.context.currentTime+this.listener.timeDelta;e.positionX.linearRampToValueAtTime(pa.x,n),e.positionY.linearRampToValueAtTime(pa.y,n),e.positionZ.linearRampToValueAtTime(pa.z,n),e.orientationX.linearRampToValueAtTime(ma.x,n),e.orientationY.linearRampToValueAtTime(ma.y,n),e.orientationZ.linearRampToValueAtTime(ma.z,n)}else e.setPosition(pa.x,pa.y,pa.z),e.setOrientation(ma.x,ma.y,ma.z)}}class lv{constructor(t,e=2048){this.analyser=t.context.createAnalyser(),this.analyser.fftSize=e,this.data=new Uint8Array(this.analyser.frequencyBinCount),t.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let t=0;const e=this.getFrequencyData();for(let n=0;n<e.length;n++)t+=e[n];return t/e.length}}class zx{constructor(t,e,n){this.binding=t,this.valueSize=n;let i,r,a;switch(e){case"quaternion":i=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){const n=this.buffer,i=this.valueSize,r=t*i+i;let a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[r+o]=n[o];a=e}else{a+=e;const o=e/a;this._mixBufferRegion(n,r,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(t){const e=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){const e=this.valueSize,n=this.buffer,i=t*e+e,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const l=e*this._origIndex;this._mixBufferRegion(n,i,l,1-r,e)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){o.setValue(n,i);break}}saveOriginalState(){const t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let r=n,a=i;r!==a;++r)e[r]=e[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){const t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,r){if(i>=.5)for(let a=0;a!==r;++a)t[e+a]=t[n+a]}_slerp(t,e,n,i){ds.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,r){const a=this._workIndex*r;ds.multiplyQuaternionsFlat(t,a,t,e,t,n),ds.slerpFlat(t,e,t,e,t,a,i)}_lerp(t,e,n,i,r){const a=1-i;for(let o=0;o!==r;++o){const l=e+o;t[l]=t[l]*a+t[n+o]*i}}_lerpAdditive(t,e,n,i,r){for(let a=0;a!==r;++a){const o=e+a;t[o]=t[o]+t[n+a]*i}}}const Oh="\\[\\]\\.:\\/",kx=new RegExp("["+Oh+"]","g"),Bh="[^"+Oh+"]",Vx="[^"+Oh.replace("\\.","")+"]",Gx=/((?:WC+[\/:])*)/.source.replace("WC",Bh),Hx=/(WCOD+)?/.source.replace("WCOD",Vx),Wx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bh),Xx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bh),qx=new RegExp("^"+Gx+Hx+Wx+Xx+"$"),Yx=["material","materials","bones","map"];class Zx{constructor(t,e,n){const i=n||mn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class mn{constructor(t,e,n){this.path=e,this.parsedPath=n||mn.parseTrackName(e),this.node=mn.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new mn.Composite(t,e,n):new mn(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(kx,"")}static parseTrackName(t){const e=qx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);Yx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===e||o.uuid===e)return o;const l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let r=e.propertyIndex;if(t||(t=mn.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const a=t[i];if(a===void 0){const c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}mn.Composite=Zx,mn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},mn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},mn.prototype.GetterByBindingType=[mn.prototype._getValue_direct,mn.prototype._getValue_array,mn.prototype._getValue_arrayElement,mn.prototype._getValue_toArray],mn.prototype.SetterByBindingTypeAndVersioning=[[mn.prototype._setValue_direct,mn.prototype._setValue_direct_setNeedsUpdate,mn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mn.prototype._setValue_array,mn.prototype._setValue_array_setNeedsUpdate,mn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mn.prototype._setValue_arrayElement,mn.prototype._setValue_arrayElement_setNeedsUpdate,mn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mn.prototype._setValue_fromArray,mn.prototype._setValue_fromArray_setNeedsUpdate,mn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class cv{constructor(){this.isAnimationObjectGroup=!0,this.uuid=Gn(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;const t={};this._indicesByUUID=t;for(let n=0,i=arguments.length;n!==i;++n)t[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};const e=this;this.stats={objects:{get total(){return e._objects.length},get inUse(){return this.total-e.nCachedObjects_}},get bindingsPerObject(){return e._bindings.length}}}add(){const t=this._objects,e=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,a=r.length;let o,l=t.length,c=this.nCachedObjects_;for(let h=0,u=arguments.length;h!==u;++h){const f=arguments[h],d=f.uuid;let m=e[d];if(m===void 0){m=l++,e[d]=m,t.push(f);for(let _=0,g=a;_!==g;++_)r[_].push(new mn(f,n[_],i[_]))}else if(m<c){o=t[m];const _=--c,g=t[_];e[g.uuid]=m,t[m]=g,e[d]=_,t[_]=f;for(let p=0,M=a;p!==M;++p){const v=r[p],S=v[_];let N=v[m];v[m]=S,N===void 0&&(N=new mn(f,n[p],i[p])),v[_]=N}}else t[m]!==o&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){const t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length;let r=this.nCachedObjects_;for(let a=0,o=arguments.length;a!==o;++a){const l=arguments[a],c=l.uuid,h=e[c];if(h!==void 0&&h>=r){const u=r++,f=t[u];e[f.uuid]=h,t[h]=f,e[c]=u,t[u]=l;for(let d=0,m=i;d!==m;++d){const _=n[d],g=_[u],p=_[h];_[h]=g,_[u]=p}}}this.nCachedObjects_=r}uncache(){const t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length;let r=this.nCachedObjects_,a=t.length;for(let o=0,l=arguments.length;o!==l;++o){const c=arguments[o],h=c.uuid,u=e[h];if(u!==void 0)if(delete e[h],u<r){const f=--r,d=t[f],m=--a,_=t[m];e[d.uuid]=u,t[u]=d,e[_.uuid]=f,t[f]=_,t.pop();for(let g=0,p=i;g!==p;++g){const M=n[g],v=M[f],S=M[m];M[u]=v,M[f]=S,M.pop()}}else{const f=--a,d=t[f];f>0&&(e[d.uuid]=u),t[u]=d,t.pop();for(let m=0,_=i;m!==_;++m){const g=n[m];g[u]=g[f],g.pop()}}}this.nCachedObjects_=r}subscribe_(t,e){const n=this._bindingsIndicesByPath;let i=n[t];const r=this._bindings;if(i!==void 0)return r[i];const a=this._paths,o=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,u=new Array(c);i=r.length,n[t]=i,a.push(t),o.push(e),r.push(u);for(let f=h,d=l.length;f!==d;++f){const m=l[f];u[f]=new mn(m,t,e)}return u}unsubscribe_(t){const e=this._bindingsIndicesByPath,n=e[t];if(n!==void 0){const i=this._paths,r=this._parsedPaths,a=this._bindings,o=a.length-1,l=a[o],c=t[o];e[c]=n,a[n]=l,a.pop(),r[n]=r[o],r.pop(),i[n]=i[o],i.pop()}}}class Kx{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;const r=e.tracks,a=r.length,o=new Array(a),l={endingStart:Xi,endingEnd:Xi};for(let c=0;c!==a;++c){const h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Ns,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n){if(t.fadeOut(e),this.fadeIn(e),n){const i=this._clip.duration,r=t._clip.duration,a=r/i,o=i/r;t.warp(1,a,e),this.warp(o,1,e)}return this}crossFadeTo(t,e,n){return t.crossFadeFrom(this,e,n)}stopFading(){const t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){const i=this._mixer,r=i.time,a=this.timeScale;let o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);const l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=t/a,c[1]=e/a,this}stopWarping(){const t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled){this._updateWeight(t);return}const r=this._startTime;if(r!==null){const l=(t-r)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);const a=this._updateTime(e),o=this._updateWeight(t);if(o>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Uo:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case qi:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(i,o)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){const e=this._clip.duration,n=this.loop;let i=this.time+t,r=this._loopCount;const a=n===fs;if(t===0)return r===-1?i:a&&(r&1)===1?e-i:i;if(n===us){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=e||i<0){const o=Math.floor(i/e);i-=e*o,r+=Math.abs(o);const l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){const c=t<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=i;if(a&&(r&1)===1)return e-i}return i}_setEndings(t,e,n){const i=this._interpolantSettings;n?(i.endingStart=Ss,i.endingEnd=Ss):(t?i.endingStart=this.zeroSlopeAtStart?Ss:Xi:i.endingStart=bs,e?i.endingEnd=this.zeroSlopeAtEnd?Ss:Xi:i.endingEnd=bs)}_scheduleFading(t,e,n){const i=this._mixer,r=i.time;let a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);const o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=e,o[1]=r+t,l[1]=n,this}}const Jx=new Float32Array(1);class hv extends _e{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){const n=t._localRoot||this._root,i=t._clip.tracks,r=i.length,a=t._propertyBindings,o=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){const f=i[u],d=f.name;let m=h[d];if(m!==void 0)++m.referenceCount,a[u]=m;else{if(m=a[u],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,l,d));continue}const _=e&&e._propertyBindings[u].binding.parsedPath;m=new zx(mn.create(n,d,_),f.ValueTypeName,f.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,l,d),a[u]=m}o[u].resultBuffer=m.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){const n=(t._localRoot||this._root).uuid,i=t._clip.uuid,r=this._actionsByClip[i];this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,i,n)}const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const r=e[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const r=e[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){const e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){const i=this._actions,r=this._actionsByClip;let a=r[e];if(a===void 0)a={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,r[e]=a;else{const o=a.knownActions;t._byClipCacheIndex=o.length,o.push(t)}t._cacheIndex=i.length,i.push(t),a.actionByRoot[n]=t}_removeInactiveAction(t){const e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;const r=t._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],h=t._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),t._byClipCacheIndex=null;const u=o.actionByRoot,f=(t._localRoot||this._root).uuid;delete u[f],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const r=e[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){const e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){const e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){const i=this._bindingsByRootAndName,r=this._bindings;let a=i[e];a===void 0&&(a={},i[e]=a),a[n]=t,t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){const e=this._bindings,n=t.binding,i=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[i],l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),delete o[r],Object.keys(o).length===0&&delete a[i]}_lendBinding(t){const e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){const e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){const t=this._controlInterpolants,e=this._nActiveControlInterpolants++;let n=t[e];return n===void 0&&(n=new kf(new Float32Array(2),new Float32Array(2),1,Jx),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){const e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,r=e[i];t.__cacheIndex=i,e[i]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){const i=e||this._root,r=i.uuid;let a=typeof t=="string"?Kl.findByName(i,t):t;const o=a!==null?a.uuid:t,l=this._actionsByClip[o];let c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=qi),l!==void 0){const u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;const h=new Kx(this,a,e,n);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(t,e){const n=e||this._root,i=n.uuid,r=typeof t=="string"?Kl.findByName(n,t):t,a=r?r.uuid:t,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){const t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;const e=this._actions,n=this._nActiveActions,i=this.time+=t,r=Math.sign(t),a=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(i,t,r,a);const o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){const e=this._actions,n=t.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){const a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){const c=a[o];this._deactivateAction(c);const h=c._cacheIndex,u=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,e[h]=u,e.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(t){const e=t.uuid,n=this._actionsByClip;for(const a in n){const o=n[a].actionByRoot,l=o[e];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const i=this._bindingsByRootAndName,r=i[e];if(r!==void 0)for(const a in r){const o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(t,e){const n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}class sd{constructor(t){this.value=t}clone(){return new sd(this.value.clone===void 0?this.value:this.value.clone())}}let Qx=0;class uv extends _e{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:Qx++}),this.name="",this.usage=Ma,this.uniforms=[]}add(t){return this.uniforms.push(t),this}remove(t){const e=this.uniforms.indexOf(t);return e!==-1&&this.uniforms.splice(e,1),this}setName(t){return this.name=t,this}setUsage(t){return this.usage=t,this}dispose(){return this.dispatchEvent({type:"dispose"}),this}copy(t){this.name=t.name,this.usage=t.usage;const e=t.uniforms;this.uniforms.length=0;for(let n=0,i=e.length;n<i;n++){const r=Array.isArray(e[n])?e[n]:[e[n]];for(let a=0;a<r.length;a++)this.uniforms.push(r[a].clone())}return this}clone(){return new this.constructor().copy(this)}}class fv extends nh{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){const e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){const e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}}class dv{constructor(t,e,n,i,r){this.isGLBufferAttribute=!0,this.name="",this.buffer=t,this.type=e,this.itemSize=n,this.elementSize=i,this.count=r,this.version=0}set needsUpdate(t){t===!0&&this.version++}setBuffer(t){return this.buffer=t,this}setType(t,e){return this.type=t,this.elementSize=e,this}setItemSize(t){return this.itemSize=t,this}setCount(t){return this.count=t,this}}const rd=new ge;class pv{constructor(t,e,n=0,i=1/0){this.ray=new ho(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Pc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return rd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(rd),this}intersectObject(t,e=!0,n=[]){return zh(t,this,n,e),n.sort(ad),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)zh(t[i],this,n,e);return n.sort(ad),n}}function ad(s,t){return s.distance-t.distance}function zh(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let a=0,o=r.length;a<o;a++)zh(r[a],t,e,!0)}}class mv{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ft(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class gv{constructor(t=1,e=0,n=0){return this.radius=t,this.theta=e,this.y=n,this}set(t,e,n){return this.radius=t,this.theta=e,this.y=n,this}copy(t){return this.radius=t.radius,this.theta=t.theta,this.y=t.y,this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+n*n),this.theta=Math.atan2(t,n),this.y=e,this}clone(){return new this.constructor().copy(this)}}class od{constructor(t,e,n,i){od.prototype.isMatrix2=!0,this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){const r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}}const ld=new ct;class xv{constructor(t=new ct(1/0,1/0),e=new ct(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=ld.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ld).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const cd=new P,jl=new P;class _v{constructor(t=new P,e=new P){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){cd.subVectors(t,this.start),jl.subVectors(this.end,this.start);const n=jl.dot(jl);let r=jl.dot(cd)/n;return e&&(r=Ft(r,0,1)),r}closestPointToPoint(t,e,n){const i=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(i).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}const hd=new P;class vv extends dn{constructor(t,e){super(),this.light=t,this.matrixAutoUpdate=!1,this.color=e,this.type="SpotLightHelper";const n=new Ye,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let a=0,o=1,l=32;a<l;a++,o++){const c=a/l*Math.PI*2,h=o/l*Math.PI*2;i.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new re(i,3));const r=new gs({fog:!1,toneMapped:!1});this.cone=new vr(n,r),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorld.copy(this.light.matrixWorld);const t=this.light.distance?this.light.distance:1e3,e=t*Math.tan(this.light.angle);this.cone.scale.set(e,e,t),hd.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(hd),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}}const Gr=new P,$l=new ge,kh=new ge;class yv extends vr{constructor(t){const e=ud(t),n=new Ye,i=[],r=[],a=new Ot(0,0,1),o=new Ot(0,1,0);for(let c=0;c<e.length;c++){const h=e[c];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(a.r,a.g,a.b),r.push(o.r,o.g,o.b))}n.setAttribute("position",new re(i,3)),n.setAttribute("color",new re(r,3));const l=new gs({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,l),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=t,this.bones=e,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1}updateMatrixWorld(t){const e=this.bones,n=this.geometry,i=n.getAttribute("position");kh.copy(this.root.matrixWorld).invert();for(let r=0,a=0;r<e.length;r++){const o=e[r];o.parent&&o.parent.isBone&&($l.multiplyMatrices(kh,o.matrixWorld),Gr.setFromMatrixPosition($l),i.setXYZ(a,Gr.x,Gr.y,Gr.z),$l.multiplyMatrices(kh,o.parent.matrixWorld),Gr.setFromMatrixPosition($l),i.setXYZ(a+1,Gr.x,Gr.y,Gr.z),a+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(t)}dispose(){this.geometry.dispose(),this.material.dispose()}}function ud(s){const t=[];s.isBone===!0&&t.push(s);for(let e=0;e<s.children.length;e++)t.push.apply(t,ud(s.children[e]));return t}class Mv extends Mi{constructor(t,e,n){const i=new Lo(e,4,2),r=new Or({wireframe:!0,fog:!1,toneMapped:!1});super(i,r),this.light=t,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}}const jx=new P,fd=new Ot,dd=new Ot;class Sv extends dn{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";const i=new Vl(e);i.rotateY(Math.PI*.5),this.material=new Or({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);const r=i.getAttribute("position"),a=new Float32Array(r.count*3);i.setAttribute("color",new Fn(a,3)),this.add(new Mi(i,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){const t=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{const e=t.geometry.getAttribute("color");fd.copy(this.light.color),dd.copy(this.light.groundColor);for(let n=0,i=e.count;n<i;n++){const r=n<i/2?fd:dd;e.setXYZ(n,r.r,r.g,r.b)}e.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),t.lookAt(jx.setFromMatrixPosition(this.light.matrixWorld).negate())}}class bv extends vr{constructor(t=10,e=10,n=4473924,i=8947848){n=new Ot(n),i=new Ot(i);const r=e/2,a=t/e,o=t/2,l=[],c=[];for(let f=0,d=0,m=-o;f<=e;f++,m+=a){l.push(-o,0,m,o,0,m),l.push(m,0,-o,m,0,o);const _=f===r?n:i;_.toArray(c,d),d+=3,_.toArray(c,d),d+=3,_.toArray(c,d),d+=3,_.toArray(c,d),d+=3}const h=new Ye;h.setAttribute("position",new re(l,3)),h.setAttribute("color",new re(c,3));const u=new gs({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class wv extends vr{constructor(t=10,e=16,n=8,i=64,r=4473924,a=8947848){r=new Ot(r),a=new Ot(a);const o=[],l=[];if(e>1)for(let u=0;u<e;u++){const f=u/e*(Math.PI*2),d=Math.sin(f)*t,m=Math.cos(f)*t;o.push(0,0,0),o.push(d,0,m);const _=u&1?r:a;l.push(_.r,_.g,_.b),l.push(_.r,_.g,_.b)}for(let u=0;u<n;u++){const f=u&1?r:a,d=t-t/n*u;for(let m=0;m<i;m++){let _=m/i*(Math.PI*2),g=Math.sin(_)*d,p=Math.cos(_)*d;o.push(g,0,p),l.push(f.r,f.g,f.b),_=(m+1)/i*(Math.PI*2),g=Math.sin(_)*d,p=Math.cos(_)*d,o.push(g,0,p),l.push(f.r,f.g,f.b)}}const c=new Ye;c.setAttribute("position",new re(o,3)),c.setAttribute("color",new re(l,3));const h=new gs({vertexColors:!0,toneMapped:!1});super(c,h),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}const pd=new P,tc=new P,md=new P;class Av extends dn{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",e===void 0&&(e=1);let i=new Ye;i.setAttribute("position",new re([-e,e,0,e,e,0,e,-e,0,-e,-e,0,-e,e,0],3));const r=new gs({fog:!1,toneMapped:!1});this.lightPlane=new ra(i,r),this.add(this.lightPlane),i=new Ye,i.setAttribute("position",new re([0,0,0,0,0,1],3)),this.targetLine=new ra(i,r),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),pd.setFromMatrixPosition(this.light.matrixWorld),tc.setFromMatrixPosition(this.light.target.matrixWorld),md.subVectors(tc,pd),this.lightPlane.lookAt(tc),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(tc),this.targetLine.scale.z=md.length()}}const ec=new P,ii=new Gc;class Ev extends vr{constructor(t){const e=new Ye,n=new gs({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],a={};o("n1","n2"),o("n2","n4"),o("n4","n3"),o("n3","n1"),o("f1","f2"),o("f2","f4"),o("f4","f3"),o("f3","f1"),o("n1","f1"),o("n2","f2"),o("n3","f3"),o("n4","f4"),o("p","n1"),o("p","n2"),o("p","n3"),o("p","n4"),o("u1","u2"),o("u2","u3"),o("u3","u1"),o("c","t"),o("p","c"),o("cn1","cn2"),o("cn3","cn4"),o("cf1","cf2"),o("cf3","cf4");function o(m,_){l(m),l(_)}function l(m){i.push(0,0,0),r.push(0,0,0),a[m]===void 0&&(a[m]=[]),a[m].push(i.length/3-1)}e.setAttribute("position",new re(i,3)),e.setAttribute("color",new re(r,3)),super(e,n),this.type="CameraHelper",this.camera=t,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=a,this.update();const c=new Ot(16755200),h=new Ot(16711680),u=new Ot(43775),f=new Ot(16777215),d=new Ot(3355443);this.setColors(c,h,u,f,d)}setColors(t,e,n,i,r){const o=this.geometry.getAttribute("color");o.setXYZ(0,t.r,t.g,t.b),o.setXYZ(1,t.r,t.g,t.b),o.setXYZ(2,t.r,t.g,t.b),o.setXYZ(3,t.r,t.g,t.b),o.setXYZ(4,t.r,t.g,t.b),o.setXYZ(5,t.r,t.g,t.b),o.setXYZ(6,t.r,t.g,t.b),o.setXYZ(7,t.r,t.g,t.b),o.setXYZ(8,t.r,t.g,t.b),o.setXYZ(9,t.r,t.g,t.b),o.setXYZ(10,t.r,t.g,t.b),o.setXYZ(11,t.r,t.g,t.b),o.setXYZ(12,t.r,t.g,t.b),o.setXYZ(13,t.r,t.g,t.b),o.setXYZ(14,t.r,t.g,t.b),o.setXYZ(15,t.r,t.g,t.b),o.setXYZ(16,t.r,t.g,t.b),o.setXYZ(17,t.r,t.g,t.b),o.setXYZ(18,t.r,t.g,t.b),o.setXYZ(19,t.r,t.g,t.b),o.setXYZ(20,t.r,t.g,t.b),o.setXYZ(21,t.r,t.g,t.b),o.setXYZ(22,t.r,t.g,t.b),o.setXYZ(23,t.r,t.g,t.b),o.setXYZ(24,e.r,e.g,e.b),o.setXYZ(25,e.r,e.g,e.b),o.setXYZ(26,e.r,e.g,e.b),o.setXYZ(27,e.r,e.g,e.b),o.setXYZ(28,e.r,e.g,e.b),o.setXYZ(29,e.r,e.g,e.b),o.setXYZ(30,e.r,e.g,e.b),o.setXYZ(31,e.r,e.g,e.b),o.setXYZ(32,n.r,n.g,n.b),o.setXYZ(33,n.r,n.g,n.b),o.setXYZ(34,n.r,n.g,n.b),o.setXYZ(35,n.r,n.g,n.b),o.setXYZ(36,n.r,n.g,n.b),o.setXYZ(37,n.r,n.g,n.b),o.setXYZ(38,i.r,i.g,i.b),o.setXYZ(39,i.r,i.g,i.b),o.setXYZ(40,r.r,r.g,r.b),o.setXYZ(41,r.r,r.g,r.b),o.setXYZ(42,r.r,r.g,r.b),o.setXYZ(43,r.r,r.g,r.b),o.setXYZ(44,r.r,r.g,r.b),o.setXYZ(45,r.r,r.g,r.b),o.setXYZ(46,r.r,r.g,r.b),o.setXYZ(47,r.r,r.g,r.b),o.setXYZ(48,r.r,r.g,r.b),o.setXYZ(49,r.r,r.g,r.b),o.needsUpdate=!0}update(){const t=this.geometry,e=this.pointMap,n=1,i=1;ii.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),ui("c",e,t,ii,0,0,-1),ui("t",e,t,ii,0,0,1),ui("n1",e,t,ii,-n,-i,-1),ui("n2",e,t,ii,n,-i,-1),ui("n3",e,t,ii,-n,i,-1),ui("n4",e,t,ii,n,i,-1),ui("f1",e,t,ii,-n,-i,1),ui("f2",e,t,ii,n,-i,1),ui("f3",e,t,ii,-n,i,1),ui("f4",e,t,ii,n,i,1),ui("u1",e,t,ii,n*.7,i*1.1,-1),ui("u2",e,t,ii,-n*.7,i*1.1,-1),ui("u3",e,t,ii,0,i*2,-1),ui("cf1",e,t,ii,-n,0,1),ui("cf2",e,t,ii,n,0,1),ui("cf3",e,t,ii,0,-i,1),ui("cf4",e,t,ii,0,i,1),ui("cn1",e,t,ii,-n,0,-1),ui("cn2",e,t,ii,n,0,-1),ui("cn3",e,t,ii,0,-i,-1),ui("cn4",e,t,ii,0,i,-1),t.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}}function ui(s,t,e,n,i,r,a){ec.set(i,r,a).unproject(n);const o=t[s];if(o!==void 0){const l=e.getAttribute("position");for(let c=0,h=o.length;c<h;c++)l.setXYZ(o[c],ec.x,ec.y,ec.z)}}const nc=new ps;class Tv extends vr{constructor(t,e=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),r=new Ye;r.setIndex(new Fn(n,1)),r.setAttribute("position",new Fn(i,3)),super(r,new gs({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(t){if(t!==void 0&&console.warn("THREE.BoxHelper: .update() has no longer arguments."),this.object!==void 0&&nc.setFromObject(this.object),nc.isEmpty())return;const e=nc.min,n=nc.max,i=this.geometry.attributes.position,r=i.array;r[0]=n.x,r[1]=n.y,r[2]=n.z,r[3]=e.x,r[4]=n.y,r[5]=n.z,r[6]=e.x,r[7]=e.y,r[8]=n.z,r[9]=n.x,r[10]=e.y,r[11]=n.z,r[12]=n.x,r[13]=n.y,r[14]=e.z,r[15]=e.x,r[16]=n.y,r[17]=e.z,r[18]=e.x,r[19]=e.y,r[20]=e.z,r[21]=n.x,r[22]=e.y,r[23]=e.z,i.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,e){return super.copy(t,e),this.object=t.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class Cv extends vr{constructor(t,e=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new Ye;r.setIndex(new Fn(n,1)),r.setAttribute("position",new re(i,3)),super(r,new gs({color:e,toneMapped:!1})),this.box=t,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(t){const e=this.box;e.isEmpty()||(e.getCenter(this.position),e.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(t))}dispose(){this.geometry.dispose(),this.material.dispose()}}class Rv extends ra{constructor(t,e=1,n=16776960){const i=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],a=new Ye;a.setAttribute("position",new re(r,3)),a.computeBoundingSphere(),super(a,new gs({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=t,this.size=e;const o=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new Ye;l.setAttribute("position",new re(o,3)),l.computeBoundingSphere(),this.add(new Mi(l,new Or({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(t){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(t)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}}const gd=new P;let ic,Vh;class Pv extends dn{constructor(t=new P(0,0,1),e=new P(0,0,0),n=1,i=16776960,r=n*.2,a=r*.2){super(),this.type="ArrowHelper",ic===void 0&&(ic=new Ye,ic.setAttribute("position",new re([0,0,0,0,1,0],3)),Vh=new ja(0,.5,1,5,1),Vh.translate(0,-.5,0)),this.position.copy(e),this.line=new ra(ic,new gs({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Mi(Vh,new Or({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(n,r,a)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{gd.set(t.z,0,-t.x).normalize();const e=Math.acos(t.y);this.quaternion.setFromAxisAngle(gd,e)}}setLength(t,e=t*.2,n=e*.2){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(n,e,n),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}}class Iv extends vr{constructor(t=1){const e=[0,0,0,t,0,0,0,0,0,0,t,0,0,0,0,0,0,t],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new Ye;i.setAttribute("position",new re(e,3)),i.setAttribute("color",new re(n,3));const r=new gs({vertexColors:!0,toneMapped:!1});super(i,r),this.type="AxesHelper"}setColors(t,e,n){const i=new Ot,r=this.geometry.attributes.color.array;return i.set(t),i.toArray(r,0),i.toArray(r,3),i.set(e),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class Lv{constructor(){this.type="ShapePath",this.color=new Ot,this.subPaths=[],this.currentPath=null}moveTo(t,e){return this.currentPath=new To,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,i){return this.currentPath.quadraticCurveTo(t,e,n,i),this}bezierCurveTo(t,e,n,i,r,a){return this.currentPath.bezierCurveTo(t,e,n,i,r,a),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(t){function e(p){const M=[];for(let v=0,S=p.length;v<S;v++){const N=p[v],T=new oa;T.curves=N.curves,M.push(T)}return M}function n(p,M){const v=M.length;let S=!1;for(let N=v-1,T=0;T<v;N=T++){let C=M[N],U=M[T],j=U.x-C.x,y=U.y-C.y;if(Math.abs(y)>Number.EPSILON){if(y<0&&(C=M[T],j=-j,U=M[N],y=-y),p.y<C.y||p.y>U.y)continue;if(p.y===C.y){if(p.x===C.x)return!0}else{const w=y*(p.x-C.x)-j*(p.y-C.y);if(w===0)return!0;if(w<0)continue;S=!S}}else{if(p.y!==C.y)continue;if(U.x<=p.x&&p.x<=C.x||C.x<=p.x&&p.x<=U.x)return!0}}return S}const i=yr.isClockWise,r=this.subPaths;if(r.length===0)return[];let a,o,l;const c=[];if(r.length===1)return o=r[0],l=new oa,l.curves=o.curves,c.push(l),c;let h=!i(r[0].getPoints());h=t?!h:h;const u=[],f=[];let d=[],m=0,_;f[m]=void 0,d[m]=[];for(let p=0,M=r.length;p<M;p++)o=r[p],_=o.getPoints(),a=i(_),a=t?!a:a,a?(!h&&f[m]&&m++,f[m]={s:new oa,p:_},f[m].s.curves=o.curves,h&&m++,d[m]=[]):d[m].push({h:o,p:_[0]});if(!f[0])return e(r);if(f.length>1){let p=!1,M=0;for(let v=0,S=f.length;v<S;v++)u[v]=[];for(let v=0,S=f.length;v<S;v++){const N=d[v];for(let T=0;T<N.length;T++){const C=N[T];let U=!0;for(let j=0;j<f.length;j++)n(C.p,f[j].p)&&(v!==j&&M++,U?(U=!1,u[j].push(C)):p=!0);U&&u[v].push(C)}}M>0&&p===!1&&(d=u)}let g;for(let p=0,M=f.length;p<M;p++){l=f[p].s,c.push(l),g=d[p];for(let v=0,S=g.length;v<S;v++)l.holes.push(g[v].h)}return c}}class Dv extends _e{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}class Uv extends Js{constructor(t=1,e=1,n=1,i={}){console.warn('THREE.WebGLMultipleRenderTargets has been deprecated and will be removed in r172. Use THREE.WebGLRenderTarget and set the "count" parameter to enable MRT.'),super(t,e,{...i,count:n}),this.isWebGLMultipleRenderTargets=!0}get texture(){return this.textures}}return typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169"),{MeshBasicMaterial:Or,DoubleSide:Ie,BufferGeometry:Ye,Float32BufferAttribute:re,PlaneGeometry:Va,ShaderMaterial:tr,FrontSide:Ke,MeshStandardMaterial:Ph,CylinderGeometry:ja,TubeGeometry:Wl,CatmullRomCurve3:bf,LatheGeometry:Co,SplineCurve:yh,Vector2:ct,CanvasTexture:E1,SRGBColorSpace:Bi,ConeGeometry:Dl,Quaternion:ds,Euler:Cs,Vector3:P,Group:Xa,BoxGeometry:Qr,SphereGeometry:Lo,ExtrudeGeometry:kl,Object3D:dn,InstancedMesh:df,TorusGeometry:Hl,VideoTexture:A1,NoColorSpace:Ys,Vector4:fn,Shape:oa,Path:To,ShapeGeometry:Gl,RepeatWrapping:Kn,CircleGeometry:Ll,MeshPhysicalMaterial:Of,DirectionalLight:Zf,PCFShadowMap:Tt,Points:Mf,PointsMaterial:fh,AdditiveBlending:cr,Color:Ot,Mesh:Mi,PointLight:Yf,Sprite:ef,SpriteMaterial:ih,WebGLRenderTarget:Js,UnsignedByteType:Ht,LinearFilter:pe,WebGLRenderer:h1,Scene:Qu,FogExp2:ml,PerspectiveCamera:zi,TextureLoader:bx,HemisphereLight:Hf,EquirectangularReflectionMapping:gi}})();async function Ad(){window.studioProxies={shelves:"data:image/webp;base64,UklGRtYEAABXRUJQVlA4IMoEAAAQFgCdASpoACcAPqFGnEomI6KhrDYLsMAUCUJWBjDB8Z1UAbkS7hTCHoq29fO9aaru5lAsZ0XD9nv+e745Rf7HzK43P+J4XeKj3gDebxcWbRc+rsJaNPrrgA34echC3MkO9Gsad9TR4YUPrqPv83afu3xrKtC6rFA8yh9NTrVlOOaR12epnfnbxjNFGFQNkEpoe+bFjGVyACz0hHU+JdPjo/IxHv7Hu7diVPcbMw3e3xM0CNfYhm8SQAD+9rRCL6hpUre24uUVR2xTYSqLB85VF2yTEzMmmsWnv0M2KsQvohrVtibrl/IvM9OOcQSOeuP+qDErEzMYa0lUrbCTy5yO+glVOZip0ifvAmtiViQghRAr08z4AjHYEUmFR14WIbBNRwN5LxiXBTU+cGeC7fDLcRXfn/LCupXx4DviRpTYRAUVnSLHoKk1XedE5APJWNMhFZ5H8r6BDCKFG/k/EaKuookF1fcG5D54cBZ7AedmzO0gXKpF06SW2gAdo+MbufcejoZG+ojUnPW3J994erAaGOF0mcdgQQFQxIf9f9gKcmimRb0J2oBGNInhzZqVVbBDKHRbdIKkT9xTrneqVJ5CETauO4N15mH7yjkw3XNVgPuxINvIpAKDNpuF0vqOFGmBW1DJOr8k/1tmHM9YsAvWXtS+CkXgLxWagg1MMdDiqJhrjyMwQNpjYRYCZx3ycBrwqkFDzXwpdRw6D35hYeW2+5f41MhkELRt+qP7Q+rwx7e3znO/glN3Znrd+V1IVxBWvWeiO49A83EZpuMpRMFfLEt1dxD7ftBAM7BW+NwG0gq6AKs7WdrtPf5Pam/ajuVBFWU8r2BGQp6JyR1M8KqJi2oTMFpBmL7AzelRduKOz6TXip/xz09KI6p8g7802/xIE7DpbTXBclFfm1r+6DFAdFVnE3g9rhsqWSipvOR2oZk4B8AZguQ4crNtObRMR6YuescaIxArhiipG471++Tr4Z+YktVdcUk7j/VTUrEIaP1YWGyXAfoiMJBfFhjylzwH1VNbflmU67KbFH5mVmmVHiIzy3iPHafHZ54PxyQWcmbcz17VIYnD7WDkHeu5UIsqS69cy1+M+Vwt3gqrv/neZbk7eQl7r4cx6dBwKN6kmtw5ajaoQUgQw1hnHMIcDsLZ43FE+96KXE4M1gcfzoAv0RcrG8QTNNY2Yg44CCNWBlA12P59FVuSF28df1o9OVv4zTsPTrEURwjQX6Mi7Dd+5xCy9IeBfoBicmnVY2COS/qkXkhrSN2dnqPFnZH//JCUS5FHqKltwH41Ih9QPfTNQ5VBq8bKvSki81se5QdmT+qU6yl6rsEqGkjyobYhH/FbHZPytkLy8UY6iuhKO9xS1Sx+bCAgqJ0NZElJV3GFMGXqzgC89WcwgxKNKUCEZqMCMO7A0YdjIR0SZ3ktO8kOq8Q1xY6cLTmcLohYrn3KQpdBchI6LJOHMERCnYK0LtfhXfoY5wMoKEB/vexdKtok+RfJW0L6jhoFGXO3t1xz9Mu5/u5rs2SCn9nnF81EcykWAhVTejDhDQ9sg/+pmlRNvME2JJf99cxSRNRDiyKYZ72sKfqU+YBfmD/IoBl3BofMyy33F8g8LMEzv4lGyBc0ZmVV991N8meAAA==",pressureScreen:"data:image/webp;base64,UklGRswDAABXRUJQVlA4IMADAABQEwCdASpoADoAPqFInksmJCKhq3GqOMAUCWMAyMwqDBw+Y+K7mWNp8mjP79vgBYh8xvfmNurQTb6xkcQoeun4u/DllOq+T6Q4DCqX/Phnsh+kDP6t9cx2YljhZFdYHwX8lGoxXuiehlHzCALOXUR4k88xHRztSlg4t1/0LOSTIJYLWRgNQwcbZTCuC9eAR5OWROs00/+3U9sz8ahundOlBIAAAP75Rxzx6wxONIVWGReApLTfsMGAsn9RItP/ozTS3+NJ/VcmcrheW66kRm+tCRolI+0qRlkcnYAePFrZvSqHJYyUJ7Y1UkWEGwDv7z+qSVeAvacpIW2O7aXE4h81MvcvqfSdLDo8RBPR4VBcmXeYxmiF+9mN8An6to9qyO5OHrdKOXsVdbIVvUQd2o2CCTl0y2VEgw159bnS3qysjWcP5Rwr5JYIuZDLfePWpnEjcibHj+UStdz4DHwLolV7ijJi6ln4vWTiF/lg4Zr00SdlfXVCGlsfIhD5UAhZfXb/ghNzA5zNA5RFWtDoaoyU1yIZaWzvfdhdfm6bwiA0QlsGmfLeQFvkGF245lNJFBwGQwjpKooJQiSG/FrymYsgVL7z+swERrUzpyBLrS/Lyu+QMePRtvSF1TEAA4t2pYdoZ/t9emVmb5pZtmRlf/5ZjwQez5MYgYgUzN33vU5AIMEtXkC9FtND1iTBsRHETQjoauZzGzcvYEEsrcmQwxeIqcZOXV1vn/Fj1uOan475G6f3/4OIDD2eLABxFKeyO3TTAIkFP225wOjO6uGbXzfYKkQwVWlQwbDZyE5Pkq9amCR/6vX81aFaSOHprYFBS0dmc+jLfS/UDVTIo7jL7hV9Tix6l+QYV++BpH3OZmm5Lo7f53CzQAK8tM61BLccv/9QY13i8vjxyM+dUgA33m/G4koKOege1GHaiwPTWQuZ5ngtFkTYVH2/AyhDxZMrY8vUP3619eYvgKBqkVqms1A5Xfx5h+cRq3cc/DIG5EQ1pqjtvQQG87+hhbVDmirzfkfHo7gzxiLd2u0rd+6/yzK+aj++TA2S9FCilXQcV1BZsS5m48mM32YrZbyMBWx3a8sDekr6wedP7PYirMMabJaLA4ekUiQpS/TPTrcstTJKrvMG4ib9ZlhLUud0qw6gE2wdpZ+kozDvK/f+cYbIGHoLdCphvp5He4nWK7l2nomtQhne6UYwyaw7Y/OBrWqJrHf+h8OYfxpbPz58xz9uBcAbAwJU0t8r/9U4P/2mtv/pYYZEYAZNVHgOqoCzEacAAAA=","ad-studio-reel-0":"data:image/webp;base64,UklGRuQFAABXRUJQVlA4INgFAABQGACdASpoADoAPqFIm0qmJCIhqlccMMAUCWoRQErbtgAlSV+VwJuI86If9Vz2Hqw/kfQxeiPed95hn33RCL533/ke8fAuPtHIir59o/3PoA9IrQN+7b3o5QCAWaOCBu1C1HNf+8ipA6/gTLvrq9jq1kA7vb9KDraQ0gHcA9q4eyMFFzNlz8wMWf8j2BqijEPR4boHywgYW/FUuJ+HI1CpSj7eI+JsWo94XiiAZnNTpI0IoKJKHqrE6AmIFcdpK7jOBVFW7ReT/lksAAD+/drLwgdHpFb3lwNuzmLZlqj3nGttVGoskiPkrvoVH7ZuvzaTPmwR2DB5qmtpM7NNkyxsV5tN60i7v3BwYLRxyGbAHQJ4ErT+YgnKK2GfdeRvg8EucE/YLNfj9WV4rJumWwAhtyp/bd+uX/xuinT0N4Ox9puZdj/qbLL3oT4hJBLEtSR8mqVMExxN5S3etezjklcSU7q4GzzkKd1iBY+fG+3E8qLAlLKIL16KgxXAFV920hF/M2+IoIhoPL0EZ6+fChphs0+SRogPSp+1IR35l4yyD3zlsEDOIbwpAwDlpwpvrRRAaKIr77x2HL0AOR0PRIZrj6EYfhpaNvUucP3bv9nVD2u/fex0+yI3svzlDkdClM8Y+7CKxeBeFYzV3OkSNxE5SWzOtZoOOnMUg9z2bIe5lEl2YT5mWDcHcTn3Fdpdx1davCMyOf6Hp/FYmfp+XFSaZDy4/GHhMIgb6veNPrmduqDg3Ccf6hQR/I86lyVLsDGa37PmGT4M1av04Kf4iLF+GwRyYSP+juNcu3OT7QxJCAhzanlvYjRHqnjRtNDxy0kYtVdecDaiVJe1wjVmKchTzdi7XyC9t5eHJb15xUK6+GlDKaPLLezidKYo1607lCCkzHYo84lWTH3RjMsYC8rT/uLNaHAKDfPCM0Z+2YLCFb0jdUVV8kAzSqxmyLYn4/2bk4PWjr0Isw1baDt8DyQJrfj1IyX42P49ZLJtDvTo9PwtpU+xGR2Lp1Buh+EkVQ+FW9RQzu1TSMOhsM+2x2kz17z12fRcPvIWQ4yRa0sxz09Qv/6bWDbjR4LmlycZK241GasAuo2Fu5EBEUO591mvFM0yCDGHIRFFr7NueGC6Fc0PbLUExfonFYIqdV4exsHz4+W9ecB/RlT9sCnxD+N6RCi3arVOnZNnLTgC8OTuhEka3Buk6oQ5rsi4i6pT/5R9bdXA++LzNJd9fKkDE/GuZ1AX4uvK18Vn9vj7IJcYrMLiLhmWYom78G4XYDTKBPd+he5LCeNh7PV9h/EAaJVy44rRKSrYhbzn2Ljs+i7zxtebM5sVJdEmgLrc+pRJRGSleD6XL4nVF7eZ8cvBaHbhujt3g+X7Mo2KkSz8ccfH82+9fjc1IkutExYtC7q+acO10tTjnWLKlbHF4KVPaqJtC1ThZdl5wknfHZrD5/INCpR8ZTnzeS2l+xDRaLonms5vrWJw5eHs6aYF1rY19Ndj9HaXWNAHePc6G/hbHR6YN/036FptC9U0OQzMIRUuZ+GQoDfQqcM0BniYa/WQubDANkI40zezZ52vWyCMWgT5zRRtljvqcT1+8SvBx5GNt/NhZiMcdn5GCwsEoRkvUv1K7uYEkAE8kc2c7wiaVW0ijUEBYrB781SQKhyk0jsFD87b5e5yncGU9ToZS1bGzhre/Bna2oCZcRFpaad0sYydqt/tOVcacRfPwMaF9KMX6ZZHczExANVgUVKS9c6Aw59EGlETnnzEOEVpqwEbn8sF7T8UMi+OBmOGqVukcg8CLzkBiBTHX6aUiDzKuCJbueOuudrtEXAPQxxbU5UMcH04aiIAGhipB+flNZul0l9kZwXh+PZzf6j26diLBfJtgEj1yZPzryaInapL8VQaPiWbggjGywd9Bg3wRU557ndp5eZTXq9dvfiKd+u02HpC1dQA1Q5iv92rEIWGS77a7G3p3agHi98Gb7a66K5R8SmUMV4TBudClPAAAA==","aqua-jam-0":"data:image/webp;base64,UklGRvgEAABXRUJQVlA4IOwEAABQFACdASotAFAAPpU+l0ilo6IhNVZsyLASiWwAnTKvRTSE6y/gNd7nPy4IAPQN+d/YA5wH68eoD9b/R9/Yb3K+gB/VeoX9CjpP/8J/0qFkzhKInfTj5VE3z/d/ZYb8setXzQbA3g4D5U3VNTk3ogxhj4f8LneGz0amCbf5ByNxIto6Rmkr2ndN9gR7KxDtv4yon5XuqSggFuFsFgl+hno64c6g1nMCc8KYYyAA/u3VmzxZNv4V6n/BZMqdMoluNloAee6EQXFhDbZxERWt8AFAZNN7+qDfY7fMnCuXe7kt/FRt451geEZlR6PmTEN+22v1CyIiplpbz3c4ERiKwYgNwkgKn8po1ChKcavRoy46mwUpWLuJfi7Dx31+2rc3t/2BHb0qu1kIfzB+E+xhEL1uK9NrI5CtCql0zKssDc7ovVLH+qIA4XMKzVWr79zZ4JHFXUy+PA+v90si/qe/OGVi6r54bwbUpe1GP2/uLJndGGXwoh3TDSBwtk0mm++/W6lHevwuowq4er2ofNyJ5FCol6fut+kUTrS+JrnheRALBD28Q6EFKARqvGJnuVw1cb21rzt/pYaNK1L7NqnQNJ2vPyX8/f2BV4qLILQXiGf4D7z9RiJzjpzrYTuOtIcrwSbcPthv31hdY7zH0wmjAOk995Lz/7pX5y3SKCT0NFqEH1ByEOTSULkdbhmNSuI6M7T6509e3o76QSDSV0sG412q4TQZ+HLb4c0Jh/VmcJ8ZEd5QwtIbKvz5bZQsf89tsNMKW+6negbK4UDprPIqaF+x6nEh2PfEu53ZPryN31tfx3rJYRfVvyzCwsXv/yGwMEPT36dsxR5LxUamPd2yrExLWCkYgQ5dgyv/z4//v9S+ZcMA9NrJ9jDWJ4/Lm21bE0DqfajDxsRv0+wjsSW14KHtGeqq0+QpHctyLbJuzMuijQYOLalO17+vxZ3JxDBhWLEWTrrts5KswWemFOzyS6ypXwVM0m3Dx7DijatRAEHzRmAz+sW+SGcbNL3nDiPnKmpjRc/RuxQLtz+cf2IrM9QgbhPbWiI8gj9llcB5gcTJUV2CVG3phkwz/4YeiqQ4UBL8UxHXZu1ucSswabbHd10rXbHGiEqe1Q/fJBy6XkK1T/3vWTC4dY55ZiUGhu3eXGfDk+ynJOzRENZqNA8NDl7/3xJGas4ihHOBrA4Pp9f8AgeUT3P+Dkntf40sLhS0yrAaqP0wgF6ocqZUIuiXjLGP2Wwhb3YCB0rC5pFEhR5TW7XXMOquC7utYJeisLe7vm7EBYt5+8nv+pSywN+FVokT6Q+4FOsYV05jz0BKou3qW9Cv52/J/86y6l+RHI6PYF0fCBmWzQsN/3paz8Eoqhze2H7GPPNmmeSfWPOxtwgBP3dPypXpn1+CvR7XG6KAwnWW3TFZAiETVrxcnIY0jVYwWaYwAD+c5KnxT1aoD5fVh5f1nZ1H56+o8BF1SC82Qugwi9vxsb39GVIvFFOjByuatCeDMpipWGXvjqJFPh0OkLGCQX016Rhb+Z0lCBh/lsc7dr6dpqgbjtrM40+oLAQ00O3GtexfBsytkvFPoIhexa8kxphr6DOIzlJgHfsk/tTVYYsOsvEjtqPIj69ywGDSsNQJz/nac9bI/n641VeNTD5b0gDt4oWpqsMYx8jkmH40TBIbXrGlY0oAAAA=","lift-off-0":"data:image/webp;base64,UklGRlQEAABXRUJQVlA4IEgEAACwEgCdASotAFAAPqFAm0imI6KhLNgNUMAUCWwAnTMJixyaLB/k9qFLFYS9X+2j8xfnD+jPzo+pP59v2e/8JaXDR3Uz9Vwc7G5dDBPSRtLLLw+Ck5JZoCLEeoAR+1BpS+iHbPKKdMAeUYYETNcSQ2pkt4yLuQGPKoZ+s7IDZ4j0q3wNSTd6bCcvw27L+l9bcKsw/o+e7BJNxuTRufL8AAD+568yvN6c0CkA/IU29pK3tK1cpM7n9Q4zgDIs/O5nuwylJN4inPvf/D58P0fA1OQNow//j9OW+JWHxihTo60jrfTbj7cpWRmgpPWahnSrgIDWw6hXJ0sUA+NrpJkqFgU3YvsxMq7f+hO7iX5IXloAQ9zBhsEaMYGAPek3GHYe2X0vp26L3kt0q8/LFJCk0IuB2DAUiDwaFEWyaGKFHanik9RaKAW/Ltyd/S7vhuzLMXzjECM6Ly6C2bcGnKUxFV6XZP8IAUcIelIXPz5hnG5mKjm/SU10B1oK5vaqxD+Ax+twboVLTAniJWIFSw1FvipAhCys/99Lm+UOZ68el+ycOfGjmzv8a2Lcs0dL1L1K1iQRSVbjZswfpXi4Pv5eFnEI7JOR33fmDEh7dyCl6hmXjYemxeRih5AtmnZ045uebE7agxVbR+KoS6OOT7NgsRGckbMh2l7Hu/57H3WQPacjN0P9llLElN08AO6MebLUZ2WoV6w6I6Z/yl0FCLGBXQ0OlYEEf/OrK2BaPXVcpyn+N86ftMKDDm3rUYx2f4e4gsKlijMb472ARq+7cWV/sxZeI9YyviUqzojEdEt2xiU6slHIrDcYDeCEDQhNpneQSNnc9XJLvQcDpFvGuB/JA0ZvgHdwGziuVh6721o4N7dT0v3qbSSW2BdZo8CLYhs3MiMbXHDHvbqeEjaMSL12rqKB3nvvcC3Rsm9qcyq429XU990EBKwIUny8d4ZDS3crCO2bjvqszqy4rYHHgOs59Y8eV47+hdrxyFd0XJMa6vK0BMv/5dG8EkLjk6kmY7wjPReuUlwKICHZ7oDT9ZLy5gA3+l1lSAN+oSzcO/eXMMmejTABeDJMAo8I11rTNY/c/tF0iWzVtNE314ekxa/qDXuAxWIQsK09IfMPQgVs/RrXVz5g6hXgTpM6nmxl0viyrTtKdoaAnU640JxSEGuu/ysJt7QQp0FvN0LhtuFXfpJSKeZF5PFLCZma+EEHlWQLVExPJMty4yrpeZI984+ur0tcgDOm9IaU5DSDC5KadJLkEPVYLftQzagXAXRNXuwNIUV8wejnFkZ2iBrsjbijEjiOnjP8QKPVkbQpwdSAS+7x/aBOP7rMp00eP84G5ypWUC0AC8hok39E4lvlMmR40kpO0fNqBCHJVzWzCDP9L2SABBgGyBxGklkDUfD4nWNMGEm1iDw17QsmQ8CvoHWg3qHDzq4aAneunciAaRDEOmYt+uVP5quhQAAA","pack-it-shut-0":"data:image/webp;base64,UklGRuIDAABXRUJQVlA4INYDAAAQEgCdASotAFAAPqFKnkwmJCKiJnVaqMAUCWwAnTOmO1+6+Z3WWzWHXsOepLbPeYD9eOoT5GfWN/t37AHSwz7htYVNO13JqrjvRfSeQAsz+/1NPU4v+HAiGhtkovv3ljxYEj/CSCqIQT3DcFNUvY6xbpXXcNhiVAtNjtzggUV9L3P8k8wGQqPsnMYL4p1n9Ntp9kkOVcFurgAA/vfnzE2c1kpjxeVFsoSvbuSJEZvvdR3Pp2GQN5t2JqdW3rEA/ryRfWTffy9SzVf95+qZ+1IqDgLx7m56Q/oWfCW56Zna+/3AK1oMblynMetF9lLht5B76OnjzF8LZeNSmxTzUfGUPAPeHv/d43gMfJ7Ypr2sh78LWBBARXSJuGu4PomgCNbuBJmw4s4DINIumqk078dyh51j+LjrlFECMQ7BLQHct9riKuml7ndRj3lQ1U7/JP1JQB3fof9XuXIVfPJSmIeea20dUGb4pk8gDa2I2AXOCkN2bYax7sAHP9My5aQE97q86VkSX/6WCLKVloxlN+9kd2JZcSJcGUK43hH1ccbDubmDEXbLqy28Qfe1CzVLVW56ptSnhVeeNqSphrUCDB/dKd3HaRk0E9b8qeRudVPvRxchMFf6BJkfPTJeoiUROz2CR8cCHhyiWwQfWjYIH9cA361K3BnTddie/1BPBvehVZe2ySvRjnsLJvzDns9E/GvaSvOH97C248kWr1bKKzI7b74pXR7pxkOOa81Sp2netZ3UAjsewPiHE0mqDXWqclKObBVkGzn6v51vNsAgLUXCgfkRCJxRXkMdGV9WolGAyWvyhepUwAYuhpEk2Y1ZJc66+dFi+RIzSgQGjExm1H+TJsnTvAJWYscMbc9tkU/LP+er0m+7H3Ov8DKgmvO7bHfQnoFb4T0feQMAgTJ9qiAQthKdi7DGY2vyaD+8R7cSGgevOuDq17hAYW6qXs+QPKnum/0H84FEnEBGeugRPOuiYWa+2I2rQu11ZZGbJd4DL7ty2nuFb3qIgY7FZdwb8F0BY26ngIrrI5/s7tfJeXbBG+FGPEHHtlCDSDSSww48uVopcnHFAZ/TNlCBdSYv9BYHoP1j/RUqefWnPA0l8gb31l+F1gQI3LWFTnL7B9fMQkLZ7p/HFf0KPpo23uPI7CheqFvgjoyBnKxvmDPRDZP+66OjSHyyECK36s7MnMVqyuZN0ER12ojGHvVF2HzSV9fr1z9HxdjU+oiq9KocQ2IJBQt/tuI/CdKfoyXW7bHkL8se5L1zpwpXflUh8kDry3vu8YLKSoyczoBPSz74enOxJIJtQAAA","paint-by-logic-0":"data:image/webp;base64,UklGRiIDAABXRUJQVlA4IBYDAAAwDwCdASotAFAAPqFKnksmJCKhpFgM6MAUCWYArDOOf7B+vdhyduldz3oAdKkv25xss/jR8DLA7aL1M4NFaz3EnpE2MykRjMBD6Q7hvrO/BPufhBoC+UN+HPHWkK7lFiskU20l/nu91ziE7p7FXTGTmaOt47rDr347+jiIIDEIWeMAAP78O1dEu2LE+qGgM5RiBm4ITG1/Mmg3CVxeCbfHQZ16Wvq4CFxnopsOpFh0lMmlXsnNz1bRHPsUQm8AHH22rb81YmvWSX2D5hKZS6J+CncaZvTFMXNo/Q6Gqzk5dVw+Um0GFJ5ziv3/l0/OjraV4GeM0UIdjm6MfTfQk903+njuy7bhwzrZBwgBHbhPV1jd+xuu4dYZM3zQY4n3wnLpAQOXn+K0EVolb4S2MMO86+EsZf/o/Qn+gaJViJMqnmzfYTLpMEE942ZtaM6DHCJf9XC/hwPXQewG0i3eL0GXfHQhujnAfVY9WPc2VSGqGz2oHnwo8KQecB2482V/KQgoVibtiZ4OliobUfNJggbSjjULibxJ/R5P0bzhbMTHa/jx5xsJnILobWjU10F5qWM4c7Ea4fZlN8xUYroufEawGKh4aTIPb419TpxvPIjs6ERE3otYk6GVFwumGOgtfBEFFYfoYALXKtyTO7l+0CRPU7UyFTSXY4i3i0DPhGgcxEuK4NOzrxbT85CCOz+v1IAsB3a5DtBLmfbaBPj1MMfDEL76TBKSDoxLwzk3c7C30W9ApIswMuGokN2uOHFSSG2xFhJIckC0U1CcJqOIC6eUj1u2Xlc8GwHnq6A3DHky56kBcnrurKnirVALfbLEV4MtsHQXJkFsI39+Akz227pWBjCcZPibCUpjVGlhkNsp3fpZI93FJLUqRXdQP5OTFQQhoczLet5o/0OTKvNT8F1+YexEQSm5HUWGTsnMF1nzs8tDxQYcwBE9uQMLQdAy9E6uGgybGsCz7LN01fSUe+1damEy9Fns0Kta6F3L5oNwy/hRXuUdI2X+zrqwmjmdi3/Ksxq7nwYD8Y8fY3dyyo6VaskUAAAA","float-out-0":"data:image/webp;base64,UklGRqwDAABXRUJQVlA4IKADAADQEACdASotAFAAPqE6mUimIyIhLvts+MAUCWwAp0eFAr/BvbBwNvXzxemm7zm+7zFi5lMUV0TSvK0mAfqSnKowYKJjYk0AmowktJIXreusByPazQhC7YD7bmhaQiLBaQCjv7DciYZBiEF210Ip+N9Ng0DVZHmIkKznjXBIfaK5HYf8PENFLaySJbyFHYvEAAD++lUwWXxXH9tGaD0KznaKjx1xfrEzSHlg8+Pj0bOytcfUuzUIoLV4f0kb9gyifn+Rt/82yvlPz/9LnsnTaMeLLkl97d27DFQgVfLmIIMjpTMZx4xOyYSzLWEmV71+0Yp0u4AL/Plk7MfSS8uO/4ul9bPpKFiJHj7z78z5DZSvxOeYUfn5Z3gkI6Z5Cr1SL27uFzAG9QMOWwcjpR2dI/5MVDSOjbLahmirUrgIEZ2F0bv8sQf1/Q7+t6QjTyWXngZSZvsUkQYz5ky/vyqLljbzWagrldkv8vG0fc813jaiwSSFi8qSywyjvujmpMXisMVs38tQvHK6L1XIeFZZEtyxzWtFB7qn6PzQP2tImG02qa5SoZtEw3VDOq81M8jHK77eHqKWmbxSShBlPiIPCS7umMCHW6bSpl+d01XoZvmi0H31C/rR01DXhSWnuTuckC45lS6grpDQGleijceBnwNPzBrK+q+NGKvDL8B1H0KqsUCj/uIvGZdMKURfx+uY3mMUqF868d9Wm9Nv5SAMuKHa3Gy2VS50TMK0VO5+6ByGiGKjGnaOSTIadaaMEbMQP6NviwTzjS42BF4irBB+0xUTGbu4OsCddYq4KQyH7SO7QjP1XB0zGc4MEpIlnJCeS3R10uRFKUmHJtjWCQcXJBdt/7MnsXFZh/OJYhUETVx8reE+3i0juezX+dK4hBOtZfCRrtQ4dKWhe/QaBeAMMUCif+9zBExS2bjAKNW1M1lKNknvaYLtV9i6vIodQIROc4il/6l/MdfDJmFLfkQpitvgMSCgrNZSFLltsAuPnWi9UDn+ulOqWX10UfT9+L+Ms39fOORL6g+1Wz1uidXoEANjG6VV1aBKx0SELgPH+1pzVuAL3/L4Msfak+iuQ8Og85BnkIhkJScYfsxGlRPSahBh3JgtPAnEtrUiWBa9iY3VNuvcQ/Bb1TJehWdxha1mzf/Lv8iYsM3cbr6Q0PlP+rJhi0/j0GPcR4Y5QF891hTM7cUnixQnEmEAgXL1plMcEP2vuqODVLNdueF+AAP0O0AA","level-decoder-reel-0":"data:image/webp;base64,UklGRkIDAABXRUJQVlA4IDYDAACQEgCdASpoADoAPp1Em0ilpCKhLJXeGLATiWMAyUSlzmcba+Gf758zdafUr3dGuEyKdehDv5JskvmVbuXrQOelTpsKjjEbaxVmRyGun6h41gOprtVgySKBhj8E4Wg4DFBq5IlhncWMb20pk9reKf4D9bivdXHut8ouxrAmuQMZYLCyhyT3k3+QBztbnZAB+VfvX6glWlpZpORjI9o8AP71e1mfr+mnH0l3re9diWwp/TmVMfvUhOM2SmxtdCKvSi0v1lLrielYcZyO96GwPk/LR3VWjxNnvPbZrhkPtqGB0v3rDxNNHrRHLrByOmSOFr5L8BF+IqRItp1U4lZO+et8xziNfrBJugaIyB0yrgryc/y56128HsyZoH759vwyu64Wv5jPgSAQb8oAfo8vqBs2ErbfF3Ws5LEMnAdnJ8Mz8Xi8APdSwXM4au1kGb5fN1Np2H4b/2emT4HPoYnUnt0Uf6F9z9VcwFV0uei3G/QhvrPNsab0MBt13IEIH2zGlR4Svk4y9fEy9MvcyUFatvGny5O39nMvYXsqBYkfeU3ib4w7PBX+LYQQ9vEtrM4kEOca62Rqkq+10No3W2h9R/0dulFld2zG/DL+eIHUc0BddlVnWFen9dV9Q0ydoerskpcZvJNxqPQom6ZlyOgTDcZvgc0i7Vw/j3anwxpSmXfzL8TpP25n810u7bwn5I/O6LKgahu/ypeHJR5mtKDLr/C/uMVKYibZiAlqc+vuSaz2tHP6MDSqAHZMkiWQ95FzivYZwSC35koGZRwA5apGQhoTOULHnc0M/wluBi38GrSHRTMHrOLwEHnQ8jwpcFfgbOxXwNhkarpbnfi6M3yVl3noMcTyuVP6Js33+C0sbrgsi4qexqAOAtN+JUm/kg/BOcJ4ErWddGVbJKHl1y6J2PbzqQLM++BIYBtS3lcF9QSAUEM4mjLDl0g7Jai/GA9Sym0W+PDvwes5QUAgG6QV90G36um/Ij9xPrYF6QVdpLFCYT8DBccyx4wLvDG2tv28F5a4KQW/MZIlasmC7XxACDOODTSWgN9WRR5MrimyyAzz8y64T0jgHYLIMyo6mPZgRw6CNScAAAA=","game-forge-reel-0":"data:image/webp;base64,UklGRmIFAABXRUJQVlA4IFYFAAAQGQCdASpoADoAPqFEnEsmI6Khq3M7iMAUCWgAwrTC0m65PfeHeL1CR26/mX6HO80bz1Mztur9VXz2PHUyk4syb6V/qvOrys9QbpAfuGcPGIys4RZvD3rseNk1UX2NuVqgGYaNvvGbw0fSZ+NdhVdbof7xC7CcfEacTHBeK40lyxgcyByK4TziK/nASK9nTfHhmXtB/dXhJYyDbCXW/YRpTr//R7wDU9kXBXBf7eoEVHWUZYhu9tyG/6srcjM9KcfhYDFjllabzf87sqftxSUTgAD++/oPPP7yKNury6nXP5NZ3zBKM8a8OWpjr7LUtwIO0zUc17kqZR+vWWCCzY2w5vH8C+5JIUOwgTUtuvo+Bf/r3NpMw3StXpd8Lmt3allCRRaQsQ6EIogOIp5oO+Ca4+qw3Fz8XiIFrlEW+ZHEQ3XlPrBO8VEWGmFaoZsojR7zdCQYFHsHs53VHP87luAMfZqq5hHjdoOFBeHRoXZjh+pQTQpBNho9hEjUvFhjaHPPC5gVbWlVjpR3aS6g4n2g7ueS9J2x3EKm8e/5J+nE/XvCfZOhDsq+Vxr1erFFxNSqvAaT6LPAxuxy21FmEN+c9CJHyjvH5B2ivCI6V8+2DLBc0/QFvfZuFmgyHcY7DY849JybRfbJ7mukdHW6zQ5p1/4nKVw0ueuIQDsdhY7dKT4g3R4wQ5TGUmeqLxLWSBr0DjsaPGLaSJRATjmSi3u+xIH9t5gX907CkMj/q4f8dZanPt75+VK2WJ2NL3ueo9MbklVNoh8B1O7MMKfZ0lX4JZHdDzFwEIwYlKiZtEAIrFX0BwMYhkRoNPKhb2HE2qw+vdg53ejRoEOG7HCyywvwBAqJ/qbFSfBQjxQJ6Glx2z3kOIYmd3plnQXeP7CjaS4PSbjNJ0s5znUEwZiBmIuuY8sM0reczGF0qgBDEzhM6aqeYIW+Sp4SJ3ptfXGwyynr0Dm92n9wLml9/kTPdyLBpBvmd/E0Py4lVeGv0toBsQCsFTTEYsf/wbO6UXraWZyVBDtZoBNx8Gh+maPIr2ap5g0RtBlIy3V6Z/a17wwsPdU3+ZBaUwHv09LaffGsKNZNG+Be6ICCTUNmPV6/pv1oY1aZ84T4c7t5lVkdtjOvJIMUvJnkyG7VKPOVqEzuvD0kM9H5iAwe3ybZX7clyX5cTacDU9kQ3GZ/bF5BXoFP0mSN3RRqplBJQiPm6GhEqDIEJUMgHIDDAwVCNV/qVeWnN7/SuxT30N30Uj3WMzo28CRWQqmI4BpQdhufUsgfNAeiW/KNwiYtvrPfKG0U7URxyD+gol4565AnHT94q2Oo6qoFGHAAIyGdLZYFwy7JU7RNOaiFFbR7DYuGUc0fUcsegCT+ckqIc5aNWC4zg0+KsKwki76fMy7FFbNzQmZrdcRPwFF6ht6U/E7HxSs+yhY7EzIDbJkaOawp//YqVaKR4voc7iCtPd7d809NS74xcN1e6EqSaIxfGtya+3AQKLAuPbQqza75sLpWQUkmWHW40HClY5UafgROrqxN192TKOrkdNc/MyJFoeVJq78J8zQAQMnhBhA1OHoDiEd52WCHj3fsVvWomeeC8lfYa/CGma19s8P4uX6RHHiTenHWrD8glchMmsqfprykmgrnYMp12RLqFZnt1DEk77hygd9vxjgP81tw81ftzIrc6gkMlUhSyfBjdtPUBKuX9Z9PtLwcdCgfSFL/1+t/9TPTQGeCzWiNAGK87vEvdhQb3pueenxH5vVneVfuZLOSWC3J5a4x9qP0wBf/bH1O9qH3A3n/1cgnKNEAqoH5A5gcPFJxNS9FcUAJ6AAA","game-ideas-reel-0":"data:image/webp;base64,UklGRtAFAABXRUJQVlA4IMQFAAAQGACdASpoADoAPqFAm0qmI6Ihpv1dyMAUCWQNucUW6B6plDOWfRR/qt2nzxGmq70R/nKCC3g5o8n3h6neOAoFZV8NT8k+oT0qv2w9lU4iYBQE10jD5K29QbQX8M0FeBQNSL89Iph2q3H2p+1uN8Wwo26QrcGWVCnusMqHSXFh6ePjECjAHN/x4KQE0KWaBqJZv3wf0ymIKsVL1UEFRgQuy2D9Md58hVwlTmJaNOR2H6JlgLLg6UrqVMFRW06LsEWejmeC2hF4eoAA/vv+1J59rV3P2NwP6Gr7OT+3g9yno2CsU5FM689yrht5eazSZxlYaFnXJUUubtQZOLhYj2UA1QMaFK1MgvNvQs0rh2+Zt0AklWSHlCKdh02AKx3of/h6isNplnPujbEPV3g94THOTJNBQvJimxalObLtijknze/2eznNydFJuUwo2lsvN5E6heO5h9AejmKaOU63bKeEBS9C5eGw4HDefqH9qhPQfgDSlf1XUemD6NV+sDo72C0qo0gYplokQUWB8wDhrquQgZrHEAeNCLLZA8s8FfhspgWyl1NdDPSSAOyXvbwhPmRXvnVChyf3XkYHtzvfHmIugjW+umzbpBagfpjXeRqjp3FwlYI+URdqJmWk7oSiS+m9RTB8ckK3yL+/AEVxqx+a8ILz9ku8OPyh9jeACXllriHY/6raU4X0inbuJS03TF1+XqSAnH9/IhpbpzQ+V/+UyKq3ckuSMGZJHCim9Eaokp/JcWZFg2KBgPH7nq8bZeNvUKlyItPQsKgcs6ruP0l1YSTSh/WH53+Gmz5jVYyabQmRZZrH/8mKl/8qbdrMa5kmIX/9KpbfgJMSDGpvrVVWddiQD6837bFD+sGl/uvbkyHsgTP0KZelB+j5X080E7hqVtr0HbTONcXl2rv1dnNkdIj8Vn1MNhiMLo//aJ+yZH+sb3XFlonvFQTjMgrJWziGeRNDjNQrzEna4WRb3IS0kqo09kuSNlgAJeoF/AjK94920gofd5SADjZr+Gx4PSDgkkO3r4+mclOUArCi/3LxMlS2AaeEsIHlakeO4oJIZx9QJohctWb3NvrpcafAmQ8fm0hUmL1w5RQTvU/Zu2TZT92SGI7bALtOJFWUuss+K7l8nSg6D6pvPphUFTKFhbJekYanPkYrVzBVSF+Fxoey0LXyn79NEsalSEMWMg1spHTVhUJhHSnVLHBRZuIAs2X4j9d56SShqTgvnwlzr3kHZn92MBnyrlL687gqVtXSDCQc7HTM+6MO2YtDpsiFKpt6m7NWiOvyk+kCEdmVb6ihY9L8BENTkYYt1t9rZTgQ7uK4GrM/Lr0wbnx1CoonAF77W/YOlPOV27kPKwW2fAvAslu/Ie6h1AGJTR4IEgsfVfEDajmfwxcMB2I69uf46cCp7YSWNVK5ZLwYEi99LhObutjXNoH78nMo93LUYAVW0qG0JeIDXIMTyuzTnJz/RdgT/g8+ncTOMy0lwfnqHnxjqKO0OuPd6iIsJOXgCEM1i/Ji50AOc9ZxiZugsPL1cGMaJHs3ZwJFb8U9QUI+XFaw847Ly2eAGx0BK0FIIV7HxvHVgcRI4IVz6TKsj22e0teY12Su5jSIlGX+vrZ3pBjMlgj1Rr5o9MBs4EL1yifws2XC1sTWBf30lmfPg9O8BGmmOisePFHAhfX+w6CdsqWjHIpo/9hiTREMlCHkMkreY7Ta+zNv25Fm/ldEfGeyc2qvpaQrhtC8mP6pB7CdBn++cK4egbmKUx0UNzB52tFuAVHzytJHL0O52G0P07lId8jK18FlgrTXNN0ydFBVEUuF6QbBgCCc557nFhoFeF9obpv5sAnxWMZOIi6kco4axZKbsLLwLvRVUGM64dBcVDwgMmOuNxanJNWUo2izjEnP91lVqgklPWPvPDiWCmZglkgGlJLjRNwjr7So1RSgp3yRJIesEwL2394DtbAuNuD5Kl9YgAA="},window.studioMaps={room:"art/room.webp","mini-golf-0":"art/mini-golf-0.webp",study:"art/study.webp",shelves:"art/shelves.webp",timber:"art/timber.webp","game-forge-reel-0":"art/game-forge-reel-0.webp","game-ideas-reel-0":"art/game-ideas-reel-0.webp","ad-studio-reel-0":"art/ad-studio-reel-0.webp",pressureScreen:"art/pressureScreen.webp","level-decoder-reel-0":"art/level-decoder-reel-0.webp",ghats:"art/ghats.webp",balcony:"art/balcony.webp",valley:"art/valley.webp",through:"art/through.webp","aqua-jam-0":"art/aqua-jam-0.webp","color-block-rush-0":"art/color-block-rush-0.webp","lift-off-0":"art/lift-off-0.webp","pack-it-shut-0":"art/pack-it-shut-0.webp","float-out-0":"art/float-out-0.webp","paint-by-logic-0":"art/paint-by-logic-0.webp"},window.studioClips={monitor:"art/monitor.mp4","aqua-jam":"art/aqua-jam-preview.mp4","pack-it-shut":"art/pack-it-shut-preview.mp4","float-out":"art/float-out-preview.mp4","paint-by-logic":"art/paint-by-logic-preview.mp4","ad-studio-reel":"art/ad-studio-reel.mp4","color-block-rush":"art/color-block-rush.mp4","lift-off":"art/lift-off.mp4","level-decoder-reel":"art/level-decoder-reel.mp4","game-forge-reel":"art/game-forge-reel.mp4","game-ideas-reel":"art/game-ideas-reel.mp4"}}function Ed({T:z,floor:di,scene:Vi,camera:wn,rig:On,display:Ln,screen:ei,images:Ki,group:Tt,V:pi,geom:Me,part:Ke,rod:Ct,box:Ie,bevel:Ce,bar:Se,sphere:cr,lit:An,glow:Dn,face:Gi,backdrop:en,trim:jt,curve:rt,ring:ri,casework:Wr,tex:Ri,glowAt:yn,illum:En,brass:je,bronze:Le,dark:Wn,ebony:K,wood:pt,cream:Ee,light:Ji,lacquer:jn,leaf:ze,leaves:Xn,vine:as,tabletopY:Un,pool:xn,ease:ke}){const Ui=Math.PI/2,$n=918,se=pi(32.58,1.905,10.87),Zt=Tt(di),nt=Tt(Zt),V=Tt(Zt);Zt.userData.structure=!0;const Mn=(L,et=16777215)=>new z.MeshBasicMaterial({map:Ki[L],color:et,side:z.DoubleSide}),Tn=Mn("room"),ai=An(4795420,.12,.31),Bn=(L,et,At,St=se)=>pi(St.x+(L-836)*(St.z-At)/$n,St.y+(470.5-et)*(St.z-At)/$n,At),Us=(L,et,At,St)=>[L/1672,et/941,At/1672,St/941];function vs(L,et,At,St,Qt,Fe,kn,Ii=Us(et,At,St,Qt),Ei=.001,Oi=se){const un=Bn(et+St*.5,At+Qt*.5,Fe,Oi),$i=(Oi.z-Fe)/$n;return Gi(L,un.x,un.y,Fe,St*$i,Qt*$i,Ei,kn,Ii)}function mi(L,et,At,St,Qt,Fe=18){const kn=[],Ii=[],Ei=[];for(let un=0;un<At.length;un++){const[$i,Xs,hs,us=1]=At[un];for(let Ns=0;Ns<=Fe;Ns++){const fs=Math.PI*Ns/Fe,rr=.5-.5*Math.cos(fs),Cr=Xs+(hs-Xs)*rr,hr=Qt(Cr,$i,St*us*Math.sin(fs));if(kn.push(hr.x,hr.y,hr.z),Ii.push(Cr/1e3,1-$i*1.672/941),Ns&&un){let Xi=un*(Fe+1)+Ns;Ei.push(Xi-Fe-2,Xi-1,Xi,Xi-Fe-2,Xi,Xi-Fe-1)}}}const Oi=new z.BufferGeometry;return Oi.setAttribute("position",new z.Float32BufferAttribute(kn,3)),Oi.setAttribute("uv",new z.Float32BufferAttribute(Ii,2)),Oi.setIndex(Ei),Oi.computeVertexNormals(),Me(L,Oi,et)}const bt=new z.PlaneGeometry(1,1,136,16),Gt=bt.attributes.position,oe=bt.attributes.uv;for(let L=0;L<Gt.count;L++){const et=oe.getX(L),At=oe.getY(L),St=.412+(et-.5)*2.57;Gt.setXYZ(L,36+Math.sin(St)*57,1.5+(At-.5)*63,-Math.cos(St)*57)}bt.computeBoundingSphere();const Ut=new z.ShaderMaterial({uniforms:{pair:{value:Ki.ghats}},side:z.DoubleSide,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 st;uniform sampler2D pair;
  void main(){
   vec2 uv=vec2(st.x,.503+clamp(st.y,0.,1.)*.493);
   vec3 morning=texture2D(pair,uv).rgb*vec3(.72,.79,.84);
   morning+=vec3(.058,.081,.082)*exp(-pow(abs(st.y-.49)*9.,2.));
   gl_FragColor=vec4(morning,1.);
   #include <colorspace_fragment>
  }`});Me(nt,bt,Ut);const $t=Mn("room");vs(Zt,-471,-421,1096,1861,1.73,$t,Us(2,0,584,941)).geometry.attributes.uv.array.forEach((L,et,At)=>{et%2===1&&(At[et]=.5+(L-.5)*1.98)});for(const L of[30.41,30.563])Ke(Zt,Ie,K,L,1.6,1.723,.137,19,.256),Ct(Zt,Le,L+.059,1.6,1.855,.027,19);const Ve=Mn("room");Ke(Zt,Ie,ai,31.69,1.29,-13.681,6.115,18.697,.309);for(const[L,et,At]of[[10,282,.42],[282,404,.59],[404,501,.53]]){const St=-13.48+At;vs(Zt,582,L,233,et-L,St,Ve);const Qt=Bn(697,et,St);Ke(Zt,Ie,ai,Qt.x,Qt.y-.082,St-.21,6.11,.172,1.23),Ct(Zt,Le,Qt.x,Qt.y-.062,St+.408,.044,6.11,1)}vs(Zt,586,501,229,274,-13.06,Ve,Us(656,506,81,102));const De=-12.57;for(const L of[584,651,815]){const et=Bn(L,470,De);Ke(Zt,Ie,ai,et.x,.58,De,.164,20,.414),Ct(Zt,Le,et.x+.068,.58,De+.221,.03,20)}for(const L of[34.753,53.254,57.4])Ke(Zt,Ie,K,L,1.67,-13.78,.28,17.63,.54),Ct(Zt,Le,L-.13,1.67,-13.478,.052,17.63);for(let L of[-7.57,10.332])Ke(Zt,Ie,ai,44.06,L,-13.76,20.03,.4,.67),Ke(Zt,Ie,Le,44.06,L-.177,-13.415,20.03,.048,.034);const Je=Tt(Zt);Ke(Je,Ie,K,36.885,1.35,-13.45,.176,17.92,.254),Ke(Je,Ie,Le,36.979,1.35,-13.31,.032,17.92,.034);const gi=new z.MeshBasicMaterial({color:14024702,opacity:.023,transparent:!0,depthWrite:!1});Me(Je,new z.PlaneGeometry(18.55,17.66),gi,44.031,1.4,-13.474),Ke(Zt,Ie,ai,42.39,10.81,-4.88,33,.5,17.97);for(let L=0;L<31;L++){const et=4-L*.576;Ke(Zt,Ie,pt,42.3,10.44,et,29,.271,.42),Ke(Zt,Ie,Le,42.3,10.29,et+.196,29,.054,.027)}for(const[L,et]of[[38.478,-8.147],[49.94,-6.224]])Ct(Zt,K,L,9.92,et,.785,1.01),Ct(Zt,Ji,L,9.393,et,.646,.052),yn(Zt,Ri,L,9.43,et,2.41,2.41,.49);const nn=Tt(V,38.81,1.73,3.52);nn.rotation.x=-Math.atan2(1.345,14.82);function oi(L,et,At,St,Qt,Fe=!1){const kn=Mn(L),Ii=Qt/$n,Ei=St*kn.map.image.height/kn.map.image.width;kn.fog=!1,Fe&&(kn.transparent=!0,kn.alphaTest=.012,kn.side=z.FrontSide),Me(nn,new z.PlaneGeometry(St*Ii,Ei*Ii),kn,(et+St/2-836)*Ii,(470.5-At-Ei/2)*Ii,-Qt)}oi("valley",440,-65,1460,53),oi("balcony",880,139,750,25.2,!0);const Kn=yn(nn,Ri,4.47,15.86,-51,15,15,.2);for(let L=0;L<26;L++){const et=33.12+L*1.129;Ct(Zt,K,et,-2.88,-25.7,L%4?.065:.128,7.56),L%4===0&&Ct(Zt,Le,et,.408,-25.7,.189,.135)}for(let L of[-6.42,-1.08,-.068,.93])Ct(Zt,K,47.5,L,-25.7,L===.93?.208:.068,29.6,1),L===.93&&Ct(Zt,je,47.5,L+.078,-25.685,.084,29.6,1);const Cn=new z.MeshStandardMaterial({color:7754562,roughness:.24,metalness:.19,map:Ki.timber});Ke(Zt,Ie,Cn,44.1,-6.85,-10,39,.41,32);const ni=new z.MeshStandardMaterial({map:Ki.timber,color:9261104,roughness:.67,metalness:.06});Ke(V,Ie,ni,50.31,-5.17,-22.52,19.8,.57,2.48);for(const L of[40.97,46.95,53.67,59.65])Ke(V,Ie,ni,L,-5.98,-21.99,.61,1.4,.83),Ke(V,Ie,Le,L,-6.53,-21.99,.63,.18,.85);for(let L=0;L<26;L++)Ke(Zt,Ie,Le,43,-6.64,-25+L*1.12,30,.018,.017);const hn=Tt(Zt),Pn=en("room"),os=10.375,qn=-10.409,Ue=Bn(1248,512,qn);Wr(hn,Ue.x,Ue.y,qn-.193,os,4.264,.371,.103,K),vs(hn,1023,422,450,182,qn,Pn,void 0,.075),Ct(hn,K,Ue.x,-1.49,-10.77,.524,1.316),Ce(hn,K,Ue.x,-2.024,-10.737,2.195,.228,.956),Ce(Zt,Le,Ue.x,Un+.016,-10.658,10.92,.03,.69),Ce(Zt,Wn,Ue.x,Un+.038,-10.658,10.71,.036,.55);const pe=yn(hn,Ri,Ue.x+4.937,-1.111,-10.364,.155,.155,.87),li=(L,et,At)=>Bn(L*1.672,et*1.672,-9.94+At);mi(nt,Tn,[[308.2,565,568,.12],[312,564,571,.26],[316,562,581,.44],[322,561,586,.71],[327,558,590,.78],[332,556,593],[336,550,589],[342,541,583],[350,534,578],[361,527,577],[371,524,575],[386,522,576],[391,520,582],[394,519,573,.32],[396,539,558,.17]],.903,li),mi(nt,Tn,[[311,588,589],[316,581,589],[324,578,587]],.41,li),mi(nt,Tn,[[388,519,534],[392,510,557],[394,514,555]],.11,(L,et,At)=>li(L,et,1+At)),xn(34.445,-9.363,1.39,1.028);const Ni=An(13131045,.15,.54),sn=An(1516577,.35,.42),Yn=Tt(Zt,31.652,Un,-8.932);xn(31.652,-8.932,1.803,1.386),Ct(Yn,Le,0,.086,0,2.405,.173),Me(Yn,new z.CylinderGeometry(.81,1.143,.252,64),Ni,0,.272,0),ri(Yn,je,0,.244,0,1.08,.03,1),Ct(Yn,Wn,0,.423,0,.74,.13);const Ht=[[-.05,.514],[-.981,2.877],[1.349,4.631]];for(const[L,et]of Ht)Ct(Yn,Le,L,et,0,.392,.564,2),Ct(Yn,je,L,et,.293,.274,.133,2),Ct(Yn,Wn,L,et,.368,.171,.077,2),Ce(Yn,je,L,et,.411,.133,.031,.016,0,0,.46);for(let L=0;L<2;L++)for(let et of[-1,1]){const[At,St]=Ht[L],[Qt,Fe]=Ht[L+1];rt(Yn,[[At+.102*et,St,.104*et],[(At+Qt)*.5+.102*et,(St+Fe)*.5,.104*et],[Qt+.102*et,Fe,.104*et]],.052,L?Ni:je)}const ls=[];for(let L=0;L<=104;L++)ls.push(pi(.03-.77*L/104,.676+1.847*L/104+.056*Math.sin(L*.97),.186+.053*Math.cos(L*.97)));Me(Yn,new z.TubeGeometry(new z.CatmullRomCurve3(ls),138,.012,5,!1),Le),rt(Yn,[[0,.14,-.273],[-1.16,2.836,-.255],[1.047,4.52,-.229],[1.41,5.342,-.09],[1.992,5.058,.06]],.027,Wn);const Pi=Tt(Yn,2.335,4.172,.24);Pi.rotation.set(-.056,0,.354);const Qi=[[.34,.942],[.39,.852],[.414,.367],[.556,.284],[.754,.19],[.897,.045],[1.016,-.153],[1.054,-.342],[1.084,-.452]],bi=new z.LatheGeometry(new z.SplineCurve(Qi.map(L=>new z.Vector2(...L))).getPoints(48),80),We=An(12272155,.13,.53);We.side=z.DoubleSide,We.envMapIntensity=.36,Me(Pi,bi,We),Ct(Pi,We,0,.914,0,.695,.062);for(let L=0;L<14;L++){const et=Math.PI*L/7;Ce(Pi,Wn,.401*Math.sin(et),.608,.401*Math.cos(et),.073,.239,.018,0,et,0)}ri(Pi,je,0,-.47,0,1.087,.033,1),ri(Pi,Le,0,.377,0,.414,.022,1),Ct(Pi,Dn(16768932),0,-.454,0,2.11,.047);const xi=yn(Pi,Ri,0,-.65,.52,4.4,4.4,.27);En(Zt,16758118,13,34.118,.984,-8.014,6.98),xn(34.08,-7.906,4.04,3.43,"255,202,126",.37);function Hi(L,et,At){const St=document.createElement("canvas");St.width=L,St.height=et,At(St.getContext("2d"),L,et);const Qt=new z.CanvasTexture(St);return Qt.colorSpace=z.SRGBColorSpace,Qt.anisotropy=6,Qt}const Fi=Tt(Zt,42.65,Un,-7.184);xn(42.675,-7.19,5.3,2.1);const Hs=Hi(1536,616,(L,et,At)=>{L.fillStyle="#3d3025",L.fillRect(0,0,et,At);let St=89;for(let Qt=0;Qt<6e4;Qt++){St=St*16807%2147483647;const Fe=et*St/2147483647;St=St*16807%2147483647,L.fillStyle=Qt%2?"#ffa85413":"#09070719",L.fillRect(Fe,At*St/2147483647,1.6,2.7)}L.strokeStyle="#bf9266",L.lineWidth=2.2,L.setLineDash([10,7]),L.beginPath(),L.roundRect(12,11,et-24,At-22,21),L.stroke(),L.shadowBlur=23,L.shadowColor="#080400",L.fillStyle="#170f09",L.fillRect(110,58,973,333),L.beginPath(),L.ellipse(1224,248,73,125,.25,0,Math.PI*2),L.fill(),L.fillStyle="#cf995b",L.font="bold 19px serif",L.fillText("K   C",1430,570)});Ce(Fi,sn,0,.028,0,7.68,.056,3.05),Gi(Fi,0,.06,0,7.65,3.024,.117,new z.MeshStandardMaterial({map:Hs,roughness:.8})).rotation.x=-Ui;const ci=Tt(Fi,-.81,.081,-.396);ci.rotation.x=.052,Ce(ci,Le,0,.062,0,4.797,.145,1.652),Ce(ci,je,0,.123,0,4.79,.037,1.655),Ce(ci,K,0,.174,0,4.772,.086,1.616);const Pt=An(2901827,.23,.54),ne=An(15124898,.16,.46),me=["~1234567890-+   "," QWERTYUIOP[]   "," ASDFGHJKL      "," ZXCVBNM,./     ","                "],Nt=Hi(1536,480,(L,et,At)=>{L.font="bold 32px sans-serif",L.textAlign="center",L.textBaseline="middle";for(let St=0;St<5;St++)for(let Qt=0;Qt<16;Qt++){const Fe=Qt>0&&Qt<12&&St<4,kn=St===0&&Qt===0||Qt===14&&St===2;St===4&&Qt>=4&&Qt<=10||(Ce(ci,kn?Ni:Fe?ne:Pt,(Qt-7.5)*.284,.281,(St-2)*.286,.255,.137,.243),L.fillStyle=Fe?"#231615":"#f9ddad",me[St][Qt]!==" "?L.fillText(me[St][Qt],Qt*96+48,St*96+48):L.fillRect(Qt*96+33,St*96+46,30,5))}});Ce(ci,ne,-.142,.281,.572,1.957,.139,.24);const Ge=Me(ci,new z.PlaneGeometry(4.544,1.43),new z.MeshStandardMaterial({map:Nt,transparent:!0,depthWrite:!1,roughness:.68}),0,.354,0);Ge.rotation.x=-Ui;const ie=Tt(Fi,2.207,.154,-.408);ie.rotation.y=-.172,Ke(ie,cr,sn,0,.069,0,.733,.386,1.128),Ke(ie,cr,Pt,0,.115,-.051,.736,.366,1.036),Ct(ie,je,0,.282,-.196,.155,.071,1),rt(ie,[[0,.29,-.057],[0,.237,-.404],[0,.134,-.563]],.012,Wn),rt(Fi,[[2.302,.121,-.93],[2.235,.09,-1.51],[1.74,.079,-1.832],[.51,.068,-1.767],[-.32,.058,-1.32]],.024,sn);const xe=Tt(Zt,47.576,Un,-8.835),rn=Hi(512,256,(L,et,At)=>{L.fillStyle="#c39864",L.fillRect(0,0,et,At),L.fillStyle="#28584e",L.fillRect(0,124,et,132);for(let St=0;St<32;St++)L.beginPath(),L.arc(St*16,123,8,0,Math.PI*2),L.fill();L.fillStyle="#dea753",L.fillRect(0,148,et,4);for(let St=0;St<34;St++)L.fillRect(St*15,174,2,66)}),an=[[.025,.119],[.32,.12],[.424,.19],[.496,.89],[.485,1.197],[.466,1.23],[.43,1.206],[.42,1.142],[.401,.39],[.013,.32]],zn=new z.MeshStandardMaterial({map:rn,roughness:.308,side:z.DoubleSide});Me(xe,new z.LatheGeometry(an.map(L=>new z.Vector2(...L)),54),zn),Ct(xe,Le,0,.049,0,1.44,.088),Ct(xe,pt,0,.107,0,1.364,.063),ri(xe,je,0,.127,0,.653,.017,1);const $e=An(4662030,.17,.22);Ct(xe,$e,0,1.147,0,.849,.014),ri(xe,Ee,0,1.156,0,.389,.013,1),rt(xe,[[.421,.989,0],[.753,1,0],[.829,.716,0],[.681,.458,0],[.414,.44,0]],.075,Pt),ri(xe,je,0,1.219,0,.447,.02,1),xn(47.58,-8.829,1.027,.906),xn(36.028,-9.733,1.477,.708),Ce(V,Le,36.028,Un+.064,-9.714,1.631,.12,.576),Ce(V,je,36.028,Un+.132,-9.687,1.665,.038,.526),Ce(V,ai,36.028,Un+.162,-9.667,1.64,.043,.497);const _i=Tt(V,36.028,Un+.863,-9.727);_i.rotation.set(-.182,-.105,-.024),Ce(_i,Ee,0,0,0,1.92,1.397,.044),Gi(_i,0,.066,.027,1.802,1.175,.007,Mn("mini-golf-0",11900532)),Ce(_i,Le,0,.686,.061,.345,.168,.069);for(let L of[-1,1])rt(_i,[[L*.124,.724,0],[L*.106,.885,.042],[0,.908,0]],.012,je);rt(_i,[[0,.28,-.05],[0,.12,-.15],[0,-.672,-.211]],.036,Le);const wi=Tt(Zt,33.421,Un,-9.459);xn(33.39,-9.459,.67,.564),Ct(wi,Pt,0,.47,0,.722,.94);for(let L of[.048,.777,.871,.953])ri(wi,je,0,L,0,.364,.025,1);for(let L=0;L<8;L++){const et=Tt(wi,Math.sin(2.4*L)*.11,.737,Math.cos(2.4*L)*.12);et.rotation.z=.19*Math.sin(L*2.4),et.rotation.x=.18*Math.cos(L*2.4);const At=1.422+.067*L;Ct(et,[Ee,Pt,Ni,sn][L%4],0,.117,0,.077,At),Ct(et,je,0,.102+At*.5,0,.083,.088),Me(et,new z.ConeGeometry(.039,.144,8),Ee,0,.198+At*.5,0)}const Wi=Tt(V,40.027,Un,-9.738);Wi.rotation.y=-.121,xn(40.027,-9.74,1.549,1.129);for(let L=0;L<2;L++){const et=Tt(Wi,0,.142+L*.262,0);et.rotation.y=L*.18,Ce(et,Ee,0,0,0,1.91,.199,1.241);for(let At of[-1,1])Ce(et,L?Pt:Ni,0,At*.108,0,1.979,.042,1.303);Ce(et,L?Pt:Ni,0,0,.638,1.983,.251,.071);for(const At of[-.793,-.719,.719,.793])Ce(et,je,At,0,.677,.029,.22,.015);Ce(et,je,0,0,.677,.569,.044,.016)}for(let L=0;L<4;L++){const et=Tt(Wi,.51,.565+L*.02,.19);et.rotation.y=.285*L,Ce(et,Ee,0,0,0,1.356,.018,.461),Ce(et,[Ni,Pt,Le,sn][L],.259,.012,0,.76,.01,.393)}const Ai=Tt(Zt,49.922,Un,-9.174);xn(49.882,-9.17,1.55,1.329),Me(Ai,new z.CylinderGeometry(.81,.638,1.14,48),Pt,0,.58,0),Ct(Ai,Wn,0,1.152,0,1.58,.03),ri(Ai,je,0,1.161,0,.809,.038,1);for(let L=0;L<17;L++){const et=Tt(Ai,0,1.11,0);et.rotation.set(.2+L%6*.152,L*2.4,0,"YXZ");const At=1.39+L%5*.231;Ct(et,Xn[1],0,At*.28,0,.031,At*.56),Ke(et,ze,Xn[L%3],0,.81*At,0,.82,At*.9,.89)}const Ws=Tt(Zt,46.607,Un,-6.719);Ws.rotation.y=.702,Ws.scale.setScalar(.816),xn(46.607,-6.719,2.106,1.418);const ji=[];for(let L=0;L<=48;L++){const et=L*Math.PI/48;ji.push([Math.cos(et)*1.207,.451+.217*Math.sin(et),-.18-1.304*Math.sin(et)])}rt(Ws,ji,.162,Ee),rt(Ws,ji.map(([L,et,At])=>[L,et-.051,At]),.134,Le);for(let L of[-1,1]){const et=Tt(Ws,L*1.03,.576,0);et.rotation.z=L*.22,Ct(et,Ee,0,0,0,1.154,.418,1),Ct(et,je,L*.212,0,0,1.055,.11,1),Ct(et,Ee,L*.283,0,0,.96,.124,1),Ct(et,Le,L*.35,0,0,.663,.018,1),Ct(et,sn,L*.366,0,0,.62,.025,1);for(let Qt=0;Qt<24;Qt++){const Fe=Qt*Math.PI/12;Ct(et,je,L*.382,.233*Math.cos(Fe),.233*Math.sin(Fe),.027,.014,1)}const At=ri(et,je,L*.363,0,0,.361,.02);At.rotation.y=Ui,Ce(et,je,L*.047,.418,-.332,.127,.167,.619,-.814);const St=ri(et,Wn,-L*.255,0,0,.405,.157);St.rotation.y=Ui}const br=En(Zt,16756317,13,41.1,.21,-9.99,8.644),Xr=En(Zt,16762242,8,46.11,-.203,-8.458,4.4),nr=Tt(Zt,54.88,-6.64,-12.73);Me(nr,new z.CylinderGeometry(1.466,1.05,2.218,32),ai,0,1.109,0),ri(nr,Le,0,2.164,0,1.455,.069,1);for(let L=0;L<13;L++){const et=L*2.39,At=5.43+L%6*1.466,St=1.33+L%4*.417,Qt=Math.sin(et)*St,Fe=Math.cos(et)*St*.41;rt(nr,[[0,2,0],[Qt*.205,At*.676,Fe*.21],[Qt,At,Fe]],.045,Xn[0]);const kn=Tt(nr,Qt,At,Fe);kn.rotation.set(.341,et,-.46,"YXZ"),Ke(kn,ze,Xn[L%3],0,1.381,0,1.432+L%4*.115,2.82,1.143)}for(let L=0;L<6;L++)as(Zt,32.32+L*.57,10.306,-12.062,13+L*11%23,.319),as(Zt,50.014+L*.59,10.32,-12.28,12+L*7%19,-.371);as(Zt,38.15,10.53,-12.559,9,1.595),as(Zt,38.33,10.5,-12.611,14,1.001),as(Zt,37.98,10.63,-12.649,8,-.391);const In=[];for(let L=0;L<=48;L++){const et=L/48;In.push([34.74+18.39*et,9.82-1.67*Math.sin(et*Math.PI)+.135*Math.sin(et*6.28),-13.095])}rt(Zt,In,.023,sn);const ir=Dn(16768416);for(let L=1;L<12;L++){const[et,At,St]=In[4*L],Qt=.18+L%3*.094;Ct(Zt,Le,et,At-Qt*.5,St,.041,Qt),Ct(Zt,sn,et,At-Qt,St,.123,.124),Ke(Zt,cr,ir,et,At-Qt-.143,St,.194,.247,.194),yn(V,Ri,et,At-Qt-.147,St+.097,1.29,1.3,.61)}const ys=.189,vi=pi(31.368,Un+.067,-6.139),wr=new z.Quaternion().setFromEuler(new z.Euler(-Ui,-1.279,0,"YXZ"));xn(vi.x,vi.z,1.39,.776);const cs=Tt(Zt,vi.x,vi.y,vi.z);cs.quaternion.copy(wr),cs.scale.setScalar(ys);const xa=vi.clone().add(di.position);function sr(L){const et=L?cs:Vi;Ln.parent!==et&&et.add(Ln),Ln.visible=!0;for(let At of Ln.children)At.visible=!0;ei.material.depthTest=L,ei.material.depthWrite=L,ei.material.transparent=!1}function Ar(L,et,At){ir.color.setHex(L?13613454:16767891),br.intensity=L?3:19,Xr.intensity=L?5:8,nt.visible=L,V.visible=!L,hn.position.y=L?0:-5.428*ke(10.075,10.437,et),hn.visible=hn.position.y>-5.26,Pn.uniforms.brightness.value=L?1:.035*(1-ke(10.24,10.59,et)),Je.position.x=L?0:-1.793,$t.color.setScalar(L?1:.412),Ve.color.setScalar(L?1.02:.814),xi.material.opacity=L?.24:.31,pe.material.opacity=.6+.21*Math.sin(At*2),Kn.material.opacity=.18+.02*Math.sin(At*.52),(L||et>=3)&&(sr(!0),ei.material.uniforms.time.value=At,ei.material.uniforms.dark.value=L?0:1,ei.material.uniforms.shine.value=L?.13*(1-ke(0,1,et)):0,ei.material.uniforms.cut.value=-.09)}const Er=new z.Quaternion,Ms=new z.Quaternion;function Tr(L){const et=ke(0,1,L),At=.721*ke(1.01,1.42,L),St=ke(1.01,1.43,L),Qt=9.18+.76*(1-St)-At*10.45;Ms.setFromEuler(new z.Euler(-.18,0,.27,"XYZ")).invert().slerp(Er,St),On.position.copy(xa);const Fe=ke(.354,1,L),kn=ke(.12,.89,L),Ii=new z.Quaternion().setFromEuler(new z.Euler(-1.404*kn,0,-1.45*Fe,"XYZ"));On.quaternion.copy(Ii).slerp(Ms.premultiply(wr),ke(.38,1,L));const Ei=(se.z-vi.z)*Math.pow(Qt*ys/(se.z-vi.z),et),Oi=(se.x-vi.x)/(se.z-vi.z),un=(se.y-vi.y)/(se.z-vi.z),$i=Oi+((399-399*St)/$n-Oi)*et,Xs=un+((-25+25*St)/$n-un)*et,hs=ke(.12,.568,L)*(1-ke(.61,.929,L));wn.position.set(Ei*$i-1.83*hs,Ei*Xs-1.41*St*ys-.29*hs,Ei),wn.quaternion.identity()}return{opening:Tr,update:Ar,dock:sr}}function Td({T:z,scene:di,images:Vi,camera:wn,rig:On,renderer:Ln,display:ei,screen:Ki,geom:Tt,rounded:pi,lit:Me,glow:Ke,lightTexture:Ct,glowAt:Ie,illum:Ce,ease:Se,smooth:cr}){const An=Math.PI*2,Dn=(x=0,E=0,D=0)=>new z.Vector3(x,E,D);let Gi=9516;function en(){return Gi=Gi*16807%2147483647,Gi/2147483647}const jt=(x,E=0,D=0,O=0)=>{let F=new z.Group;return x.add(F),F.position.set(E,D,O),F},rt=jt(di),ri=[],Wr=[],Ri=Ct(),yn=new z.BoxGeometry,En=new z.SphereGeometry(.5,20,12),je=new z.CylinderGeometry(.5,.5,1,20),Le=new z.ExtrudeGeometry(pi(.93,.93,.046),{depth:.92,curveSegments:4,bevelThickness:.04,bevelSize:.035,bevelSegments:2});Le.center();const Wn=Me(11423268,.68,.32),K=Me(14589522,.84,.22),pt=Me(7094559,.74,.35),Ee=Me(1516832,.58,.32),Ji=Me(12338720,.39,.34),jn=Me(1577483,.18,.46),ze=Me(15717281,.15,.48),Xn=Ke(16769188),as=Ke(16748846),Un=Me(3558430,.16,.48),xn=Me(7504182,.09,.45),ke=Me(6501401,.15,.43),Ui=new z.Object3D,$n=new Map;function se(x,E,D,O,F,W,Q,yt,mt,Xe=0,le=0,qe=0){const _e=[x.id,E.id,D.id,x===rt?Math.floor(O/8):0].join(":");$n.has(_e)||$n.set(_e,{shape:E,g:x,m:D,parts:[]}),Ui.position.set(O,F,W),Ui.scale.set(Q,yt,mt),Ui.rotation.set(Xe,le,qe),Ui.updateMatrix(),$n.get(_e).parts.push(Ui.matrix.clone())}function Zt(){for(const{g:x,m:E,shape:D,parts:O}of $n.values()){const F=new z.InstancedMesh(D,E,O.length);O.forEach((W,Q)=>F.setMatrixAt(Q,W)),x.add(F),F.computeBoundingSphere()}$n.clear()}function nt(x,E,D,O,F,W,Q,yt,mt,Xe,le){se(x,Le,E,D,O,F,W,Q,yt,mt,Xe,le)}function V(x,E,D,O,F,W,Q,yt=0){se(x,je,E,D,O,F,W,Q,W,yt===2?Math.PI/2:0,0,yt===1?Math.PI/2:0)}function Mn(x,E,D,O){const F=new z.CatmullRomCurve3(E.map(W=>Dn(...W)));return Tt(x,new z.TubeGeometry(F,36,D,9,!1),O)}function Tn(x,E,D,O,F,W,Q,yt=0){const mt=Tt(x,new z.TorusGeometry(W,Q,8,56),E,D,O,F);return mt.rotation.x=yt*Math.PI/2,mt}const ai=new z.PlaneGeometry(1,1,6,10),Bn=ai.attributes.position,Us=[];for(let x=0;x<Bn.count;x++){const E=Bn.getX(x)*2,D=Bn.getY(x)+.5,O=.475*Math.pow(Math.sin(D*Math.PI),.79)*(.66+.65*D);Bn.setXYZ(x,E*O,D-.5,.27*D*D-.18*Math.pow(Math.abs(E),.66)*O);const F=Math.abs(E)<.1?1.22:.79+.183*Math.sin(D*15);Us.push(F*(.6+D*.48),F*(.7+D*.4),F*.94)}ai.setAttribute("color",new z.Float32BufferAttribute(Us,3)),ai.computeVertexNormals();const vs=[2444585,5139500,7833398].map(x=>new z.MeshStandardMaterial({color:x,side:z.DoubleSide,roughness:.36,vertexColors:!0}));function mi(x,E,D,O,F,W){const Q=[];for(let yt=0;yt<=F;yt++){const mt=yt/F,Xe=yt%2?1:-1,le=E+W*mt+.12*Math.sin(mt*7),qe=D-mt*F*.14,_e=O+.12*Math.cos(mt*9);Q.push([le,qe,_e]);let ve=(.65+en()*.52)*(1-mt*.46);se(x,ai,vs[yt%3],le+Xe*.128*ve,qe-.183*ve,_e,.334*ve,.533*ve,.36*ve,-.06+en()*.7,-.57+en(),Math.PI+Xe*.735)}Mn(x,Q,.013,Un)}function bt(x,E,D,O,F){V(x,pt,E,D+3.7,O,.044,7.1),V(x,K,E,D+F*1.22,O,F*.92,F*.84),V(x,Ee,E,D+F*1.48,O,F*.94,.055),se(x,En,Xn,E,D,O,F*2,F*2,F*2),Tn(x,K,E,D,O,F+.014,.016,1),Ie(x,Ri,E,D,O+F,F*10,F*10,.72)}function Gt(x,E,D,O,F,W=0){const Q=jt(x,E,D,O);ri.push({g:Q,v:W===1?-.1:.145}),V(Q,pt,0,0,-.05,F*2.01,.16,2),V(Q,W===2?Ee:Wn,0,0,.04,F*1.94,.14,2),Tn(Q,K,0,0,.115,F*.95,.036);for(let yt=0;yt<6;yt++){const mt=yt*An/6,Xe=F*.58*Math.cos(mt),le=F*.58*Math.sin(mt);V(Q,jn,Xe,le,.116,F*.45,.026,2),Tn(Q,pt,Xe,le,.12,F*.223,.016)}if(V(Q,K,0,0,.09,F*.43,.37,2),V(Q,Ee,0,0,.3,F*.25,.08,2),W<2)for(let yt=0;yt<26;yt++){let mt=yt*An/26;nt(Q,K,F*Math.cos(mt),F*Math.sin(mt),.014,F*.17,F*.116,.17,0,0,mt)}}const oe=["aqua-jam","color-block-rush","lift-off","pack-it-shut","float-out","paint-by-logic","level-decoder-reel","ad-studio-reel","game-ideas-reel","game-forge-reel"],Ut=!!studioClips.monitor;Ut&&oe.push("monitor");const $t=oe.map((x,E)=>{let D=document.createElement("video");D.loop=!0,D.playsInline=!0,D.muted=!0,D.preload="none";const O=new z.VideoTexture(D);return O.colorSpace=z.NoColorSpace,{id:x,node:D,texture:O,on:!1,has:!1,uniforms:[],backup:Vi[x+"-0"]||Vi.room}});function be(x){for(const[E,D]of $t.entries()){const O=6.32+.18*(E%3),F=E<3?x>5.27&&x<O:E<6&&x>=O&&x<7.51,W=!document.hidden&&!panel.open&&!still&&((Ut?E===10:E<4)&&x<.46||E===1&&x<1.65&&(!Ut||x>.055)||E===2&&x>4.28&&x<=5.27||F||E===6&&x>7.49&&x<8.63||E===7&&x>3.79&&x<4.64||E===8&&x>8.38&&x<9.58||E===9&&x>=9.43&&x<10.61);if(((E===10?!1:E>=8?x>E+.02&&x<E+2:E===7?x>3&&x<4.98:E===6?x>7.09&&x<8.92:E===2?x>4:x>5&&x<7.9)||W)&&!D.node.hasAttribute("src")&&(D.node.preload="auto",D.node.src=studioClips[D.id]),W!==D.on&&(D.on=W,W?window.filming||D.node.play().catch(()=>{}):D.node.pause()),D.node.readyState>=2&&!D.has){D.has=!0;for(const yt of D.uniforms)yt.value=D.texture}}}function Ve(){for(const x of $t)x.node.pause(),x.on=!1}const De={room:[0,1,2,3].map((x,E)=>[Ut?10:x,1040+E*106,431,92,159,5]),gallery:[[0,294,222,275,437,38],[1,699,222,285,437,36],[2,1117,222,277,437,36]],draft:[[8,0,0,1672,941,1]],reel:[[7,0,0,1672,941,1]],decoder:[[6,0,0,1672,941,1]]};function Je(x){const E=x==="second"?De.gallery.map(([Q,...yt])=>[Q+3,...yt]):De[x]||[],D={feature:{value:0},brightness:{value:1},plate:{value:Vi[x]||E.length&&$t[E[0][0]].backup},time:{value:0},flip:{value:0},liveA:{value:new z.Vector4},liveB:{value:new z.Vector4}};let O="",F="";for(let Q=0;Q<E.length;Q++){const[yt,mt,Xe,le,qe,_e]=E[Q],ve="movie"+Q,Vn="reverse"+Q;D[ve]={value:$t[yt].backup},$t[yt].uniforms.push(D[ve]),O+="uniform sampler2D "+ve+`;
`;let Jn="(pixel-vec2("+mt+".0,"+Xe+".0))/vec2("+le+".0,"+qe+".0)";x==="draft"&&(D[Vn]={value:$t[yt+1].backup},$t[yt+1].uniforms.push(D[Vn]),O+="uniform sampler2D "+Vn+`;
`),F+="{vec2 s="+Jn+"; vec2 sz=vec2("+le+".0,"+qe+".0);float radius="+_e+".0;vec2 q=abs(s-.5)*sz-.5*sz+radius;float mask=1.-smoothstep(radius-1.,radius+1.,length(max(q,0.)));",x==="draft"?F+="float back=step(s.y,flip);vec3 c=mix(texture2D("+ve+",vec2(s.x,1.-s.y)).rgb,texture2D("+Vn+",vec2(s.x,1.-s.y)).rgb,back);":x==="room"&&Ut?F+="vec3 c=texture2D("+ve+",vec2(("+Q+".0+clamp(s.x,.003,.997))*.25,1.-s.y)).rgb;c=mix(col,c,liveA["+Q+"]);":F+="vec3 c=texture2D("+ve+",vec2(s.x,1.-s.y)).rgb;";const on=x==="draft"?"mix(liveA["+Q+"],liveB["+Q+"],back)":"liveA["+Q+"]";F+="c=mix(c,pow(max(c,vec3(0.)),vec3(2.2)),"+on+");",x==="gallery"&&Q<2&&(F+="c*=1.-.925*feature;"),F+="col=mix(col,c*.956+vec3(.002,.002,.001)+.003*pow(1.-s.x,4.),clamp(mask,0.,1.));}"}x==="reel"&&(D.review={value:Vi.pressureScreen},O+="uniform sampler2D review;",F+="col=mix(texture2D(review,st).rgb,col,step(st.y,flip));");const W=new z.ShaderMaterial({uniforms:D,side:z.DoubleSide,vertexShader:"varying vec2 st;varying vec3 coord;void main(){coord=position;st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
    varying vec2 st;varying vec3 coord;uniform sampler2D plate;uniform float time,flip,brightness,feature;uniform vec4 liveA,liveB;
    `+O+`
    void main(){
     vec3 col=texture2D(plate,st).rgb;
     vec2 pixel=vec2(st.x,1.-st.y)*vec2(1672.,941.);
     `+F+`
     gl_FragColor=vec4(col*brightness,1.);
     #include <colorspace_fragment>
    }`});return W.onBeforeRender=()=>{E.forEach(([Q],yt)=>{D.liveA.value.setComponent(yt,+$t[Q].has),x==="draft"&&D.liveB.value.setComponent(yt,+$t[Q+1].has)})},W}function gi(x,E,D,O){const F=jt(x,E,D,O),W=jt(F);V(F,jn,0,0,-.112,2.058,.195,2),Tn(F,Wn,0,0,-.056,1.028,.046);const Q=new z.Shape;Q.absarc(0,0,1.03,0,An,!1);for(let yt=0;yt<5;yt++){const mt=yt*An/5,Xe=new z.Path;Xe.absarc(.626*Math.sin(mt),.626*Math.cos(mt),.261,0,An,!0),Q.holes.push(Xe),Tn(W,pt,.626*Math.sin(mt),.626*Math.cos(mt),.076,.26,.016),V(W,pt,.93*Math.sin(mt),.93*Math.cos(mt),.085,.04,.028,2)}Tt(W,new z.ExtrudeGeometry(Q,{depth:.058,bevelThickness:.027,bevelSize:.024,bevelSegments:3,curveSegments:32}),K),Tn(W,K,0,0,.068,1.026,.03),Tn(W,pt,0,0,.083,.962,.011),V(W,pt,0,0,.107,.62,.12,2),V(W,K,0,0,.14,.461,.17,2),se(W,En,pt,0,0,.2,.28,.28,.19),ri.push({g:W,v:-.29})}function nn(x){const{normal:E,position:D}=x.attributes,O=[],F=new Map;for(let W=0;W<D.count;W++){const Q=[D.getX(W),D.getY(W),D.getZ(W)].map(mt=>Math.round(mt*1e4)).join("/");F.has(Q)||F.set(Q,Dn());const yt=F.get(Q);yt.add(Dn().fromBufferAttribute(E,W)),O.push(yt)}for(let W=0;W<E.count;W++){const Q=O[W].normalize();E.setXYZ(W,Q.x,Q.y,Q.z)}}const oi=[],Kn=Me(15427611,.49,.233),Cn=Me(2132355,.48,.21),ni=Me(463641,.33,.105);function hn(x,E,D,O,F,W){const Q=jt(x,E,D,O),yt=oi.length;let mt=jt(Q,0,.39,0);const Xe=new z.ExtrudeGeometry(pi(1.51,1.11,.47),{depth:.68,bevelSize:.142,bevelThickness:.25,curveSegments:12,bevelSegments:8});nn(Xe),Xe.center(),Tt(mt,Xe,W);const le=new z.ExtrudeGeometry(pi(1.32,.853,.372),{depth:.09,bevelSize:.075,bevelThickness:.12,curveSegments:16,bevelSegments:7});nn(le),le.center(),Tt(mt,le,pt,0,-.021,.486).scale.set(1.046,1.083,1),Tt(mt,le,ni,0,-.021,.56),V(mt,pt,0,.695,0,.29,.14),V(mt,K,0,.856,0,.077,.205),se(mt,En,Xn,0,.98,0,.207,.21,.207),Ie(mt,Ri,0,.989,.11,.847,.847,.84);const _e=jt(mt,0,-.013,.738),ve=[],Vn=jt(mt,0,-.013,.744);Vn.visible=!1;for(let on of[-1,1]){const Gn=on*.304;Mn(Vn,[[Gn-.111,-.038,0],[Gn-.07,.026,0],[Gn,.061,0],[Gn+.07,.026,0],[Gn+.111,-.038,0]],.035,Xn),se(_e,En,Xn,on*.304,0,0,.174,.336,.045),Ie(_e,Ri,on*.304,0,.04,.738,.738,.49),V(mt,pt,.903*on,.014,0,.558,.135,1),V(mt,ze,.968*on,.014,0,.433,.092,1),V(mt,K,1.012*on,.014,0,.245,.091,1);for(let Qn=0;Qn<4;Qn++)V(mt,pt,on*.52,-.6,-.19+Qn*.118,.061,.012);se(Q,En,pt,.574*on,-.539,0,.39,.39,.39);const Ft=jt(Q,.574*on,-.539,0);ve.push(Ft),se(Ft,En,ze,.163*on,-.199,.185,.284,.39,.364,-.35,0,on*.54),se(Ft,En,W,.218*on,-.282,.385,.327,.326,.315)}V(Q,jn,0,-.239,0,.779,.3),se(Q,En,W,0,-.736,0,1.213,1.059,1.01),V(Q,pt,0,-1.14,0,.863,.146),V(Q,K,0,-1.234,0,.66,.063),V(Q,Xn,0,-1.266,0,.542,.058),Ie(Q,Ri,0,-1.375,0,1.57,1.18,.41);const Jn=jt(Q,0,-.68,.51);for(let on=-1;on<2;on++)nt(Jn,ze,on*.12,0,0,.048,.134+.104*(1-Math.abs(on)),.057);return Q.scale.setScalar(F),oi.push({c:Q,head:mt,eyes:_e,happy:Vn,arms:ve,k:yt,y:D,attention:0}),Q}rt.position.z=-17;const Pn=-2.15,os=Math.PI/2,qn=Me(16757539,.45,.24),Ue=Me(545872,.48,.24),pe=Me(12462103,.35,.24),li=Ke(16759891),Ni=Ke(7929837);function sn(x,E=16777215){return new z.MeshBasicMaterial({map:Vi[x],color:E})}function Yn(x,E,D,O,F,W,Q,yt,mt=[0,0,1,1]){const Xe=new z.ShapeGeometry(pi(F,W,Q),10),le=Xe.attributes;for(let qe=0;qe<le.position.count;qe++)le.uv.setXY(qe,mt[0]+(.5+le.position.getX(qe)/F)*mt[2],1-mt[1]-(.5-le.position.getY(qe)/W)*mt[3]);return Tt(x,Xe,yt,E,D,O)}function Ht(x,E,D,O,F,W,Q,yt,mt){const Xe=new z.ExtrudeGeometry(pi(F-.09,W-.09,yt-.045),{depth:Q-.084,bevelThickness:.042,bevelSize:.045,bevelSegments:3,curveSegments:7});return Xe.center(),Tt(x,Xe,mt,E,D,O)}function ls(x,E,D,O,F,W,Q,yt,mt){const Xe=pi(F,W,Q).getPoints(11).map(le=>Dn(le.x,le.y,0));return Xe.pop(),Tt(x,new z.TubeGeometry(new z.CatmullRomCurve3(Xe,!0),108,yt,7,!0),mt,E,D,O)}function Pi(x,E,D,O,F,W,Q=.24){Ht(x,0,0,-.44,E+.52,D+.55,.85,Q+.16,O),Ht(x,0,0,-.04,E+.29,D+.3,.17,Q+.11,pt),Ht(x,0,0,.039,E+.19,D+.2,.1,Q+.084,ni),ls(x,0,0,.051,E+.267,D+.266,Q+.104,.04,K),Yn(x,0,0,.093,E,D,Q,F,W);for(let yt of[-1,1])for(let mt of[-1,1])V(x,K,(E*.5+.118)*yt,(D*.5+.118)*mt,.013,.073,.03,2),se(x,yn,pt,(E*.5+.118)*yt,(D*.5+.118)*mt,.03,.051,.011,.005,0,0,.7*yt)}const Qi=document.createElement("canvas");Qi.width=4096,Qi.height=512;const bi=Qi.getContext("2d");bi.scale(4096/64,512/8),bi.translate(12,11.75),bi.fillStyle="#b5a294",bi.fillRect(-12,-11.75,64,8);function We(x,E,D,O,F="32,12,5",W=.92){bi.save(),bi.translate(x,E),bi.scale(D,O);const Q=bi.createRadialGradient(0,0,0,0,0,1);for(let[yt,mt]of[[0,1],[.46,.87],[.75,.33],[1,0]])Q.addColorStop(yt,"rgba("+F+","+W*mt+")");bi.fillStyle=Q,bi.fillRect(-1,-1,2,2),bi.restore()}for(let x of[-2,2,6,12,19,23,28,34,40])We(x,-6.8,4.9,4.7,"255,239,192",.91);const xi=new z.CanvasTexture(Qi);xi.colorSpace=z.SRGBColorSpace;const Hi=Vi.timber;Hi.wrapS=Hi.wrapT=z.RepeatWrapping,Hi.repeat.set(5,1);const Fi=new z.MeshStandardMaterial({map:Hi,roughness:.564,metalness:.072,color:10974808}),Hs=Tt(rt,new z.PlaneGeometry(64,8),Fi,20,Pn,-7.75);Hs.rotation.x=-os,Fi.aoMap=xi,Fi.aoMapIntensity=1,Fi.onBeforeCompile=x=>{x.fragmentShader=x.fragmentShader.replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse *= texture2D(aoMap,vAoMapUv).rgb;").replace("#include <opaque_fragment>",`outgoingLight*=pow(texture2D(aoMap,vAoMapUv).rgb,vec3(.66));
#include <opaque_fragment>`)},se(rt,yn,ke,20,-2.43,-7.75,64,.55,8);const ci=Fi.clone();ci.aoMap=null,se(rt,yn,ci,20,-2.448,-3.75,64,.55,.055);for(let x of[-2.2,-2.55,-2.59])V(rt,K,20,x,-3.71,.034,64,1);se(rt,yn,ke,9,-4.65,-7.65,42,4.46,7.12);for(let x=-2;x<6;x++){const E=x*5.25+1.125,D=x%2?ke:ci;for(let O=0;O<3;O++){const F=-3.278-O*1.285;se(rt,yn,Ee,E,F,-4.064,5.168,1.26,.14),nt(rt,D,E,F,-3.997,5.074,1.172,.118),se(rt,yn,pt,E,F-.448,-3.923,4.896,.027,.014);for(const W of[-1,1]){const Q=E+W*1.439;for(const yt of[-.402,.402])V(rt,K,Q+yt,F,-3.864,.12,.165,2);V(rt,K,Q,F,-3.778,.114,.925,1)}nt(rt,K,E,F,-3.937,.961,.346,.038),nt(rt,ze,E,F,-3.911,.843,.244,.017);for(const W of[-1,1])nt(rt,pt,E,F+.037*W,-3.898,W===1?.514:.351,.027,.009)}}for(const x of[30.086,49.52]){se(rt,yn,ke,x,-4.558,-7.811,.313,4.172,7.308),nt(rt,pt,x,-4.559,-4.136,.283,4.163,.134);for(const E of[-6.269,-3.103])V(rt,K,x,E,-4.06,.109,.027,2)}se(rt,yn,ke,39.77,-2.852,-4.318,19.444,.584,.438),V(rt,K,39.77,-3.062,-4.091,.052,19.444,1),se(rt,yn,ke,39.77,-5.789,-10.81,19.444,.42,.41);for(let x=0;x<2;x++)Mn(rt,[[38.664+x,-2.69,-10.699],[37+x,-3.458,-10.456],[34,-3.976-x*.233,-10.679],[30.071,-3.651-x*.333,-10.62]],.042,jn);const Pt=Vi.shelves;Pt.wrapS=z.RepeatWrapping,Pt.repeat.set(1.58,1);const ne=sn("shelves",13022881);Tt(rt,new z.PlaneGeometry(58,13.5),ne,1.068,1.3,-14),se(rt,yn,jn,3.55,8.23,10,53.14,.54,49.4);for(let x=-14;x<=20;x++)se(rt,yn,ke,3.55,7.86,x,53.14,.263,.864),x%4===0&&(se(rt,yn,pt,3.55,7.49,x,53.14,.52,.39),V(rt,K,3.55,7.23,x,.044,53.14,1));se(rt,yn,ke,3.55,7.678,-13.87,53.14,.7,.356);for(let x=-7.5;x<30;x+=4.55)se(rt,yn,ke,x,7.659,-7.59,.18,.439,12.16),V(rt,pt,x,7.371,-7.59,.087,12.16,2);Tt(rt,new z.PlaneGeometry(58,13.5),ne,86.8,1.3,-14),se(rt,yn,Ue,0,-4.91,-14.2,70,7,.25);for(let x of[-1,1]){const E=Tt(rt,new z.PlaneGeometry(42,13.5),ne,x*8.44,1.3,20.62);E.rotation.y=-x*os;for(let D=1;D<8;D++)se(rt,yn,ke,x*8.18,1.49,D*4.78,.56,13,.32)}for(let x=2;x<12;x++){const E=35.7-x*4.55;se(rt,yn,ke,E,1,-13.79,.37,14,.48);for(let D of[-.19,.19])V(rt,K,E+D,1,-13.45,.083,14);for(let D of[-1.48,5.42])nt(rt,pt,E,D,-13.39,.61,.85,.19),V(rt,K,E,D,-13.22,.195,.21,2);if(x%2===0)for(let D=0;D<3;D++)mi(rt,E+D*.34,5.4,-12.81,14+D*5,-.21)}for(let x of[-1.9,-1.52,4.96,5.44])V(rt,Wn,4.15,x,-12.91,.19,51.42,1),V(rt,li,4.15,x+.18,-12.9,.032,51.42,1);for(let x of[-5.9,-3.2,4.681,5.29,6.1,10.27,13.3,16.79,20,23.91,26,28.4,30.32]){const E=(x>=19?4.35:x>3&&x<5?3.54:2.27)+en()*1.89,D=-10.73+en()*2.03,O=.13+en()*.22;bt(rt,x,E,D,O),O>.225&&(Tt(rt,new z.CylinderGeometry(.11,.74,.45,32),Ue,x,E+.31,D),Tn(rt,K,x,E+.083,D,.74,.044,1),Tn(rt,li,x,E+.09,D,.693,.012,1))}for(let[x,E]of[[-3.8,-6.3],[5.92,-7.85],[16.64,-7.2],[23.692,-10.57],[30.74,-10.41]])for(let D=0;D<3;D++)mi(rt,x+D*.22,5.65,E+en()*.39,15+Math.floor(en()*15),en()-.5);const me=[[-9,-8],[-3.6,-7.45],[-1.5,-5.35],[1.3,-4.624],[3.38,-5.103],[5.6,-4.43],[9,-5.31],[14.7,-5.23],[17.16,-6.45],[19,-5.19],[21,-5.07],[23.53,-5.357],[25.17,-6.23],[27.74,-5.779],[29.15,-6.27],[29.81,-7.21]],Nt=[];for(let x of[-1,1]){let E=[[.07+x*.5,.196,-3.785],[.07+x*.5,.078,-4.23],[.58+x*.55,.06,-4.93]];for(let D of E)D[1]+=Pn;Mn(rt,E,.077,Wn),E.forEach(D=>D[1]+=.052),Mn(rt,E,.031,li)}for(let x of[0,.21]){const E=me.map(([O,F])=>Dn(O,Pn+.018,F+x)),D=new z.CatmullRomCurve3(E);Tt(rt,new z.TubeGeometry(D,245,.064,8,!1),pt),D.points.forEach(O=>O.y+=.044),Tt(rt,new z.TubeGeometry(D,245,.035,7,!1),as);for(let O=0;O<8;O++)Nt.push({path:D,i:O/8+x,light:Ie(rt,Ri,0,0,0,.83,.51,.89)})}function Ge(x,E,D){const O=jt(rt,x,Pn,E);O.scale.setScalar(D),We(x,E,D*.94,D*.74),Tt(O,new z.CylinderGeometry(.52,.38,.82,32),Ue,0,.41,0),V(O,K,0,.82,0,1.09,.087),V(O,jn,0,.868,0,.98,.014),V(O,pt,0,.062,0,.84,.104);for(let F=0;F<18;F++){let W=F*2.4,Q=1+en()*.41-F*.052,yt=.38+en()*.22;const mt=1.41-Q*.921,Xe=.69*Math.sin(mt)+.06;se(O,ai,vs[F%3],Math.sin(W)*Xe,.847+.659*Math.cos(mt),Math.cos(W)*Xe,yt+.08,1.48,1.15,mt,W,0)}}for(let x of[[-4,-7,1.75],[-2.58,-8.01,.88],[5.43,-9.7,1.7],[16.28,-8.61,.81],[23.805,-11.19,1.016],[29.87,-10.64,.674]])Ge(...x);const ie=Me(12865826,.14,.54);ie.envMapIntensity=.36;function xe(x,E,D,O){const F=jt(rt,x,Pn,E);F.scale.setScalar(D),F.rotation.y=O>0?.21:Math.PI-.21,We(x,E,1.14*D,.97*D),V(F,pt,0,.088,0,1.23,.168),V(F,ie,0,.21,0,1.18,.151),V(F,K,0,.3,0,.41,.17);for(let Q of[-1,1])Mn(F,[[0,.36,Q*.084],[-.35,1.23,Q*.084],[-.7,2.1,Q*.084]],.061,pt),Mn(F,[[-.7,2.1,Q*.09],[.12,2.78,Q*.09],[.94,3.46,Q*.09]],.046,ie);Mn(F,[[.04,.16,0],[-.76,1.41,0],[-.8,2.21,0],[.84,3.62,0],[1.41,3.46,0]],.033,jn);for(let Q of[[0,.36],[-.7,2.1],[.94,3.46]])V(F,K,...Q,0,.292,.42,2),V(F,Ee,...Q,0,.145,.471,2);const W=jt(F,1.27,3.17,0);W.rotation.z=.54,V(W,ie,0,.32,0,.48,.57),Tt(W,new z.CylinderGeometry(.275,.766,.63,64),ie,0,-.214,0),Tn(W,K,0,-.535,0,.752,.029,1),V(W,Xn,0,-.536,0,1.44,.041),Ie(W,Ri,0,-.559,.04,3.4,3.4,.34)}xe(-3.72,-6.29,1.23,1),xe(17.09,-9.75,1.08,1);function rn(x,E,D){const O=jt(rt,x,Pn,E);We(x,E,2.63,1.31),nt(O,Ee,0,.113,0,3.23,.182,1.31),nt(O,K,0,.197,0,3.17,.052,1.21);for(let F=-6;F<=6;F++)for(let W=0;W<4;W++)W===3&&Math.abs(F)<3||(nt(O,F===6?D:W===0?pt:jn,F*.23,.286,W*.27-.42,.204,.149,.242),nt(O,ze,F*.23,.362,W*.27-.418,.052,.002,.018));return nt(O,D,0,.283,.39,1.092,.143,.235),Mn(O,[[0,.08,-.55],[.63,.082,-1.16],[.03,.06,-1.71],[.04,.05,-2.7]],.042,jn),O}function an(x,E,D,O,F){const W=jt(x,E,D,O);W.scale.setScalar(F),V(W,pt,0,0,0,2.04,.245,2),V(W,ze,0,0,.123,1.849,.065,2),Tn(W,K,0,0,.174,.928,.062);for(let yt=0;yt<=32;yt++){const mt=-2.18+4.36*yt/32;nt(W,yt>26?Ji:Ee,.754*Math.sin(mt),.754*Math.cos(mt),.17,.022,yt%4?.105:.192,.022,0,0,-mt)}const Q=jt(W,0,0,.203);return nt(Q,Ji,0,.257,0,.046,.819,.024),V(W,pt,0,0,.226,.188,.081,2),Q}function zn(x,E,D){for(let O of[-1,1]){const F=(E*.5+.2)*O;for(let W=0;W<13;W++)V(x,jn,F,.115*(W-6),-.002,.048,.03,2),nt(x,K,F,.115*(W-6)-.025,.006,.047,.009,.018);for(let W of[-1,1])for(let Q of[0,1]){const yt=F-O*(.19+Q*.206),mt=W*(D*.5+.215);V(x,K,yt,mt,-.001,.085,.037,2),nt(x,pt,yt,mt,.024,.064,.016,.007,0,0,W*O*.65)}}}const $e=jt(rt,.52,1.25,-10.49),_i=Je("reel");Pi($e,6.02,3.386,Ue,_i,void 0,.153),zn($e,6.02,3.386);const wi=jt($e,0,-1.785,.159);V(wi,K,0,0,0,.121,6.193,1),V(wi,pt,0,-.034,.041,.067,6.23,1);for(const x of[-1,1])nt(wi,Ue,x*3.148,0,-.083,.219,.222,.261),V(wi,K,x*3.148,0,.061,.152,.049,2),V(wi,pt,x*3.148,0,.09,.083,.023,2);const Wi=an($e,1.013,-2.537,-.315,.428);nt($e,Ue,1.718,-2.543,-.61,3.036,1.029,.482);for(let x=0;x<10;x++)V($e,pt,1.683+.135*x,-2.49,-.343,.077,.114,2),nt($e,x===0?li:K,1.683+.135*x,-2.698,-.334,.037,.104,.08);for(let x of[-1,1])Mn($e,[[x*2.67,-1.74,-.77],[x*2.68,-2.58,-.882],[x*2.03,-3.28,-1.08],[x*.54,-3.56,-.872]],.048,pt),V($e,K,0,x*1.986,-.47,.07,5.82,1);V($e,pt,0,-2.57,-.63,.52,1.56),nt(rt,Ee,.52,-2.04,-11.08,3.37,.19,1.43),V($e,pt,0,-3.185,-.627,.461,2.536),V(rt,Ee,.52,-.705,-11.12,.643,2.59);for(let x=0;x<11;x++)V(rt,K,.52,-1.76+x*.145,-11.12,.663,.029);const Ai=jt($e,-2.077,-2.586,-.095);Ai.scale.setScalar(.42),nt(Ai,Ue,0,-.315,-.59,4.91,2.623,.636),nt(Ai,K,0,-1.54,-.5,5.08,.179,.79);for(const x of[-1,1])gi(Ai,x*1.168,0,0),V(Ai,Ee,x*1.473,-1.763,-.51,.469,.401);Mn(Ai,[[-1.966,-.56,-.016],[-1.32,-1.116,-.016],[-.92,-1.259,-.016],[0,-1.28,-.016],[.92,-1.259,-.016],[1.32,-1.116,-.016],[1.966,-.56,-.016]],.045,jn);for(const x of[-1,1])V(Ai,pt,x*.752,-1.13,-.036,.235,.164,2),V(Ai,K,x*.752,-1.13,.06,.168,.063,2);for(let x=-8;x<=8;x++)nt(Ai,ze,x*.105,-1.28+.02*x*x/64,.024,.037,.023,.014);for(let x=-2;x<=2;x++)V($e,x===0?Ni:K,x*.126,-1.865,.01,.061,.064,2);function ji(x,E,D,O,F,W){const Q=hn(rt,x,E,D,O,F);return Q.rotation.y=W,We(x,D,1.5*O,1.2*O),V(rt,Ee,x,-2.026,D,1.64*O,.238),V(rt,K,x,-1.922,D,1.66*O,.065),V(rt,F,x,-1.832,D,1.475*O,.14),Tn(rt,li,x,-1.753,D,.655*O,.029,1),Q}const br=ji(-1.03,-.71,-7.01,.76,Kn,.51),Xr=ji(1.04,-.475,-8.54,.867,qn,-.05),nr=ji(4.105,-.729,-7.06,.765,Cn,-.63);for(let x of[br,Xr,nr])for(let E of[-1,1])V(x,pt,E*.53,-.89,.492,.174,.36,1),se(x,En,K,E*.42,-.858,.51,.168,.21,.222);const In=jt(rt,1.19,Pn,-6.14);We(1.19,-6.14,2.34,1.47);for(const[x,E,D,O]of[[Ee,.1,2.66,.19],[K,.222,2.71,.077],[ke,.344,2.56,.19],[K,.444,2.59,.054],[Un,.51,2.46,.085]])V(In,x,0,E,0,D,O);for(let x=0;x<50;x++)V(In,x%5?pt:li,1.279*Math.cos(An*x/50),.338,1.279*Math.sin(An*x/50),.04,x%5?.067:.132);Tt(In,new z.CylinderGeometry(.198,.341,.79,16),ze,.05,.943,-.16),Tt(In,new z.ConeGeometry(.367,.459,16),Ji,.05,1.57,-.16);const ir=jt(In,.05,1.304,.119);for(let x=0;x<4;x++){const E=jt(ir);E.rotation.z=x*os,nt(E,pt,0,.34,0,.042,.64,.037),nt(E,ze,.064,.46,0,.113,.36,.026);for(let D=0;D<6;D++)se(E,yn,ke,.071,.3+D*.06,.018,.11,.012,.01)}V(ir,K,0,0,.038,.158,.158,2);for(let x of[-1.05,-.04,.55,2.96,3.65,4.36]){let E=Math.cos(x)*.91,D=Math.sin(x)*.91;V(In,pt,E,.68,D,.061,.28);for(let O=0;O<3;O++)Tt(In,new z.ConeGeometry(.198-.031*O,.4,9),O%2?Un:xn,E,.84+.103*O,D)}V(In,ze,.52,.932,.537,.03,.757),nt(In,pe,.664,1.246,.537,.27,.132,.04),V(In,jn,.461,.556,.568,.195,.01);for(const x of[-1,1])V(In,pt,.05,.603+x*.02,-.16,x===1?.642:.69,.03),nt(In,ke,.05+.096*x,.758,.12,.034,.33,.047),nt(In,pt,.05+x*.146,1.035,.071,.065,.108,.016,0,x*.52);nt(In,ke,.05,.74,.114,.174,.314,.046),V(In,pt,.05,1.32,-.16,.482,.066),V(In,K,.05,1.354,-.16,.528,.028);for(let x=0;x<14;x++){const E=x*An/14;V(In,ke,1.05*Math.cos(E),.614,1.05*Math.sin(E),.036,.134)}Tn(In,pt,0,.676,0,1.053,.014,1);const ys=jt(In,-.38,.629,.724);se(ys,En,ze,0,0,0,.148,.148,.148);const vi=jt(In,-.38,.557,.724);se(vi,En,jn,0,0,0,.132,.006,.114);for(let x of[-1,1]){const E=jt(rt,x<0?-1.51:4.34,-1.48,-5.98);E.rotation.y=x*-.46,E.rotation.x=-.67,Ht(E,0,0,-.12,1.42,1.07,.162,.106,x<0?ke:Ue),nt(E,pt,0,-.562,-.082,1.519,.078,.243),nt(E,K,0,-.526,.036,1.538,.046,.053);for(const D of[-.519,.519])Mn(E,[[D,0,-.185],[D,-.056,-.448],[D,-.143,-.899]],.041,pt);Yn(E,0,0,-.019,1.29,.92,.062,x<0?sn("study"):sn("pressureScreen")),We(E.position.x,-5.98,1.52,.73)}const wr=ji(6.019,-.686,-5.663,.721,Kn,.347),cs=jt(wr,.73,-.68,.42);cs.rotation.z=.19,V(cs,Ee,0,.382,.4,.152,.762),V(cs,K,0,.626,.398,.177,.147);for(let x of[.36,.47])Tn(cs,K,0,1.203,x,.533,.06);const xa=Tt(cs,new z.CircleGeometry(.517,48),new z.MeshPhysicalMaterial({color:10939134,roughness:.065,metalness:.31,transparent:!0,opacity:.32}),0,1.2,.41);Mn(cs,[[.04,1.61,.47],[-.19,1.57,.47],[-.35,1.45,.47]],.012,Xn);const sr=Je("gallery"),Ar=Je("second"),Er=[],Ms=jt(rt,13.263,Pn,-5.748);V(Ms,pt,0,.09,0,.722,.176),V(Ms,K,0,.182,0,.69,.061),We(13.263,-5.748,.609,.461),V(Ms,Ee,0,.226,0,.607,.059),Tn(Ms,K,0,.257,0,.289,.016,1);const Tr=jt(Ms,0,.252,0);V(Tr,ze,0,.5,0,.015,1);const L=jt(Ms,0,.263,0);for(let x=0;x<3;x++)nt(L,[Cn,qn,Kn][x],0,.127+x*.258,0,.466,.244,.417),nt(L,ze,0,.127+x*.258,.003,.075,.25,.428),nt(L,ze,0,.127+x*.258,.003,.47,.251,.058),nt(L,[Cn,qn,Kn][x],0,.21+x*.258,0,.483,.063,.435),nt(L,ze,0,.213+x*.258,0,.079,.069,.444);for(let x=0;x<4;x++){const E=x*Math.PI*.5+Math.PI/4,D=Math.cos(E),O=Math.sin(E);Mn(L,[[.288*D,.756,.288*O],[.211*D,1.082,.211*O],[.071*D,1.4,.071*O]],.0115,ze)}const et=Me(13912873,.18,.45);se(L,new z.SphereGeometry(.5,40,32),et,0,1.85,0,.83,.967,.83);for(let x=0;x<10;x++){const E=x*An/10,D=Array.from({length:17},(O,F)=>{const W=F*Math.PI/16,Q=.416*Math.sin(W);return[Q*Math.cos(E),1.85+.484*Math.cos(W),Q*Math.sin(E)]});Mn(L,D,.0067,K)}se(L,En,K,0,2.336,0,.092,.042,.092),V(L,K,0,1.392,0,.169,.105),Tn(L,K,0,1.86,0,.415,.009,1),Tn(L,ze,0,1.915,0,.406,.017,1);for(let x=0;x<3;x++){const E=8.45+x*3.39,D=[Kn,ze,Ue][x],O=jt(rt,E,.716,-7.32);We(E,-7.61,2.43,2.31);const[,F,W,Q,yt]=De.gallery[x],mt=jt(O,0,0,-.754);Er.push(mt),mt.userData.faces=[];const Xe=[(F+2)/1672,(W+2)/941,(Q-4)/1672,(yt-4)/941];Ht(mt,0,.088,0,2.94,4.451,1.13,.408,D);for(const le of[1,-1]){const qe=jt(mt,0,0,.754*le);qe.rotation.y=le===1?0:Math.PI,mt.userData.faces.push(qe),Pi(qe,2.167,3.595,D,le===1?sr:Ar,Xe,.321),ls(qe,0,.087,-.174,2.837,4.331,.373,.037,K);for(let _e=-3;_e<=3;_e++)V(qe,Math.abs(_e)%2?pt:li,_e*.151,2.138,-.184,.068,.099,2);for(const _e of[-1,1]){V(mt,K,le*1.467,.072,.448*_e,.044,4.07);for(let ve=0;ve<9;ve++)nt(mt,pt,le*1.473,_e*(.82+ve*.108)-.14,0,.024,.053,.61)}for(const[_e,ve,Vn]of[[0,.783,pt],[.046,.691,K],[.081,.558,Ee],[.106,.255,K]])V(mt,Vn,le*(1.47+_e),-.156,0,ve,.055,1);for(let _e=0;_e<8;_e++)V(mt,ze,le*1.575,-.156+.209*Math.cos(_e*An/8),.209*Math.sin(_e*An/8),.041,.024,1)}V(O,pt,0,-2.208,-.754,.86,.56),V(O,K,0,-2.104,-.754,1.22,.083),nt(O,Ee,0,-2.666,-.38,3.06,.398,2.44),nt(O,K,0,-2.435,-.39,2.92,.102,2.34),nt(O,D,0,-2.272,-.36,2.887,.269,2.28),nt(O,pt,0,-2.106,.371,2.863,.103,1.07),nt(O,pt,0,-2.297,.785,.849,.219,.089),nt(O,jn,0,-2.299,.836,.758,.159,.018),nt(O,K,-.089,-2.298,.852,.442,.078,.014),nt(O,Ee,-.089,-2.297,.863,.384,.043,.008),V(O,pe,.252,-2.298,.86,.113,.074,2);for(const le of[-1,1])for(let qe=0;qe<6;qe++)nt(O,pt,le*(.748+qe*.102),-2.291,.788,.041,.106,.026);for(let le of[-1,1]){V(O,Ee,le*1.246,-2.055,.796,.069,.035);for(let _e=0;_e<6;_e++)nt(O,jn,le*(.69+_e*.074),-2.046,.38,.03,.037,.593);const qe=jt(O,le*.286,-2.056,.505);V(qe,K,0,0,0,.48,.144),V(qe,jn,0,.069,0,.408,.065),V(qe,le===1?pe:ze,0,.13,0,.351,.126),Wr.push({stand:qe,id:x,lift:le})}V(O,pt,0,2.5,-.754,.284,.516),V(O,K,0,2.536,-.754,.419,.1),se(O,En,Xn,0,2.771,-.754,.237,.27,.237),Ie(O,Ri,0,2.779,-.71,1.38,1.38,.77)}const At=new z.Shape;for(let x=0;x<10;x++){const E=x*An/10,D=x%2?.063:.142,O=D*Math.sin(E),F=D*Math.cos(E);x?At.lineTo(O,F):At.moveTo(O,F)}At.closePath();const St=new z.ExtrudeGeometry(At,{depth:.005,bevelThickness:.003,bevelSize:.004,bevelSegments:1});function Qt(x,E,D,O){We(x,E,.412,.343,"29,14,5",.94);for(let F=0;F<D;F++){const W=Pn+.027+F*.054;if(V(rt,pt,x,W,E,.412,.053),V(rt,K,x,W+.003,E,.427,.034),F===D-1){V(rt,qn,x,W+.022,E,.417,.012),V(rt,pt,x,W+.026,E,.342,.01),se(rt,St,K,x,W+.032,E,1,1,1,-os,0,O);for(let Q=0;Q<16;Q++)V(rt,pt,x+.191*Math.cos(Q*An/16),W+.03,E+.191*Math.sin(Q*An/16),.012,.006)}}}Qt(7.186,-5.433,4,.114),Qt(7.683,-5.503,1,.57),Qt(6.756,-5.176,1,.91),Qt(16.75,-5.154,3,.84),Qt(17.243,-5.03,1,.16),Qt(16.267,-5.207,1,.815);const Fe=jt(rt,20.02,.972,-8.83);We(20.02,-9.04,4.72,2.1);const kn=Je("decoder");Pi(Fe,6.415,3.61,pt,kn,void 0,.101);for(let x of[-1,1])V(Fe,Ue,x*2.79,-2.44,-.533,.285,1.28),V(Fe,K,x*2.79,-2.835,-.533,.493,.14),V(Fe,Ee,x*2.79,-3.009,-.533,.77,.217);zn(Fe,6.415,3.61);const Ii=an(Fe,2.225,-2.536,-.119,.398);V(Fe,pt,2.215,-2.633,-.411,.397,.957);for(let x of[-1,1])Mn(Fe,[[x*2.176,-1.84,-.82],[x*2.08,-2.48,-.922],[x*1.66,-2.763,-.765],[x*.31,-3.09,.031]],.059,pt);rn(20.43,-6.393,Kn),ji(18.31,-1.11,-6.94,.424,qn,.47);const Ei=jt(rt,19.1,-1.805,-7.692);nt(Ei,pt,0,0,0,.18,.098,.099),nt(Ei,Xn,0,0,.052,.112,.032,.023),V(rt,K,20.748,-1.805,-7.692,.047,3.56,1);const Oi=Array.from({length:17},(x,E)=>.18+.67*(Math.sin(E*.59)*.23+E*.047));for(let x=0;x<17;x++){const E=19.1+x*.206,D=Oi[x];nt(rt,Ee,E,-2.035,-7.858,.197,.216,.33),nt(rt,[Ue,ze,Kn,qn][Math.floor(x/5)],E,-1.924+D*.5,-7.858,.143,D,.14),nt(rt,li,E,-1.917+D,-7.858,.146,.03,.14)}const un=jt(rt,27.36,1.063,-9.26);We(27.36,-8.88,3.68,1.92,"49,28,16",.7);const $i=Je("draft");Pi(un,6.18,3.476,Ue,$i,void 0,.125),zn(un,6.18,3.476),ls(un,0,0,-.04,6.57,3.858,.29,.026,K),nt(un,Ue,0,-2.717,-.33,6.65,.927,1.748),nt(un,pt,0,-3.074,-.29,6.74,.229,1.893),nt(un,K,0,-2.179,-.33,6.607,.096,1.57);for(const x of[-1,1]){V(un,pt,x*3.44,-.079,-.304,.262,4.38);for(const E of[-1.99,-1.787,1.676,1.881])V(un,K,x*3.44,E,-.304,.325,.078);for(let E=0;E<29;E++)V(un,E%4?Wn:K,x*3.44,-1.56+E*.11,-.304,.279,.021);se(un,En,K,x*3.44,2.171,-.304,.308,.308,.308)}const Xs=[];for(let x=0;x<2;x++){const E=jt(un,0,x?2.12:-2.083,-.086);Xs.push(E),V(E,K,0,0,0,.21,6.79,1);for(let D=-14;D<=14;D++)V(E,D%5?Ee:pt,D*.223,0,0,.218,D%5?.025:.109,1),nt(E,ze,D*.223,.011,.109,.04,.054,.01)}for(let x=0;x<5;x++){let E=(x-2)*.51;V(un,K,E,-2.67,.513,.413,.132,2),V(un,[Kn,Cn,ze,qn,Ji][x],E,-2.67,.611,.327,.119,2)}for(let x=0;x<20;x++){let E=x<10?-3.04+x*.167:1.53+(x-10)*.167;nt(un,Ee,E,-2.639,.568,.123,.438,.062),nt(un,x%5?K:li,E,-2.636,.609,.057,.337,.019)}const hs=jt(un,-2.137,-3.21,1.665);V(hs,pt,0,.071,0,1.667,.131),V(hs,K,0,.153,0,1.593,.044),se(hs,En,Un,0,.194,0,1.544,.287,1.544);for(let x=0;x<3;x++){const E=jt(hs,[0,-.36,.36][x],.26,[0,.23,.28][x]);E.scale.setScalar([1,.67,.72][x]),V(E,ze,0,.277,0,.218,.53),se(E,En,[pe,qn,Cn][x],0,.556,0,.609,.399,.609);for(let D=0;D<5;D++)se(E,En,ze,.211*Math.sin(D*1.257),.692,.211*Math.cos(D*1.257),.075,.049,.075);Tn(E,K,0,.324,0,.111,.023,1)}for(let x=0;x<16;x++)se(hs,ai,vs[x%3],.53*Math.cos(x*2.4),.386,.53*Math.sin(x*2.4),.241,.557,.312,.64,x*2.4,.1);const us=jt(rt,27.453,Pn+.68,-7.134);us.rotation.x=-1.014,We(27.45,-7.1,2.248,1.7);for(const x of[-1,1])nt(rt,Ue,27.453+x*1.02,Pn+.442,-7.646,.213,.881,.338),nt(rt,pt,27.453+x*1.02,Pn+.086,-7.202,.324,.163,1.731);nt(us,Ee,0,0,-.043,2.546,2.055,.174),nt(us,K,0,0,.053,2.505,2.009,.05),nt(us,Ue,0,0,.084,2.447,1.956,.031);for(const x of[-1,1]){V(us,K,x*1.159,0,.162,.058,1.953);for(let E of[-.9,.9])nt(us,pt,x*1.159,E,.162,.127,.132,.172)}const Ns=document.createElement("canvas");Ns.width=512,Ns.height=128;const fs=Ns.getContext("2d");fs.textAlign="center",fs.textBaseline="middle",fs.font="bold 95px Arial";for(let x=0;x<4;x++)fs.fillStyle="#fff7d9",fs.beginPath(),fs.arc(64+x*128,64,61,0,An),fs.fill(),fs.fillStyle="#282619",fs.fillText(String(x+1),64+x*128,69);const rr=new z.CanvasTexture(Ns);rr.colorSpace=z.SRGBColorSpace,rr.anisotropy=4;const Cr=new z.MeshBasicMaterial({map:rr,transparent:!0,alphaTest:.2}),hr=[Me(4681410,.14,.27),qn,pe,Kn,Cn,Me(6899353,.25,.32)],Xi=[];for(let x=0;x<4;x++)for(let E=0;E<4;E++)nt(us,pt,(E-1.5)*.518,(1.5-x)*.431,.108,.494,.406,.031),nt(us,Ee,(E-1.5)*.518,(1.5-x)*.431,.126,.468,.38,.021);for(const[x,E,D,O,F,W]of[[0,0,0,1,2,2],[1,1,0,1,3,3],[2,2,0,2,2,4],[3,0,2,1,2,2],[4,2,2,1,1,4],[5,1,3,1,1,1]]){const Q=(E+(O-1)*.5-1.5)*.518,yt=(1.5-D-(F-1)*.5)*.431,mt=jt(us,Q,yt,.14);Xi.push({tile:mt,r:(D+F*.5)/4}),nt(mt,hr[x],0,0,.078,.518*O-.026,.431*F-.029,.156),Yn(mt,0,0,.158,.255,.255,.102,Cr,[(W-1)*.25,0,.25,1])}const Ss=jt(us,0,0,.382);nt(Ss,pt,0,0,0,2.423,.081,.088),nt(Ss,K,0,.014,.043,2.406,.042,.015),nt(Ss,Xn,0,-.045,.014,2.09,.022,.033);for(const x of[-1,1])nt(Ss,Ue,1.161*x,0,-.103,.173,.206,.363),V(Ss,K,1.161*x,0,.09,.142,.082,2);const bs=jt(un,0,1.876,.199);V(bs,pt,0,0,0,.173,6.878,1),V(bs,K,0,.043,.062,.096,6.61,1),nt(bs,Xn,0,-.061,.058,6.18,.023,.049);for(let x of[-1,1])nt(bs,Ue,x*3.44,0,-.185,.429,.338,.629),V(bs,K,x*3.44,0,.143,.257,.097,2),V(bs,pt,x*3.44,0,.198,.16,.048,2);const qi=jt(rt,30.251,Pn,-7.211);qi.rotation.y=-1.23,We(30.251,-7.211,1.34,.948),nt(qi,ke,0,.045,0,1.172,.09,1.486),nt(qi,K,0,.096,0,1.166,.024,1.483),nt(qi,Ue,0,.122,0,1.164,.042,1.48),nt(qi,Ee,0,.142,0,1.024,.026,1.345);for(let x of[-1,1]){nt(qi,pt,.544*x,.181,0,.077,.1,1.465),nt(qi,pt,0,.181,.701*x,1.112,.1,.07);for(const E of[-1,1])V(qi,K,.544*x,.232,.701*E,.059,.009),nt(qi,pt,.544*x,.238,.701*E,.042,.002,.006,0,x*.54)}const Uo=sn("color-block-rush-0",16772050),No=[];function qs(x,E,D,O,F=0){const W=jt(qi,x*.328,.156,E*.328),Q=F?.153:.31;nt(W,pt,0,.014,0,Q,.025,.306),nt(W,ze,0,.063,0,Q,.086,.31);const yt=D+(F>0?0:-17),mt=F?17:34;return Yn(W,0,.108,0,Q*.976,.304,F?.014:.033,Uo,[yt/281,(O-17)/500,mt/281,34/500]).rotation.x=-os,W}for(const[x,E]of[[-1,1.5],[0,1.5],[1,-1.5],[-1,-.5],[0,-.5],[1,.5]])nt(qi,Ue,x*.328,.158,E*.328,.292,.014,.292),V(qi,K,x*.328,.167,E*.328,.042,.008);qs(-1,-1.5,60,94),qs(0,-1.5,101,94),qs(1,-.5,180,94),qs(-1,.5,80,134),qs(-1,1.5,120,134),qs(1,1.5,221,94),No.push(qs(-1.248,-.5,140,94,-1),qs(.248,-.5,140,94,1),qs(-.248,1.5,180,134,-1),qs(.248,.5,180,134,1));function Yh(x,E){for(const D of[-1,1])nt(x,K,.707*D,.138,0,.015,.008,.864),nt(x,K,0,.138,D*.429,1.416,.008,.016),V(x,K,.653*D,.139,.38,.041,.01),V(x,K,.653*D,.139,-.38,.041,.01);for(let D=-2;D<=2;D++)for(let O=-1;O<=1;O++){const F=(E?D*D+O*O:Math.abs(D-O))%3===0;nt(x,F?ze:K,.147*D,.139,.147*O,.126,.011,.126),F||nt(x,Ji,.147*D,.146,.147*O,.102,.005,.102)}nt(x,Ue,.448,.118,.556,.145,.018,.422),nt(x,K,.448,.133,.693,.145,.012,.035)}const Fs=jt(rt,17.375,Pn,-6.649);Fs.rotation.y=-.248,We(17.375,-6.649,1.09,.635),nt(Fs,pt,0,.089,0,1.168,.155,.441),nt(Fs,Ue,0,.168,0,1.142,.089,.401);for(let x of[-1,1])V(Fs,K,x*.534,.739,0,.062,1.148),V(Fs,Ue,x*.534,.297,0,.129,.206),se(Fs,En,K,x*.534,1.361,0,.131,.131,.131);V(Fs,K,0,1.32,0,.052,1.068,1);const Fo=[];for(let x=0;x<4;x++){const E=.468+.229*x;V(Fs,pt,0,E,0,.043,1.042,1);const D=[qn,Cn,Kn,ze][x];for(let O=0;O<6;O++){const F=-.447+.122*O+(O>x+1?.282:0);if(O===x+1){const W=jt(Fs,F,E,0);se(W,En,D,0,0,0,.116,.184,.184),Fo.push({bead:W,x:F,row:x})}else se(Fs,En,D,F,E,0,.116,.184,.184)}}function Zh(x,E,D){We(x,E,1.74,1.26);for(let O=0;O<D;O++){const F=jt(rt,x,Pn+.143+.277*O,E);F.rotation.y=.46*en()-.21;const W=[Ue,pt,Ji,Ee][O%4];nt(F,ze,0,0,0,1.55,.203,1.049);for(let Q of[-1,1])nt(F,W,0,Q*.116,0,1.628,.033,1.104);nt(F,W,0,0,.519,1.626,.252,.159);for(let Q of[-.666,-.59,.59,.666])nt(F,K,Q,0,.608,.038,.237,.014);nt(F,K,0,0,.61,.565,.068,.009),O===D-1&&Yh(F,x>20)}}Zh(-2.95,-5.28,4);const ws=jt(rt,23.237,Pn,-7.04);We(23.237,-6.747,1.727,1.174),nt(ws,pt,0,.112,0,2.322,.22,1.467),nt(ws,Ue,0,.28,-.13,2.236,.413,1.175),nt(ws,K,0,.463,-.13,2.254,.041,1.186),nt(ws,Ee,0,.595,-.38,2.194,.262,.643),V(ws,pt,0,.605,.059,.231,2.182,1),V(ws,K,0,.896,.173,.071,2.147,1);const Os=jt(ws,0,.604,.06);for(const x of[-1,1]){nt(ws,Ue,1.044*x,.656,-.047,.133,.693,.727),nt(ws,K,1.044*x,.97,-.047,.154,.041,.718),V(Os,K,1.127*x,0,0,.369,.152,1),V(Os,pt,1.193*x,0,0,.29,.056,1);for(let E=0;E<8;E++)V(Os,ze,1.224*x,.101*Math.sin(E*An/8),.101*Math.cos(E*An/8),.035,.008,1);V(ws,K,.951*x,.32,.631,.089,.073,2)}const Rr=jt(ws,-.87,.897,.17);nt(Rr,Ue,0,0,0,.289,.243,.212),nt(Rr,K,0,0,.111,.231,.188,.029),nt(Rr,Ee,0,.021,.134,.192,.08,.021),nt(Rr,Ni,0,.021,.146,.091,.034,.009),V(Rr,pt,0,-.144,.047,.085,.119);const Ys=new z.CatmullRomCurve3([Dn(0,.721,-.039),Dn(0,.721,.078),Dn(0,.678,.177),Dn(0,.508,.497),Dn(0,.257,.814),Dn(0,.126,.98),Dn(0,.055,1.141),Dn(0,.052,1.392)]),Bi=new z.PlaneGeometry(1.884,1,1,48),Bs=Bi.attributes.position;for(let x=0;x<Bs.count;x++){const E=Ys.getPointAt(1-Bi.attributes.uv.getY(x));Bs.setXYZ(x,Bs.getX(x),E.y,E.z)}Bi.computeVertexNormals();const _a=new z.ShaderMaterial({uniforms:{chart:{value:Vi["level-decoder-reel-0"]},feed:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
   uniform float feed;
   uniform sampler2D chart;
   varying vec2 v;
   void main(){
    float x=v.x,y=1.-v.y;
    if(y>feed)discard;
    float edge=min(x,1.-x);
    float row=y-feed+1.;
    float hole=length(vec2((edge-.034)*1.25,mod(row,.088)-.044));
    if(hole<.014)discard;
    vec3 paper=vec3(.95,.76,.47);
    float a=smoothstep(.057,.059,edge)-smoothstep(.06,.061,edge);
    a+=step(.954,fract(row*18.))*.25+step(.962,fract(x*25.))*.25;
    vec3 ink=vec3(.038,.098,.072);
    vec3 col=mix(paper,ink,a*.61);
    if(edge>.076 && row>.143 && row<.871){
     vec2 src=vec2((x-.076)/.848,1.-(row-.143)/.728);
     vec3 px=texture2D(chart,src).rgb;
     float plot=smoothstep(.022,.219,max(px.r,max(px.b,px.g)));
     col=mix(col,src.y>.764?ink:vec3(.35,.074,.021),plot);
    }
    col*=.624+.19*sin(y*10.)+.08*row;
    gl_FragColor=vec4(col,1.);
    #include <colorspace_fragment>
   }`});Tt(ws,Bi,_a);function ur(x,E){const D=jt(rt,x,0,E);We(x,E,1.63,1.26);for(let O=-1;O<=1;O++){const F=1.4+Math.cos(O*2.3)*.592;V(D,Wn,O*.43,0,0,.219,6.1);for(let W=-1;W<3;W++)V(D,K,O*.43,W*1.174,0,.3,.132);V(D,Ue,O*.43,-1.39,.012,.419,1.5),V(D,K,O*.43,-.64,.012,.442,.11),bt(D,O*.43,F,.58,.101)}Gt(D,-.24,.312,.346,.672),Gt(D,.467,-.508,.371,.416,1)}ur(-4.86,-10.77),ur(5.54,-11.386),ur(16.073,-10.78),ur(23.89,-10.17);const zs=jt(rt,35.27,Pn,-7.06);zs.rotation.y=.14,We(35.28,-7.06,4.38,2.48);const Nn=new z.MeshStandardMaterial({map:Vi.study,roughness:.87,color:14404536});for(let x of[-1,1]){const E=x*1.265;nt(zs,Ji,E,.041,0,2.604,.082,3.329),nt(zs,ze,E,.169,0,2.509,.182,3.141);for(let F=0;F<4;F++)nt(zs,ze,E,.091+F*.041,0,2.535-.01*en(),.032,3.204-.041*en());const D=new z.PlaneGeometry(2.52,3.169,44,2),O=D.attributes;for(let F=0;F<O.position.count;F++){let W=O.uv.getX(F),Q=O.uv.getY(F),yt=x===1?W:1-W;O.uv.setX(F,(x===1?.5:0)+W*.5),O.position.setZ(F,.226*(1-Math.exp(-yt*14))-.201*yt+.032*Math.sin(Q*4+yt*5))}D.computeVertexNormals(),Tt(zs,D,Nn,E,.275,0).rotation.x=-os}const Zs=jt(zs,1.692,.574,.184);Zs.rotation.set(-os,0,-.449),V(Zs,Ee,0,0,0,.14,2.294);for(let x=0;x<8;x++)V(Zs,K,0,-.805-.039*x,0,.151,.017);Tt(Zs,new z.CylinderGeometry(.074,.011,.237,20),K,0,-1.242,0),V(Zs,K,0,.916,0,.154,.064),nt(Zs,K,.071,.835,.033,.054,.561,.048);const va=Me(16113338,.039,.47),ya=new z.SphereGeometry(.2,80,48),ks=ya.attributes.position;for(let x=0;x<ks.count;x++){const E=ya.attributes.uv.getX(x),O=ya.attributes.uv.getY(x)*12,F=Math.round(O),W=E*Math.max(1,Math.round(22*Math.sin(F*Math.PI/12)))+F%2*.5,Q=1-.028*Math.max(0,1-6.9*((W-Math.round(W))**2+(O-F)**2));ks.setXYZ(x,ks.getX(x)*Q,ks.getY(x)*Q,ks.getZ(x)*Q)}ya.computeVertexNormals(),Tt(zs,ya,va,2.983,.2,1.06),We(38.37,-6.43,.48,.39),We(38.36,-6.452,.221,.194,"18,9,3",.88);const ts=jt(rt,37.922,Pn,-9.479);We(37.922,-9.479,1.013,.835),ts.rotation.y=-.228;for(const[x,E,D,O]of[[pt,.061,1.383,.117],[K,.132,1.386,.036],[Ue,.199,1.336,.109],[K,.258,1.311,.019],[Un,.277,1.212,.024]])V(ts,x,0,E,0,D,O);Tt(ts,new z.CylinderGeometry(.149,.254,.659,22),ze,0,.617,-.125),Tt(ts,new z.ConeGeometry(.295,.354,24),Ji,0,1.115,-.125),V(ts,pt,0,.943,-.125,.437,.053),V(ts,K,0,.325,-.125,.523,.057),nt(ts,ke,0,.452,.098,.139,.229,.039),V(ts,ke,0,.565,.109,.14,.037,2);for(let x of[-.488,3.1,3.928]){const E=Math.cos(x)*.473,D=Math.sin(x)*.477;V(ts,ke,E,.348,D,.034,.159),Tt(ts,new z.ConeGeometry(.105,.325,11),Un,E,.509,D),Tt(ts,new z.ConeGeometry(.084,.28,11),xn,E,.603,D)}V(ts,K,.415,.481,.243,.017,.397),nt(ts,pe,.489,.635,.243,.161,.087,.026);const qr=jt(ts,0,.854,.132);for(let x=0;x<4;x++){const E=x*os;nt(qr,pt,.212*Math.cos(E),.212*Math.sin(E),0,.438,.034,.024,0,0,E),nt(qr,K,.306*Math.cos(E)-.041*Math.sin(E),.306*Math.sin(E)+.041*Math.cos(E),0,.266,.074,.026,0,0,E);for(let D=0;D<5;D++){const O=.196+D*.052;nt(qr,ke,O*Math.cos(E)-.043*Math.sin(E),O*Math.sin(E)+.043*Math.cos(E),.018,.009,.079,.011,0,0,E)}}V(qr,pt,0,0,.026,.132,.115,2),V(qr,K,0,0,.092,.092,.039,2);const Cd=ji(38.389,-1.261,-7.476,.405,Kn,-.118);let ac=0;function Kh(x,E){const D=Math.min(.06,Math.max(0,x-ac));ac=x;const O=1-Math.exp(-D*11),F=botInput,W=F.hover>=0?F.hover:F.focus>=0?F.focus:F.selected,Q=1-Se(1.3,2.6,x-F.lookAt),yt=x-F.at,mt=x-F.putt,Xe=mt>=0&&mt<2.6,le=1-(1-clamp(mt/.86))**1.68,qe=mt>1.94;ys.position.set(qe?-.38:-.38+.841*le,.629-(qe?.19*(1-Se(1.94,2.32,mt)):.19*Se(.79,.94,mt)),qe?.724:.724-.156*le),vi.position.set(ys.position.x,.557,ys.position.z),vi.visible=ys.position.y>.58;const _e=(ve,Vn,Jn)=>Math.PI*clamp((ve-Vn)/Jn);for(const ve of oi){const{head:Vn,eyes:Jn,happy:on,arms:Gn,k:Ft,c:Qn,y:es}=ve,ro=W===Ft,Ir=W>=0&&W<3&&Ft<3&&!ro,Sa=Xe&&Ft<3,Es=Sa?mt-.88-Ft*.118:F.signal===Ft?yt:-1,Go=Es>=0&&Es<1.5,ba=Go?Se(0,.23,Es)*(1-Se(.98,1.43,Es)):0,dc=Go?Math.sin(_e(Es,0,.49))**2+.24*Math.sin(_e(Es,.49,.34))**2:0,pc=Ir?Math.sign(W-Ft)*.44:0,mc=Ft===5,gc=mc?E<1?.675:.477:[.423,.566,.813,.5,.5][Ft],Ho=clamp((F.x-gc)*1.4+.5)-.5,xc=.14*Math.sin(x*.78+Ft*1.58),_c=Sa&&Es<0?(1-Ft)*.3+le*.12:ro?-.31*Qn.rotation.y:Ir?pc:xc+Q*Ho*.58;ve.attention+=((ro?1:0)-ve.attention)*O;const wa=ve.attention;Vn.rotation.y+=(_c-Vn.rotation.y)*O,Vn.rotation.x+=((Sa&&Es<0?.4:(F.y-.54)*.46*Q-.12*wa)-Vn.rotation.x)*O,Vn.rotation.z=.064*Math.sin(x*.94+Ft)+wa*(Ft===2?.18:-.16)+ba*.1*Math.sin(Es*12),Qn.position.y=es+Qn.scale.y*(.044*Math.sin(x*1.8+Ft)+.127*wa+.264*dc),Qn.rotation.z=.042*Math.sin(x*1.46+Ft)+ba*.096*Math.sin(Es*7),Jn.position.x+=(Ho*.16*Q-Jn.position.x)*O,Jn.position.y+=((.48-F.y)*.128*Q-.013-Jn.position.y)*O,Jn.scale.y=.12+.88*Math.min(1,Math.abs((x+Ft*1.85)%4.12-.37)*15),on.visible=ba>.73,Jn.visible=!on.visible;for(let Ks=0;Ks<2;Ks++){const vc=Ks*2-1,Li=Sa||Ft===1||Ks===(Ft===2?0:1)?ba:0;Gn[Ks].rotation.z=vc*(.12+.14*Math.sin(x*2+Ft+Ks)+wa*.26+Li*(1.12+.44*Math.sin(Es*17+Ks))),Gn[Ks].rotation.x=.12*Math.cos(x*1.76+Ft+Ks)+Li*.59}}}const Oo=Ed({T:z,floor:rt,scene:di,camera:wn,rig:On,display:ei,screen:Ki,images:Vi,group:jt,V:Dn,geom:Tt,part:se,rod:V,box:yn,bevel:nt,bar:je,sphere:En,lit:Me,glow:Ke,face:Yn,backdrop:Je,trim:ls,curve:Mn,ring:Tn,casework:Ht,tex:Ri,glowAt:Ie,illum:Ce,brass:K,bronze:pt,dark:jn,ebony:Ee,wood:ke,cream:ze,light:Xn,lacquer:Kn,leaf:ai,leaves:vs,vine:mi,tabletopY:Pn,pool:We,ease:Se}),oc=Ce(rt,16749622,88,39.6,3.46,-11.73,13),Jh=di.children.find(x=>x.isDirectionalLight),As=new z.DirectionalLight(16772051,2.35);rt.add(As,As.target),As.position.set(31,21,-13.38),As.target.position.set(17,0,-7.7),Object.assign(As.shadow.camera,{left:-26,right:26,bottom:-11,top:11,near:1,far:62}),As.shadow.camera.updateProjectionMatrix(),As.shadow.mapSize.set(Math.min(4096,Ln.capabilities.maxTextureSize),1024),As.shadow.normalBias=.014,As.shadow.bias=-18e-5,As.shadow.radius=2,As.castShadow=!0,Ln.shadowMap.enabled=!0,Ln.shadowMap.type=z.PCFShadowMap,Ln.shadowMap.autoUpdate=!1;const io=Ce(rt,16765354,13,0,0,0,10),lc=Ce(rt,16758392,19,0,0,0,12),cc=new z.BufferGeometry,hc=[];for(let x=0;x<1770;x++)hc.push(en()*57-8,en()*7-2,-en()*9-3);cc.setAttribute("position",new z.Float32BufferAttribute(hc,3));const Yr=new z.Points(cc,new z.PointsMaterial({size:.012,color:16768916,transparent:!0,opacity:.52,depthWrite:!1,blending:z.AdditiveBlending}));rt.add(Yr),Zt();const Bo=Dn();rt.updateMatrixWorld(!0),rt.traverse(x=>{x.isMesh&&x!==Ki&&(x.updateMatrix(),x.matrixAutoUpdate=!1),!(!x.isMesh||!x.material.isMeshStandardMaterial)&&(x.receiveShadow=!0,x.getWorldPosition(Bo),x.castShadow=x!==Hs&&x.parent!==rt&&!x.parent.userData.structure&&Bo.y<5.1)});let zo=!1;function ko(x){Jh.visible=!x,x&&!zo&&(Ln.shadowMap.needsUpdate=!0,zo=!0)}const so=[[0,1.18,.14,0,.13,-7.58],[2.49,2.945,-4.414,2.49,2.945,-10.49],[12.76,.814,-1.92,13.27,.621,-7.22],[11.84,.863,.216,11.84,.503,-7.22],[11.84,.863,.216,11.84,.503,-7.22],[22.06,1.128,-1.882,22.06,.531,-8.68],[25.325,.914,-2.966,25.325,.914,-9.26],[29.361,.92,-2.999,29.361,.92,-9.26],[37.18,4.14,-4.255,37.12,Pn+.4,-7.12],[38.81,1.73,3.52,38.81,.385,-11.3]],uc=[[-.745,.62,-.71,-.625,.326,.066],[-.657,.067,1.78,-1.382,-1.586,.854],[.24,.245,-.14,.24,.01,.17],[-1.07,.65,.57,.05,-.57,-.33],[-.86,.364,-.268,.14,-1.216,.341],[.026,.492,.148,-.36,-2.21,.49],[-.69,.838,.65,.193,-1.67,.605],[-.195,.285,.78,.544,-.581,-.14],[.141,.38,-.417,.052,.268,.18]],Pr=Dn(),Vo=Dn(),fc=new z.Color(16766122);function Ma(x,E,D=!1){const O=x<1.47,F=E*.001,W=Math.max(0,Math.min(8,Math.floor(x-3))),Q=Se(.005,.995,x-3-W),yt=Math.sin(Q*Math.PI),mt=yt*yt,Xe=so[W].map((Ft,Qn)=>Ft+(so[W+1][Qn]-Ft)*Q+uc[W][Qn]*mt);Vo.set(...Xe.slice(0,3)),Pr.set(...Xe.slice(3)),On.position.set(0,0,0),On.quaternion.identity(),On.updateMatrixWorld(),wn.position.copy(Vo),wn.position.z-=17,wn.lookAt(Pr.x,Pr.y,Pr.z-17),wn.rotateZ(.012*mt*Math.cos(Q*Math.PI)*(W%2?1:-1)),Kh(F,x),No[0].position.x=.328*(-1.248+Se(.455,.689,x)),No[3].position.z=.328*(.5+Se(.6,.804,x));for(const{bead:Ft,x:Qn,row:es}of Fo)Ft.position.x=Qn+.274*Se(7.29+es*.073,7.58+es*.073,x);for(const{stand:Ft,id:Qn,lift:es}of Wr)Ft.position.y=-2.056-.069*Math.max(0,1-Math.abs(x-6.145-Qn*.18)*12)*(es===1?1:0);for(const Ft of ri)Ft.g.rotation.z=F*Ft.v+x*.94;un.visible=!O;const le=Se(4.395,4.955,x)*(1-Se(5.106,5.591,x));L.position.y=.263+le*(1.084+.082*Math.sin(F*1.672)),Tr.scale.y=L.position.y-.25,L.rotation.y=.184*Math.sin(F)+le*.41,L.scale.setScalar(.624+le*.26),Er.forEach((Ft,Qn)=>{const es=Se(6.145+Qn*.18,6.495+Qn*.18,x);Ft.rotation.y=Math.PI*es,Ft.position.y=.256*Math.sin(es*Math.PI),Ft.userData.faces[0].visible=es<.997,Ft.userData.faces[1].visible=es>.003}),sr.uniforms.feature.value=le;const qe=Se(3.244,3.687,x);wi.position.y=3.596*qe-1.798,_i.uniforms.flip.value=.5+wi.position.y/3.386,_i.uniforms.brightness.value=(.398+.602*Se(3.19,3.77,x))*(1-.808*Se(4.28,5.152,x)),$e.position.y=1.25+1.803*Se(3.14,3.86,x);const _e=Se(9.217,9.792,x);bs.position.y=1.855-3.71*_e,$i.uniforms.flip.value=.5-bs.position.y/3.476,Ss.position.y=.925-1.85*_e;for(const{tile:Ft,r:Qn}of Xi){const es=Math.abs(_e-Qn);Ft.position.z=.14-.054*(1-Se(0,.17,es))}for(const Ft of Xs)Ft.rotation.x=-_e*15.7;const ve=Se(7.85,8.59,x);_a.uniforms.feed.value=.128+.872*ve,Os.rotation.x=ve*10.54,Rr.position.x=-.843*Math.cos(ve*Math.PI*3);const Vn=$t[6].node.currentTime,Jn=[0,4.3,8.7,13.2,17.6],on=Vn<4.3?0:Vn<8.7?1:Vn<13.2?2:3,Gn=(Vn-Jn[on])/(Jn[on+1]-Jn[on]);Wi.rotation.z=.99*Math.sin(F*1.34)-.363,Ii.rotation.z=1.76-3.52*Gn,Ei.position.x=19.1+3.296*(on%2?1-Gn:Gn),kn.uniforms.brightness.value=.19+.81*Se(7.15,7.72,x)*(1-Se(8.27,8.88,x)),$i.uniforms.brightness.value=.16+.84*Se(8.12,8.74,x)*(1-Se(10.19,10.79,x)),Ar.uniforms.brightness.value=sr.uniforms.brightness.value=.155+.845*Se(4.14,4.75,x)*(1-Se(7.28,7.855,x)),ir.rotation.z=F*.776+.46*x,qr.rotation.z=F*.776+.46*x;for(let Ft of Nt)Ft.light.position.copy(Ft.path.getPointAt((Ft.i+F*.056+x*.043)%1));Yr.material.opacity=.27*Se(1.4,2.6,x)*(1-Se(10.02,10.67,x)),Yr.position.y=.132*Math.sin(F*.43),Yr.position.x=.24*Math.cos(F*.26),Oo.update(O,x,F),O?(Oo.opening(x),wn.position.x+=.039*Math.sin(F*.58)*(1-Se(.01,.39,x))):x>11.6&&(wn.position.x+=.053*Math.sin(F*.5)*Se(11.6,12,x)),io.intensity=13-6*Se(10.53,11,x),io.position.set(Pr.x-1.72,2.73,-5.34),lc.position.set(Pr.x+1.65,1.67,-9.66),O&&(io.position.set(32,3,-6),lc.position.set(40,2.4,-9),io.intensity=9),As.color.setHex(O?16773598:16771278).lerp(fc,Se(10.15,11,x)),oc.intensity=O?16:48,oc.color.setHex(O?11259903:16748598),rt.visible=!0,D||(ko(!0),Ln.render(di,wn))}return{floor:rt,frames:Ma,playMovies:be,pause:Ve,clips:$t,activate:ko,dock:Oo.dock}}(()=>{const z=window.WebGL2RenderingContext&&typeof qh<"u"?qh:null;if(!z){window.studioCamera={failed:!0,wakeCam(){ticking&&requestAnimationFrame(refresh)},draw(){}},playScene();return}const di=$("#lens");let Vi=()=>{},wn,On,Ln,ei,Ki,Tt,pi,Me,Ke,Ct,Ie,Ce,Se,cr,An,Dn=-1,Gi=!1,en=!1,jt=!1;const rt=bt=>{const Gt=clamp(bt);return Gt*Gt*(3-2*Gt)},ri=(bt,Gt,oe)=>rt((oe-bt)/(Gt-bt));function Wr(bt){return new z.Color(bt)}const Ri=1672,yn=941,En=918,je=Ri/yn,Le=(bt,Gt,oe,Ut=0,$t=0,be=0)=>{const Ve=new z.Mesh(Gt,oe);return Ve.position.set(Ut,$t,be),bt.add(Ve),Ve};function Wn(bt,Gt,oe){const Ut=-bt/2,$t=-Gt/2,be=new z.Shape;return be.moveTo(Ut+oe,$t),be.lineTo(Ut+bt-oe,$t),be.quadraticCurveTo(Ut+bt,$t,Ut+bt,$t+oe),be.lineTo(Ut+bt,$t+Gt-oe),be.quadraticCurveTo(Ut+bt,$t+Gt,Ut+bt-oe,$t+Gt),be.lineTo(Ut+oe,$t+Gt),be.quadraticCurveTo(Ut,$t+Gt,Ut,$t+Gt-oe),be.lineTo(Ut,$t+oe),be.quadraticCurveTo(Ut,$t,Ut+oe,$t),be}const K=(bt,Gt=.3,oe=.42)=>new z.MeshStandardMaterial({color:bt,metalness:Gt,roughness:Math.max(.272,oe)}),pt=bt=>new z.MeshBasicMaterial({color:bt});function Ee(bt,Gt,oe,Ut,$t,be,Ve=100){const De=new z.PointLight(Gt,oe,Ve,1.55);return De.position.set(Ut,$t,be),bt.add(De),De}function Ji(){const bt=document.createElement("canvas");bt.width=bt.height=128;const Gt=bt.getContext("2d"),oe=Gt.createRadialGradient(64,64,0,64,64,64);for(const[Ut,$t]of[[0,"#ffffff"],[.08,"#fffddfb0"],[.22,"#ffe6a960"],[.55,"#ffd17a15"],[1,"#ffd18200"]])oe.addColorStop(Ut,$t);return Gt.fillStyle=oe,Gt.fillRect(0,0,128,128),new z.CanvasTexture(bt)}function jn(bt,Gt,oe,Ut,$t,be,Ve,De=1){const Je=new z.Sprite(new z.SpriteMaterial({map:Gt,color:16757335,blending:z.AdditiveBlending,transparent:!0,depthWrite:!1,opacity:De}));return Je.position.set(oe,Ut,$t),Je.scale.set(be,Ve,1),bt.add(Je),Je}function ze(bt){Tt=new z.Group,Ln.add(Tt);const Gt=K(11372123,.73,.28);Me=Le(Tt,new z.ExtrudeGeometry(Wn(4.2,8.42,.44),{depth:.16,curveSegments:12,bevelSegments:4,bevelThickness:.065,bevelSize:.065}),Gt,0,0,-.23),Le(Tt,new z.ShapeGeometry(Wn(4.21,8.43,.45)),pt(1117964),0,0,.002);const oe=new z.ShapeGeometry(Wn(4,8.19,.38),18),Ut=oe.attributes.uv,$t=oe.attributes.position;for(let Ve=0;Ve<Ut.count;Ve++)Ut.setXY(Ve,$t.getX(Ve)/4+.5,$t.getY(Ve)/8.19+.5);const be=new z.ShaderMaterial({uniforms:{entry:{value:null},aperture:{value:0},frameSize:{value:new z.Vector2},uImage:{value:bt},live:{value:0},dark:{value:0},cut:{value:-1},shine:{value:0},time:{value:0}},vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:["varying vec2 coord;uniform sampler2D uImage,entry;uniform vec2 frameSize; uniform float aperture,cut,shine,time,dark,live;","void main(){vec2 d=coord-vec2(.5,.328);float r=length(d*vec2(1.,2.045));if(r<cut)discard;","vec3 col=texture2D(uImage,vec2(coord.x,.5+(coord.y-.5)*.985)).rgb;col=mix(col,pow(col,vec3(2.2)),live);","float v=fract(time*.53);float halo=exp(-abs(r-v*.24)*145.)*(1.-v);","float gleam=pow(max(0.,1.-abs(coord.x*.75+coord.y-1.35+shine)),13.);","col=col*(.955-shine*.08)+vec3(.034,.025,.015)*gleam+vec3(.21,.125,.056)*(halo*.24+exp(-max(r-cut,0.)*32.));","if(aperture>0.){"," vec2 uv=gl_FragCoord.xy/frameSize; float edge=r-aperture;"," float angle=atan(d.y*2.045,d.x);float fine=abs(sin(angle*32.+time*.27));"," float brass=exp(-abs(edge)*470.)+.47*exp(-abs(edge-.011)*725.);"," float tick=(1.-smoothstep(.07,.22,fine))*smoothstep(.009,.012,edge)*(1.-smoothstep(.016,.022,edge));"," vec3 sceneColor=texture2D(entry,uv).rgb;"," float glass=smoothstep(.0,.047,aperture);"," col=mix(col,sceneColor,glass*(1.-smoothstep(-.017,.011,edge)));"," col+=glass*vec3(.69,.34,.082)*(.73*brass+.42*tick+.076*exp(-abs(edge)*36.));","}","gl_FragColor=vec4(mix(col,vec3(.004,.009,.011)+.021*gleam,dark),1.);","#include <colorspace_fragment>","}"].join(`
`)});pi=Le(Tt,oe,be,0,0,.01),pi.renderOrder=2e3,be.depthTest=!1,Le(Tt,new z.CircleGeometry(.068,32),pt(725264),0,3.98,.016),Le(Tt,new z.BoxGeometry(.09,1.07,.12),Gt,2.18,1.39,-.12),Le(Tt,new z.BoxGeometry(.09,.9,.12),Gt,-2.18,1.65,-.12)}let Xn,as,Un,xn;function ke(bt){Ct=new z.Group,Ct.position.z=-17,Ln.add(Ct);const Gt=Ji();let oe=8373;const Ut=()=>(oe=oe*16807%2147483647,oe/2147483647);Xn=new z.WebGLRenderTarget(640,360,{type:z.UnsignedByteType,depthBuffer:!0,minFilter:z.LinearFilter}),xn={crop:{value:new z.Vector2(0,1)},uMirror:{value:Xn.texture},uProgress:{value:0},uTime:{value:0},pixels:{value:new z.Vector2}};const $t="varying vec3 w; void main(){w=(modelMatrix*vec4(position,1.)).xyz;w.z+=17.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",Ve=`
 varying vec3 w;
 uniform sampler2D uMirror;
 uniform vec2 crop;
 uniform float uProgress;
 uniform float uTime;
 uniform vec2 pixels;
 const float d=7.6;
 const float ax=.5490430622;
 const float ay=.9755579171;
 float sq(float x){return x*x;}
 float hash(vec2 p){return fract(sin(dot(p,vec2(28.275,95.327)))*437.271);}
 `+`
 void main(){
  vec2 q=gl_FragCoord.xy/pixels;
  float z=w.z;float x=mix(w.x,(crop.x+q.x*crop.y-.5)*(-z)/ax,smoothstep(.72,.936,uProgress)*smoothstep(1.1,3.95,-z));
  float flow=.067+.024*smoothstep(4.15,4.64,-z)+.48*sin((z+3.65)*.46)*smoothstep(-3.65,.6,z);
  float halfWidth=.466+.036*smoothstep(4.25,4.70,-z)+.055*sin(z*.86)*smoothstep(-3.8,3.,z);
  float dist=abs(abs(x-flow)-halfWidth);
  float groove=abs(abs(x-flow)-halfWidth);
  float spec=hash(floor(120.*w.xz))-.5;
  float grain=hash(floor(w.xz*vec2(451.,23.)))-.5;
  vec2 refUV=q+vec2(spec*.002,.0028*sin(x*29.+z*17.)+grain*.003);
  vec3 reflected=texture2D(uMirror,refUV).rgb*.44;
  reflected+=texture2D(uMirror,refUV+vec2(.003,.007)).rgb*.23;
  reflected+=texture2D(uMirror,refUV-vec2(.002,.006)).rgb*.22;
  reflected+=texture2D(uMirror,refUV+vec2(.0005,.015)).rgb*.11;
  reflected*=1.-smoothstep(.91,1.,uProgress);
  vec3 c=vec3(.008,.057,.046)*(.94+.29*spec+.24*grain)+reflected*(.102+.18*pow(q.y+.5,2.));
  float side=abs(x-flow);
  float runs=side+.21*abs(sin(.76*z));
  float border=abs(fract(runs*4.5)-.5);
  float relief=(1.-smoothstep(.018,.043,border))*smoothstep(.68,.87,side);
  c+=relief*vec3(.155,.076,.024);
  vec2 cell=fract(vec2(runs*4.5,z*1.45))-.5;
  float via=length(cell*vec2(.34,1.));
  c+=vec3(.49,.26,.056)*smoothstep(.89,1.1,side)*(1.-smoothstep(.008,.017,abs(via-.045)));
  float joint=smoothstep(.10,.108,abs(fract(z*.41)-.5));
  c+=vec3(.074,.045,.014)*(1.-smoothstep(.003,.008,abs(fract(x*3.5)-.5)))*joint*(1.-smoothstep(.12,.31,side));
  float falloff=1.-smoothstep(.073,.183,dist);
  c=mix(c,vec3(.36,.075,.007)+reflected*.52,falloff);
  c+=vec3(1.,.35,.026)*(1.-smoothstep(.013,.054,abs(dist-.099)));
  c+=vec3(.46,.175,.024)*exp(-dist*7.6);
  c+=vec3(.61,.11,.007)*exp(-dist*2.8);c*=1.-.62*exp(-dist*47.);
  // Each bar runs out of the central copper pair to the actual contacts.
  float pitch=mod(z+.4-step(0.,x)*.42+1.46,2.92)-1.46;
  float branch=abs(pitch+max(0.,1.3-side)*.48);
  float link=smoothstep(.57,.74,side)*(1.-smoothstep(1.98,2.47,side));
  float flash=abs(fract(uTime*.51+uProgress*2.0-side*.344-floor((z+1.4)/2.92)*.246)-.5);
  float trace=(1.-smoothstep(.018,.031,branch))*link;
  c+=trace*vec3(.294,.136,.043)+vec3(.18,.63,.55)*exp(-flash*23.)*link*(.38*exp(-branch*10.)+.61*trace);
  float pulse=abs(fract(z*.105+uTime*.31)-.5);
  c+=vec3(.71,.42,.19)*exp(-dist*10.-pulse*33.);
  c+=vec3(.45,.22,.065)*exp(-abs(x)*.71)*smoothstep(.27,.51,q.y);
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
 }`;as=Le(Ct,new z.PlaneGeometry(70,46),new z.ShaderMaterial({uniforms:xn,vertexShader:$t,fragmentShader:Ve}),0,-2,19.215),as.rotation.x=-Math.PI/2;const De=K(2369321,.45,.41),Je=K(872527,.61,.26),gi=K(13259032,.48,.23),nn=K(15375685,.85,.245),oi=K(1315090,.37,.41),Kn=K(15254666,.27,.29),Cn=K(16301938,.77,.21),ni=K(8012318,.79,.3),hn=pt(16765834),Pn=pt(16732956),os=pt(6553572),qn=new Map,Ue=new z.BoxGeometry,pe=new z.CylinderGeometry(.5,.5,1,24),li=new z.TorusGeometry(.5,.063,6,28),Ni=new z.SphereGeometry(.5,12,8),sn=new z.ExtrudeGeometry(Wn(.94,.94,.065),{depth:.86,curveSegments:3,bevelThickness:.07,bevelSize:.03,bevelSegments:2});sn.center();const Yn=new z.Object3D;function Ht(Pt,ne,me,Nt,Ge,ie,xe,rn,an=0,zn=0,$e=0){let _i=Pt.id+"-"+ne.id;qn.has(_i)||qn.set(_i,{g:Pt,m:ne,data:[]}),Yn.position.set(me,Nt,Ge),Yn.scale.set(ie,xe,rn),Yn.rotation.set(an,zn,$e),Yn.updateMatrix(),qn.get(_i).data.push(Yn.matrix.clone())}function ls(Pt,ne,me,Nt,Ge){let ie=-2+me/2;Ht(pe,ni,Pt,-1.95,ne,Nt*1.12,.1,Nt*1.12),Ht(pe,Ge%2?nn:Je,Pt,ie,ne,Nt,me,Nt),Ht(pe,Cn,Pt,ie+.5*me-.032,ne,Nt*1.02,.072,Nt*1.02),Ht(pe,ni,Pt,ie+.5*me+.013,ne,Nt*.84,.013,Nt*.84),Ht(Ue,nn,Pt,ie+.5*me+.029,ne,Nt*.53,.017,.023);for(let xe=0;xe<2;xe++)Ht(li,oi,Pt,ie+me*(xe?-.29:.3),ne,Nt,.98*Nt,Nt,Math.PI*.5)}function Pi(Pt,ne,me){const Nt=new z.CatmullRomCurve3(Pt.map(Ge=>new z.Vector3(...Ge)));return Le(Ct,new z.TubeGeometry(Nt,28,ne,9,!1),me)}const Qi=K(5145134,.07,.53),bi=K(9282364,.08,.5);function We(Pt,ne,me,Nt){for(let Ge=0;Ge<15;Ge++){let ie=Ge*.21,xe=Ge%2?1:-1,rn=Pt+Math.sin(.7*ie+Nt)*.27,an=me-ie,zn=ne+Math.sin(2*ie)*.17;Ht(pe,Qi,rn,an,zn,.027,.33,.027,.2,0,Math.cos(.7*ie+Nt)*.2),Ht(Ni,Ge%3?Qi:bi,rn+xe*.134,an-.064,zn,.35,.115,.47,.4,xe*.53,xe*-.8)}}function xi(Pt,ne,me){let Nt=1.15+Ut()*1.43;Ht(sn,me%2?gi:Je,Pt,-2+Nt*.5,ne,1.51,Nt,1.52),Ht(sn,ni,Pt,-1.96,ne,1.67,.22,1.63);for(let an=0;an<5;an++)Ht(sn,oi,Pt,-2+Nt*.4+an*.116,ne+.761,.74,.052,.05);for(let an of[-1,1])Ht(pe,nn,Pt+.58*an,-2+Nt*.8,ne+.76,.118,.08,.118,Math.PI/2),Ht(pe,Cn,Pt+.58*an,-2+Nt*.16,ne+.76,.105,.08,.105,Math.PI/2);let Ge=Pt<0?1:-1;const ie=Pt+Ge*1.04,xe=Nt-2;Pi([[Pt,xe-.2,ne],[Pt,xe+.57,ne],[ie,xe+.6,ne],[ie,-1.47,ne]],.098,Cn);for(let an=0;an<4;an++)Ht(pe,ni,ie,xe-.35+an*.16,ne,.29,.077,.29);Ht(pe,ni,Pt,xe,ne,.44,.3,.44),Ht(Ni,hn,Pt+.39,xe-.6,ne+.77,.13,.13,.13);const rn=Pt+Ge*.775;Ht(pe,nn,rn,xe-.64,ne,.94,.16,.94,0,0,Math.PI/2),Ht(pe,Kn,rn+Ge*.092,xe-.64,ne,.78,.02,.78,0,0,Math.PI/2),Ht(Ue,oi,rn+Ge*.116,xe-.54,ne,.02,.39,.03,me*.81);for(let an=0;an<16;an++){let zn=an*.31-.85;Ht(Ue,ni,rn+Ge*.121,xe-.64+.31*Math.sin(zn),ne+.31*Math.cos(zn),.017,.017,.075,-zn)}}for(let Pt of[-1,1]){for(let ne=0;ne<12;ne++){let me=-.4+ne*2.92+(Pt===1?.42:0),Nt=Pt*(2.86+Ut()*.53),Ge=.24+Ut()*.32;Ht(sn,De,Nt,-2+.5*Ge,me,1.6,Ge,1.77),Ht(sn,oi,Nt,-2+Ge,me,1.32,.042,1.43);for(let ie=0;ie<10;ie++){let xe=me+ie*.157-.71;for(let rn of[-1,1])Ht(Ue,nn,Nt+rn*.827,-1.96+.23*Ge,xe,.12,Ge*.55,.078),Ht(Ue,Cn,Nt+rn*.928,-1.947,xe,.24,.061,.096),Ht(Ue,ni,Nt+rn*.755,-1.96+Ge*.47,xe,.174,.062,.082)}for(let ie=0;ie<3;ie++)Ht(pe,ie%2?os:Pn,Nt-Pt*.48,-1.96+Ge,me+.16*ie,.061,.04,.061);if(Pt>0&&[1,4].includes(ne)||Pt<0&&ne===3){const ie=-1.94+Ge,xe=(rn,an,zn,$e,_i)=>{const wi=Nt+rn*Pt,Wi=me+an;Ht(pe,ni,wi,ie+.014,Wi,$e*1.12,.052,$e*1.12),Ht(pe,Cn,wi,ie+zn*.5,Wi,.052,zn,.052),Ht(pe,De,wi,ie+zn-.04,Wi,$e*.78,.091,$e*.78),Ht(sn,_i,wi,ie+zn+$e*.45,Wi,$e,$e,$e,0,.43*Pt),Ht(sn,nn,wi,ie+zn+$e*.46,Wi,$e*1.04,.041,$e*1.04,0,.43*Pt),Ht(sn,hn,wi,ie+zn+$e*.984,Wi,.37*$e,.021,.37*$e,0,.43*Pt)};xe(.03,-.38,1.04,.48,Je);for(let rn=0;rn<3;rn++){const an=(rn-1)*.484;xe(an,.32,.384,.279,[Kn,gi,Je][rn]),Ht(pe,nn,Nt+an*Pt,ie+.254,me+.064,.031,.512,.031,Math.PI/2),Ht(Ni,rn===1?hn:os,Nt+an*Pt,ie+.254,me-.18,.079,.079,.079)}Ht(pe,nn,Nt,ie+.254,me-.18,.036,1.006,.036,0,0,Math.PI/2),Ht(pe,nn,Nt+.03*Pt,ie+.254,me-.28,.039,.201,.039,Math.PI/2)}ls(Nt-Pt*.63,me+1.19,.4+Ut()*.51,.32+Ut()*.19,ne),ls(Nt-Pt*.17,me+1.28,.22+Ut()*.4,.31,ne+1),ls(Nt+Pt*.77,me+1.13,1.1+Ut()*1.48,.58,ne),ne%2===0&&(xi(Pt*(5.25+Ut()*.72),me+1.1,ne/2+(Pt+1)/2),We(Pt*(5.3+Ut()*.43),me,4.1,ne),We(Pt*(5.73+Ut()*.43),me-.5,3.4,ne+.43));for(let ie=0;ie<6;ie++){let xe=Pt*(1.22+Ut()*.43),rn=me+Ut()*2.6;Ht(sn,ni,xe,-1.954,rn,.16,.079,.14),Ht(sn,Kn,xe,-1.923,rn,.075,.041,.137)}Ht(pe,nn,Pt*4,-1.2,me,.088,1.6,.088),Ht(Ni,Cn,Pt*4,-.41,me,.16,.16,.16)}for(let ne=0;ne<3;ne++)Ht(pe,nn,Pt*4,-.48-ne*.47,15,.052,33,.052,Math.PI/2)}const Hi=new z.TorusGeometry(6.32,.105,9,72,Math.PI),Fi=new z.TorusGeometry(6.11,.032,6,72,Math.PI);for(const Pt of[5.5,16,26.7,35.7]){Le(Ct,Hi,ni,0,-1.81,Pt),Le(Ct,Fi,Cn,0,-1.81,Pt);for(const ne of[-1,1])for(let me=0;me<2;me++){let Nt=(2.35+1.7*me)*ne,Ge=2.76-me*.75,ie=Pt+.22*ne;Ht(pe,nn,Nt,Ge+.83,ie,.052,1.85,.052),Ht(pe,ni,Nt,Ge+.26,ie,.27,.21,.27),Ht(Ni,hn,Nt,Ge,ie,.44,.46,.44),jn(Ct,Gt,Nt,Ge,ie+.23,2.65,2.65,.9),Ht(li,nn,Nt,Ge-.13,ie,.45,.44,.45,Math.PI/2)}}for(const{g:Pt,m:ne,data:me}of qn.values()){const Nt=new z.InstancedMesh(Pt,ne,me.length);me.forEach((Ge,ie)=>Nt.setMatrixAt(ie,Ge)),Ct.add(Nt)}const Hs=[];for(let Pt=0;Pt<470;Pt++)Hs.push((Ut()-.5)*11,Ut()*6-1.8,Ut()*35);const ci=new z.BufferGeometry;ci.setAttribute("position",new z.Float32BufferAttribute(Hs,3)),Un=new z.Points(ci,new z.PointsMaterial({color:16768911,size:.032,transparent:!0,opacity:.74,depthWrite:!1})),Ct.add(Un),Ce=Ee(Ct,16755532,14,0,1.35,28,12),Se=Ee(Ct,16759913,26,0,2,16,17)}function Ui(bt,Gt,oe,Ut){Tt.visible=!1;const $t=Gt+17;if(Ce.position.set(1.48*Math.sin($t*.54),1.1,$t-3.1),Se.position.set(-1.53,1.7,$t-10),Un.position.y=.07*Math.sin(oe*67e-5),xn.uProgress.value=Ut,xn.uTime.value=oe*.001,Ce.intensity=14*(1-Ut),Se.intensity=26*(1-Ut),Ct.visible&&Ut<.999&&(as.visible=!1,Tt.visible=!1,wn.floor.visible=!1,Ct.scale.y=-1,Ct.position.y=-4,On.setRenderTarget(Xn),xn.pixels.value.set(Xn.width,Xn.height),On.render(Ln,ei),Ct.scale.y=1,Ct.position.y=0,On.setRenderTarget(null),as.visible=!0,Tt.visible=!1,wn.floor.visible=!0),Ct.visible&&wn.activate(!0),On.getDrawingBufferSize(xn.pixels.value),bt<1.47){const be=xn.pixels.value;Ie||(Ie=new z.WebGLRenderTarget(be.x,be.y,{depthBuffer:!0}),Ie.texture.colorSpace=z.SRGBColorSpace),Ie.setSize(be.x,be.y),On.setRenderTarget(Ie)}On.render(Ln,ei),bt<1.47&&On.setRenderTarget(null)}function $n(){wn?.pause(),en=!0,body.classList.remove("wired","priming"),di.style.opacity=0,playScene(),schedule()}async function se(){if(!(!z||jt||Gi||en)){jt=!0;try{const bt=di.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance",premultipliedAlpha:!0});if(!bt)return $n();On=new z.WebGLRenderer({canvas:di,context:bt,alpha:!0,antialias:!0}),On.outputColorSpace=z.SRGBColorSpace,On.setClearColor(399638,1),Ln=new z.Scene,Ln.fog=new z.FogExp2(5523242,.019),Ki=new z.Group,Ln.add(Ki),ei=new z.PerspectiveCamera(2*Math.atan(yn/(2*En))*180/Math.PI,je,.025,210),Ki.add(ei),await Ad();const Gt={},oe=new z.TextureLoader,Ut=new Map,$t={shelves:.025,pressureScreen:.025,"ad-studio-reel-0":.025,"aqua-jam-0":.025,"lift-off-0":.025,"pack-it-shut-0":.025,"paint-by-logic-0":3.1,"float-out-0":3.1,"level-decoder-reel-0":4.2,"game-forge-reel-0":5.2,"game-ideas-reel-0":5.2},be=Math.max(0,progress);await Promise.all(Object.keys(studioMaps).map(async De=>{const Je=window.studioProxies?.[De],gi=Je&&be<$t[De],nn=await oe.loadAsync(gi?Je:studioMaps[De]);nn.colorSpace=z.SRGBColorSpace,nn.anisotropy=4,Gt[De]=nn,gi&&Ut.set(De,$t[De])})),Vi=De=>{if(Ut.size)for(const[Je,gi]of Ut){if(De<gi)continue;Ut.delete(Je);const nn=new Image;nn.decoding="async",nn.onload=()=>{const oi=Gt[Je];oi.dispose(),oi.image=nn,oi.needsUpdate=!0,mi()},nn.onerror=()=>{window.addEventListener("online",()=>{Ut.set(Je,gi),mi()},{once:!0})},nn.src=studioMaps[Je]}},Ln.add(new z.HemisphereLight(16773084,3041375,1.14));const Ve=new z.DirectionalLight(16767649,2.4);Ve.position.set(4,5,2),Ln.add(Ve),Gt.through.mapping=z.EquirectangularReflectionMapping,Ln.environment=Gt.through,Ln.environmentIntensity=.52,ze(Gt["color-block-rush-0"]),ke(Gt),wn=Td({T:z,scene:Ln,images:Gt,camera:ei,rig:Ki,renderer:On,display:Tt,screen:pi,geom:Le,rounded:Wn,lit:K,glow:pt,lightTexture:Ji,glowAt:jn,illum:Ee,ease:ri,smooth:rt}),wn.floor.visible=!1,Ct.traverse(De=>{De.isMesh&&(De.updateMatrix(),De.matrixAutoUpdate=!1)}),Gi=!0,body.classList.remove("priming"),di.addEventListener("webglcontextlost",$n),V(),Tn(progress,performance.now())}catch(bt){console.warn("The still version is active.",bt.message),$n()}}}let Zt=0,nt=0;function V(){if(scrollRange=0,!Gi||en)return;const bt=di.clientWidth,Gt=di.clientHeight,oe=narrowRig.matches&&body.classList.contains("wired"),Ut=oe?Gt*je:bt,$t=Math.min(1900,Math.max(720,Math.round(Ut*Math.min(1.35,devicePixelRatio))));Zt=oe?bt/Ut:0;const be=oe?Math.ceil($t*Zt*1.07):$t,Ve=oe?1:Math.max(1,Gt*je/bt),De=Math.ceil(oe?Math.min(1080,Math.max($t/je*1.07,Gt*2.29)):$t*Ve/je);portraitFrame.artHeight=Gt,(di.width!==be||di.height!==De)&&On.setSize(be,De,!1),oe||(ei.setViewOffset(je,1,0,(1-Ve)*.5,je,Ve),xn.crop.value.set(0,1)),nt=0}function Mn(){const{zoom:bt,pan:Gt,height:oe}=portraitFrame,Ut=Zt/bt,$t=(1-Zt)*Gt+Zt*(1-1/bt)*.5,be=Math.min(Math.max(0,$t),Math.max(0,1-Ut)),Ve=oe/bt;ei.setViewOffset(je,1,be*je,(1-Ve)*.5,Ut*je,Ve),xn.crop.value.set(be,Ut),oe!==nt&&(di.style.setProperty("--zoom",oe),nt=oe)}function Tn(bt,Gt){if(en)return;const oe=Gi&&!en&&!still&&(!mobile.matches||narrowRig.matches);if(body.classList.toggle("wired",oe)!==Us&&(Us=oe,playScene(),schedule(),queueMicrotask(()=>{sizeType(),V(),mobile.matches&&(!oe||stacked())&&go(current,!0)})),!oe){di.style.opacity=0,wn?.pause();return}di.style.opacity=1,Zt&&Mn(),Vi(bt),wn.playMovies(bt);const Ut=wn.clips[1];pi.material.uniforms.uImage.value=Ut.has?Ut.texture:Ut.backup,pi.material.uniforms.live.value=+Ut.has,wn.floor.visible=!1;const $t=pi.material.uniforms;if($t.aperture.value=0,bt<=1.125||bt>=3){Tt.visible=!1,Ct.visible=bt>=3&&bt<3.61&&ei.view.height>1.117,Ce.visible=Se.visible=!1,Ct.visible&&(xn.uProgress.value=1,xn.uTime.value=Gt*.001,On.getDrawingBufferSize(xn.pixels.value)),wn.frames(bt,Gt);return}Ce.visible=Se.visible=!0,Ct.visible=!0,wn.frames(3,Gt,!0),Tt.visible=!1,Ki.position.set(0,0,0),Ki.quaternion.identity();const be=ri(1.245,2.99,bt),Ve=Math.sin(be*Math.PI),De=2.65-19.51*be,Je=.17*Math.sin(2*be*Math.PI)*Ve,gi=-1.14+2.32*be-.35*Ve;ei.position.set(Je,gi,De),ei.rotation.set(.039*Ve-Math.atan2(1.05,7.72)*be,.018*Math.sin(be*Math.PI*2)*Ve,.022*Ve*Math.sin(be*Math.PI*2)),Ui(bt,De,Gt,be),bt<1.47&&(Ct.visible=!1,Ce.visible=Se.visible=!1,wn.frames(bt,Gt,!0),$t.entry.value=Ie.texture,On.getDrawingBufferSize($t.frameSize.value),$t.aperture.value=.682*ri(1.125,1.47,bt),On.render(Ln,ei))}let ai=0,Bn=0,Us=!1;function vs(bt){if(ai=0,ticking&&!window.filming&&refresh(bt),!Gi&&!jt&&(!mobile.matches||narrowRig.matches)&&!still&&!panel.open&&!document.hidden&&se(),panel.open||document.hidden){wn?.pause();return}if(window.filming)return;const Gt=1e3/60;(Dn!==progress||bt-Bn>=Gt-.55||!Us)&&(Dn=progress,bt-Bn>Gt*2||bt<Bn?Bn=bt:bt-Bn>=Gt-.55&&(Bn+=Gt),Tn(progress,bt)),!still&&(!mobile.matches||narrowRig.matches)&&!en&&mi()}function mi(){ai||(ai=requestAnimationFrame(vs))}addEventListener("scroll",mi,{passive:!0}),addEventListener("resize",()=>{V(),Dn=-1,mi()}),document.addEventListener("visibilitychange",mi),motion.addEventListener("click",mi),panel.addEventListener("close",mi),window.studioCamera={draw:Tn,wakeCam:mi,get workshop(){return wn},get ready(){return Gi},get failed(){return en}},mi()})()})();
